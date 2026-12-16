// Node 22+. Somente loopback. Nenhum diretório é servido automaticamente.
import http from "node:http";
import {readFile} from "node:fs/promises";
const port=3119;
const files=new Set(["vendor/pdf.min.mjs","vendor/pdf.worker.min.mjs","referencia.js","bastter-ir.js","index.html","app.js","patrimonio.js","fiscal.js","painel-ir.js","relatorio.js","cliente.js","style.css","ir.css"]);
const fun=new Set(["cnpj","brapi-quotes","mercado","finnhub-quote","dadosb3-dividends","brapi-dividends"]);
const mime={mjs:"text/javascript",html:"text/html",css:"text/css",js:"text/javascript"};
http.createServer(async(req,res)=>{
  res.setHeader("Cache-Control","no-store");
  res.setHeader("Cross-Origin-Resource-Policy","same-origin");
  res.setHeader("X-Frame-Options","DENY");
  if(req.headers.host!=="127.0.0.1:"+port||req.method!=="GET"||req.headers["sec-fetch-site"]==="cross-site"){
    res.writeHead(403).end();return;
  }
  try{
    const url=new URL(req.url,"http://127.0.0.1:"+port);
    const file=url.pathname.slice(1)||"index.html";
    if(files.has(file)){
      const content=await readFile(new URL(file,import.meta.url));
      res.setHeader("Content-Type",mime[file.split(".").pop()]+"; charset=utf-8");
      res.end(content);return;
    }
    const name=file.split("/").pop();
    if(!fun.has(name)||file!==".netlify/functions/"+name){res.writeHead(404).end();return}
    const api=await import("./netlify/functions/"+name+".mjs");
    res.setHeader("Content-Type","application/json");
    if(api.handler){
      const out=await api.handler({httpMethod:"GET",queryStringParameters:Object.fromEntries(url.searchParams)});
      res.writeHead(out.statusCode).end(out.body);
    }else{
      const out=await api.default(new Request(url));
      res.writeHead(out.status).end(await out.text());
    }
  }catch{res.writeHead(502).end('{"error":"Consulta indisponível"}')}
}).listen(port,"127.0.0.1",()=>console.log("Planner local em http://127.0.0.1:"+port));
