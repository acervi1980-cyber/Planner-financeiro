const reply=(statusCode,ob)=>({statusCode,headers:{"Content-Type":"application/json","Cache-Control":statusCode===200?"public, max-age=86400":"no-store"},body:JSON.stringify(ob)});
export async function handler(event){
  if(event.httpMethod!=="GET")return reply(405,{});
  const {symbol,kind}=event.queryStringParameters||{};
  if(!["fii","stock"].includes(kind)||!/^[A-Z0-9]{4}\d{1,2}$/.test(symbol||""))return reply(400,{});
  const path=kind==="fii"?"fii/list":"stocks/profile";
  const headers={Accept:"application/json"};
  if(process.env.BRAPI_TOKEN)headers.Authorization="Bearer "+process.env.BRAPI_TOKEN;
  try{
    const res=await fetch("https://brapi.dev/api/v2/"+path+"?symbols="+symbol,{headers,signal:AbortSignal.timeout(6500)});
    if(!res.ok)return reply(res.status,{});
    const data=await res.json();
    const row=kind==="fii"?data.fiis.find(x=>x.symbol===symbol):data.results.find(x=>x.symbol===symbol&&!x.changed)?.data;
    const cnpj=String(row?.cnpj||"").replace(/[.\/-]/g,"");
    if(!/^\d{14}$/.test(cnpj))return reply(404,{});
    return reply(200,{symbol,cnpj});
  }catch{return reply(502,{})}
}
