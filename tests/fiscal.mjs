import assert from "node:assert/strict";
import Fiscal from "../fiscal.js";
const compra={data:"2024-12-20",q:10,preco:10,tipo:"compra"};
const credito={tipo:"rendimento",data:"2025-03-02",preco:5,proventoId:"x"};
const a={t:"TEST",c:"Stock",m:"USD",p:5,q:15,ajustes:[{tipo:"Desdobramento",data:"2025-01-02",delta:10}],
  movimentacoes:[compra,{tipo:"venda",data:"2025-02-02",q:5,preco:25},credito],
  dividendosImportados:[{id:"x",label:"Dividendos"},{id:"y",label:"JCP"}]};
const antes=JSON.stringify(a);
const rel=(lista,hoje="2026-01-01")=>Fiscal.anual(lista,2025,hoje,e=>e.id);
const r=rel([a]);
assert.deepEqual(r.posicoes[0].slice(3,7),[10,100,15,75]);
assert.equal(r.operacoes[0][7],125);
assert.equal(r.creditos.length,1);
assert.deepEqual(r.totais,[["TEST","USD","Dividendos",1,5]]);
assert.equal(rel([a],"2025-03-01").creditos.length,0);
assert.equal(rel([{...a,q:16}]).posicoes[0][6],"Revisar");
assert.equal(rel([{...a,p:0}]).pendencias.length,1);
assert.equal(rel([a,a]).pendencias.length,2);
assert.equal(rel([{...a,ajustes:[{...a.ajustes[0],tipo:"Bonificação"}]}]).pendencias.length,1);
assert.equal(rel([{...a,movimentacoes:[...a.movimentacoes,{...credito,data:""}]}]).pendencias.length,1);
assert.equal(rel([a,{...a,m:"BRL"}]).totais.length,2);
assert(Fiscal.csv([["=2+2",2.5]]).includes("'=2+2"));
assert.equal(JSON.stringify(a),antes);
console.log("OK: cortes anuais, custo, moedas, créditos, divergências e CSV.");
