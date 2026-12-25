window.addEventListener('online',()=>{if(mainTab==='more'&&moreSub==='settings')render()});
window.addEventListener('offline',()=>{toast('Offline-Modus aktiv — App läuft lokal weiter');if(appMode==='nwos'&&nwT==='nw_info')render()});
if(!('serviceWorker' in navigator)){pwaSwState='unsupported'}
else if(location.protocol==='file:'){pwaSwState='file'}
else{
  window.addEventListener('load',()=>{
    navigator.serviceWorker.register('./sw.js').then(reg=>{
      pwaSwState=reg.active||reg.installing||reg.waiting?'active':'checking';
      if(appMode==='nwos'&&nwT==='nw_info')render();
    }).catch(()=>{pwaSwState='file'});
  });
}
