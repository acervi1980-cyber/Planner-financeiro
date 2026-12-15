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
export async function handler(event) {
  if(event.httpMethod!=="GET")return resposta(405,{});
  const {symbol="",tipo=""}=event.queryStringParameters||{};
  const cambio=tipo==="fx", londres=tipo==="lse", brasil=tipo==="br";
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
    if(cambio)try{
      const r=await consultar("https://api.frankfurter.dev/v2/rate/USD/BRL");
      if(r.base==="USD"&&r.quote==="BRL"&&r.rate>0&&r.date)return resposta(200,{valor:r.rate,data:r.date,moeda:"BRL",fonte:"Frankfurter · referência diária"});
    }catch{}
    return resposta(502,{error:"Consulta indisponível ou sem preço válido na moeda esperada."});
  }
}
