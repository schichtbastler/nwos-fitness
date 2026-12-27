let histD=0,histWait=false,histOn=false;
function navDepth(){
  let d=mainTab!=='today'?1:0;
  if(D||nwPlanDet||wz||cat)d++;if(D&&ed.wahl)d++;
  if(mainTab==='today'&&dashSub)d++;
  if(mainTab==='today')d+=fdNav.length;
  if(sub)d+=sub.e&&sub.p?2:1;
  if(gripModal)d++;if(glModal)d++;if(obOpen)d++;if(dlgState)d++;
  return d;
}
function syncHist(){
  if(!histOn||histWait)return;
  const d=navDepth();
  try{
    while(histD<d){histD++;history.pushState({fpd:histD},'')}
    if(histD>d){histWait=true;history.go(d-histD);setTimeout(()=>{if(histWait){histWait=false;histD=navDepth()}},900)}
  }catch(x){histOn=false}
}
function stepBack(){
  if(dlgState){closeDlg();return}
  if(gripModal){gripModal='';renderGripModal();return}
  if(glModal){glModal='';renderGlossModal();return}
  if(obOpen){obOpen=false;obDraft=null;if(!S.nw.onboarded){S.nw.onboarded=true;save()}renderOnbModal();return}
  if(D||sub){act('back');return}
  if(nwPlanDet){nwPlanDet=null;render();return}
  if(wz){act('wzback');return}
  if(cat){cat=false;render();return}
  if(mainTab==='today'&&fdNav.length){act('fd','back');return}
  if(mainTab==='today'&&dashSub){dashSub=false;render();return}
  if(mainTab!=='today')act('navTab','today');
}
window.addEventListener('popstate',e=>{
  histD=(e.state&&e.state.fpd)||0;
  if(histWait){histWait=false;syncHist();return}
  if(navDepth()>histD){const w=histWait;histWait=true;stepBack();histWait=w}
  syncHist();
});
document.addEventListener('click',()=>syncHist());
document.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&e.target.tagName==='INPUT'&&e.target.closest('main')&&/^(number|text|search)$/.test(e.target.type))e.target.blur();
  setTimeout(syncHist,0);
});
// Zweiter Tab und Rückkehr aus dem Hintergrund (K6)
window.addEventListener('storage',e=>{if(e.key==='fp2')adoptRaw(e.newValue)});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){try{adoptRaw(localStorage.getItem('fp2'))}catch(x){}}});
const gmEl=document.getElementById('glossModal');
if(gmEl)gmEl.addEventListener('click',e=>{if(e.target===gmEl){glModal='';renderGlossModal()}});
const obEl=document.getElementById('onbModal');
if(obEl)obEl.addEventListener('click',e=>{if(e.target===obEl){obOpen=false;obDraft=null;if(!S.nw.onboarded){S.nw.onboarded=true;save()}renderOnbModal()}});
const dlgEl=document.getElementById('dlgModal');
if(dlgEl)dlgEl.addEventListener('click',e=>{if(e.target===dlgEl)closeDlg()});
const gripEl=document.getElementById('gripModal');
if(gripEl)gripEl.addEventListener('click',e=>{if(e.target===gripEl){gripModal='';renderGripModal()}});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(dlgState){closeDlg()}
    else if(gripModal){gripModal='';renderGripModal()}
    else if(glModal){glModal='';renderGlossModal()}
    else if(obOpen){obOpen=false;obDraft=null;if(!S.nw.onboarded){S.nw.onboarded=true;save()}renderOnbModal()}
  }
});

histOn=true;
render();
showNotice();
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}catch(x){}
if(loadErrRaw==null&&!S.nw.onboarded&&S.log.length===0&&!S2){obDraft=obInitDraft();obStep=1;obOpen=true;renderOnbModal()}
syncWakeLock();
if(tmEnd){syncTimer();if(tmEnd)tmr=setInterval(syncTimer,250)}
