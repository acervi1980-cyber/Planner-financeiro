(() => {
  'use strict';
  const cloudMode = new URLSearchParams(location.search).get('nuvem') === '1';
  const loadApp = () => new Promise((resolve,reject) => {
    const script=document.createElement('script'); script.src='app.js?v=1.9.48'; script.onload=resolve; script.onerror=reject; document.body.append(script);
  });
  if (!cloudMode) { loadApp().catch(()=>alert('Não foi possível abrir o aplicativo. Recarregue a página.')); return; }
  const base='https://pxkqyxdtgdnizeefxsft.supabase.co';
  const key='sb_publishable_3bvjMcyp_zLHNw8F6wOI3g__VwtUeIp';
  const $=id=>document.getElementById(id);
  const gate=$('cerviCloudGate'), login=$('cloudLogin'), setup=$('cloudSetPassword'), migration=$('cloudMigration');
  gate.hidden=false;
  const keys=['planner-ref','planner-serie-v1','planner-passive-settings','planner-metas-classe-v1','planner-usdbrl-v1','planner-theme','planner-summary-currency','planner-movement-currency','planner-quotes-status-v2','planner-proventos-dia'];
  const synced=new Set(['planner',...keys]);
  let session=null, refreshing=null, revision=0, storage=new Map(), dirty=0, saved=0, timer=null, saving=null, conflict=false, started=false, closing=false;
  const say=t=>$('cloudMessage').textContent=t;
  const status=(t,error=false)=>{ $('cloudStatus').textContent=t; $('cloudStatus').dataset.error=error?'1':'0'; };
  async function request(path, method='GET', data, token) {
    const headers={apikey:key,Accept:'application/json'};
    if(token)headers.Authorization='Bearer '+token;
    if(data!==undefined)headers['Content-Type']='application/json';
    const response=await fetch(base+path,{method,headers,body:data===undefined?undefined:JSON.stringify(data),cache:'no-store',referrerPolicy:'no-referrer'});
    const body=await response.json().catch(()=>null);
    if(!response.ok){ const e=new Error('Não foi possível concluir a solicitação.');e.code=body?.code;e.status=response.status;throw e; }
    return body;
  }
  function setSession(data) {
    if(!data?.access_token||!data?.refresh_token)throw Error('Sessão inválida.');
    session={access_token:data.access_token,refresh_token:data.refresh_token,expires_at:Number(data.expires_at)||Date.now()/1000+Number(data.expires_in||3600),user:data.user};
  }
  async function token() {
    if(!session)throw Error('Entre novamente.');
    if(session.expires_at>Date.now()/1000+90)return session.access_token;
    if(!refreshing)refreshing=request('/auth/v1/token?grant_type=refresh_token','POST',{refresh_token:session.refresh_token}).then(setSession).finally(()=>{refreshing=null;});
    await refreshing; return session.access_token;
  }
  async function own() { return request('/rest/v1/portfolio_snapshots?select=snapshot,revision','GET',undefined,await token()); }
  function validate(s) {
    if(!s||!Array.isArray(s.ativos)||s.ativos.some(a=>!a||typeof (a.t||a.ticker)!=='string'))throw Error('Carteira inválida.');
    if(new TextEncoder().encode(JSON.stringify(s)).length>1900000)throw Error('Carteira maior que o limite de armazenamento.');
    return s;
  }
  function snapshot() {
    const s={ativos:JSON.parse(storage.get('planner')||'[]'),storage:{}};
    for(const k of keys)if(storage.has(k))s.storage[k]=storage.get(k);
    return validate(s);
  }
  function hydrate(s) {
    validate(s); const m=new Map([['planner',JSON.stringify(s.ativos)]]);
    for(const k of keys)if(typeof s.storage?.[k]==='string')m.set(k,s.storage[k]);
    storage=m;
  }
  function fromLocal() {
    const raw=window.localStorage.getItem('planner');
    if(!raw)throw Error('Nenhuma carteira local encontrada neste navegador.');
    const s={ativos:JSON.parse(raw),storage:{}};
    for(const k of keys){const v=window.localStorage.getItem(k);if(v!==null)s.storage[k]=v;}
    return validate(s);
  }
  async function put(s,expected) {
    const next=await request('/rest/v1/rpc/save_own_portfolio','POST',{p_snapshot:validate(s),p_expected_revision:expected},await token());
    if(!Number.isSafeInteger(next)||next!==expected+1)throw Error('Resposta inesperada ao salvar.');
    return next;
  }
  const canonical = x => Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;
  async function initial(s) {
    if(revision!==0)throw Error('Já existe uma carteira na nuvem.');
    const next=await put(s,0);
    const rows=await own();
    if(rows.length!==1||rows[0].revision!==next||JSON.stringify(canonical(rows[0].snapshot))!==JSON.stringify(canonical(s)))throw Error('Não foi possível confirmar a cópia. Entre novamente; a carteira local continua intacta.');
    revision=next;hydrate(rows[0].snapshot);await activate();
  }
  function changed(k) { if(!synced.has(k)||!started)return;dirty++;status('Alterações pendentes de sincronização…');clearTimeout(timer);timer=setTimeout(()=>flush(),900); }
  async function flush(){
    clearTimeout(timer);if(conflict)return false;
    if(saving)return saving;
    if(saved===dirty)return true;
    saving=(async()=>{try{while(saved!==dirty){const v=dirty,s=snapshot();status('Sincronizando carteira…');revision=await put(s,revision);saved=v;}status('Carteira salva na nuvem · '+new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}));return true;}catch(e){conflict=e.code==='40001';status(conflict?'Outra sessão alterou a carteira. Exporte um backup antes de sair; não sobrescreveremos a versão na nuvem.':'Falha ao sincronizar. Use Salvar na nuvem novamente ou exporte um backup antes de fechar.',true);return false;}finally{saving=null;}})();
    return saving;
  }
  async function activate(){
    window.cerviStorage={getItem:k=>storage.get(String(k))??null,setItem(k,v){k=String(k);v=String(v);if(storage.get(k)===v)return;storage.set(k,v);changed(k);},removeItem(k){k=String(k);if(storage.delete(k))changed(k);}};
    started=true;
    $('cloudAccess').hidden=true;$('cloudSaveNow').hidden=false;$('cloudLogout').hidden=false;$('cloudStatus').hidden=false;
    status('Carteira carregada da nuvem.');
    try { await loadApp(); gate.hidden=true;document.documentElement.classList.remove('cervi-cloud-pending'); }
    catch { started=false;say('Falha ao carregar a plataforma. Recarregue e entre novamente.'); }
  }
  async function afterLogin(){
    const user=await request('/auth/v1/user','GET',undefined,await token());
    if(!user?.id)throw Error('Não foi possível validar a conta.');
    const rows=await own();
    if(!Array.isArray(rows)||rows.length>1)throw Error('Resposta inesperada da nuvem.');
    login.hidden=true;setup.hidden=true;
    if(rows.length===1){revision=rows[0].revision;hydrate(rows[0].snapshot);await activate();return;}
    migration.hidden=false;$('cloudTitle').textContent='Primeiro acesso';
    let count=0;try{count=fromLocal().ativos.length;}catch{}
    $('cloudMigrationInfo').textContent=count?count+' ativos encontrados neste navegador. Copie-os para sua conta, preservando a carteira original.':'Nenhum ativo local encontrado. Faça o primeiro acesso no computador onde está sua carteira ou importe o backup.';
    $('cloudMigrate').disabled=!count;say('Conectado como '+user.email+'. Nenhum dado foi transferido ainda.');
  }
  async function run(button,action){ if(button.disabled)return;button.disabled=true;try{await action();}catch(e){say(e.code==='40001'?'Outra sessão já criou ou alterou a carteira. Entre novamente.':e.message||'Não foi possível concluir.');}finally{button.disabled=false;} }
  login.onsubmit=e=>{e.preventDefault();run(login.querySelector('[type=submit]'),async()=>{say('Entrando…');try{setSession(await request('/auth/v1/token?grant_type=password','POST',{email:$('cloudEmail').value.trim(),password:$('cloudPassword').value}));$('cloudPassword').value='';await afterLogin();}catch(e){$('cloudPassword').value='';throw Error(e.status===400?'E-mail ou senha inválidos.': 'Não foi possível entrar ou carregar a carteira. Tente novamente.');}});};
  $('cloudRecover').onclick=()=>run($('cloudRecover'),async()=>{if(!$('cloudEmail').reportValidity())return;await request('/auth/v1/recover?redirect_to='+encodeURIComponent(location.origin+'/?nuvem=1'),'POST',{email:$('cloudEmail').value.trim()});say('Se o e-mail estiver cadastrado, você receberá instruções para redefinir a senha.');});
  $('cloudMigrate').onclick=()=>run($('cloudMigrate'),async()=>{const s=fromLocal();if(!s.ativos.length)return;if(!confirm('Copiar '+s.ativos.length+' ativos para esta conta? A carteira local será preservada.'))return;say('Copiando e conferindo…');await initial(s);});
  $('cloudBackupFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const b=JSON.parse(await f.text()),s=validate({ativos:b.ativos,storage:{...(typeof b.referencia==='string'?{'planner-ref':b.referencia}:{}),...(Array.isArray(b.serieMercado)?{'planner-serie-v1':JSON.stringify(b.serieMercado)}:{})}});if(!s.ativos.length)throw Error('Backup sem ativos.');if(confirm('Importar '+s.ativos.length+' ativos nesta conta?'))await initial(s);}catch(e){say(e.message);}finally{e.target.value='';}};
  $('cloudEmpty').onclick=()=>run($('cloudEmpty'),async()=>{if(confirm('Criar uma carteira nova e vazia? Para recuperar uma carteira existente, volte ao computador original ou importe o backup.'))await initial({ativos:[],storage:{}});});
  $('cloudSaveNow').onclick=()=>flush();
  $('cloudLogout').onclick=async()=>{if(closing)return;closing=true;try{if(!await flush()){alert('Há alterações não sincronizadas. Exporte um backup antes de sair.');return;}try{await request('/auth/v1/logout?scope=local','POST',undefined,await token());}catch{}session=null;storage.clear();location.replace(location.origin+'/?nuvem=1');}finally{closing=false;}};
  window.addEventListener('beforeunload',e=>{if(dirty!==saved){e.preventDefault();e.returnValue='';}});
  const fragment=new URLSearchParams(location.hash.slice(1));
  if(fragment.has('access_token')&&['invite','recovery'].includes(fragment.get('type'))){
    try{setSession(Object.fromEntries(fragment));history.replaceState(null,'',location.pathname+location.search);login.hidden=true;setup.hidden=false;$('cloudTitle').textContent='Defina sua senha';say('Escolha uma senha exclusiva para a Cervi Capital.');}
    catch{say('Link inválido ou expirado. Solicite nova senha.');}
  }
  setup.onsubmit=e=>{e.preventDefault();run(setup.querySelector('button'),async()=>{await request('/auth/v1/user','PUT',{password:$('cloudNewPassword').value},await token());$('cloudNewPassword').value='';await afterLogin();});};
})();

