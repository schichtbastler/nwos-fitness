window.addEventListener('online',()=>{if(mainTab==='more'&&moreSub==='settings')render()});
window.addEventListener('offline',()=>{toast('Offline-Modus aktiv — App läuft lokal weiter');if(appMode==='nwos'&&nwT==='nw_info')render()});
// ---- Neue Version finden und anbieten ----
const updHoeher=(a,b)=>{const p=String(a).split('.').map(Number),q=String(b).split('.').map(Number);for(let i=0;i<3;i++)if((p[i]||0)!==(q[i]||0))return (p[i]||0)>(q[i]||0);return false};
// Fragt den aktiven Hintergrunddienst nach seiner Version. Ältere Fassungen antworten nicht, dann bleibt alles wie es ist.
function updFragen(){
  const sw=navigator.serviceWorker.controller;
  return new Promise(ok=>{
    if(!sw)return ok('');
    const k=new MessageChannel(),t=setTimeout(()=>ok(''),1500);
    k.port1.onmessage=e=>{clearTimeout(t);ok(String(e.data||''))};sw.postMessage('version',[k.port2]);
  }).then(v=>{if(v&&updHoeher(v,APP_VERSION)&&updNeu!==v){updNeu=v;deferRender()}return v});
}
function updSuchen(sofort){
  if(!('serviceWorker' in navigator)||location.protocol==='file:')return Promise.resolve('aus');
  if(navigator.onLine===false)return Promise.resolve('offline');
  if(!sofort&&Date.now()-updLetzt<10*6e4)return Promise.resolve('');
  updLetzt=Date.now();
  return navigator.serviceWorker.getRegistration().then(async reg=>{
    if(!reg)return 'aus';
    await reg.update();
    const neu=reg.installing||reg.waiting;
    if(neu)await new Promise(ok=>{const t=setTimeout(ok,60000),f=()=>{if(/^(activated|redundant)$/.test(neu.state)){clearTimeout(t);ok()}};neu.addEventListener('statechange',f);f()});
    if(neu&&neu.state!=='activated')return 'offline';
    await new Promise(ok=>setTimeout(ok,150));
    await updFragen();return updNeu?'neu':'aktuell';
  }).catch(()=>'offline');
}
// Liegt die App im Hintergrund und ist nichts offen, wird sie von selbst neu geladen. Pro Version nur ein Versuch.
function updStill(){
  if(!updNeu||S2||tmEnd||navDepth()>0||undoFn)return;
  try{if(sessionStorage.getItem('fp2_upd')===updNeu)return;sessionStorage.setItem('fp2_upd',updNeu)}catch(x){return}
  location.reload();
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')updSuchen();else updStill()});
window.addEventListener('online',()=>updSuchen());
setInterval(()=>{if(document.visibilityState==='visible')updSuchen()},30*6e4);
if(!('serviceWorker' in navigator)){pwaSwState='unsupported'}
else if(location.protocol==='file:'){pwaSwState='file'}
else{
  navigator.serviceWorker.addEventListener('controllerchange',()=>updFragen());
  window.addEventListener('load',()=>{
    navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
      pwaSwState=reg.active||reg.installing||reg.waiting?'active':'checking';
      if(appMode==='nwos'&&nwT==='nw_info')render();
      updSuchen();
    }).catch(()=>{pwaSwState='file'});
  });
}
