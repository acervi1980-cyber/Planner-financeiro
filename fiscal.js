"use strict";
const LivroPatrimonio = typeof module!=="undefined" ? require("./patrimonio.js") : Patrimonio;
// Livro auxiliar. Nunca altera o cadastro nem atribui tratamento tributário.
const Fiscal = (() => {
  const eps = 1e-7;
  const arred = n => Number(n.toFixed(8));
  const chave = a => a.m + "|" + a.t.trim().toUpperCase();
  const dataValida = d => /^\d{4}-\d\d-\d\d$/.test(d) &&
    Number.isFinite(Date.parse(d)) && new Date(d).toISOString().startsWith(d);

  function revisar(ativos, hoje) {
    const contagem = new Map();
    for (const a of ativos) contagem.set(chave(a),(contagem.get(chave(a)) || 0)+1);
    return ativos.map(a => {
      const motivos = [];
      const ops = a.movimentacoes || [];
      const historico = arred(LivroPatrimonio.saldo(a,hoje));
      if (contagem.get(chave(a))>1) motivos.push("Cadastro repetido na mesma moeda");
      if (a.saldoAntesEncerramento && !a.q) motivos.push("Venda integral confirmada, data e valor pendentes");
      else if (Math.abs(historico-a.q)>eps) motivos.push("Quantidade divergente");
      if (a.q>0 && !(a.p>0)) motivos.push("Sem preço médio");
      if (ops.some(o=>!dataValida(o.data))) motivos.push("Operação sem data válida");
      if (ops.some(o=>o.observacao?.startsWith("Posição inicial migrada"))) motivos.push("Saldo inicial migrado");
      return {a,historico,motivos};
    });
  }

  function posicao(a, fim) {
    const ops = (a.movimentacoes||[]).filter(o=>o.tipo!=="rendimento" && o.data<=fim);
    const eventos = (a.ajustes||[]).filter(e=>e.data<=fim);
    let q=0, custo=0, valido=true;
    const lista = [...ops,...eventos].sort((x,y)=>x.data.localeCompare(y.data));
    for (const o of lista) {
      if (o.tipo==="compra") {
        if (!(o.preco>0)) valido=false;
        custo+=o.q*o.preco;
        q+=o.q;
      } else if(o.tipo==="venda") {
        if (o.q>q+eps) valido=false;
        custo=q>eps ? custo*(q-o.q)/q : 0;
        q-=o.q;
      } else {
        if (o.tipo==="Bonificação" || ops.some(m=>m.data===o.data)) valido=false;
        q+=o.delta;
      }
      if(Math.abs(q)<eps){q=0;custo=0}
    }
    return {q:arred(q),custo:valido?custo:null};
  }

  function anual(ativos,ano,hoje,identificar) {
    const inicio=ano+"-01-01",fim=[hoje,ano+"-12-31"].sort()[0];
    const anterior=(ano-1)+"-12-31";
    const posicoes=[], operacoes=[], creditos=[], pendencias=[];
    for (const {a,motivos,historico} of revisar(ativos,hoje)) {
      const eventos = new Map((a.dividendosImportados||[]).map(e=>[identificar(e),e.label]));
      const problemas = [...motivos];
      let houve=false;
      for(const m of a.movimentacoes||[]) {
        if(!dataValida(m.data)||m.data<inicio||m.data>fim) continue;
        houve=true;
        const base=[m.data,a.t,a.m,m.corretora||a.corretora||"Não informada"];
        if(m.tipo==="rendimento") {
          creditos.push([...base,eventos.get(m.proventoId)||m.natureza||"A classificar",m.preco,m.bruto??"—",m.imposto??"—",a.idFiscal||"—"]);
        } else if(!m.observacao?.startsWith("Posição inicial migrada")) {
          operacoes.push([...base,m.tipo,m.q,m.preco,arred(m.q*m.preco)]);
        }
      }
      const ini=posicao(a,anterior),final=posicao(a,fim);
      const atual=posicao(a,hoje);
      if(ini.custo===null||final.custo===null) problemas.push("Revisar custo histórico");
      if(a.q>0&&a.p>0&&atual.custo!==null&&Math.abs(atual.custo-a.q*a.p)>0.01+a.q*0.005)
        problemas.push("Custo reconstruído difere do cadastro");
      if(problemas.length) pendencias.push([a.t,a.m,a.q,historico,arred(a.q-historico),problemas.join(" · ")]);
      if(!houve&&!ini.q&&!final.q&&!problemas.length) continue;
      const exibir = p=>problemas.length ? ["Revisar","Revisar"] : [p.q,arred(p.custo)];
      posicoes.push([a.t,a.c,a.m,...exibir(ini),...exibir(final),problemas.length?"Revisar":"Conferir com informe",a.idFiscal||"Não informado"]);
    }
    const totais=new Map();
    for(const [,t,m,,tipo,valor] of creditos){
      const k=JSON.stringify([t,m,tipo]);
      const linha=totais.get(k)||[t,m,tipo,0,0];
      linha[3]++;
      linha[4]=arred(linha[4]+valor);
      totais.set(k,linha);
    }
    const ordem=(x,y)=>x[0].localeCompare(y[0]);
    return {fim,anterior,posicoes,totais:[...totais.values()].sort(ordem),operacoes:operacoes.sort(ordem),creditos:creditos.sort(ordem),pendencias};
  }

  function csv(linhas) {
    return "\uFEFF"+linhas.map(l=>l.map(v=>{
      let s=typeof v==="number"?String(v).replace(".",","):String(v??"");
      if(typeof v!=="number" && /^\s*[=+@-]/.test(s)) s="'"+s;
      return '"'+s.replaceAll('"','""')+'"';
    }).join(";")).join("\r\n");
  }
  function formatarCNPJ(v){
    const d=String(v||"").replace(/[.\/-]/g,"");
    if(!/^\d{14}$/.test(d)||/^(\d)\1+$/.test(d))return "";
    for(const n of [12,13]){
      let s=0;
      for(let i=0;i<n;i++)s+=Number(d[i])*((n-1-i)%8+2);
      if((11-s%11)%11%10!==Number(d[n]))return "";
    }
    return d.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/,"$1.$2.$3/$4-$5");
  }
  function posicoesContador(lista,fim,hoje){
    const atual=fim===hoje,linhas=[];
    let incompletas=0,semId=0;
    for(const {a,motivos} of revisar(lista,hoje)){
      const pos=atual?{q:a.q,custo:a.p>0?a.q*a.p:null}:posicao(a,fim);
      if(!atual&&motivos.length){
        if(a.movimentacoes?.some(m=>!m.data||m.data<=fim)||!a.movimentacoes?.length)incompletas++;
        continue;
      }
      if(pos.q===0)continue;
      if(pos.q<0||pos.custo===null){incompletas++;continue}
      const nacional=a.m==="BRL"&&["Ação","FII","ETF Brasil"].includes(a.c);
      const id=nacional?formatarCNPJ(a.idFiscal):a.idFiscal;
      if(nacional&&!id)semId++;
      linhas.push([a.tickerMercado||a.t,a.c,id||(nacional?"Não informado":"—"),a.m,pos.q,arred(pos.custo/pos.q),Math.round((pos.custo+1e-9)*100)/100]);
    }
    linhas.sort((a,b)=>a[1].localeCompare(b[1])||a[0].localeCompare(b[0]));
    return {linhas,incompletas,semId};
  }
  return {revisar,anual,csv,posicao,formatarCNPJ,posicoesContador};
})();
if(typeof module!=="undefined") module.exports=Fiscal;
