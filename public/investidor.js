"use strict";
const $=id=>document.getElementById(id);
const categories=["Ações Brasil","FIIs","ETFs Brasil","Stocks","ETFs Internacionais","REITs","Bitcoin","Reserva de emergência","Outros BRL","Outros USD"];
const foreign=new Set(["Stocks","ETFs Internacionais","REITs","Bitcoin","Outros USD"]);
const colors=["#29c78f","#f3c45b","#93b487","#80c5eb","#dc8b63","#9a7ac7","#f1a743","#79a99e","#aaa","#6e8b9f"];
const fmt=(v,m="BRL")=>Number.isFinite(v)?new Intl.NumberFormat("pt-BR",{style:"currency",currency:m}).format(v):"—";
const num=v=>new Intl.NumberFormat("pt-BR",{maximumFractionDigits:10}).format(v);
const day=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"America/Sao_Paulo"}).format(new Date());
const posKey=m=>m.classe+"|"+m.ticker;
const cur=c=>foreign.has(c)?"USD":"BRL";
let state=null,fx=null,mode="login",token="",busy=false,epoch=0,page="dashboard",selectedQuote=null,quoteSeq=0;
const catalogoAtivos = [
  ["Ações Brasil","BRL",[
    ["ITSA3","Itaúsa ON"],["TOTS3","TOTVS"],["SAUD3","Bradsaúde"],["LEVE3","Mahle Metal Leve"],["UNIP3","Unipar ON"],["UNIP5","Unipar PNA"],["UNIP6","Unipar PNB"],["CXSE3","Caixa Seguridade"],["CPFE3","CPFL Energia"],["WEGE3","WEG"],["VALE3","Vale"],["PETR3","Petrobras ON"],["PETR4","Petrobras PN"],
    ["ITUB3","Itaú ON"],["ITUB4","Itaú PN"],["ITSA4","Itaúsa"],["BBAS3","Banco do Brasil"],["BBDC3","Bradesco ON"],["BBDC4","Bradesco PN"],
    ["SANB11","Santander Brasil"],["TAEE11","Taesa"],["ALUP11","Alupar"],["PSSA3","Porto Seguro"],["EGIE3","Engie Brasil"],
    ["ABEV3","Ambev"],["B3SA3","B3"],["SUZB3","Suzano"],["RADL3","RD Saúde"],["FLRY3","Fleury"],["LREN3","Lojas Renner"],
    ["GGBR4","Gerdau"],["VIVT3","Telefônica Brasil"],["TIMS3","TIM"],["BBSE3","BB Seguridade"]
  ]],
  ["FIIs","BRL",[
    ["XPLG11","XP Log"],["XPML11","XP Malls"],["KNRI11","Kinea Renda Imobiliária"],["KNSC11","Kinea Securities"],
    ["HGLG11","Logística"],["BTLG11","BTG Logística"],["VISC11","Vinci Shopping Centers"],["VRTA11","Fator Verità"],
    ["MXRF11","Maxi Renda"],["HGRU11","Renda Urbana"],["HGBS11","Hedge Brasil Shopping"],["KNCR11","Kinea Rendimentos"],
    ["KNIP11","Kinea Índices de Preços"],["VILG11","Vinci Logística"],["BRCO11","Bresco Logística"],["PVBI11","VBI Prime Properties"],["TRXF11","TRX Real Estate"]
  ]],
  ["ETFs Brasil","BRL",[["BOVA11","Ibovespa"],["IVVB11","S&P 500"],["SMAL11","Small Caps"],["WRLD11","Ações globais"],["SPXI11","S&P 500"],["HASH11","Criptoativos"]]],
  ["Stocks","USD",[
    ["ANT","Anthropic"],["LRCX","Lam Research"],["BLK","BlackRock"],["CRUS","Cirrus Logic"],["INTU","Intuit"],["MKTX","MarketAxess"],["EXPO","Exponent"],["YALA","Yalla Group"],["WST","West Pharmaceutical"],["APH","Amphenol"],["TSM","Taiwan Semiconductor"],["UNH","UnitedHealth"],["AAPL","Apple"],["MSFT","Microsoft"],["AMZN","Amazon"],["GOOGL","Alphabet A"],["GOOG","Alphabet C"],["META","Meta"],
    ["COST","Costco"],["WMT","Walmart"],["NVDA","Nvidia"],["TSLA","Tesla"],["KO","Coca-Cola"],["MCD","McDonald's"],
    ["V","Visa"],["MA","Mastercard"],["DIS","Disney"],["NFLX","Netflix"],["PYPL","PayPal"],["ADBE","Adobe"],["INTC","Intel"],
    ["AMD","AMD"],["ORCL","Oracle"],["CRM","Salesforce"],["QCOM","Qualcomm"],["FTNT","Fortinet"],["BRK.B","Berkshire Hathaway"],
    ["JPM","JPMorgan"],["JNJ","Johnson & Johnson"],["PG","Procter & Gamble"],["PEP","PepsiCo"],["XOM","Exxon Mobil"]
  ]],
  ["REITs","USD",[["O","Realty Income"],["PLD","Prologis"],["VICI","VICI Properties"],["AMT","American Tower"],["EQIX","Equinix"],["DLR","Digital Realty"],["WELL","Welltower"],["SPG","Simon Property Group"]]],
  ["ETFs Internacionais","USD",[["VOO","Vanguard S&P 500"],["VTI","Vanguard Total Stock Market"],["QQQ","Invesco Nasdaq 100"],["SPY","SPDR S&P 500"],["VT","Vanguard Total World"],["SCHD","Schwab US Dividend Equity"],["CSPX","iShares Core S&P 500 UCITS"],["CNDX","iShares Nasdaq 100 UCITS"],["SEMI","iShares MSCI Global Semiconductors UCITS"],["SMH","VanEck Semiconductor (EUA)"],["SMH.L","VanEck Semiconductor UCITS (Londres)"]]],
  ["Bitcoin","USD",[["BTC","Bitcoin"]]],
].flatMap(([c,m,items])=>items.map(([t,nome])=>({t,c,m,nome})));


const endpoint="/.netlify/functions/carteira-conta";
function message(msg="",error=false,id="status"){const e=$(id);e.textContent=msg;e.classList.toggle("error",error);}
function option(el,value,label=value){el.append(new Option(label,value));}
option($("classe"),"","Selecione a classe");categories.forEach(c=>{option($("classe"),c);option($("filtro"),c);});
function showPage(p){page=p;const logged=!!state;for(const [id,show] of [["dashboard-view",p==="dashboard"],["income-view",p==="dashboard"||p==="dividendos"],["carteira-view",p==="carteira"],["mov-view",p==="movimentacoes"]])$(id).hidden=!show;
 $("page-title").textContent={dashboard:"Dashboard",carteira:"Carteira",dividendos:"Dividendos",movimentacoes:"Movimentações"}[p];
 document.querySelectorAll("#nav button").forEach(b=>{b.classList.toggle("active",b.dataset.page===p);if(b.dataset.page===p)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
 if(logged)window.scrollTo(0,0);
}
document.querySelectorAll("#nav button").forEach(b=>b.onclick=()=>showPage(b.dataset.page));
let theme="dark";try{theme=localStorage.getItem("cervi-client-theme")||"dark"}catch{}
function applyTheme(){document.documentElement.dataset.theme=theme;$("tema").textContent=theme==="dark"?"Modo claro":"Modo escuro";}
applyTheme();$("tema").onclick=()=>{theme=theme==="dark"?"light":"dark";try{localStorage.setItem("cervi-client-theme",theme)}catch{}applyTheme()};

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
function hidePortfolio(){epoch++;quoteSeq++;state=null;fx=null;document.body.classList.remove("logged");$("nav").hidden=true;$("tema").hidden=true;if($("metas-modal").open)$("metas-modal").close();if($("import-modal").open)$("import-modal").close();$("import-text").value="";$("import-file").value="";$("import-list").replaceChildren();$("painel").hidden=true;$("sair").hidden=true;$("ativos").replaceChildren();$("movimentos").replaceChildren();$("legenda").replaceChildren();$("trimestres").replaceChildren();for(const id of ["conta","total","br","us","rendbr","rendus","cambio","parcial"])$(id).textContent="";if($("modal").open)$("modal").close();setMode("login");}
async function api(body){const r=await fetch(endpoint,{method:body?"POST":"GET",headers:body?{"Content-Type":"application/json"}:{},body:body?JSON.stringify(body):undefined,credentials:"same-origin",cache:"no-store",signal:AbortSignal.timeout(20000)});let d;try{d=await r.json()}catch{throw Error("Serviço indisponível.")}if(!r.ok){const e=Error(d.error||"Não foi possível concluir.");e.status=r.status;throw e}return d}
async function load(){
  try{const next=await api();if(!next?.data||!Array.isArray(next.data.movimentos))throw Error("Carteira indisponível.");state=next;$("auth").hidden=true;$("painel").hidden=false;$( "sair").hidden=false;$("nav").hidden=false;$("tema").hidden=false;document.body.classList.add("logged");$("conta").textContent="Visão consolidada da sua carteira";showPage("dashboard");render();message("");loadFX(epoch);}
  catch(e){hidePortfolio();message(e.status===401?"":e.message,true)}
}
const h=new URLSearchParams(location.hash.slice(1));if(h.has("invite_token")||h.has("recovery_token")){token=h.get("invite_token")||h.get("recovery_token");setMode(h.has("invite_token")?"invite":"recover");history.replaceState(null,"",location.pathname);message("")}else load();
$("recuperar").onclick=()=>{setMode("requestRecovery");message("")};$("voltar").onclick=()=>{token="";setMode("login");message("")};
$("auth-form").onsubmit=async e=>{e.preventDefault();if(busy)return;busy=true;$("auth-submit").disabled=true;try{const action=mode;await api({action,email:$("email").value,password:$("senha").value,token});$("senha").value="";token="";if(action==="requestRecovery"){setMode("login");message("Se a conta existir, o e-mail de recuperação será enviado.");}else await load()}catch(e){message(e.message,true)}finally{busy=false;$("auth-submit").disabled=false}};
$("sair").onclick=async()=>{if(busy)return;busy=true;hidePortfolio();try{await api({action:"logout"});message("Sessão encerrada.")}catch{message("Não foi possível confirmar a saída. Feche este navegador ou tente entrar e sair novamente.",true)}finally{busy=false}};
async function market(tipo,symbol=""){const r=await fetch("/.netlify/functions/mercado?"+new URLSearchParams({tipo,symbol}),{cache:"no-cache",signal:AbortSignal.timeout(26000)});if(!r.ok)throw Error("Sem cotação");const d=await r.json();if(!Number.isFinite(d.valor)||d.valor<=0||!/^\d{4}-\d{2}-\d{2}$/.test(d.data)||d.data>day())throw Error("Cotação inválida");return d}
async function loadFX(e){try{const v=await market("fx");if(state&&e===epoch&&v.moeda==="BRL"){fx=v;render()}}catch{if(state&&e===epoch)render()}}
function holdings(data){
 const list=new Map();
 for(const m of data.movimentos){if(m.tipo==="provento")continue;const key=posKey(m);let a=list.get(key)||{ticker:m.ticker,classe:m.classe,moeda:m.moeda,q:0,custo:0,ultimo:null};
 if(m.tipo==="compra"||m.tipo==="saldo"){a.q+=m.qtd;a.custo+=m.qtd*m.valor;a.ultimo={valor:m.valor,data:m.data,fonte:m.tipo==="saldo"?"Custo médio inicial":"Preço de compra"}}else if(a.q>0){a.custo*=Math.max(0,(a.q-m.qtd)/a.q);a.q=Math.max(0,a.q-m.qtd)}
 list.set(key,a)}
 const prices=new Map(data.cotacoes.map(c=>[posKey(c),c]));
 return [...list.values()].filter(a=>a.q>1e-8).map(a=>{a.cot=prices.get(posKey(a))||a.ultimo;a.pm=a.custo/a.q;a.mercado=a.cot?a.q*a.cot.valor:0;return a});
}
const SIMPLE_ICON_SLUGS = {
  ANT: "anthropic", AAPL: "apple", COST: "costco", FTNT: "fortinet", MSFT: "microsoft",
  AMZN: "amazon", GOOGL: "google", GOOG: "google", META: "meta",
  NVDA: "nvidia", TSLA: "tesla", KO: "cocacola", MCD: "mcdonalds",
  DIS: "disney", WMT: "walmart", V: "visa", MA: "mastercard",
  NFLX: "netflix", PYPL: "paypal", ADBE: "adobe", INTC: "intel",
  AMD: "amd", ORCL: "oracle", CRM: "salesforce", QCOM: "qualcomm",
  PETR3: "petrobras", PETR4: "petrobras"
};

const LOGO_DOMAINS = {
  AAPL: "apple.com", ANT: "anthropic.com", LRCX: "lamresearch.com", BLK: "blackrock.com", CRUS: "cirrus.com", MKTX: "marketaxess.com", EXPO: "exponent.com", YALA: "yalla.com", WST: "westpharma.com", APH: "amphenol.com", TSM: "tsmc.com", ITSA3: "itausa.com.br", TOTS3: "totvs.com", LEVE3: "mahle.com", UNIP6: "unipar.com", UNIP3: "unipar.com", UNIP5: "unipar.com", CXSE3: "caixaseguridade.com.br", CPFE3: "cpfl.com.br", VIVT3: "telefonica.com.br", BBSE3: "bbseguridaderi.com.br", TAEE11: "taesa.com.br",
  COST: "costco.com",
  FTNT: "fortinet.com",
  MSFT: "microsoft.com",
  AMZN: "amazon.com",
  GOOGL: "google.com",
  GOOG: "google.com",
  META: "meta.com",
  NVDA: "nvidia.com",
  TSLA: "tesla.com",
  KO: "coca-cola.com",
  MCD: "mcdonalds.com",
  DIS: "thewaltdisneycompany.com",
  VOO: "vanguard.com",
  VTI: "vanguard.com",
  QQQ: "invesco.com",
  SPY: "ssga.com",
  PETR3: "petrobras.com.br",
  PETR4: "petrobras.com.br",
  ITUB3: "itau.com.br",
  ITUB4: "itau.com.br",
  BBAS3: "bb.com.br",
  BBDC3: "bradesco.com.br",
  BBDC4: "bradesco.com.br",
  VALE3: "vale.com",
  WEGE3: "weg.net",
  ABEV3: "ambev.com.br",
  IVVB11: "blackrock.com",
  BOVA11: "blackrock.com",
  VRTA11: "btgpactual.com",
  BTLG11: "btgpactual.com",
  KNRI11: "kinea.com.br",
  KNSC11: "kinea.com.br",
  VISC11: "vinci.com.br",
  MXRF11: "xpasset.com.br",
  HGLG11: "patria.com",
  ITSA4: "itausa.com.br",
  SANB11: "santander.com.br",
  XPML11: "xp.com.br",
  JBSS3: "jbs.com.br",
  ELET3: "eletrobras.com",
  ELET6: "eletrobras.com",
  SUZB3: "suzano.com.br",
  RADL3: "rdsaude.com.br",
  B3SA3: "b3.com.br",
  CGAS5: "comgas.com.br",
  UGPA3: "ultrapar.com.br",
  HYPE3: "hypera.com.br",
  ASAI3: "assai.com.br",
  ENBR3: "enel.com.br",
  GGBR4: "gerdau.com.br",
  CRFB3: "carrefour.com.br",
  SMBU3: "smartfit.com.br",
  ENEV3: "eneva.com.br",
  IRBR3: "irbbrasilseguradora.com.br",
  CVCB3: "cvc.com.br",
  CSNA3: "csn.com.br",
  LREN3: "lrenner.com.br",
  FLRY3: "fleury.com.br",
  MGLU3: "magazineluiza.com.br",
  SOMA3: "somagrupo.com.br",
  PCAR3: "gpabr.com",
  CMIG4: "cemig.com.br",
  PSSA3: "portoseguro.com.br",
  KLBN11: "klabin.com.br",
  VAMO3: "vamos.com.br",
  AMER3: "americanas.com.br",
  NTCO3: "natura.com.br",
  JPM: "jpmorganchase.com",
  BAC: "bankofamerica.com",
  XOM: "exxonmobil.com",
  WMT: "walmart.com",
  MA: "mastercard.com",
  V: "visa.com",
  HD: "homedepot.com",
  CAT: "caterpillar.com",
  CRM: "salesforce.com",
  ORCL: "oracle.com",
  AMD: "amd.com",
  INTC: "intel.com",
  NFLX: "netflix.com",
  PYPL: "paypal.com",
  ABBV: "abbvie.com",
  AVGO: "broadcom.com",
  QCOM: "qualcomm.com",
  TXN: "ti.com",
  AMGN: "amgen.com",
  ISRG: "intuitive.com",
  ADBE: "adobe.com",
  INTU: "intuit.com",
  CMCSA: "comcast.com",
  PEP: "pepsico.com",
  COKE: "coca-cola.com",
  WM: "wastemanagement.com",
  GE: "ge.com",
  UNH: "uhc.com",
  CVS: "cvshealth.com",
  TMO: "thermofisher.com",
  LLY: "lilly.com",
  MRK: "merck.com",
  PFE: "pfizer.com",
  BMY: "bms.com",
  ABBV: "abbvie.com"
};

// Public asset identifiers only; image errors always fall back to ticker initials.
function assetLogoSources(a){
 const ticker=String(a.ticker||"").toUpperCase(),key=ticker.replace(/[^A-Z0-9]/g,"");
 if(!/^[A-Z0-9][A-Z0-9.-]{0,15}$/.test(ticker))return [];
 const urls=[];
 if(a.classe==="Bitcoin")return ["https://cdn.simpleicons.org/bitcoin"];
 if(["Ações Brasil","FIIs","ETFs Brasil"].includes(a.classe)){
   if(SimpleLogo(key)&&a.classe==="Ações Brasil")urls.push(SimpleLogo(key));
   urls.push("https://icons.brapi.dev/icons/"+encodeURIComponent(ticker)+".svg");
 }else if(["Stocks","REITs","ETFs Internacionais"].includes(a.classe)){
   if(a.classe!=="ETFs Internacionais"&&SimpleLogo(key))urls.push(SimpleLogo(key));
   urls.push("https://financialmodelingprep.com/image-stock/"+encodeURIComponent(ticker)+".png");
 }
 // Never substitute a fund manager's mark for the fund itself.
 if(["Stocks","REITs","Ações Brasil"].includes(a.classe)&&Object.hasOwn(LOGO_DOMAINS,key)){
   urls.push("https://icons.duckduckgo.com/ip3/"+encodeURIComponent(LOGO_DOMAINS[key])+".ico");
 }
 return [...new Set(urls)];
}
function SimpleLogo(key){return Object.hasOwn(SIMPLE_ICON_SLUGS,key)?"https://cdn.simpleicons.org/"+encodeURIComponent(SIMPLE_ICON_SLUGS[key]):null}
function assetCell(a){
 const wrap=document.createElement("span");wrap.className="asset-cell";
 const badge=document.createElement("span");badge.className="asset-mark";badge.setAttribute("aria-hidden","true");
 const initials=document.createElement("span");initials.textContent=a.ticker.replace(/[^A-Z0-9]/g,"").slice(0,3);badge.append(initials);
 const sources=assetLogoSources(a);
 if(sources.length){const img=document.createElement("img");img.alt="";img.loading="lazy";img.decoding="async";img.referrerPolicy="no-referrer";let i=0;
 img.onload=()=>{if(img.naturalWidth<2||img.naturalHeight<2){img.onerror();return}img.classList.add("loaded");initials.hidden=true};
 img.onerror=()=>{img.classList.remove("loaded");initials.hidden=false;if(++i<sources.length)img.src=sources[i];else img.remove()};
 badge.append(img);img.src=sources[0];}
 const label=document.createElement("span");label.textContent=a.ticker;wrap.append(badge,label);return wrap;
}

function row(cols){let tr=document.createElement("tr");for(const c of cols){let td=document.createElement("td");if(c instanceof Node)td.append(c);else td.textContent=c;tr.append(td)}return tr}
function marketResult(a){
 const available=a.cot && ["Mercado","Manual"].includes(a.cot.fonte) && a.custo>0;
 if(!available)return {value:null,pct:null};
 const value=a.mercado-a.custo;
 return {value,pct:100*value/a.custo};
}
function resultCell(value,formatted){const el=document.createElement("span");el.className="market-result"+(value===null?"":value>0?" gain":value<0?" loss":"");el.textContent=value===null?"—":formatted;return el}
function render(){if(!state)return;const data=state.data, list=holdings(data);
 let br=0,us=0;const by=new Map(),byBR=new Map(),byUS=new Map();for(const a of list){if(a.moeda==="BRL")br+=a.mercado;else us+=a.mercado;const sub=a.moeda==="BRL"?byBR:byUS;sub.set(a.classe,(sub.get(a.classe)||0)+a.mercado);const v=a.moeda==="BRL"?a.mercado:fx?a.mercado*fx.valor:0;by.set(a.classe,(by.get(a.classe)||0)+v)}
 const total=br+(fx?us*fx.valor:0);
 $("total").textContent=fmt(total);$("br").textContent=fmt(br);$("us").textContent=fmt(us,"USD");
 $("cambio").textContent=fx?"US$ 1 = "+fmt(fx.valor)+" · "+fx.data+" · "+fx.fonte:"Câmbio indisponível"+(us?" · total em reais parcial":"");
 const semCotacao=list.filter(a=>!a.cot||["Preço de compra","Custo médio inicial"].includes(a.cot.fonte));
 const manual=list.filter(a=>a.cot?.fonte==="Manual");
 $("parcial").textContent=(semCotacao.length?semCotacao.length+" de "+list.length+" ativos sem cotação: "+semCotacao.map(a=>a.ticker).join(", ")+". O patrimônio é provisório e usa o custo informado como referência. ":"")+(manual.length?manual.length+" ativos com cotação manual; confira as datas.":"");
 if(!fx&&us)$("parcial").textContent+=" Ativos em dólares excluídos do total consolidado, até obter câmbio.";
 const metas=data.metas||{}, hasMetas=Object.values(metas).some(x=>x>0);
 $("donut-total").textContent=fmt(total);$("donut-br-total").textContent=fmt(br);$("donut-us-total").textContent=fmt(us,"USD");
 function donut(id,legend,map,sum,money,main=false){
  let start=0,segments=[];$(legend).replaceChildren();if(main)$("alloc-bar").replaceChildren();
  if(main){const head=document.createElement("div");head.className="allocation-head";for(const x of ["Classe de ativo","Atual","Meta"]) {let el=document.createElement("span");el.textContent=x;head.append(el)}$(legend).append(head)}
  categories.forEach((c,i)=>{const v=map.get(c)||0,target=metas[c]||0;if(!v&&(!main||!target))return;const pct=sum?100*v/sum:0,end=start+pct;
   if(pct>0){segments.push(colors[i]+" "+start+"% "+end+"%");start=end;if(main){const seg=document.createElement("span");seg.style.cssText="width:"+pct+"%;background:"+colors[i];$("alloc-bar").append(seg)}}
   const div=document.createElement("div");div.className=main?"legend-row allocation-row":"legend-row";
   const label=document.createElement("div"),dot=document.createElement("span");dot.className="dot";dot.style.background=colors[i];const name=document.createElement("strong");name.textContent=c;label.append(dot,name);
   if(main){const detail=document.createElement("small");detail.textContent=fmt(v,money)+(foreign.has(c)&&fx?" ("+fmt(byUS.get(c)||0,"USD")+")":"");label.append(detail)}
   const b=document.createElement("b");b.textContent=main&&!fx&&us?"—":(pct).toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2})+"%";div.append(label,b);
   if(main){const m=document.createElement("span");m.textContent=hasMetas?target.toLocaleString("pt-BR",{maximumFractionDigits:2})+"%":"—";if(hasMetas&&(fx||!us)){const delta=document.createElement("small");delta.textContent=(pct-target>=0?"+":"")+(pct-target).toFixed(2).replace(".",",")+" p.p.";m.append(delta)}div.append(m)}
   $(legend).append(div);
  });
  $(id).style.background=segments.length?"conic-gradient("+segments.join(",")+")":"var(--line)";
  if(!main&&!sum){const empty=document.createElement("p");empty.className="muted";empty.textContent="Nenhum ativo nesta carteira.";$(legend).append(empty)}
 }
 donut("donut","legenda",by,total,"BRL",true);donut("donut-br","legenda-br",byBR,br,"BRL");donut("donut-us","legenda-us",byUS,us,"USD");
 $("class-tabs").replaceChildren(...["",...categories.filter(c=>list.some(a=>a.classe===c))].map(c=>{const b=document.createElement("button");b.type="button";b.className=c===$("filtro").value?"active":"subtle";b.textContent=(c||"Todos")+" ("+list.filter(a=>!c||a.classe===c).length+")";b.onclick=()=>{$("filtro").value=c;render()};return b}));
 const filtered=list.filter(a=>!$("filtro").value||a.classe===$("filtro").value).sort((a,b)=>a.ticker.localeCompare(b.ticker));
 $("ativos").replaceChildren(...filtered.map(a=>{const action=document.createElement("button");action.type="button";action.className="subtle";action.textContent="+ Movimento";action.onclick=()=>openMovement(a);const v=a.moeda==="BRL"?a.mercado:fx?a.mercado*fx.valor:0;const pct=(!fx&&a.moeda==="USD")||!total?"—":(100*v/total).toFixed(2).replace(".",",")+"%";return row([assetCell(a),a.classe,num(a.q),fmt(a.pm,a.moeda),a.cot?fmt(a.cot.valor,a.moeda)+" · "+a.cot.data+" · "+a.cot.fonte:"—",fmt(a.mercado,a.moeda),resultCell(marketResult(a).value,fmt(marketResult(a).value,a.moeda)),resultCell(marketResult(a).pct,marketResult(a).pct===null?"—":(marketResult(a).pct>0?"+":"")+marketResult(a).pct.toFixed(2).replace(".",",")+"%"),pct,action])}));$("vazio").hidden=!!filtered.length;
 $("movimentos").replaceChildren(...[...data.movimentos].reverse().map(m=>{const b=document.createElement("button");b.type="button";b.className="link";b.textContent="Excluir";b.onclick=()=>{if(confirm("Excluir esta movimentação?"))save({...data,movimentos:data.movimentos.filter(x=>x.id!==m.id)})};return row([m.data,assetCell(m),{compra:"Compra",saldo:"Posição inicial",venda:"Venda",provento:"Provento"}[m.tipo],m.tipo==="provento"?"—":num(m.qtd),fmt(m.tipo==="provento"?m.valor:m.valor*m.qtd,m.moeda),b])}));
 const ys=[...new Set([day().slice(0,4),...data.movimentos.map(m=>m.data.slice(0,4))])].sort().reverse(),old=$("ano").value;$("ano").replaceChildren(...ys.map(y=>new Option(y,y)));if(ys.includes(old))$("ano").value=old;
 renderIncome();
}
function renderIncome(){if(!state)return;const year=$("ano").value, qs=Array.from({length:4},()=>({BRL:0,USD:0}));for(const m of state.data.movimentos)if(m.tipo==="provento"&&m.data.startsWith(year)){const q=Math.floor((Number(m.data.slice(5,7))-1)/3);qs[q][m.moeda]+=m.valor;}
 $("rendbr").textContent=fmt(qs.reduce((s,q)=>s+q.BRL,0));$("rendus").textContent=fmt(qs.reduce((s,q)=>s+q.USD,0),"USD");$("trimestres").replaceChildren(...qs.map((q,i)=>{const box=document.createElement("div");box.className="quarter";const t=document.createElement("b");t.textContent=(i+1)+"º trimestre";const br=document.createElement("strong");br.textContent=fmt(q.BRL);const us=document.createElement("span");us.textContent=fmt(q.USD,"USD");box.append(t,br,us);return box}));}
$("ano").onchange=renderIncome;$("filtro").onchange=render;
async function save(data,owned=false){if(!state||(!owned&&busy))return false;const e=epoch;const rev=state.revision;busy=true;try{const next=await api({action:"save",revision:rev,data});if(e!==epoch)return false;state=next;render();message("Carteira salva.");return true}catch(err){if(err.status===401){hidePortfolio();message("Sessão expirada. Entre novamente.",true)}else message(err.message,true,$("modal").open?"mov-status":"status");return false}finally{busy=false}}
const normalize=x=>String(x||"").normalize("NFD").replace(/[̀-ͯ]/g,"").trim().toUpperCase();
const tickerRX=/^[A-Z0-9][A-Z0-9.-]{0,15}$/;
function lookup(q){q=normalize(q);if(!q)return[];const saved=(state?.data.movimentos||[]).map(m=>({t:m.ticker,c:m.classe,m:m.moeda,nome:"Na sua carteira"}));const merged=new Map();for(const a of [...saved,...catalogoAtivos]){let k=a.c+"|"+a.t;if(!merged.has(k))merged.set(k,a)}
 return [...merged.values()].map(a=>({a,rank:a.t===q?0:a.t.startsWith(q)?1:normalize(a.nome).startsWith(q)?2:normalize(a.nome).includes(q)?3:9})).filter(x=>x.rank<9).sort((a,b)=>a.rank-b.rank||a.a.t.localeCompare(b.a.t)).slice(0,12).map(x=>x.a)}
function quoteArgs(a){let symbol=a.ticker,tipo;
 if(a.classe==="Bitcoin"){return ["btc","BTC-BRL"]}if(["Ações Brasil","FIIs","ETFs Brasil"].includes(a.classe))tipo="br";else if(["Stocks","REITs","ETFs Internacionais"].includes(a.classe)){if(a.classe==="ETFs Internacionais"&&(/^(CSPX|CNDX|SEMI)(\.L)?$/.test(symbol)||symbol==="SMH.L")){tipo="lse";symbol=symbol.replace(/\.L$/,"")+".L"}else{tipo="us";if(symbol==="BRK.B")symbol="BRK-B"}}else return null;return [tipo,symbol]}
async function getQuote(a){const args=quoteArgs(a);if(!args)return null;const [tipo,symbol]=args;if(tipo==="btc"&&!fx)return null;const q=await market(tipo,symbol);const expected=tipo==="br"||tipo==="btc"?"BRL":"USD";if(q.moeda!==expected||q.ticker!==(tipo==="br"?symbol+".SA":symbol))return null;return {ticker:a.ticker,classe:a.classe,valor:tipo==="btc"?q.valor/fx.valor:q.valor,data:q.data,fonte:"Mercado"}}
function showQuote(){const seq=++quoteSeq;selectedQuote=null;$("quote-note").textContent="";const ticker=normalize($("ticker").value),classe=$("classe").value;if(!tickerRX.test(ticker)||!classe||!quoteArgs({ticker,classe}))return;
 $("quote-note").textContent="Buscando cotação de mercado…";getQuote({ticker,classe}).then(q=>{if(seq!==quoteSeq||!$("modal").open)return;selectedQuote=q;$("quote-note").textContent=q?"Cotação de referência: "+fmt(q.valor,cur(classe))+" · "+q.data+". Informe o preço efetivo da sua compra.":"Cotação indisponível; informe o preço da operação."}).catch(()=>{if(seq===quoteSeq&&$("modal").open)$("quote-note").textContent="Cotação indisponível; informe o preço da operação."})}
function selectTicker(a){$("ticker").value=a.t;$("classe").value=a.c;$("ticker-suggestions").hidden=true;$("ticker-note").textContent=(a.nome||a.t)+" · "+a.c+" · "+a.m;syncForm();showQuote();$("qtd").focus()}
function showSuggestions(){const q=$("ticker").value,items=lookup(q);const el=$("ticker-suggestions");el.replaceChildren();for(const a of items){const b=document.createElement("button");b.type="button";b.className="suggestion";const strong=document.createElement("strong");strong.textContent=a.t+" · "+a.nome;const small=document.createElement("small");small.textContent=a.c+" · "+a.m;b.append(strong,small);b.onclick=()=>selectTicker(a);el.append(b)}el.hidden=!items.length;$("ticker-note").textContent=q&&!items.length?"Não encontrado no catálogo. Informe o ticker completo e selecione a classe.":""}
$("ticker").oninput=()=>{quoteSeq++;selectedQuote=null;$("quote-note").textContent="";$("classe").value="";syncForm();showSuggestions();const exact=lookup($("ticker").value).filter(a=>a.t===normalize($("ticker").value));if(exact.length===1){$("classe").value=exact[0].c;syncForm();showQuote()}};
$("ticker").onfocus=showSuggestions;
$("ticker").onkeydown=e=>{if(e.key==="ArrowDown"&&!$("ticker-suggestions").hidden){e.preventDefault();$("ticker-suggestions").querySelector("button")?.focus()}};
function openMovement(a){if(busy)return;$("mov-form").reset();$("data").value=day();$("ticker-suggestions").hidden=true;$("ticker-note").textContent="";$("quote-note").textContent="";selectedQuote=null;quoteSeq++;message("",false,"mov-status");syncForm();$("modal").showModal();if(a)selectTicker({t:a.ticker,c:a.classe,m:a.moeda,nome:"Na sua carteira"})}
$("nova").onclick=()=>openMovement();$("fechar").onclick=()=>{quoteSeq++;$("modal").close()};
function syncForm(){const div=$("tipo").value==="provento";$("qtd-label").hidden=div;$("qtd").required=!div;$("valor-titulo").textContent=div?"Valor total líquido":"Preço unitário";$("moeda").textContent=$("classe").value?"Moeda: "+cur($("classe").value):""}
$("tipo").onchange=syncForm;$("classe").onchange=()=>{syncForm();showQuote()};
$("mov-form").onsubmit=async e=>{e.preventDefault();if(!state||busy)return;const classe=$("classe").value,tipo=$("tipo").value,ticker=normalize($("ticker").value);
 if(!categories.includes(classe)){message("Selecione uma classe de ativo.",true,"mov-status");return}const matches=lookup(ticker);if(!tickerRX.test(ticker)){message("Selecione um ativo ou informe o ticker completo.",true,"mov-status");return}if(matches.length&&!matches.some(a=>a.t===ticker)&&matches.some(a=>a.t.startsWith(ticker))){message("Escolha o ticker completo na lista de sugestões.",true,"mov-status");return}
 const m={id:crypto.randomUUID(),ticker,classe,moeda:cur(classe),tipo,data:$("data").value,qtd:tipo==="provento"?0:Number($("qtd").value),valor:Number($("valor").value)};
 const prices=new Map(state.data.cotacoes.map(c=>[posKey(c),c]));if(selectedQuote&&posKey(selectedQuote)===posKey(m)&&(!prices.has(posKey(m))||prices.get(posKey(m)).data<=selectedQuote.data))prices.set(posKey(m),selectedQuote);
 if(await save({...state.data,movimentos:[...state.data.movimentos,m],cotacoes:[...prices.values()]})){$("modal").close();showPage("carteira")}};
function goalSum(){const inputs=[...$("metas-campos").querySelectorAll("input")],sum=inputs.reduce((a,b)=>a+Number(b.value||0),0);$("metas-soma").textContent="Total: "+sum.toFixed(2).replace(".",",")+"%";return sum}
$("metas").onclick=()=>{if(!state||busy)return;$("metas-campos").replaceChildren(...categories.map(c=>{const l=document.createElement("label"),name=document.createElement("span"),i=document.createElement("input");name.textContent=c;i.type="number";i.min=0;i.max=100;i.step=0.01;i.value=state.data.metas?.[c]||0;i.dataset.classe=c;i.oninput=goalSum;l.append(name,i);return l}));goalSum();$("metas-modal").showModal()};
$("metas-fechar").onclick=()=>$("metas-modal").close();
$("metas-limpar").onclick=()=>{for(const i of $("metas-campos").querySelectorAll("input"))i.value=0;goalSum()};
$("metas-form").onsubmit=async e=>{e.preventDefault();if(!state||busy)return;const sum=goalSum();if(sum!==0&&Math.abs(sum-100)>0.001){$("metas-soma").textContent="A soma precisa ser 100% (ou 0% para limpar).";return}const metas=Object.fromEntries([...$("metas-campos").querySelectorAll("input")].map(i=>[i.dataset.classe,Number(i.value||0)]));if(await save({...state.data,metas}))$("metas-modal").close();else $("metas-soma").textContent="Não foi possível salvar as metas. Recarregue e tente novamente."};
$("exportar").onclick=()=>{if(!state)return;const blob=new Blob([JSON.stringify(state.data,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="minha-carteira-"+day()+".json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
$("atualizar").onclick=async()=>{if(!state||busy)return;busy=true;$("atualizar").disabled=true;const ep=epoch, list=holdings(state.data), prices=new Map(state.data.cotacoes.map(c=>[posKey(c),c]));let ok=0,done=0;const failed=[];message("Consultando cotações...");
 try{await loadFX(ep);
 // Pequenos lotes limitam concorrência e mantêm o andamento visível.
 for(let i=0;i<list.length;i+=3){if(ep!==epoch)return;await Promise.all(list.slice(i,i+3).map(async a=>{try{const q=await getQuote(a);if(!q)throw Error("Sem preço");const old=prices.get(posKey(a));if(old&&q.data<old.data)throw Error("Preço anterior");prices.set(posKey(a),q);ok++}catch{failed.push(a.ticker)}finally{done++;if(ep===epoch)message("Consultando cotações: "+done+" / "+list.length+" · "+ok+" obtidas.")}}))}
 if(ok&&ep===epoch){if(await save({...state.data,cotacoes:[...prices.values()]},true))message(ok+" de "+list.length+" cotações atualizadas."+(failed.length?" Sem nova cotação: "+failed.join(", ")+". Valores anteriores preservados.":""),!!failed.length)}else if(ep===epoch)message("Nenhuma nova cotação disponível. Valores anteriores preservados.",true)
 }finally{busy=false;$("atualizar").disabled=false}};

// Importação privada: processada na sessão do investidor, sem dados pessoais no código.
function parsePositions(raw){
 const lines=raw.replace(/^\uFEFF/,"").trim().split(/\r?\n/).filter(l=>l.trim());
 if(lines[0]?.toLowerCase().startsWith("ticker;"))lines.shift();
 if(!lines.length||lines.length>500)throw Error("Informe de 1 a 500 posições.");
 const decimal=s=>{s=s.trim();if(!/^\d+(?:[.,]\d+)?$/.test(s))return NaN;return Number(s.replace(",","."))};
 const seen=new Set();
 return lines.map((line,i)=>{const cells=line.split(";").map(x=>x.trim());if(![4,5].includes(cells.length))throw Error("Linha "+(i+1)+": use quatro ou cinco colunas separadas por ponto e vírgula.");
 const [t,classe,q,p,cot]=cells,ticker=normalize(t),qtd=decimal(q),valor=decimal(p),cotacao=cot?decimal(cot):null;
 if(!tickerRX.test(ticker)||!categories.includes(classe)||!Number.isFinite(qtd)||qtd<1e-12||qtd>1e12||!Number.isFinite(valor)||valor<1e-8||valor>1e12)throw Error("Linha "+(i+1)+": confira ticker, classe, quantidade e preço médio.");
 if(cotacao!==null&&(!Number.isFinite(cotacao)||cotacao<1e-8||cotacao>1e12))throw Error("Cotação inválida: "+ticker);
 if(seen.has(ticker))throw Error("Ticker repetido: "+ticker);seen.add(ticker);
 return {ticker,classe,qtd,valor,moeda:cur(classe),cotacao};
 });
}
let importPlan=null;
function invalidateImport(){importPlan=null;$("import-confirm").disabled=true;$("import-list").replaceChildren();message("",false,"import-status")}
$("importar").onclick=()=>{if(!state||busy)return;$("import-form").reset();$("import-date").value=day();$("import-date").max=day();invalidateImport();$("import-modal").showModal()};
$("import-fechar").onclick=()=>{$("import-modal").close();$("import-form").reset();invalidateImport()};
$("import-text").oninput=invalidateImport;$("import-date").oninput=invalidateImport;
$("import-file").onchange=async()=>{invalidateImport();const f=$("import-file").files[0];if(!f)return;if(f.size>100000){message("Arquivo muito grande.",true,"import-status");return}try{$("import-text").value=await f.text()}catch{message("Não foi possível ler o arquivo.",true,"import-status")}};
$("import-preview").onclick=()=>{invalidateImport();if(!state||busy)return;try{
 const data=$("import-date").value;if(!/^\d{4}-\d{2}-\d{2}$/.test(data)||data>day())throw Error("Informe uma data de referência válida.");
 const rows=parsePositions($("import-text").value), existing=new Set(state.data.movimentos.map(m=>m.ticker));
 const active=new Set(holdings(state.data).map(posKey)),prices=new Map(state.data.cotacoes.map(c=>[posKey(c),c]));
 const add=rows.filter(r=>!existing.has(r.ticker)),addKeys=new Set(add.map(posKey)), updates=[];
 for(const r of rows){const key=posKey(r);if(r.cotacao===null||(!active.has(key)&&!addKeys.has(key)))continue;const old=prices.get(key);if(old&&old.data>data)continue;updates.push({ticker:r.ticker,classe:r.classe,valor:r.cotacao,data,fonte:"Manual"})}
 importPlan={add,updates,data,revision:state.revision,epoch};
 const updKeys=new Set(updates.map(posKey)),table=document.createElement("table"),body=document.createElement("tbody");body.append(row(["Ativo","Classe","Quantidade","Preço médio","Cotação","Situação"]));for(const r of rows)body.append(row([r.ticker,r.classe,num(r.qtd),fmt(r.valor,r.moeda),r.cotacao===null?"—":fmt(r.cotacao,r.moeda),(existing.has(r.ticker)?"Posição preservada":"Importar posição")+(updKeys.has(posKey(r))?" + cotação manual":"")]));table.append(body);$("import-list").append(table);
 message(add.length+" novas posições; "+(rows.length-add.length)+" posições preservadas; "+updates.length+" cotações manuais.",false,"import-status");$("import-confirm").disabled=!add.length&&!updates.length;
 }catch(e){message(e.message,true,"import-status")}};
$("import-form").onsubmit=async e=>{e.preventDefault();if(!state||busy||!importPlan)return;const plan=importPlan;if(plan.epoch!==epoch||plan.revision!==state.revision){invalidateImport();message("A carteira mudou. Confira novamente.",true,"import-status");return}
 $("import-confirm").disabled=true;
 const movimentos=[...state.data.movimentos,...plan.add.map(({cotacao,...r})=>({...r,data:plan.data,tipo:"saldo",id:crypto.randomUUID()}))];
 const prices=new Map(state.data.cotacoes.map(c=>[posKey(c),c]));for(const q of plan.updates)prices.set(posKey(q),q);
 if(await save({...state.data,movimentos,cotacoes:[...prices.values()]})){ $("import-modal").close();$("import-form").reset();invalidateImport();showPage("carteira");message(plan.add.length+" posições iniciais e "+plan.updates.length+" cotações manuais registradas.");}
 else{invalidateImport();message("Não foi possível confirmar a gravação. Recarregue a carteira e confira novamente.",true,"import-status")}
};
