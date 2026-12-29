import { getUser } from "@netlify/identity";
import { handler as market } from "../lib/mercado-core.mjs";
export default async (req)=>{
  if(req.method!=="GET")return new Response("",{status:405});
  try{
    const user=await getUser();
    if(!user?.id)return new Response("",{status:401,headers:{"Cache-Control":"no-store"}});
    const queryStringParameters=Object.fromEntries(new URL(req.url).searchParams);
    const r=await market({httpMethod:"GET",queryStringParameters});
    return new Response(r.body,{status:r.statusCode,headers:{...r.headers,"Cache-Control":"private, max-age=120"}});
  }catch{return new Response("",{status:503,headers:{"Cache-Control":"no-store"}})}
}
