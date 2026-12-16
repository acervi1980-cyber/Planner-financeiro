// Referências consolidadas em centavos. Não são movimentações.
function lerReferencia(texto){
  const partes=texto.trim().split(/[;\s]+/);
  if(partes.length!==16||!/^20\d\d$/.test(partes[0])||partes.slice(1).some(v=>!/^\d{1,10}([,.]\d{1,2})?$/.test(v)))
    throw Error("Informe ano, total do calendário, doze meses, pagos e a receber, sem separador de milhar.");
  const [ano,total,...valores]=partes.map((v,i)=>i?Math.round(Number(v.replace(",","."))*100):Number(v));
  const meses=valores.slice(0,12),[pagos,pendentes]=valores.slice(12);
  const soma=meses.reduce((s,n)=>s+n,0);
  return {ano,total,meses,soma,pagos,pendentes,diferenca:total-soma};
}
if(typeof module!=="undefined")module.exports=lerReferencia;
