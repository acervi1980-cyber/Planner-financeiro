"use strict";
function painelIR(ativos, hoje, chave, abrir) {
  const id = nome => document.getElementById(nome);
  const ano = id("anoIR"), atual = Number(hoje.slice(0,4));
  const inicio = ativos.flatMap(a=>(a.movimentacoes||[]).map(m=>Number(m.data?.slice(0,4)))).filter(n=>n>=1900 && n<=atual);
  const selecionado=Number(ano.value)||atual;
  ano.replaceChildren();
  const primeiro=inicio.reduce((menor,n)=>Math.min(menor,n),atual-1);
  for(let i=atual;i>=primeiro;i--) ano.add(new Option(String(i),String(i)));
  ano.value=String(selecionado);
  if(!ano.value) ano.value=String(atual);
  const data=d=>d.split("-").reverse().join("/");
  const numero=n=>n.toLocaleString("pt-BR",{maximumFractionDigits:8});
  function desenhar(){
    const r=Fiscal.anual(ativos,Number(ano.value),hoje,chave);
    const grupos=[
      ["Pendências do cadastro atual e do período",["Ativo","Moeda","Qtd. atual","Histórico atual","Diferença","Motivo"],r.pendencias],
      ["Posições",["Ativo","Classe","Moeda","Qtd. "+data(r.anterior),"Custo anterior","Qtd. "+data(r.fim),"Custo final","Situação","CNPJ ou ID"],r.posicoes],
      ["Compras e vendas",["Data","Ativo","Moeda","Corretora","Tipo","Quantidade","Preço unitário","Total da operação"],r.operacoes],
      ["Créditos por ativo",["Ativo","Moeda","Evento","Lançamentos","Total registrado"],r.totais],
      ["Proventos registrados",["Data","Ativo","Moeda","Corretora","Evento","Crédito registrado"],r.creditos]
    ];
    id("periodoIR").textContent=(r.fim.endsWith("12-31")?"Até ":"Ano em andamento · até ")+data(r.fim);
    id("resumoIR").textContent=r.posicoes.length+" ativos na revisão · "+r.pendencias.length+" com pendências · "+r.operacoes.length+" operações";
    id("avisoIR").textContent=r.creditos.length?"Créditos lançados por moeda · "+[...new Set(r.creditos.map(c=>c[2]))].map(m=>m+" "+r.creditos.filter(c=>c[2]===m).reduce((s,c)=>s+c[5],0).toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2})).join(" · "):"Sem créditos registrados no período. Confira os extratos. Isso não significa que não houve pagamentos.";
    id("gruposIR").replaceChildren();
    const linhas=[["Planner · Conferência parcial",ano.value,data(r.fim)],[id("avisoIR").textContent],["Valores em moeda original. Confira com os informes. Não calcula imposto."]];
    for(const [titulo,colunas,dados] of grupos){
      const detalhes=document.createElement("details");
      detalhes.open=titulo.startsWith("Pendências") && dados.length>0;
      const resumo=document.createElement("summary");
      resumo.textContent=titulo+" ("+dados.length+")";
      detalhes.append(resumo);
      const div=document.createElement("div");
      div.className="rolarIR";
      detalhes.append(div);
      if(!dados.length)div.textContent=titulo==="Proventos registrados"?"Sem créditos registrados. Confira os extratos antes de concluir que não houve recebimentos.":"Nenhum registro nesta seção.";
      else{
        const tabela=document.createElement("table");
        div.append(tabela);
        for(const [i,linha] of [colunas,...dados].entries()){
          const tr=tabela.insertRow();
          for(const [j,v] of linha.entries()){
            const cel=document.createElement(i?"td":"th");
            cel.textContent=typeof v==="number"?numero(v):/^\d{4}-\d\d-\d\d$/.test(v)?data(v):v;
            if(i&&abrir&&j===0&&titulo.startsWith("Pendências")){
              const alvos=ativos.filter(a=>a.t===v&&a.m===linha[1]);
              if(alvos.length===1){
                const b=document.createElement("button");
                b.className="details-button";b.textContent=v;
                b.onclick=()=>abrir(alvos[0].id);
                cel.replaceChildren(b);
              }
            }
            tr.append(cel);
          }
        }
      }
      id("gruposIR").append(detalhes);
      linhas.push([],[titulo],colunas,...dados);
    }
    id("baixarIR").onclick=()=>{
      const link=document.createElement("a");
      link.href=URL.createObjectURL(new Blob([Fiscal.csv(linhas)],{type:"text/csv;charset=utf-8"}));
      link.download="Planner-conferencia-"+ano.value+".csv";link.click();
      setTimeout(()=>URL.revokeObjectURL(link.href),30000);
    };
  }
  ano.onchange=desenhar;
  id("imprimirIR").onclick=()=>window.print();
  desenhar();
}
let fechadosIR=[];
window.addEventListener("beforeprint",()=>{
  fechadosIR=[...document.querySelectorAll("#gruposIR details:not([open])")];
  fechadosIR.forEach(d=>d.open=true);
});
window.addEventListener("afterprint",()=>fechadosIR.forEach(d=>d.open=false));
