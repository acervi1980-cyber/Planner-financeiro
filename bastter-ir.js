// Leitura local. Os documentos anuais não são uma série de pagamentos.
function lerInformes(documentos,Fiscal){
  const obter=nome=>{
    const docs=documentos.filter(p=>p[0]?.includes("Bastter System - Imposto de Renda - "+nome));
    if(docs.length!==1)throw Error("Selecione um PDF de "+nome+".");
    return docs[0].map(p=>p.replace(/Bastter System - Imposto de Renda - (Bens e Direitos|Rendimentos|Exterior) https:[^]*$/,"")).join(" ");
  };
  const bens=obter("Bens e Direitos"),renda=obter("Rendimentos"),ext=obter("Exterior");
  const ano=Number(bens.match(/Ações (\d{4}) (\d{4})/)?.[2]);
  if(!ano)throw Error("Ano do balanço não identificado.");
  const valor=x=>Number(x.replaceAll(".","").replace(",","."));
  const secoes=[],cadastros=[];
  for(const [nome,classe] of [["Ações","Ação"],["Fundo de Investimento Imobiliário","FII"]]){
    const partes=bens.split(nome+" "+(ano-1)+" "+ano).slice(1).map(p=>p.split("GRUPO ")[0]);
    const bloco=partes.join(" ");
    const total=bloco.match(/(\d+) ite(?:m|ns) TOTAL ([\d.,]+) ([\d.,]+)/);
    const linhas=[];
    for(const m of bloco.matchAll(/QUANTIDADE: (\d+) ((?:(?!QUANTIDADE:).)*?) ([\d.]+,\d\d) ([\d.]+,\d\d)(?= |$)/g)){
      const t=m[2].match(/CÓDIGO: ([A-Z0-9]{4}\d{1,2})\b/)?.[1]||bloco.slice(0,m.index).match(/CÓDIGO: ([A-Z0-9]{4}\d{1,2}) - $/)?.[1];
      const id=Fiscal.formatarCNPJ(m[2].match(/CNPJ: ([\d./-]+)/)?.[1]||"");
      const q=Number(m[1]),c=valor(m[4]);
      if(t&&id&&q)cadastros.push({t,id,classe});
      linhas.push([t||"Revisar",id||"Revisar",q,q?Number((c/q).toFixed(6)):"—",valor(m[3]),c]);
    }
    if(!total||linhas.length!==Number(total[1])||[4,5].some(i=>Math.abs(linhas.reduce((s,l)=>s+l[i],0)-valor(total[i-2]))>linhas.length*.005))
      throw Error("Confira o PDF. Quantidades ou totais de "+nome+" não fecham.");
    const diferencas=[4,5].map(i=>Math.round(linhas.reduce((s,l)=>s+l[i]*100,0))-Math.round(valor(total[i-2])*100));
    const aviso=diferencas.map((d,i)=>d?" · "+(ano-1+i)+" soma das linhas menos total impresso = "+d+" centavo(s)":"").join("");
    secoes.push([nome+aviso,["Ativo","CNPJ","Qtd.","PM calculado (R$)",String(ano-1),String(ano)],linhas]);
  }
  const rend=[];
  for(const [titulo,nome] of [["RENDIMENTOS ISENTOS","Isentos e não tributáveis"],["RENDIMENTOS SUJEITOS","Tributação exclusiva"],["CRÉDITOS EM TRÂNSITO","Em trânsito · lembrete"]]){
    const parte=renda.split(titulo)[1]?.split(/RENDIMENTOS |CRÉDITOS EM TRÂNSITO/)[0];
    const m=parte?.match(/(\d+) itens TOTAL: ([\d.,]+)/);
    if(!m)throw Error("Total ausente em "+nome);
    rend.push([nome,Number(m[1]),valor(m[2])]);
  }
  secoes.push(["Rendimentos anuais",["Natureza","Itens","R$"],rend]);
  const exterior=[...ext.matchAll(/([^()]+? \((?:Stock|ETF|REIT)\)) AF (-?[\d.,]+) (-?[\d.,]+) (-?[\d.,]+) (-?[\d.,]+) (-?[\d.,]+)/g)].map(m=>[m[1].split(/,\d\d /).at(-1).trim(),...m.slice(2).map(valor)]);
  const saldo=ext.match(/Prejuízo a compensar: (-?[\d.,]+)/);
  if(!saldo||!exterior.length||exterior.length!==(ext.match(/ AF -?\d/g)||[]).length)throw Error("Confira o relatório do exterior.");
  secoes.push(["Exterior · saldo a compensar R$ "+saldo[1],["Aplicação","Ganho/perda","Imposto devido","Pago exterior/Brasil","Base","Saldo"],exterior]);
  return {ano,secoes,cadastros};
}
if(typeof module!=="undefined")module.exports=lerInformes;

if(typeof document!=="undefined"){
  const entrada=document.getElementById("pdfsIR"),painel=document.getElementById("dadosPDF"),estado=document.getElementById("estadoPDF");
  entrada.onchange=async()=>{
    painel.replaceChildren();
    const arquivos=Array.from(entrada.files);
    entrada.value="";
    if(arquivos.length!==3||arquivos.some(f=>f.size>12*1024*1024)){
      estado.textContent="Selecione os três PDFs, até 12 MB cada.";return;
    }
    entrada.disabled=true;
    estado.textContent="Lendo documentos neste dispositivo…";
    try{
      const pdf=await import("./vendor/pdf.min.mjs");
      pdf.GlobalWorkerOptions.workerSrc=new URL("./vendor/pdf.worker.min.mjs",location.href).href;
      const docs=[];
      for(const arquivo of arquivos){
        const tarefa=pdf.getDocument({data:await arquivo.arrayBuffer(),isEvalSupported:false});
        try{
          const doc=await tarefa.promise,paginas=[];
          if(doc.numPages>150)throw Error("Documento muito longo.");
          for(let i=1;i<=doc.numPages;i++){
            const pagina=await doc.getPage(i);
            paginas.push((await pagina.getTextContent()).items.map(item=>item.str).join(" ").replace(/\s+/g," "));
          }
          docs.push(paginas);
        }finally{await tarefa.destroy()}
      }
      const {ano,secoes,cadastros}=lerInformes(docs,Fiscal);
      estado.textContent="Bastter · "+ano+" · Conferência parcial em reais. PM calculado pelo custo de 31/12 dividido pela quantidade. Os totais anuais não geram recebimentos mensais. A carteira atual permanece separada.";
      function criar(pai,tag,texto=""){
        const el=document.createElement(tag);el.textContent=texto;pai.append(el);return el;
      }
      const salvar=criar(painel,"button","Conferir CNPJs da carteira");
      salvar.onclick=()=>{
        const pares=[];
        for(const a of ativos){
          if(a.idFiscal||a.m!=="BRL"||!(a.q>0))continue;
          const achados=cadastros.filter(x=>x.t===(a.tickerMercado||a.t)&&x.classe===a.c);
          if(achados.length===1)pares.push([a,achados[0]]);
        }
        if(!pares.length)return mostrarToast("Nenhum CNPJ pendente com correspondência única.");
        if(!confirm("Salvar somente estes CNPJs de "+ano+"? Confira os emissores atuais.\n"+pares.map(([,x])=>x.t+" · "+x.id).join("\n")))return;
        for(const [a,x] of pares)a.idFiscal=x.id;
        try{salvarLocalmente()}catch{
          for(const [a] of pares)a.idFiscal="";
          mostrarToast("Não foi possível salvar.","error");return;
        }
        atualizar();mostrarToast("CNPJs preenchidos · "+pares.length);
      };
      criar(painel,"button","CSV da conferência").onclick=()=>{
        const csv=Fiscal.csv([["Conferência parcial · Bastter",ano],...secoes.flatMap(([nome,cols,rows])=>[[nome],cols,...rows,[]])]);
        const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
        const link=document.createElement("a");link.href=url;link.download="conferencia-"+ano+".csv";link.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
      };
      criar(painel,"button","Limpar conferência").onclick=()=>{painel.replaceChildren();estado.textContent=""};
      for(const [nome,cols,rows] of secoes){
        criar(painel,"h3",nome);
        const caixa=criar(painel,"div");caixa.className="rolarIR";
        const tabela=criar(caixa,"table"),cab=criar(tabela,"tr");
        for(const c of cols)criar(cab,"th",c);
        for(const linha of rows){
          const tr=criar(tabela,"tr");
          for(const v of linha)criar(tr,"td",typeof v==="number"?v.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:6}):v);
        }
      }
    }catch(e){estado.textContent="Não foi possível conferir os PDFs. "+e.message}
    finally{entrada.disabled=false}
  };
}
