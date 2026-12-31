// Somente identificadores de mercado. Nunca enviar carteira, preço médio ou quantidades.
function resposta(statusCode,body) {
  return {statusCode,headers:{"Content-Type":"application/json","Cache-Control":statusCode===200?"public, max-age=240":"no-store"},body:JSON.stringify(body)};
}
async function consultar(url) {
  const r=await fetch(url,{signal:AbortSignal.timeout(7000),headers:{Accept:"application/json"}});
  if(!r.ok) throw Error("Fonte indisponível");
  return r.json();
}
const dia=(segundos,zona)=>new Intl.DateTimeFormat("sv-SE",{timeZone:zona}).format(new Date(segundos*1000));
// USD/BRL comercial: preço com horário da fonte, separado da referência diária.
function cotacaoFX(valor,timestamp,fonte){
  const ts=Number(timestamp);
  if(!Number.isFinite(valor)||valor<=0||!Number.isFinite(ts)||
     ts*1000>Date.now()+60000||Date.now()-ts*1000>7*86400000)throw Error("Câmbio inválido ou antigo");
  return {valor,timestamp:ts,data:dia(ts,"America/Sao_Paulo"),moeda:"BRL",fonte,tipoCotacao:"mercado"};
}
function ultimaSessaoFX(hoje){
  const d=new Date(hoje+"T12:00:00Z");
  // Fins de semana, feriados fixos e vésperas sem pregão regular da B3.
  const semPregao=new Set(["01-01","04-21","05-01","09-07","10-12","11-02","11-15","11-20","12-24","12-25","12-31"]);
  while(d.getUTCDay()===0||d.getUTCDay()===6||semPregao.has(d.toISOString().slice(5,10)))d.setUTCDate(d.getUTCDate()-1);
  return d.toISOString().slice(0,10);
}
function dataComparavelFX(data,sessao){return data>=sessao?sessao:data;}
async function cambioComercial(){
  const awesome=async()=>{
    const {USDBRL:m}=await consultar("https://economia.awesomeapi.com.br/json/last/USD-BRL");
    if(m?.code!=="USD"||m.codein!=="BRL")throw Error("Moeda inválida");
    return cotacaoFX(Number(m.bid),m.timestamp,"AwesomeAPI · comercial (compra)");
  };
  const yahoo=async(host)=>{
    const r=await consultar("https://"+host+".finance.yahoo.com/v8/finance/chart/BRL%3DX?interval=5m&range=5d");
    const m=r.chart.result[0].meta;
    if(m.symbol!=="BRL=X"||m.currency!=="BRL")throw Error("Moeda inválida");
    return cotacaoFX(m.regularMarketPrice,m.regularMarketTime,"Yahoo Finance · mercado");
  };
  const resultados=await Promise.allSettled([awesome(),yahoo("query1"),yahoo("query2")]);
  const hoje=dia(Date.now()/1000,"America/Sao_Paulo"),sessao=ultimaSessaoFX(hoje);
  const prioridade=c=>c.fonte.startsWith("AwesomeAPI")?1:0;
  const precos=resultados.filter(r=>r.status==="fulfilled").map(r=>r.value)
    .sort((a,b)=>dataComparavelFX(b.data,sessao).localeCompare(dataComparavelFX(a.data,sessao))||prioridade(b)-prioridade(a)||b.timestamp-a.timestamp);
  // Não perder o fechamento brasileiro em fins de semana ou véspera de feriado.
  if(precos[0]?.data>=sessao)return resposta(200,precos[0]);
  try{
    const r=await consultar("https://api.frankfurter.dev/v2/rate/USD/BRL");
    if(r.base==="USD"&&r.quote==="BRL"&&Number.isFinite(r.rate)&&r.rate>0&&/^\d{4}-\d{2}-\d{2}$/.test(r.date)&&
       r.date<=hoje&&Date.now()-Date.parse(r.date)<8*86400000&&(!precos.length||r.date>precos[0].data))
      return resposta(200,{valor:r.rate,data:r.date,moeda:"BRL",fonte:"Frankfurter · referência diária",tipoCotacao:"referencia"});
  }catch{}
  if(precos.length)return resposta(200,precos[0]);
  return resposta(502,{error:"USD/BRL sem cotação válida."});
}
export async function handler(event) {
  if(event.httpMethod!=="GET")return resposta(405,{});
  const {symbol="",tipo=""}=event.queryStringParameters||{};
  if(tipo==="btc"){
    if(symbol!=="BTC-BRL")return resposta(400,{});
    const valido=(valor,ts)=>Number.isFinite(valor)&&valor>0&&Number.isFinite(ts)&&
      Date.now()-ts*1000<3600000&&ts*1000<=Date.now()+60000;
    const preco=(valor,ts,fonte)=>resposta(200,{ticker:symbol,moeda:"BRL",valor,
      data:dia(ts,"America/Sao_Paulo"),fonte});
    try{
      const {bitcoin}=await consultar("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=brl&include_last_updated_at=true");
      if(valido(bitcoin.brl,bitcoin.last_updated_at))return preco(bitcoin.brl,bitcoin.last_updated_at,"CoinGecko");
    }catch{}
    try{
      const r=await consultar("https://query1.finance.yahoo.com/v8/finance/chart/BTC-BRL?interval=5m&range=1d");
      const m=r.chart.result[0].meta;
      if(m.symbol===symbol&&m.currency==="BRL"&&valido(m.regularMarketPrice,m.regularMarketTime))
        return preco(m.regularMarketPrice,m.regularMarketTime,"Yahoo Finance");
    }catch{}
    return resposta(502,{error:"BTC/BRL sem cotação recente."});
  }
  if(tipo==="fx")return cambioComercial();
  const cambio=false, londres=tipo==="lse", brasil=tipo==="br";
  if(!["fx","lse","br","us"].includes(tipo)||(!cambio&&!/^[A-Z0-9][A-Z0-9.-]{0,13}$/.test(symbol)))return resposta(400,{});
  if(londres&&!["SMH.L","CSPX.L","CNDX.L","SEMI.L"].includes(symbol))return resposta(400,{});
  const ticker=cambio?"BRL=X":brasil?symbol+".SA":symbol;
  const moeda=cambio||brasil?"BRL":"USD";
  try{
    const range=cambio?"5d":"10y";
    const url="https://query1.finance.yahoo.com/v8/finance/chart/"+encodeURIComponent(ticker)+"?interval="+(range==="5d"?"1d":"1mo")+"&range="+range+"&events=div%2Csplits";
    const c=(await consultar(url)).chart.result[0],meta=c.meta;
    if(meta.symbol!==ticker||meta.currency!==moeda||!(meta.regularMarketPrice>0)||!meta.regularMarketTime ||
       (londres&&meta.exchangeName!=="LSE")) throw Error("Ativo ou moeda divergente");
    const zona=meta.exchangeTimezoneName||"UTC";
    const eventos=Object.values(c.events?.splits||{}).filter(e=>e.numerator>0&&e.denominator>0&&e.date)
      .map(e=>({data:dia(e.date,zona),antes:e.denominator,depois:e.numerator}));
    const distribuicoes=Object.values(c.events?.dividends||{}).filter(e=>e.amount>0&&e.date&&(!e.currency||e.currency===moeda))
      .map(e=>({ex:dia(e.date,zona),valor:e.amount}));
    const data=dia(meta.regularMarketTime,zona);
    if(Date.now()-meta.regularMarketTime*1000>7*86400000) throw Error("Cotação antiga");
    return resposta(200,{ticker,moeda,valor:meta.regularMarketPrice,data,fonte:"Yahoo Finance",eventos,distribuicoes});
  }catch{
    return resposta(502,{error:"Consulta indisponível ou sem preço válido na moeda esperada."});
  }
}

