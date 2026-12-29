"use strict";
// Somente agregados numéricos saem da área de gestão. Sem tickers ou campos livres.
function dadosCliente(lista,serie,periodo,hoje,chave){
  if(!/^\d{4}-[1-4]$/.test(periodo))throw Error("Trimestre inválido");
  const [ano,tri]=periodo.split("-").map(Number);
  const inicio=ano+"-"+String(3*tri-2).padStart(2,"0")+"-01";
  const fim=[hoje,new Date(Date.UTC(ano,3*tri,0)).toISOString().slice(0,10)].sort()[0];
  const meses=Array.from({length:12},(_,i)=>new Date(Date.UTC(ano,3*tri-12+i,1)).toISOString().slice(0,7))
    .filter(m=>m<=fim.slice(0,7));
  const valores={};
  for(const moeda of ["BRL","USD"]){
    const pontos=serie.filter(p=>p.moeda===moeda&&p.data<=fim).sort((a,b)=>a.data.localeCompare(b.data));
    const saldo=new Map(pontos.map(p=>[p.data.slice(0,7),p]));
    const anual=new Map(pontos.map(p=>[p.data.slice(0,4),p]));
    const renda=new Map(),tipos=[0,0,0,0];
    let qtd=0;
    for(const a of lista.filter(a=>a.m===moeda)){
      const nomes=new Map((a.dividendosImportados||[]).map(e=>[chave(e),e.label]));
      for(const m of a.movimentacoes||[]){
        if(m.tipo!=="rendimento"||!(m.preco>0)||!m.data||m.data>fim)continue;
        const mes=m.data.slice(0,7),centavos=Math.round(m.preco*100);
        renda.set(mes,(renda.get(mes)||0)+centavos);
        if(m.data<inicio)continue;
        const nome=String(nomes.get(m.proventoId)||m.natureza||"").toUpperCase();
        const idx=/^DIVIDEND/.test(nome)?0:/JCP|JUROS SOBRE/.test(nome)?1:
          (nome==="RENDIMENTO FII"||a.c==="FII"&&nome==="RENDIMENTO")?2:3;
        tipos[idx]+=centavos;
        qtd++;
      }
    }
    const linhas=meses.map(m=>({mes:m,data:saldo.get(m)?.data,valor:saldo.get(m)?.valor,
      renda:renda.has(m)?renda.get(m)/100:null}));
    valores[moeda]={linhas,tipos:tipos.map(c=>c/100),total:qtd?tipos.reduce((s,c)=>s+c,0)/100:null,
      anos:tri===4?[...anual.values()].map(p=>({data:p.data,valor:p.valor})):[]};
  }
  const global=serie.filter(p=>p.moeda==="TOTAL"&&p.data<=fim).sort((a,b)=>a.data.localeCompare(b.data));
  const porMes=new Map(global.map(p=>[p.data.slice(0,7),p]));
  return {ano,tri,inicio,fim,valores,global:meses.map(m=>porMes.get(m)).filter(Boolean).map(p=>({data:p.data,valor:p.valor}))};
}

function paginaCliente(d){
  const fmt=(v,m="BRL")=>v==null?"—":v.toLocaleString("pt-BR",{style:"currency",currency:m});
  const data=s=>s.split("-").reverse().join("/");
  const nomes=["Dividendos","JCP","Rendimentos de FIIs","Outros / sem classificação"];
  const barras=(lista,m)=>{const max=Math.max(1,...lista.map(p=>p.valor));
    return lista.map(p=>`<div class="linha"><span>${data(p.data)}</span><div><i style="width:${100*p.valor/max}%"></i></div><b>${fmt(p.valor,m)}</b></div>`).join("")};
  const fim=d.global.at(-1);
  return `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Cervi Capital · ${d.tri}T${d.ano} · Patrimônio e proventos</title>
  <style>
  @page{size:A4;margin:14mm}*{box-sizing:border-box;print-color-adjust:exact}
  body{max-width:850px;margin:auto;padding:22px;color:#153c37;font:14px/1.45 system-ui;font-variant-numeric:tabular-nums}
  header{border-bottom:3px solid #c49c53;padding:0 0 12px;font-weight:bold;letter-spacing:2px}
  button{float:right;background:#12624f;color:white;border:none;padding:9px 14px;border-radius:8px}
  h1{font-size:25px;margin:18px 0 0}h2{font-size:17px;margin:22px 0 8px}p,small{color:#466660}
  .valor{background:#e4f5ef;border-radius:12px;padding:14px;margin:14px 0}strong{display:block;font-size:24px}
  .linha{display:grid;grid-template-columns:84px 1fr auto;gap:12px;align-items:center;padding:5px 0}
  i{display:block;background:#20896e;height:9px;border-radius:4px}
  article{break-inside:avoid}.classes{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:12px}
  .classes span{flex:1;min-width:110px}.classes b{display:block}
  table{border-collapse:collapse;width:100%;font-size:13px}td,th{text-align:right;border-bottom:1px solid #d9e5e3;padding:6px 2px}th:first-child,td:first-child{text-align:left}
  tr.periodo{background:#edf8f5}td i{margin:3px 0 0 auto;background:#bc8a31;height:5px}
  @media print{button{display:none}body{padding:0;font-size:10pt}article{break-before:page}table{font-size:10pt}}
  @media(max-width:500px){body{padding:12px}td,th{font-size:11px}.linha{font-size:12px}}
  </style>
  <header><button id="salvar">Imprimir / Salvar PDF</button>CERVI CAPITAL<br><small style="font-weight:500;letter-spacing:0">Planejamento Financeiro e Patrimonial</small></header>
  <h1>Patrimônio e proventos</h1><p>${d.tri}º trimestre de ${d.ano} · ${data(d.inicio)} a ${data(d.fim)}</p>
  ${fim&&fim.data>=d.inicio?`<div class="valor">Patrimônio consolidado em ${data(fim.data)}<strong>${fmt(fim.valor)}</strong></div>`:
    "<p>Sem observação consolidada completa neste período. Consulte as séries por moeda.</p>"}
  <h2>Proventos recebidos no trimestre</h2>
  ${["BRL","USD"].map(m=>`<div class="valor">${m==="BRL"?"Em reais":"Em dólares"}<strong>${d.valores[m].total==null?"Sem registros":fmt(d.valores[m].total,m)}</strong></div>`).join("")}
  <h2>Evolução do patrimônio em reais</h2>${barras(d.global,"BRL")||"Sem histórico consolidado disponível."}
  <p>Última observação disponível de cada mês, com a conversão cambial registrada na consulta. Aportes, retiradas, preços e câmbio podem alterar o saldo. A evolução do patrimônio não mede isoladamente a rentabilidade.</p>
  <p>Os proventos incluem apenas créditos lançados ou confirmados. Um mês sem registro pode ter pagamentos ainda não conciliados.</p>
  ${["BRL","USD"].map(m=>{
    const r=d.valores[m],max=Math.max(1,...r.linhas.map(l=>l.renda||0));
    if(!r.anos.length&&!r.linhas.some(l=>l.valor||l.renda!=null))return "";
    return `<article><header>CERVI CAPITAL · ${d.tri}T${d.ano} · ${m}</header>
    <h2>Créditos do trimestre em ${m==="BRL"?"reais":"dólares"}</h2>
    <div class="classes">${r.tipos.map((v,i)=>`<span>${nomes[i]}<b>${v?fmt(v,m):"—"}</b></span>`).join("")}</div>
    <h2>Histórico mensal</h2><table><thead><tr><th>Mês</th><th>Consulta</th><th>Patrimônio</th><th>Proventos</th></tr></thead><tbody>
    ${r.linhas.map(l=>`<tr class="${l.mes>=d.inicio.slice(0,7)?"periodo":""}"><td>${data(l.mes)}</td><td>${l.data?data(l.data):"—"}</td><td>${fmt(l.valor,m)}</td><td>${fmt(l.renda,m)}${l.renda?`<i style="width:${100*l.renda/max}%"></i>`:""}</td></tr>`).join("")}
    </tbody></table><p>O trimestre selecionado está destacado. Traços indicam ausência de registro. Valores em moeda original.</p>
    ${r.anos.length?"<h2>Última observação de cada ano</h2>"+barras(r.anos,m):""}</article>`;
  }).join("")}</html>`;
}
function abrirCliente(){
  const rel=dadosCliente(ativos,serieMercado,document.getElementById("periodoTri").value,diaBrasil(),chaveProvento);
  const janela=window.open("","_blank");
  if(!janela)return window.alert("Permita abrir uma nova aba para visualizar o relatório.");
  janela.opener=null;
  janela.document.open();
  janela.document.write(paginaCliente(rel));
  janela.document.close();
  janela.document.getElementById("salvar").onclick=()=>janela.print();
}
