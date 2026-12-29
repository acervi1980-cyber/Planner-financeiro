// Somente identificadores de mercado. Nunca enviar carteira, preço médio ou quantidades.
function resposta(statusCode,body) {
  return {statusCode,headers:{"Content-Type":"application/json","Cache-Control":statusCode===200?"public, max-age=240":"no-store"},body:JSON.stringify(body)};
}
async function consultar(url,extra={}) {
  const r=await fetch(url,{signal:AbortSignal.timeout(7000),headers:{Accept:"application/json",...extra}});
  if(!r.ok) throw Error("Fonte indisponível");
  return r.json();
}
const dia=(segundos,zona)=>new Intl.DateTimeFormat("sv-SE",{timeZone:zona}).format(new Date(segundos*1000));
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
  const cambio=tipo==="fx", londres=tipo==="lse", brasil=tipo==="br";
  if(!["fx","lse","br","us"].includes(tipo)||(!cambio&&!/^[A-Z0-9][A-Z0-9.-]{0,13}$/.test(symbol)))return resposta(400,{});
  if(londres&&!["SMH.L","CSPX.L","CNDX.L","SEMI.L"].includes(symbol))return resposta(400,{});
  const ticker=cambio?"BRL=X":brasil?symbol+".SA":symbol;
  const moeda=cambio||brasil?"BRL":"USD";
  // A carteira usa apenas a cotação: evitar baixar dez anos de histórico por ativo.
  for(const host of ["query1.finance.yahoo.com","query2.finance.yahoo.com"])try{
    const url="https://"+host+"/v8/finance/chart/"+encodeURIComponent(ticker)+"?interval=1d&range=5d";
    const c=(await consultar(url)).chart.result[0],meta=c.meta;
    if(meta.symbol!==ticker||meta.currency!==moeda||!(meta.regularMarketPrice>0)||!meta.regularMarketTime ||
       (londres&&meta.exchangeName!=="LSE"))throw Error("Ativo ou moeda divergente");
    const data=dia(meta.regularMarketTime,meta.exchangeTimezoneName||"UTC");
    const age=Date.now()-meta.regularMarketTime*1000;
    if(age>7*86400000||age< -60000)throw Error("Cotação antiga");
    return resposta(200,{ticker,moeda,valor:meta.regularMarketPrice,data,fonte:"Yahoo Finance",eventos:[],distribuicoes:[]});
  }catch{}
  if(brasil)try{
    const token=process.env.BRAPI_TOKEN||process.env.BRAPI_API_KEY||"";
    if(token||["PETR4","VALE3","MGLU3","ITUB4"].includes(symbol)){
      const r=await consultar("https://brapi.dev/api/v2/stocks/quote?symbols="+encodeURIComponent(symbol),token?{Authorization:"Bearer "+token}:{});
      const result=r.results?.[0],m=result?.data;
      const ts=typeof m?.regularMarketTime==="number"?m.regularMarketTime*1000:Date.parse(m?.regularMarketTime);
      const age=Date.now()-ts;
      if((m?.symbol||result?.symbol)===symbol&&m.currency==="BRL"&&m.regularMarketPrice>0&&Number.isFinite(age)&&age<=7*86400000&&age>=-60000)
        return resposta(200,{ticker,moeda,valor:m.regularMarketPrice,data:dia(ts/1000,"America/Sao_Paulo"),fonte:"brapi",eventos:[],distribuicoes:[]});
    }
  }catch{}
    if(cambio)try{
      const r=await consultar("https://api.frankfurter.dev/v2/rate/USD/BRL");
      if(r.base==="USD"&&r.quote==="BRL"&&r.rate>0&&r.date)return resposta(200,{valor:r.rate,data:r.date,moeda:"BRL",fonte:"Frankfurter · referência diária"});
    }catch{}
    return resposta(502,{error:"Consulta indisponível ou sem preço válido na moeda esperada."});
}

