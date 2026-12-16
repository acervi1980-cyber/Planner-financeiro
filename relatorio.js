"use strict";
// Nunca extrapolar cotações de hoje para datas passadas.
function resumoPeriodo(lista,inicio,fim,moeda) {
  let entradas=0,saidas=0,creditos=0,custo=0,pendentes=0,recebimentos=0;
  for(const a of lista.filter(a=>a.m===moeda && !a.pendenciaSaldo)){
    for(const m of a.movimentacoes){
      if(!m.data||m.data<inicio||m.data>fim||m.observacao?.startsWith("Posição inicial migrada"))continue;
      if(m.tipo==="compra")entradas+=m.q*m.preco;
      if(m.tipo==="venda")saidas+=m.q*m.preco;
      if(m.tipo==="rendimento"){creditos+=m.preco;recebimentos++}
    }
    if(!a.movimentacoes.some(m=>m.data<=fim))continue;
    const p=Fiscal.posicao(a,fim);
    if(p.custo==null||p.q<0||Math.abs(Patrimonio.saldo(a,"9999-12-31")-a.q)>1e-7||
      a.movimentacoes.some(m=>!m.data||m.observacao?.startsWith("Posição inicial migrada")))pendentes++;
    else custo+=p.custo;
  }
  return {entradas,saidas,creditos,recebimentos,custo,pendentes};
}
function mostrarRelatorio(lista,hoje) {
  const el=id=>document.getElementById(id);
  const anos=lista.flatMap(a=>a.movimentacoes.map(m=>Number(m.data.slice(0,4)))).filter(y=>y>=1900);
  const atual=Number(hoje.slice(0,4)), primeiro=Math.min(atual,...anos);
  const opcoes=[];
  for(let y=atual;y>=primeiro;y--)for(let t=4;t>=1;t--){
    if(y===atual&&3*t-2>+hoje.slice(5,7))continue;
    opcoes.push(new Option(t+"º trimestre de "+y,y+"-"+t));
  }
  const sel=el("periodoTri"),anterior=sel.value;
  sel.replaceChildren(...opcoes);
  if(opcoes.some(o=>o.value===anterior))sel.value=anterior;
  function desenhar(){
    const [ano,t]=sel.value.split("-").map(Number),moeda=el("moedaTri").value;
    const fmt=n=>formatarMoeda(n,moeda);
    const inicio=ano+"-"+String(3*t-2).padStart(2,"0")+"-01";
    const finalMes=(y,m)=>new Date(Date.UTC(y,m,0)).toISOString().slice(0,10);
    const corte=d=>d>hoje?hoje:d;
    const fim=corte(finalMes(ano,t*3)),r=resumoPeriodo(lista,inicio,fim,moeda);
    const serie=[];
    for(let y=t===4?primeiro:ano;y<=ano;y++){
      for(let m=t===4?12:1;m<=12;m+=t===4?12:1){
        const data=corte(finalMes(y,m));
        if(data>fim)break;
        const p=resumoPeriodo(lista,y+"-01-01",data,moeda);
        serie.push({data,...p});if(data===fim)break;
      }
    }
    const max=Math.max(1,...serie.map(p=>p.custo));
    const meses=[];
    for(let m=3*t-2;m<=3*t;m++){
      const ini=ano+"-"+String(m).padStart(2,"0")+"-01";
      if(ini>fim)break;
      const p=resumoPeriodo(lista,ini,corte(finalMes(ano,m)),moeda);
      meses.push(`<tr><td>${ini.slice(5,7)}/${ano}</td><td>${fmt(p.entradas)}</td><td>${fmt(p.saidas)}</td><td>${p.recebimentos?fmt(p.creditos):"Sem registro"}</td></tr>`);
    }
    const hojeLista=lista.filter(a=>a.q>0&&a.m===moeda);
    const soma=hojeLista.reduce((s,a)=>s+a.q*a.cot,0);
    const incompleto=hojeLista.filter(a=>!a.cot||a.cotPendente).length;
    const grupos=new Map();
    for(const a of hojeLista)if(a.cot>0)grupos.set(a.c,(grupos.get(a.c)||0)+a.q*a.cot);
    const cotados=serieMercado.filter(p=>p.moeda===moeda&&p.data<=fim).sort((a,b)=>a.data.localeCompare(b.data));
    const mensal=[...new Map(cotados.map(p=>[p.data.slice(0,7),p])).values()].slice(-12);
    const topo=Math.max(1,...mensal.map(p=>p.valor));
    el("corpoTri").innerHTML=`
      <h2>Planner · ${t}º trimestre de ${ano} · ${moeda}</h2>
      <p>${formatarData(inicio)} a ${formatarData(fim)} · Conferência de movimentações</p>
      <div class="triCards"><div>Compras<strong>${fmt(r.entradas)}</strong></div><div>Vendas<strong>${fmt(r.saidas)}</strong></div><div>Proventos confirmados<strong>${r.recebimentos?fmt(r.creditos):"Sem registro"}</strong></div></div>
      <div class="triTabela"><table><thead><tr><th>Mês</th><th>Compras</th><th>Vendas</th><th>Créditos</th></tr></thead><tbody>${meses.join("")}</tbody></table></div>
      <h3>Valor de mercado · últimas observações mensais</h3>
      <p>Última consulta disponível em cada mês para as posições incluídas. Saldos em revisão ficam fora da série.</p>
      ${mensal.map(p=>`<div class="triBar"><small>${formatarData(p.data)}</small><div><i style="width:${100*p.valor/topo}%"></i></div><b>${fmt(p.valor)} · ${p.n} ativos</b></div>`).join("")||"Sem observação completa até esta data."}
      <h3>Evolução do custo de aquisição · ${t===4?"anual":"mensal"}</h3>
      <p>Somente históricos conciliados em quantidade. ${r.pendentes} pendência(s) no corte. As barras representam custo, sem valorização de mercado.</p>
      ${serie.map(p=>`<div class="triBar"><small>${formatarData(p.data)}</small><div><i style="width:${100*p.custo/max}%"></i></div><b>${fmt(p.custo)}</b></div>`).join("")}
      <h3>Carteira atual · ${formatarData(hoje)} · ${incompleto?"parcial":""} ${fmt(soma)}</h3>
      <p>${incompleto} posição(ões) sem preço ou com preço anterior. Esta distribuição usa as cotações disponíveis hoje e não representa o fechamento do trimestre.</p>
      <div class="triCards">${[...grupos].map(([c,v])=>`<div>${escaparHtml(c)}<strong>${fmt(v)}</strong>${soma?formatarPercentual(100*v/soma):"—"}</div>`).join("")}</div>`;
    el("revisaoTri").textContent=lista.filter(a=>a.revisao).map(a=>a.t+" · "+a.revisao).join("\n");
  }
  sel.onchange=el("moedaTri").onchange=desenhar;
  el("pdfTri").onclick=()=>window.print();
  desenhar();
}

function serieValida(pontos){
  return (Array.isArray(pontos)?pontos:[]).filter(p=>p&&/^\d{4}-\d\d-\d\d$/.test(p.data)&&
    ["BRL","USD","TOTAL"].includes(p.moeda)&&Number.isFinite(p.valor)&&p.valor>0&&Number.isInteger(p.n)&&p.n>0)
    .map(({data,moeda,valor,n})=>({data,moeda,valor,n}));
}
function registrarMercado(serie,ativos,hoje,fx){
  for(const moeda of ["BRL","USD"]){
    const grupo=ativos.filter(a=>a.m===moeda&&a.q>0);
    if(!grupo.length||grupo.some(a=>a.cotPendente||!(a.cot>0)))continue;
    const ponto={moeda,data:hoje,n:grupo.length,valor:grupo.reduce((s,a)=>s+a.q*a.cot,0)};
    serie=serie.filter(p=>p.moeda!==moeda||p.data!==hoje).concat(ponto);
  }
  const abertas=ativos.filter(a=>a.q>0);
  if(abertas.length && !ativos.some(a=>a.pendenciaSaldo) &&
     abertas.every(a=>!a.cotPendente && a.cot>0 && (a.m==="BRL" || (a.m==="USD" && Number.isFinite(fx) && fx>0)))){
    const valor=abertas.reduce((s,a)=>s+a.q*a.cot*(a.m==="BRL"?1:fx),0);
    serie=serie.filter(p=>p.moeda!=="TOTAL"||p.data!==hoje).concat({data:hoje,moeda:"TOTAL",n:abertas.length,valor});
  }
  return serie;
}
