// Seite erst neu aufbauen, wenn kein Finger tippt und kein Feld bearbeitet wird. Sonst geht der nächste Tipp verloren (S2)
let rTimer=0,liveTimer=0,ptrDown=false;
document.addEventListener('pointerdown',()=>{ptrDown=true},true);
['pointerup','pointercancel'].forEach(t=>document.addEventListener(t,()=>{ptrDown=false},true));
function inField(){const a=document.activeElement;return !!(a&&a.closest&&a.closest('main')&&a.tagName==='INPUT'&&/^(number|text|search)$/.test(a.type))}
function deferRender(){clearTimeout(rTimer);rTimer=setTimeout(()=>{if(ptrDown||inField())deferRender();else render()},220)}
function schedLive(){clearTimeout(liveTimer);liveTimer=setTimeout(()=>{if(ptrDown)schedLive();else liveSync()},220)}
// Nur die abhängigen Anzeigen im laufenden Training aktualisieren, Eingabefelder bleiben unberührt
function liveSync(){
  if(!S2||mainTab!=='tr'||appMode!=='nwos'||sub)return;
  const tmp=document.createElement('div');tmp.innerHTML=vNwTr();applyLangDom(tmp);
  document.querySelectorAll('main [data-live]').forEach(el=>{
    const n=tmp.querySelector(`[data-live="${el.dataset.live}"]`);
    if(n&&n.innerHTML!==el.innerHTML&&!el.contains(document.activeElement))el.innerHTML=n.innerHTML;
  });
}
// Breite Tabellen in einem eigenen Rahmen seitlich schieben (K1)
function wrapTables(root){
  if(!root)return;
  root.querySelectorAll('table').forEach(t=>{
    if(t.parentElement.classList.contains('tbl-x'))return;
    const w=document.createElement('div');w.className='tbl-x';t.replaceWith(w);w.appendChild(t);
    if(t.offsetWidth>w.clientWidth+1){w.classList.add('wide');w.tabIndex=0}
  });
}
// Hinweis auf eine neue Version, nie während eines Trainings oder beim Bearbeiten
function updHinweis(){
  if(!updNeu||updWeg===updNeu||S2||D||wz||fdDraft)return '';
  return `<div class="upd-ban" role="status"><span><b>Neue Version ${X(updNeu)} ist da</b><small>Deine Daten bleiben erhalten.</small></span><div><button type="button" class="b" data-a="updSpaeter">Später</button><button type="button" class="b p" data-a="updLaden">Jetzt laden</button></div></div>`;
}
function render(){
  clearTimeout(rTimer);clearTimeout(liveTimer);
  applyModeUi();
  const nw=appMode==='nwos';
  if(nw&&mainTab==='tr'&&!S2)mainTab='today';
  const inTr=nw&&mainTab==='tr'&&!!S2&&!(sub&&sub.e);
  document.body.classList.toggle('in-tr',inTr);
  const bkN=bkNotice(),topBanners=updHinweis()+(nw?'':bkN)+(nw&&(mainTab!=='today'||dashSub||fdNav.length)?'':postSummaryCard())+(inTr?'':fosterPromptBanner());
  const tabs=nw?MAIN_TABS.filter(([k])=>k!=='tr'||S2):MAIN_TABS;
  $('nav').style.gridTemplateColumns=`repeat(${tabs.length},1fr)`;
  $('nav').innerHTML=tabs.map(([k,n])=>`<button data-a="navTab" data-i="${k}" class="${mainTab===k?'on':''}" aria-label="${n}">${NAV_ICO[k]}<span>${n}</span>${k==='tr'&&S2?'<span class="dot" title="Training aktiv"></span>':''}</button>`).join('');
  let bodyHtml='';
  if(sub&&sub.e)bodyHtml=vExDet(sub.e);
  else if(mainTab==='today'&&fdNav.length)bodyHtml=vFood();
  else if(mainTab==='today')bodyHtml=(appMode==='nwos'?vNwDash():vTodayClassic());
  else if(mainTab==='tr')bodyHtml=(appMode==='nwos'?vNwTr():vTr());
  else if(mainTab==='plan')bodyHtml=vPlanHub();
  else if(mainTab==='prog')bodyHtml=vProgHub();
  else bodyHtml=vMoreHub();
  $('main').innerHTML=topBanners+bodyHtml+(nw&&mainTab==='today'&&!dashSub&&!fdNav.length&&!sub?bkN:'');
  applyLangDom($('main'));
  wrapTables($('main'));
  applyLangDom($('#tm'));
  stopAni();
  if(!gripModal)stopGrip3D();
  const ai=sub&&sub.e?sub.e:(mainTab==='tr'&&S2?(S2.wu&&S2.wu.ani!=null&&S2.wu.items[S2.wu.ani]?S2.wu.items[S2.wu.ani].id:(S2.ani!=null&&S2.ex[S2.ani]?S2.ex[S2.ani].id:null)):null);
  if(ai&&ANI[ai]&&document.getElementById('ani'))startAni(ai);
  if(!gripModal&&mainTab==='plan'&&planSub==='grips'&&!sub&&!D&&!nwPlanDet&&!wz&&!cat){
    startGrip3D('gripGalStage',gripSel);
  }
  syncHist();
}
