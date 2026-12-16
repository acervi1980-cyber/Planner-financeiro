import {readFileSync} from "node:fs";
import {strict as assert} from "node:assert";
import test from "node:test";
import Fiscal from "../fiscal.js";
import P from "../patrimonio.js";
const src=readFileSync(new URL("../app.js",import.meta.url),"utf8");
const fun=names=>names.split(" ").map(n=>{
  const pos=src.indexOf("function "+n+"(");
  assert(pos>=0,n);
  return src.slice(pos,src.indexOf("\n}",pos)+2);
}).join("\n");
const preparar=Function("Fiscal","window",fun("prepararCarteira normalizarAtivo normalizarMovimentacao criarId validarData numeroSeguro inferirMoeda migrarHistoricoInicial consolidarAtivosDuplicados unirProventos chaveProvento diaBrasil")+";return prepararCarteira")(Fiscal,{});
const a={t:"TEST3",c:"Ação",q:10,id:"1"};
const compra={tipo:"compra",q:10,preco:10,data:"2023-01-01"};
const venda={tipo:"venda",q:5,preco:90,data:"2023-01-02"};
test("PM ponderado após venda parcial, sem fabricar cotação",()=>{
 const [x]=preparar([{...a,movimentacoes:[venda,compra,{...compra,q:5,preco:20,data:"2023-01-03"}]}]);
 assert.equal(x.p,15);assert.equal(x.cot,0);
 assert.deepEqual(preparar([x]),[x]);
});
test("custo em formato brasileiro e câmbio USD",()=>{
 const [x]=preparar([{...a,c:"Stock",custoAquisicao:"1.234,50",cot:"150,01"}]);
 assert.equal(x.p,123.45);assert.ok(Math.abs(P.consolidar([x],5).total-7500.5)<1e-8);
});
test("histórico incompleto ou venda descoberta mantém PM pendente",()=>{
 for(const movimentacoes of [[venda],[{...compra,q:9}],[{...compra,data:""}],[{...compra,preco:0}]])
  assert.equal(preparar([{...a,movimentacoes}])[0].p,0);
});
test("mesmo ID idêntico conta uma vez, lotes distintos preservam lacuna",()=>{
 const [x]=preparar([a,a,{...a,id:"2",p:30}]);
 assert.equal(x.q,20);assert.equal(x.p,0);assert.equal(x.movimentacoes.length,1);
 assert.equal(preparar([x])[0].p,0);
});
test("rejeita ambiguidades antes da substituição",()=>{
 for(const registro of [{...a,p:5},{...a,id:"2",m:"EUR"},{...a,id:"2",q:"x"},{...a,id:"2",movimentacoes:[{tipo:"outro"}]}])
  assert.throws(()=>preparar([a,registro]));
 assert.throws(()=>preparar([]));
});
test("encerrada preserva operações sem integrar patrimônio",()=>{
 const [x]=preparar([{...a,q:0,movimentacoes:[compra,{...venda,q:10}]}]);
 assert.equal(x.movimentacoes.length,2);assert.deepEqual(P.consolidar([x],null).sem,[]);
});
test("trimestres excluem previsões e outros anos",()=>{
 const serie=P.meses([{data:"2025-03-30",mov:{preco:1.01}},{data:"2025-04-01",mov:{preco:2.02}},
 {data:"2025-12-02",estado:"Previsto",estimado:9},{data:"2024-01-01",mov:{preco:8}}],"2025");
 assert.deepEqual(P.trimestres(serie),[1.01,2.02,0,0]);
});
test("B3 descarta respostas de outro símbolo e posições encerradas",async()=>{
 const ativos=[a,{...a,t:"EX3",q:0}].map(x=>({...x,m:"BRL"}));
 const api=Function("ativos","buscarLoteBrapi",fun("ativosElegiveisBrapi candidatosTickerBrapi extrairPrecoBrapi numeroSeguro")+"\nasync "+fun("buscarCotacaoBrapiAtivo")+";return {ativosElegiveisBrapi,buscarCotacaoBrapiAtivo}")(ativos,async()=>[{symbol:"EX3",price:10}]);
 assert.equal(api.ativosElegiveisBrapi().length,1);
 assert.equal(await api.buscarCotacaoBrapiAtivo(a),null);
});
const rel=readFileSync(new URL("../relatorio.js",import.meta.url),"utf8");
const resumo=Function("Fiscal","Patrimonio",rel+";return resumoPeriodo")(Fiscal,P);
test("trimestre usa custo histórico, separa créditos e afasta saldos em revisão",()=>{
 const x={...a,m:"BRL",q:5,movimentacoes:[compra,venda,{tipo:"rendimento",data:"2023-01-03",preco:3}]};
 const r=resumo([x,{...x,pendenciaSaldo:5}],"2023-01-02","2023-03-31","BRL");
 assert.deepEqual(r,{entradas:0,saidas:450,creditos:3,recebimentos:1,custo:50,pendentes:0});
});
test("lista B3 rejeita preço inválido",async()=>{
 const lista=Function("fetch","async "+fun("listaB3")+";return listaB3")(async()=>Response.json({stocks:[{stock:"TEST3",close:5},{stock:"SEM3",close:null}]}));
 assert.deepEqual([...await lista()],[["TEST3",5]]);
});
const registrar=Function(rel+";return registrarMercado")();
test("valor de mercado diário sem repetir nem preencher lacunas",()=>{
 const ok={m:"BRL",q:5,cot:10},usd={m:"USD",q:10,cot:1,cotPendente:true};
 const dia="2026-01-01",p=registrar([], [ok,usd],dia);
 assert.deepEqual(registrar(p,[ok,usd],dia),[{moeda:"BRL",n:1,data:dia,valor:50}]);
 assert.deepEqual(registrar(p,[ok,{...ok,cot:0}],"2026-01-02"),p);
});
const conferir=Function("Patrimonio","normalizarAtivo",fun("diaBrasil validarData conferirPosicoes")+";return conferirPosicoes")(P,x=>({...x,id:"novo"}));
test("Conferência preserva operações e recusa saldos divergentes",()=>{
 const ativos=[{...a,p:0,movimentacoes:[compra]}];
 const dia="2024-01-01";
 const {copia}=conferir(ativos,"TEST3 10 11,40 12",dia);
 assert.equal(copia[0].p,11.4);
 assert.equal(copia[0].cotPendente,true);
 assert.equal(ativos[0].p,0);
 assert.deepEqual(copia[0].movimentacoes,[compra]);
 for(const l of ["TEST3 11 2","TEST3 10 3\nTEST3 10 3","TEST3 10 0","TEST3 10 NaN"])assert.throws(()=>conferir(ativos,l,dia));
});
test("Reserva fracionária não duplica quando a conferência se repete",()=>{
 const texto="RESERVA BRL TEST 0.12345678 100 200",dia="2024-01-01";
 const {copia}=conferir([],texto,dia);
 const novamente=conferir(copia,texto,dia).copia;
 assert.equal(novamente.length,1);
 assert.equal(P.grupo(novamente[0]),"Reserva de valor · BRL");
 assert.ok(Math.abs(P.consolidar(novamente,null).br-24.691356)<1e-8);
});
