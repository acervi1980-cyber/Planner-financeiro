// A chave do armazenamento é derivada exclusivamente do usuário autenticado.
// Não há endpoint de listagem de contas ou seleção de ID de outra carteira.
import { getUser, login, logout, acceptInvite, recoverPassword, requestPasswordRecovery, verifyRequestOrigin } from "@netlify/identity";
import { getStore } from "@netlify/blobs";
const headers = {"Cache-Control":"private, no-store", "Content-Type":"application/json; charset=utf-8", "X-Content-Type-Options":"nosniff"};
const out = (status, body) => new Response(JSON.stringify(body), {status,headers});
const classes = new Set(["Ações Brasil","FIIs","ETFs Brasil","Stocks","ETFs Internacionais","REITs","Bitcoin","Reserva de emergência","Outros BRL","Outros USD"]);
const usd = new Set(["Stocks","ETFs Internacionais","REITs","Bitcoin","Outros USD"]);
const tickerRx = /^[A-Z0-9][A-Z0-9.-]{0,15}$/;
const validDate = d => typeof d==="string" && /^\d{4}-\d{2}-\d{2}$/.test(d) && Number.isFinite(Date.parse(d+"T00:00:00Z")) && new Date(d+"T00:00:00Z").toISOString().slice(0,10)===d;
const n = (v,min=0,max=1e12) => typeof v==="number" && Number.isFinite(v) && v>=min && v<=max;
const posKey = m => m.classe+"|"+m.ticker;
export function validatePortfolio(data) {
  if(!data || !Array.isArray(data.movimentos) || data.movimentos.length>5000 || !Array.isArray(data.cotacoes) || data.cotacoes.length>500) throw Error("Dados inválidos");
  const seen=new Set(), saldos=new Map();
  const movimentos=data.movimentos.map(m=>{
    if(!m || !classes.has(m.classe)||!tickerRx.test(m.ticker)||!["compra","venda","provento","saldo"].includes(m.tipo)||!validDate(m.data)||
       typeof m.id!=="string"||!/^[a-f0-9-]{36}$/.test(m.id)||seen.has(m.id)||!n(m.valor,0.00000001)||
       (m.tipo!=="provento"&&!n(m.qtd,0.000000000001))|| (m.tipo==="provento"&&m.qtd!==0)) throw Error("Movimentação inválida");
    seen.add(m.id);
    return {id:m.id,ticker:m.ticker,classe:m.classe,moeda:usd.has(m.classe)?"USD":"BRL",tipo:m.tipo,data:m.data,qtd:m.qtd,valor:m.valor};
  }).sort((a,b)=>a.data.localeCompare(b.data));
  for(const m of movimentos){
    if(m.tipo==="provento")continue;
    const key=posKey(m), q=(saldos.get(key)||0)+(m.tipo==="compra"||m.tipo==="saldo"?m.qtd:-m.qtd);
    if(q < -1e-8)throw Error("Venda acima do saldo registrado na data.");
    saldos.set(key,Math.max(0,q));
  }
  const cotacoes=data.cotacoes.map(c=>{
    if(!c||!classes.has(c.classe)||!tickerRx.test(c.ticker)||!validDate(c.data)||!n(c.valor,0.00000001)||!["Mercado","Manual"].includes(c.fonte))throw Error("Cotação inválida");
    return {ticker:c.ticker,classe:c.classe,valor:c.valor,data:c.data,fonte:c.fonte};
  });
  const metas={};
  if(data.metas!==undefined){
    if(!data.metas||typeof data.metas!=="object"||Array.isArray(data.metas))throw Error("Dados inválidos");
    for(const [classe,pct] of Object.entries(data.metas)){
      if(!classes.has(classe)||!n(pct,0,100))throw Error("Dados inválidos");
      metas[classe]=pct;
    }
    const soma=Object.values(metas).reduce((a,b)=>a+b,0);
    if(soma!==0&&Math.abs(soma-100)>0.001)throw Error("Dados inválidos");
  }
  return {movimentos,cotacoes,metas};
}
export default async function handler(req) {
  if(!["GET","POST"].includes(req.method))return out(405,{error:"Método não permitido."});
  let action="", body={};
  try {
    if(req.method==="POST"){
      // Todas as mutações, inclusive login, têm proteção CSRF.
      if(req.headers.get("origin")!==new URL(req.url).origin)return out(403,{error:"Origem inválida."});
      verifyRequestOrigin(req);
      if(!req.headers.get("content-type")?.startsWith("application/json"))return out(415,{error:"Formato inválido."});
      const raw=await req.text();
      if(raw.length>1500000)return out(413,{error:"Arquivo muito grande."});
      body=JSON.parse(raw); action=body.action;
      const email=typeof body.email==="string"?body.email.trim():"";
      const password=typeof body.password==="string"?body.password:"";
      if(action==="login"){
        if(!email||email.length>254||!password||password.length>1024)return out(400,{error:"Informe e-mail e senha."});
        await login(email,password);return out(200,{ok:true});
      }
      if(action==="invite"||action==="recover"){
        if(typeof body.token!=="string"||!body.token||body.token.length>4096||password.length<12||password.length>1024)return out(400,{error:"Use uma senha de pelo menos 12 caracteres."});
        if(action==="invite")await acceptInvite(body.token,password);
        else await recoverPassword(body.token,password);
        return out(200,{ok:true});
      }
      if(action==="requestRecovery"){
        if(email&&email.length<=254)try{await requestPasswordRecovery(email)}catch{}
        return out(200,{ok:true});
      }
      if(action==="logout"){await logout();return out(200,{ok:true});}
      if(action!=="save")return out(400,{error:"Ação inválida."});
    }
    const user=await getUser();
    if(!user?.id)return out(401,{error:"Entre com sua conta."});
    const key="user-"+user.id;
    const store=getStore({name:"cervi-carteiras-v1",consistency:"strong"});
    if(req.method==="GET"){
      const entry=await store.getWithMetadata(key,{type:"json"});
      return out(200,{email:user.email,revision:entry?.etag??null,data:entry?.data??{movimentos:[],cotacoes:[]}});
    }
    const data=validatePortfolio(body.data);
    if(body.revision!==null && (typeof body.revision!=="string"||body.revision.length>256))return out(400,{error:"Revisão inválida."});
    const result=await store.setJSON(key,data,body.revision===null?{onlyIfNew:true}:{onlyIfMatch:body.revision});
    if(!result.modified)return out(409,{error:"Carteira alterada em outra sessão. Recarregue antes de tentar novamente."});
    const entry=await store.getWithMetadata(key,{type:"json"});
    return out(200,{email:user.email,revision:entry?.etag??null,data:entry?.data??data});
  } catch(e) {
    // Não registrar tokens, senhas nem informações da carteira.
    if(["login","invite","recover"].includes(action))return out(401,{error:"Não foi possível entrar. Confira suas credenciais ou a validade do convite."});
    if(action==="save" && e?.message==="Venda acima do saldo registrado na data.")return out(422,{error:e.message});
    if(action==="save" && ["Movimentação inválida","Cotação inválida","Dados inválidos"].includes(e?.message))return out(422,{error:e.message});
    return out(503,{error:"Serviço indisponível. Nenhum dado deve ser considerado salvo sem confirmação."});
  }
}
