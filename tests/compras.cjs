const assert=require('node:assert/strict');
const fs=require('node:fs'), vm=require('node:vm');
const source=fs.readFileSync(require('node:path').join(__dirname,'..','app.js'),'utf8');
const part=(start,end)=>source.slice(source.indexOf(start),source.indexOf(end,source.indexOf(start)));
class El {
 constructor(){this.value='';this.textContent='';this.hidden=false;this.children=[];this.listeners={};this.dataset={};}
 addEventListener(name,fn){this.listeners[name]=fn}
 replaceChildren(){this.children=[]}
 append(...children){this.children.push(...children)}
 focus(){}
 reset(){}
 showModal(){this.open=true}
 close(){this.open=false}
 querySelector(){return this.button ||= new El()}
 querySelectorAll(){return this.children}
}
const els=new Map();
const ctx=vm.createContext({console,Intl,Date,Set,document:{getElementById(id){if(!els.has(id))els.set(id,new El());return els.get(id)},createElement(){return new El()}},window:{},assert});
vm.runInContext(`
const ticker=document.getElementById('tic'), categoria=document.getElementById('cat'), moeda=document.getElementById('moeda'), quantidade=document.getElementById('qtd'), precoMedio=document.getElementById('pm'), dataCompra=document.getElementById('date'), formAtivo=document.getElementById('formAtivo'), tituloModal=new El(), subtituloModal=new El(), labelPrecoMedio=new El(),hintPrecoMedio=new El(), modal=new El();
const formMovimentacao=new El(),movTipo=new El(),movData=new El(),movAtivo=new El(),movCorretora=new El(),movQuantidade=new El(),movPreco=new El(),movObservacao=new El(),modalMovimentacao=new El();
let ativoEmEdicaoId=null, ativoNoDrawerId='weg', ativoParaExcluirId=null, openedDrawer='', toast='', updated=0;
let ativos=[{id:'weg',t:'WEGE3',tickerMercado:'WEGE3',c:'Ação',m:'BRL',q:10,p:30,corretora:'XP',movimentacoes:[{id:'init',tipo:'compra',data:'2026-10-10',q:10,preco:30}]},{id:'closed',t:'ZZZZ11',tickerMercado:'ZZZZ11',c:'FII',m:'BRL',q:0,p:10,movimentacoes:[]}];
function preencherSelectMovimentacoes(id){movAtivo.value=id||ativos[0].id}
function atualizarCamposMovimentacao(){}
function abrirDrawerAtivo(id){openedDrawer=id}
function fecharDrawerAtivo(){ativoNoDrawerId=null}
function mostrarToast(msg){toast=msg}
function atualizar(){updated++}
function criarId(){return 'test-'+updated}
function numeroSeguro(x){return Number(x)||0}
function validarData(x){return x}
function rotuloTipoMovimentacao(x){return x}
`.replace('const ticker=', 'const El=globalThis.El; const ticker='),Object.assign(ctx,{El}));
vm.runInContext(part('function diaBrasil()','function chaveProvento('),ctx);
vm.runInContext(part('const catalogoAtivos =','function solicitarExclusao('),ctx);
vm.runInContext(part('function abrirModalMovimentacao(','function excluirMovimentacao('),ctx);
vm.runInContext(part('document.getElementById("btnDrawerComprar").addEventListener','btnDrawerMovimentacao.addEventListener'),ctx);
vm.runInContext(part('formMovimentacao.addEventListener("submit"','formAtivo.addEventListener("submit"'),ctx);
vm.runInContext(`
assert.equal(buscarSugestoesAtivo('we')[0].id,'weg');
assert.equal(buscarSugestoesAtivo('zzzz')[0].id,'closed');
assert.equal(buscarSugestoesAtivo('Apple')[0].t,'AAPL');
assert.equal(buscarSugestoesAtivo('Realty Income')[0].c,'REIT');
assert.equal(buscarSugestoesAtivo('BOVA')[0].c,'ETF Brasil');
assert.equal(buscarSugestoesAtivo('CSPX')[0].c,'ETF Internacional');
assert.equal(buscarSugestoesAtivo('XP LOG')[0].c,'FII');
limparFormulario();
assert.equal(dataCompra.value,diaBrasil());
selecionarSugestaoAtivo(buscarSugestoesAtivo('Apple')[0]);
assert.equal(categoria.value,'Stock');assert.equal(moeda.value,'USD');
ticker.value='unknown';ticker.listeners.input();assert.equal(categoria.value,'');
selecionarSugestaoAtivo(buscarSugestoesAtivo('weg')[0]);
assert.equal(movAtivo.value,'weg');assert.equal(movAtivo.disabled,true);assert.equal(movTipo.disabled,true);
assert.equal(movTipo.value,'compra');assert.equal(movData.value,diaBrasil());
movQuantidade.value='5';movPreco.value='45';formMovimentacao.listeners.submit({preventDefault(){}});
assert.equal(ativos[0].q,15);assert.equal(ativos[0].p,35);assert.equal(ativos[0].movimentacoes.length,2);
document.getElementById('btnDrawerComprar').listeners.click();
movQuantidade.value='5';movPreco.value='55';formMovimentacao.listeners.submit({preventDefault(){}});
assert.equal(ativos[0].q,20);assert.equal(ativos[0].p,40);assert.equal(ativos[0].movimentacoes.length,3);
assert.equal(openedDrawer,'weg');
abrirModalMovimentacao();assert.equal(movTipo.disabled,false);assert.equal(movAtivo.disabled,false);
assert.equal(ativos.length,2);
`,ctx);
console.log('PASS: catalog and stored/closed assets, currency/category, date, repeated purchases, weighted cost, history, drawer and unlocked generic movements.');
