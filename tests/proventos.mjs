import {readFileSync} from "node:fs";
import {strict as assert} from "node:assert";
import {handler} from "../netlify/functions/dadosb3-dividends.mjs";
const src=readFileSync(new URL("../app.js",import.meta.url),"utf8");
const fun=names=>names.split(" ").map(n=>{
  const pos=src.indexOf("function "+n+"(");
  assert(pos>=0,n);
  return src.slice(src.lastIndexOf("\n",pos),src.indexOf("\n}",pos)+2);
}).join("\n");
const ativos=[];
const {indicadores12:calc,linhasDividendos:linhas,conciliar,sincronizarAtivo:sync,normalizarAtivo:normalizar,calcularTotais,obterDadosRendaPassiva}=Function("ativos","window",fun("formatarData diaBrasil elegivelB3 indicadores12 chaveProvento unirProventos quantidadeNaData linhasDividendos conciliar criarId normalizarMovimentacao normalizarAtivo validarData numeroSeguro calcularTotais obterDadosRendaPassiva sincronizarAtivo buscarDividendosDadosB3")+
'\nconst consultasProvento=new Map(),DADOSB3_DIVIDENDS_PROXY_URL="/dados";return {indicadores12,linhasDividendos,conciliar,sincronizarAtivo,normalizarAtivo,calcularTotais,obterDadosRendaPassiva}')(ativos,{});
const hoje="2026-12-14";
const a=normalizar({id:"teste",t:"CPFE3",c:"Ação",m:"BRL",cot:40,p:32,q:60,movimentacoes:[
 {tipo:"compra",data:"2025-12-01",q:100,preco:32},{tipo:"venda",data:"2026-10-02",q:40,preco:40}
]});
ativos.push(a);
assert.equal(calc(a).dy,null);
const event={tipo:"DIVIDENDO",data_com:"2026-09-01",data_pagamento:"2026-11-01",valor:3.2};
const dados={dividend_yield_12m:{proventos_12m:3.2},proventos:[event,event,{...event,data_pagamento:"2027-01-01",valor:2}]};
let chamadas=0;
process.env.DADOSB3_API_KEY="teste-local";
globalThis.fetch=async url=>{
 if(url.startsWith("https://"))return Response.json(url.includes("/fiis/")?{dy_12m:{rendimento_12m:1.12},proventos_recentes:[event]}:dados);
 chamadas++;
 const result=await handler({httpMethod:"GET",queryStringParameters:Object.fromEntries(new URL(url,"https://local").searchParams)});
 return new Response(result.body,{status:result.statusCode});
};
await Promise.all([sync(a),sync(a)]);
assert.equal(chamadas,1);
assert.equal(calc(a).dy,8);
assert.equal(calc(a).yoc,10);
assert.equal(calcularTotais().BRL.dyMedio,8);
assert.equal(obterDadosRendaPassiva().BRL.yoc,10);
assert.equal(calc({...a,cot:50}).dy,6.4);
assert.equal(calc({...a,cot:0}).dy,null);
assert.equal(calc({...a,cot:0}).yoc,10);
assert.equal(calc({...a,p:0}).yoc,null);
const [futuro,pendente]=linhas(ativos,hoje);
assert.equal(futuro.estado,"Previsto");
assert.throws(()=>conciliar(futuro,12,"",hoje));
assert.equal(pendente.estimado,320);
assert.equal(pendente.qtd,100);
a.movimentacoes=conciliar(pendente,310,"",hoje);
assert.throws(()=>conciliar(pendente,310,"",hoje));
await sync(a);
const salvo=normalizar(JSON.parse(JSON.stringify(a)));
assert.equal(linhas([salvo],hoje).length,2);
assert.equal(linhas([salvo],hoje)[1].mov.preco,310);
assert.equal(calc(salvo).dy,8);
a.movimentacoes[2].proventoId="";
assert.throws(()=>conciliar(pendente,310,"",hoje));
a.movimentacoes=conciliar(pendente,0,a.movimentacoes[2].id,hoje);
assert.equal(a.movimentacoes.length,3);
const fii={...a,t:"TEST11",c:"FII",dividendosImportados:[]};
ativos.push(fii);
await sync(fii);
assert.equal(calc(fii).unitario,1.12);
assert.equal(calc({...a,baseProventos:null},hoje).dy,8);
assert.equal(calc({...a,baseProventos:null,dividendosImportados:[],dy:5},hoje).dy,5);
dados.proventos=[];
await sync(a);
assert.equal(a.dividendosImportados.length,2);
delete dados.proventos;
await assert.rejects(sync(a));
assert.equal(a.dividendosImportados.length,2);
console.log("OK: indicadores, posição, sincronização, confirmação, vínculo, persistência e falhas da API.");

{
  const tabelaRendaAtivos = {}, rendaVazia = {};
  const lista = [null,0,2,2].map((valor,i)=>({
    t:"TEST"+i,c:"Teste",m:"BRL",q:10,cot:20,p:i===3?0:10,valor
  }));
  lista.push({...lista[0],t:"ZERADO",q:0});
  Function("ativos","tabelaRendaAtivos","rendaVazia",fun("renderizarTabelaRendaAtivos")+`
    const escaparHtml=String,formatarMoeda=String,formatarPercentual=v=>v+"%";
    const indicadores12=a=>({unitario:a.valor,dy:a.valor===null?null:a.valor*5,yoc:a.p&&a.valor!==null?a.valor*10:null});
    renderizarTabelaRendaAtivos();
  `)(lista,tabelaRendaAtivos,rendaVazia);
  const html=tabelaRendaAtivos.innerHTML;
  assert.equal(html.split("<tr>").length-1,4);
  for(const termo of ["Sem dados de proventos","Sem distribuição","Pendente","20%","0%"])assert(html.includes(termo));
  assert(!html.includes("ZERADO"));
}
