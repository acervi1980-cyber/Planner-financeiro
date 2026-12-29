"use strict";
const $=id=>document.getElementById(id);
const categories=["Ações Brasil","FIIs","Stocks","ETFs Internacionais","REITs","Bitcoin","Reserva de emergência","Outros BRL","Outros USD"];
const foreign=new Set(["Stocks","ETFs Internacionais","REITs","Bitcoin","Outros USD"]);
const colors=["#29a97f","#d6ac54","#538fcf","#dc8b63","#9a7ac7","#f1a743","#79a99e","#aaa","#6e8b9f"];
const fmt=(v,m="BRL")=>Number.isFinite(v)?new Intl.NumberFormat("pt-BR",{style:"currency",currency:m}).format(v):"—";
const num=v=>new Intl.NumberFormat("pt-BR",{maximumFractionDigits:10}).format(v);
const day=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"America/Sao_Paulo"}).format(new Date());
const posKey=m=>m.classe+"|"+m.ticker;
const cur=c=>foreign.has(c)?"USD":"BRL";
let state=null,fx=null,mode="login",token="",busy=false,epoch=0;
const endpoint="/.netlify/functions/carteira-conta";
function message(msg="",error=false,id="status"){const e=$(id);e.textContent=msg;e.classList.toggle("error",error);}
function option(el,value,label=value){el.append(new Option(label,value));}
categories.forEach(c=>{option($("classe"),c);option($("filtro"),c);});
function setMode(m){
  mode=m;const viaToken=m==="invite"||m==="recover";
  $("auth").hidden=false;$("auth-title").textContent=viaToken?(m==="invite"?"Crie sua senha":"Redefina sua senha"):m==="requestRecovery"?"Recuperar acesso":"Acesse sua carteira";
  $("auth-note").textContent=viaToken?"Escolha uma senha exclusiva de pelo menos 12 caracteres.":m==="requestRecovery"?"Informe o e-mail da conta.":"Entre com o e-mail convidado e a sua senha.";
  $("email-label").hidden=viaToken;$("email").required=!viaToken;
  $("senha-label").hidden=m==="requestRecovery";$("senha").required=m!=="requestRecovery";
  $("senha").minLength=viaToken?12:0;$("senha").autocomplete=viaToken?"new-password":"current-password";
  $("auth-submit").textContent=viaToken?"Salvar senha":m==="requestRecovery"?"Enviar instruções":"Entrar";
  $("recuperar").hidden=m!=="login";$("voltar").hidden=m==="login";
}
function hidePortfolio(){epoch++;state=null;fx=null;$("painel").hidden=true;$("sair").hidden=true;$("ativos").replaceChildren();$("movimentos").replaceChildren();$("legenda").replaceChildren();$("trimestres").replaceChildren();for(const id of ["conta","total","br","us","rendbr","rendus","cambio","parcial"])$(id).textContent="";if($("modal").open)$("modal").close();setMode("login");}
async function api(body){const r=await fetch(endpoint,{method:body?"POST":"GET",headers:body?{"Content-Type":"application/json"}:{},body:body?JSON.stringify(body):undefined,credentials:"same-origin",cache:"no-store",signal:AbortSignal.timeout(20000)});let d;try{d=await r.json()}catch{throw Error("Serviço indisponível.")}if(!r.ok){const e=Error(d.error||"Não foi possível concluir.");e.status=r.status;throw e}return d}
async function load(){
  try{const next=await api();if(!next?.data||!Array.isArray(next.data.movimentos))throw Error("Carteira indisponível.");state=next;$("auth").hidden=true;$("painel").hidden=false;$("sair").hidden=false;$("conta").textContent=state.email;render();message("");loadFX(epoch);}
  catch(e){hidePortfolio();message(e.status===401?"":e.message,true)}
}
const h=new URLSearchParams(location.hash.slice(1));if(h.has("invite_token")||h.has("recovery_token")){token=h.get("invite_token")||h.get("recovery_token");setMode(h.has("invite_token")?"invite":"recover");history.replaceState(null,"",location.pathname);message("")}else load();
$("recuperar").onclick=()=>{setMode("requestRecovery");message("")};$("voltar").onclick=()=>{token="";setMode("login");message("")};
$("auth-form").onsubmit=async e=>{e.preventDefault();if(busy)return;busy=true;$("auth-submit").disabled=true;try{const action=mode;await api({action,email:$("email").value,password:$("senha").value,token});$("senha").value="";token="";if(action==="requestRecovery"){setMode("login");message("Se a conta existir, o e-mail de recuperação será enviado.");}else await load()}catch(e){message(e.message,true)}finally{busy=false;$("auth-submit").disabled=false}};
$("sair").onclick=async()=>{if(busy)return;busy=true;hidePortfolio();try{await api({action:"logout"});message("Sessão encerrada.")}catch{message("Não foi possível confirmar a saída. Feche este navegador ou tente entrar e sair novamente.",true)}finally{busy=false}};
async function market(tipo,symbol=""){const r=await fetch("/.netlify/functions/mercado?"+new URLSearchParams({tipo,symbol}),{cache:"no-cache",signal:AbortSignal.timeout(18000)});if(!r.ok)throw Error("Sem cotação");const d=await r.json();if(!Number.isFinite(d.valor)||d.valor<=0||!/^\d{4}-\d{2}-\d{2}$/.test(d.data)||d.data>day())throw Error("Cotação inválida");return d}
async function loadFX(e){try{const v=await market("fx");if(state&&e===epoch&&v.moeda==="BRL"){fx=v;render()}}catch{if(state&&e===epoch)render()}}
function holdings(data){
 const list=new Map();
 for(const m of data.movimentos){if(m.tipo==="provento")continue;const key=posKey(m);let a=list.get(key)||{ticker:m.ticker,classe:m.classe,moeda:m.moeda,q:0,custo:0,ultimo:null};
 if(m.tipo==="compra"){a.q+=m.qtd;a.custo+=m.qtd*m.valor;a.ultimo={valor:m.valor,data:m.data,fonte:"Preço de compra"}}else if(a.q>0){a.custo*=Math.max(0,(a.q-m.qtd)/a.q);a.q=Math.max(0,a.q-m.qtd)}
 list.set(key,a)}
 const prices=new Map(data.cotacoes.map(c=>[posKey(c),c]));
 return [...list.values()].filter(a=>a.q>1e-8).map(a=>{a.cot=prices.get(posKey(a))||a.ultimo;a.pm=a.custo/a.q;a.mercado=a.cot?a.q*a.cot.valor:0;return a});
}
function row(cols){let tr=document.createElement("tr");for(const c of cols){let td=document.createElement("td");if(c instanceof Node)td.append(c);else td.textContent=c;tr.append(td)}return tr}
function render(){if(!state)return;const data=state.data, list=holdings(data);
 let br=0,us=0;const by=new Map();for(const a of list){if(a.moeda==="BRL")br+=a.mercado;else us+=a.mercado;const v=a.moeda==="BRL"?a.mercado:fx?a.mercado*fx.valor:0;by.set(a.classe,(by.get(a.classe)||0)+v)}
 const total=br+(fx?us*fx.valor:0);
 $("total").textContent=fmt(total);$("br").textContent=fmt(br);$("us").textContent=fmt(us,"USD");
 $("cambio").textContent=fx?"US$ 1 = "+fmt(fx.valor)+" · "+fx.data+" · "+fx.fonte:"Câmbio indisponível"+(us?" · total em reais parcial":"");
 $("parcial").textContent=list.some(a=>a.cot?.fonte==="Preço de compra")?"Posições sem cotação de mercado usam o último preço de compra como referência; confirme antes de usar.":"";
 if(!fx&&us)$("parcial").textContent+=" Ativos em dólares excluídos do total consolidado, até obter câmbio.";
 let start=0,segments=[];$("legenda").replaceChildren();
 categories.forEach((c,i)=>{const v=by.get(c)||0;if(v<=0||!total)return;const end=start+100*v/total;segments.push(colors[i]+" "+start+"% "+end+"%");start=end;const div=document.createElement("div");div.className="legend-row";const dot=document.createElement("span");dot.className="dot";dot.style.background=colors[i];const label=document.createElement("span");label.textContent=c;const b=document.createElement("b");b.textContent=(100*v/total).toLocaleString("pt-BR",{maximumFractionDigits:2})+"%";div.append(dot,label,b);$("legenda").append(div)});
 $("donut").style.background=segments.length?"conic-gradient("+segments.join(",")+")":"#e6eeea";
 const filtered=list.filter(a=>!$("filtro").value||a.classe===$("filtro").value).sort((a,b)=>a.ticker.localeCompare(b.ticker));
 $("ativos").replaceChildren(...filtered.map(a=>row([a.ticker,a.classe,num(a.q),fmt(a.pm,a.moeda),a.cot?fmt(a.cot.valor,a.moeda)+" · "+a.cot.data:"—",fmt(a.mercado,a.moeda)])));$("vazio").hidden=!!filtered.length;
 $("movimentos").replaceChildren(...[...data.movimentos].reverse().map(m=>{const b=document.createElement("button");b.type="button";b.className="link";b.textContent="Excluir";b.onclick=()=>{if(confirm("Excluir esta movimentação?"))save({...data,movimentos:data.movimentos.filter(x=>x.id!==m.id)})};return row([m.data,m.ticker,{compra:"Compra",venda:"Venda",provento:"Provento"}[m.tipo],m.tipo==="provento"?"—":num(m.qtd),fmt(m.tipo==="provento"?m.valor:m.valor*m.qtd,m.moeda),b])}));
 const ys=[...new Set([day().slice(0,4),...data.movimentos.map(m=>m.data.slice(0,4))])].sort().reverse(),old=$("ano").value;$("ano").replaceChildren(...ys.map(y=>new Option(y,y)));if(ys.includes(old))$("ano").value=old;
 renderIncome();
}
function renderIncome(){if(!state)return;const year=$("ano").value, qs=Array.from({length:4},()=>({BRL:0,USD:0}));for(const m of state.data.movimentos)if(m.tipo==="provento"&&m.data.startsWith(year)){const q=Math.floor((Number(m.data.slice(5,7))-1)/3);qs[q][m.moeda]+=m.valor;}
 $("rendbr").textContent=fmt(qs.reduce((s,q)=>s+q.BRL,0));$("rendus").textContent=fmt(qs.reduce((s,q)=>s+q.USD,0),"USD");$("trimestres").replaceChildren(...qs.map((q,i)=>{const box=document.createElement("div");box.className="quarter";const t=document.createElement("b");t.textContent=(i+1)+"º trimestre";const br=document.createElement("strong");br.textContent=fmt(q.BRL);const us=document.createElement("span");us.textContent=fmt(q.USD,"USD");box.append(t,br,us);return box}));}
$("ano").onchange=renderIncome;$("filtro").onchange=render;
async function save(data,owned=false){if(!state||(!owned&&busy))return false;const e=epoch;const rev=state.revision;busy=true;try{const next=await api({action:"save",revision:rev,data});if(e!==epoch)return false;state=next;render();message("Carteira salva.");return true}catch(err){if(err.status===401){hidePortfolio();message("Sessão expirada. Entre novamente.",true)}else message(err.message,true,$("modal").open?"mov-status":"status");return false}finally{busy=false}}
$("nova").onclick=()=>{if(busy)return;$("mov-form").reset();$("data").value=day();message("",false,"mov-status");syncForm();$("modal").showModal()};$("fechar").onclick=()=>$("modal").close();
function syncForm(){const div=$("tipo").value==="provento";$("qtd-label").hidden=div;$("qtd").required=!div;$("valor-titulo").textContent=div?"Valor total líquido":"Preço unitário";$("moeda").textContent="Moeda: "+cur($("classe").value)}$("tipo").onchange=syncForm;$("classe").onchange=syncForm;
$("mov-form").onsubmit=async e=>{e.preventDefault();if(!state||busy)return;const classe=$("classe").value,tipo=$("tipo").value;const m={id:crypto.randomUUID(),ticker:$("ticker").value.trim().toUpperCase(),classe,moeda:cur(classe),tipo,data:$("data").value,qtd:tipo==="provento"?0:Number($("qtd").value),valor:Number($("valor").value)};if(await save({...state.data,movimentos:[...state.data.movimentos,m]}))$("modal").close()};
$("exportar").onclick=()=>{if(!state)return;const blob=new Blob([JSON.stringify(state.data,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="minha-carteira-"+day()+".json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
$("atualizar").onclick=async()=>{if(!state||busy)return;busy=true;$("atualizar").disabled=true;const ep=epoch, list=holdings(state.data), prices=new Map(state.data.cotacoes.map(c=>[posKey(c),c]));let ok=0;message("Consultando cotações...");
 try{await loadFX(ep);for(const a of list){if(ep!==epoch)return;let tipo,symbol=a.ticker;if(a.classe==="Bitcoin"){if(!fx)continue;tipo="btc";symbol="BTC-BRL"}else if(["Ações Brasil","FIIs"].includes(a.classe))tipo="br";else if(["Stocks","REITs","ETFs Internacionais"].includes(a.classe)){if(a.classe==="ETFs Internacionais"&&/^(CSPX|CNDX|SMH|SEMI)(\.L)?$/.test(symbol)){tipo="lse";symbol=symbol.replace(/\.L$/,"")+".L"}else tipo="us"}else continue;
 try{const q=await market(tipo,symbol),v=tipo==="btc"?q.valor/fx.valor:q.valor;const expected=tipo==="br"||tipo==="btc"?"BRL":"USD";if(q.moeda!==expected||q.ticker!==(tipo==="br"?symbol+".SA":symbol))continue;const old=prices.get(posKey(a));if(old&&q.data<old.data)continue;prices.set(posKey(a),{ticker:a.ticker,classe:a.classe,valor:v,data:q.data,fonte:"Mercado"});ok++}catch{}}
 if(ok&&ep===epoch){if(await save({...state.data,cotacoes:[...prices.values()]},true))message(ok+" de "+list.length+" cotações atualizadas; demais valores preservados.")}else message("Nenhuma nova cotação disponível. Valores anteriores preservados.",true)
 }finally{busy=false;$("atualizar").disabled=false}};
