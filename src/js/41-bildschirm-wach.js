let wakeLock=null;
async function syncWakeLock(){
  const want=!!(S2&&S.nw&&S.nw.wakeLock&&document.visibilityState==='visible');
  if(!('wakeLock' in navigator)){wlActive=false;return}
  if(want){
    if(wakeLock)return;
    try{
      wakeLock=await navigator.wakeLock.request('screen');
      wlActive=true;
      wakeLock.addEventListener('release',()=>{wakeLock=null;wlActive=false;if(S2&&(T==='tr'||nwT==='nw_tr'))updateWakeBtn()});
      updateWakeBtn();
    }catch(x){wlActive=false;updateWakeBtn()}
  }else if(wakeLock){
    try{await wakeLock.release()}catch(x){}
    wakeLock=null;wlActive=false;updateWakeBtn();
  }
}
function updateWakeBtn(){
  document.querySelectorAll('.wk-btn').forEach(b=>{
    const on=!!S.nw.wakeLock;
    b.classList.toggle('on',on);
    b.textContent=on?(wlActive?'Display: wach':'Display: bereit'):'Display: normal';
  });
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){if(tmEnd)syncTimer();syncWakeLock();if(!S2&&S.nw.pendingSrpe&&Date.now()-S.nw.pendingSrpe.ts>=18e5)render()}else{syncWakeLock()}});
// Zurück-Geste: je offener Ebene ein Eintrag im Browserverlauf (K5)
try{history.replaceState({fpd:0},'')}catch(x){}
