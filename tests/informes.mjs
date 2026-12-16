import test from "node:test";
import assert from "node:assert/strict";
import ler from "../bastter-ir.js";
import Fiscal from "../fiscal.js";
const prefix="Bastter System - Imposto de Renda - ";
const docs=[
 [prefix+"Bens e Direitos Ações 2023 2024 QUANTIDADE: 2 - CNPJ: 33.592.510/0001-54 - CÓDIGO: TEST3 0,00 8,00 1 item TOTAL 0,00 8,00 GRUPO 07 Fundo de Investimento Imobiliário 2023 2024 Administrador: 33.592.510/0001-54 QUANTIDADE: 3 - CNPJ: 00.000.000/0001-91 - CÓDIGO: TEST11 0,00 9,00 1 item TOTAL 0,00 9,00"],
 [prefix+"Rendimentos RENDIMENTOS ISENTOS 2 itens TOTAL: 2,00 RENDIMENTOS ISENTOS 2 itens TOTAL: 2,00 RENDIMENTOS SUJEITOS 2 itens TOTAL: 3,00 CRÉDITOS EM TRÂNSITO 2 itens TOTAL: 4,00"],
 [prefix+"Exterior Prejuízo do ano anterior: -2,00 Exemplo (Stock) AF 1,00 0,15 0,30 0,00 -2,00 Prejuízo a compensar: -2,00"]
];
test("Não duplica rodapés, separa trânsito e usa CNPJ do fundo",()=>{
 const r=ler(docs,Fiscal);
 assert.equal(r.cadastros[1].id,"00.000.000/0001-91");
 assert.equal(r.secoes[0][2][0][3],4);
 assert.deepEqual(r.secoes[2][2].map(l=>l[2]),[2,3,4]);
 assert.equal(r.secoes[3][2][0][5],-2);
});
test("Recusa PDF faltante, repetido ou balanço inconsistente",()=>{
 assert.throws(()=>ler(docs.slice(1),Fiscal));
 assert.throws(()=>ler([...docs,docs[0]],Fiscal));
 assert.throws(()=>ler([[docs[0][0].replace("8,00","7,00")],...docs.slice(1)],Fiscal));
});
