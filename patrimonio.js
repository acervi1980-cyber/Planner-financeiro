"use strict";
const Patrimonio=(()=>{
  const lse=a=>a.c==="ETF Internacional"&&/^(CSPX|CNDX|SEMI)(\.L)?$|^SMH\.L$/.test(a.t)?a.t.replace(/\.L$/,"")+".L":"";
  function grupo(a){
    if(a.c==="Reserva de valor")return "Reserva de valor · "+a.m;
    if(a.m==="BRL") return a.c==="Ação"?"Ações Brasil":a.c==="FII"?"FIIs":"Outros Brasil";
    return lse(a)?"Europa · ETFs irlandeses":a.c==="Stock"?"Stocks":a.c==="REIT"?"REITs":"Outros exterior";
  }
  function consolidar(lista,taxa){
    const grupos=new Map(),sem=[],antigas=[],semPM=[];
    let br=0,usd=0,exterior=false;
    for(const a of lista.filter(a=>a.q>0)){
      if(a.m==="USD")exterior=true;
      if(!(a.p>0))semPM.push(a.t);
      if(!(a.cot>0)){sem.push(a.t);continue}
      if(a.cotPendente)antigas.push(a.t);
      const valor=a.q*a.cot,nome=grupo(a);
      if(a.m==="USD")usd+=valor;else br+=valor;
      const g=grupos.get(nome)||{nome,moeda:a.m,valor:0};
      g.valor+=valor;grupos.set(nome,g);
    }
    const fx=Number.isFinite(taxa)&&taxa>0?taxa:null;
    const total=exterior&&!fx?null:br+usd*fx;
    return {br,usd,total,sem,antigas,semPM,grupos:[...grupos.values()].map(g=>{
      const convertido=g.moeda==="BRL"?g.valor:fx?g.valor*fx:null;
      return {...g,convertido,peso:total>0?convertido/total:null};
    }).sort((a,b)=>b.convertido-a.convertido)};
  }
  function saldo(a,dia){
    return (a.movimentacoes||[]).filter(m=>m.data&&m.data<=dia)
      .reduce((s,m)=>s+(m.tipo==="compra"?m.q:m.tipo==="venda"?-m.q:0),0)+
      (a.ajustes||[]).filter(e=>e.data<=dia).reduce((s,e)=>s+e.delta,0);
  }
  function ajuste(a,{data,tipo,antes,depois,bonus,modo,pm},hoje){
    if(!/^\d{4}-\d\d-\d\d$/.test(data)||data>hoje||new Date(data).toISOString().slice(0,10)!==data)throw Error("Informe uma data válida já ocorrida.");
    if((a.ajustes||[]).some(e=>e.data===data&&e.tipo===tipo))throw Error("Evento já registrado.");
    const anterior=saldo(a,new Date(Date.parse(data)-86400000).toISOString().slice(0,10));
    if(!(anterior>0))throw Error("Sem saldo na véspera. Confira o histórico.");
    if(tipo!=="Bonificação"&&!(antes>0&&depois>0))throw Error("Informe a proporção.");
    const delta=tipo==="Bonificação"?bonus:anterior*(depois/antes-1);
    if(!Number.isFinite(delta)||Math.abs(delta)<1e-9||(tipo==="Bonificação"&&delta<=0))throw Error("Confira a quantidade creditada.");
    if(a.m==="BRL"&&Math.abs(delta-Math.round(delta))>1e-7)throw Error("Há frações. Confira o crédito efetivo antes de ajustar.");
    const q=modo==="incluido"?a.q:a.q+delta;
    if(q<0||!(pm>=0&&Number.isFinite(pm)))throw Error("Confira o preço médio e o saldo.");
    const evento={tipo,data,delta:+delta.toFixed(8),qAnterior:a.q,pmAnterior:a.p,modo};
    return {...a,q:+q.toFixed(8),p:pm,ajustes:[...(a.ajustes||[]),evento]};
  }
  function meses(linhas,ano){
    const serie=Array.from({length:12},()=>({confirmado:0,pendente:0,previsto:0}));
    for(const l of linhas){
      if(l.data?.slice(0,4)!==ano)continue;
      const m=serie[Number(l.data.slice(5,7))-1];
      if(!m)continue;
      if(l.mov)m.confirmado+=Math.round(l.mov.preco*100)/100;
      else if(l.estado==="Previsto")m.previsto+=Math.round(l.estimado*100)/100;
      else if(l.estado==="A conferir")m.pendente+=Math.round(l.estimado*100)/100;
    }
    return serie;
  }
  function trimestres(serie){
    return Array.from({length:4},(_,i)=>serie.slice(3*i,3*i+3)
      .reduce((s,m)=>s+Math.round(m.confirmado*100),0)/100);
  }
  return {lse,grupo,consolidar,saldo,ajuste,meses,trimestres};
})();
if(typeof module!=="undefined") module.exports=Patrimonio;
