import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {handler} from "../netlify/functions/mercado.mjs";
const src=f=>readFileSync(new URL("../"+f,import.meta.url),"utf8");
const {dadosCliente,paginaCliente,registrarMercado,serieValida}=Function(src("cliente.js")+src("relatorio.js")+";return {dadosCliente,paginaCliente,registrarMercado,serieValida}")();
const dia="2026-06-30";
const cred=(data,preco,natureza)=>({tipo:"rendimento",data,preco,natureza});
const a={t:"PRIVADO",c:"FII",m:"BRL",q:2,p:98765,cot:12,corretora:"CORRETORA-SECRETA",dividendosImportados:[{label:"RENDIMENTO",rate:900,id:"evento"}],movimentacoes:[
  cred("2026-04-01",10,"DIVIDENDO"),cred("2026-05-08",1.25,"JCP"),
  {...cred("2026-06-20",5),proventoId:"evento"},cred("2026-07-01",500,"JCP"),
  {tipo:"compra",q:100,preco:600,data:dia},cred("2026-03-31",20)]};
const usd={...a,m:"USD",cot:2,movimentacoes:[cred(dia,7)]};
const serie=registrarMercado([], [a,usd],dia,5);
const d=dadosCliente([a,usd],serie,"2026-2",dia,e=>e.id);
test("Somente créditos registrados, por natureza, moeda e período",()=>{
 assert.deepEqual(d.valores.BRL.tipos,[10,1.25,5,0]);
 assert.equal(d.valores.BRL.total,16.25);
 assert.equal(d.valores.USD.total,7);
 assert.equal(d.valores.BRL.linhas.at(-4).renda,20);
 assert.equal(d.valores.BRL.linhas.at(-5).renda,null);
 assert.equal(d.global[0].valor,44);
});
test("Documento do cliente contém somente agregados e não incorpora a gestão",()=>{
 const html=paginaCliente(d);
 assert.doesNotMatch(html,/PRIVADO|CORRETORA-SECRETA|98765|lucro|prejuízo|rentabilidade individual|custo|<script|localStorage|href=/i);
 assert.match(html,/16,25/);
});
test("Sem câmbio ou preço recente não gera patrimônio global e não inventa créditos",()=>{
 for(const pontos of [registrarMercado([], [a,usd],dia),registrarMercado([], [a,{...usd,cotPendente:true}],dia,5)])
 assert.equal(pontos.some(p=>p.moeda==="TOTAL"),false);
 assert.deepEqual(serieValida(serie),serie);
 assert.equal(dadosCliente([],[],"2026-2",dia,e=>e.id).valores.BRL.total,null);
});
test("Reserva em reais entra uma única vez na série consolidada",()=>{
 const pontos=registrarMercado([], [{m:"BRL",q:0.125,cot:800,c:"Reserva de valor"}],dia,5);
 assert.equal(pontos.find(p=>p.moeda==="TOTAL").valor,100);
 assert.ok(!pontos.some(p=>p.moeda==="USD"));
});
test("BTC exige preço positivo e recente e rejeita moeda divergente",async t=>{
 const consultar=()=>handler({httpMethod:"GET",queryStringParameters:{tipo:"btc",symbol:"BTC-BRL"}});
 let hora=Date.now()/1000, moeda="USD";
 t.mock.method(globalThis,"fetch",async url=>Response.json(url.includes("coingecko")?
 {bitcoin:{brl:100,last_updated_at:hora}}:{chart:{result:[{meta:{symbol:"BTC-BRL",currency:moeda,regularMarketTime:Date.now()/1000,regularMarketPrice:99}}]}}));
 assert.equal(JSON.parse((await consultar()).body).valor,100);
 hora-=7200;
 assert.equal((await consultar()).statusCode,502);
 moeda="BRL";
 assert.equal(JSON.parse((await consultar()).body).valor,99);
});

import Fiscal from "../fiscal.js";
test("Posição atual respeita cadastro e não retroage o PM",()=>{
  const atual=Fiscal.posicoesContador([a],dia,dia);
  assert.deepEqual(atual.linhas[0].slice(4),[2,98765,197530]);
  assert.equal(Fiscal.posicoesContador([a],"2025-12-31",dia).linhas.length,0);
  assert.equal(Fiscal.formatarCNPJ("33592510000154"),"33.592.510/0001-54");
  assert.ok(!Fiscal.formatarCNPJ("33592510000155"));
});
const app=src("app.js");
const {prepararCreditos,totaisCreditos}=Function("Patrimonio","validarData","unirProventos","criarId",app.slice(app.indexOf("function totaisCreditos"),app.indexOf("\n}",app.indexOf("function prepararCreditos"))+2)+";return {prepararCreditos,totaisCreditos}")({lse:()=>""},()=>true,()=>[],()=>1);
test("Previsão não é crédito e importação repetida não duplica",()=>{
  const evento={data:dia,estado:"Previsto",estimado:20};
  assert.equal(totaisCreditos([evento],"",dia).recebido,null);
  const linha="30/06/2026 PRIVADO FII 15,99";
  const r=prepararCreditos([{...a,dividendosImportados:[]}],linha,dia);
  assert.equal(totaisCreditos([evento,{data:dia,mov:r.copia[0].movimentacoes.at(-1)}],"",dia).recebido,15.99);
  assert.throws(()=>prepararCreditos(r.copia,linha,dia),/duplicatas/);
  assert.throws(()=>prepararCreditos(r.copia,linha,"2026-06-29"),/data/);
});

import lerReferencia from "../referencia.js";
test("Referência anual conserva diferenças e não soma previsões",()=>{
 const r=lerReferencia("2025 12,01 "+"1 ".repeat(12)+"9 4");
 assert.equal(r.soma,1200);
 assert.equal(r.diferenca,1);
 assert.equal(r.pagos,900);
 assert.equal(r.pendentes,400);
 assert.throws(()=>lerReferencia("2025 12,01 9 4"));
});
test("Extrato conserva IR e valida líquido",()=>{
 const lista=[{...a,dividendosImportados:[]}];
 const resultado=prepararCreditos(lista,"30/06/2026 PRIVADO JCP 8 10 2",dia);
 const m=resultado.copia[0].movimentacoes.at(-1);
 assert.deepEqual([m.preco,m.bruto,m.imposto],[8,10,2]);
 assert.throws(()=>prepararCreditos(lista,"30/06/2026 PRIVADO JCP 8 10 3",dia));
});
test("Recusa da fonte nacional mantém sugestões separadas e consulta o exterior",async()=>{
 const lista=[{t:"TEST3",m:"BRL"},{t:"TEST4",m:"BRL"},{t:"TEST",m:"USD"}].map(a=>({...a,q:1,c:"Ação"}));
 const chamadas=[];
 const fonte={distribuicoes:[{ex:dia,valor:1}],eventos:[{data:dia,antes:1,depois:2}]};
 const simular=Function("ativos","sincronizarAtivo","mercadoWM",`
 const btnAtualizarDividendos={},dividendsStatus={classList:{add(){},remove(){}}},dividendsStatusTitle={},dividendsStatusText={};
 const elegivelB3=a=>a.m==="BRL",atualizar=()=>{},validarData=Boolean;
 ${app.slice(app.indexOf("async function atualizarDividendosAutomaticos"),app.indexOf("function rotuloTipoMovimentacao"))}
 ${app.slice(app.indexOf("function guardarEventosFonte"))}
 return atualizarDividendosAutomaticos;`)(lista,async a=>{
 chamadas.push(a.t);
 if(a.m==="BRL")throw Object.assign(Error("403"),{status:403});
 return 0;
 },async()=>fonte);
 await simular();await simular();
 assert.deepEqual(chamadas,["TEST3","TEST","TEST3","TEST"]);
 for(const a of lista.slice(0,2)){
   assert.equal(a.eventosFonte.length,2);
   assert.equal(a.movimentacoes,undefined);
 }
});
