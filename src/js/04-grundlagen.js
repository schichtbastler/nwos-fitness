const $=s=>document.querySelector(s),X=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),ex=id=>E.find(e=>e.id===id),all=()=>[...P,...S.cus],tg=(a,i)=>{const k=a.indexOf(i);k<0?a.push(i):a.splice(k,1)},today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let tmDur0=60,T='plans',sub=null,D=null,S2=null,tmr=null,tmEnd=0,left=0,pause=60,audioCtx=null,openLog={},logq='',statEx='',toastTmr=null,fq={lv:'',fav:false,q:'',g:'',fe:false,eq:'',arch:false,art:'',m:''};let esq='';let wz=null,cat=false;const saveAct=()=>{try{localStorage.setItem('fp2_pause',String(pause));if(S2)localStorage.setItem('fp2_act',JSON.stringify({s:S2,tmEnd,tmDur}));else localStorage.removeItem('fp2_act');return true}catch(x){if(S2){saveErr=true;showNotice()}return false}};try{const ps=+localStorage.getItem('fp2_pause');if(PAUSES.includes(ps))pause=ps;const ra=JSON.parse(localStorage.getItem('fp2_act')||'null');if(ra&&ra.s&&Array.isArray(ra.s.ex)&&ra.s.ex.length){ra.s.ex=ra.s.ex.filter(e=>e&&ex(e.id)&&Array.isArray(e.s));if(ra.s.ex.length){S2=ra.s;S2.ani=null;S2.swp=null;if(S2.wu)S2.wu.ani=null;T='tr';if(ra.tmEnd&&ra.tmEnd>Date.now()){tmEnd=ra.tmEnd;tmDur0=Math.max(5,+ra.tmDur||60,Math.ceil((tmEnd-Date.now())/1000))}}}}catch(x){}
const UI_ICO={book:'<svg viewBox="0 0 24 24" class="uico"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M8 7h8M8 11h8M8 15h5"/></svg>',moon:'<svg viewBox="0 0 24 24" class="uico"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',sun:'<svg viewBox="0 0 24 24" class="uico"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',plates:'<svg viewBox="0 0 24 24" class="uico-sm"><path d="M6 7v10M18 7v10M3 9v6M21 9v6M6 12h12"/></svg>'};
let curTheme='';
function applyTheme(t){
  curTheme=t==='dark'?'dark':'light';
  document.documentElement.dataset.theme=curTheme;
  const mc=document.querySelector('meta[name="theme-color"]');
  if(mc)mc.setAttribute('content',curTheme==='dark'?'#090E16':'#0F1B2D');
  const b=$('#thBtn');if(b){b.innerHTML=curTheme==='dark'?UI_ICO.sun:UI_ICO.moon;b.title=curTheme==='dark'?'Zum hellen Modus wechseln':'Zum dunklen Modus wechseln'}
}
try{
  const st=localStorage.getItem('fp2_theme');
  applyTheme(st==='dark'||st==='light'?st:(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
}catch(x){applyTheme('light')}
let undoFn=null,dlgState=null,tmDur=tmDur0;
function toast(msg,onUndo){
  const el=$('#toast');if(!el)return;
  undoFn=typeof onUndo==='function'?onUndo:null;
  const txt=typeof langText==='function'?langText(msg):msg;
  if(undoFn){
    el.innerHTML=`<span>${X(txt)}</span><button type="button" class="toast-undo" data-a="toastUndo">Rückgängig</button>`;
    el.classList.add('has-undo');
  }else{
    el.textContent=txt;
    el.classList.remove('has-undo');
  }
  el.classList.add('show');
  clearTimeout(toastTmr);
  toastTmr=setTimeout(()=>{el.classList.remove('show');el.classList.remove('has-undo');undoFn=null},undoFn?5200:2500);
}
function openDlg(cfg){
  dlgState=cfg;
  const host=document.getElementById('dlgModal');if(!host)return;
  const chkHtml=cfg.requireCheck?`<label class="dlg-chk"><input type="checkbox" id="dlgChk"><span>${X(cfg.requireCheck)}</span></label>`:'';
  host.innerHTML=`<div class="dlg-box"><h3>${X(cfg.title||'Bestätigen')}</h3><p>${X(cfg.text||'')}</p>${chkHtml}<div class="dlg-act"><button type="button" class="b s" data-a="dlgCancel">${X(cfg.cancelLabel||'Abbrechen')}</button><button type="button" id="dlgOkBtn" class="b s ${cfg.danger?'danger':'p'}" data-a="dlgOk"${cfg.requireCheck?' disabled':''}>${X(cfg.okLabel||'Bestätigen')}</button></div></div>`;
  applyLangDom(host);
  if(cfg.requireCheck){
    const ck=document.getElementById('dlgChk'),okB=document.getElementById('dlgOkBtn');
    if(ck&&okB)ck.addEventListener('change',()=>{okB.disabled=!ck.checked});
  }
  host.classList.add('open');
  syncHist();
}
function resetPartMeta(){
  const nFood=new Set([...S.food.log.map(x=>x.d),...Object.keys(S.food.hist)]).size;
  const nNotes=S.notes?Object.keys(S.notes).length:0;
  const nFav=S.fav.length+S.favE.length+S.arch.length;
  const actP=nwGetActivePlan();
  const nutrDef=NUTR_DEF();
  const nutrChanged=JSON.stringify(S.nutr)!==JSON.stringify(nutrDef);
  const nwDef=NW_DEF();
  const prefsChanged=S.nw.goal!==nwDef.goal||S.nw.exp!==nwDef.exp||S.nw.days!==nwDef.days||S.nw.equip!==nwDef.equip||S.nw.express!==nwDef.express||S.nw.dup!==nwDef.dup||S.nw.hybridKm!==nwDef.hybridKm||S.nw.breath!==nwDef.breath||S.nw.volMode!==nwDef.volMode||S.nw.focus!==nwDef.focus||S.nw.langLevel!==nwDef.langLevel||S.nw.noAbbr!==nwDef.noAbbr||S.nw.autoWarmup!==nwDef.autoWarmup||S.nw.wakeLock!==nwDef.wakeLock||JSON.stringify(S.nw.guard)!==JSON.stringify(nwDef.guard)||JSON.stringify(S.nw.plates)!==JSON.stringify(nwDef.plates)||pause!==60||appMode!=='nwos';
  const planChanged=S.nw.activePlanId!==nwDef.activePlanId||S.nw.mesoWeek!==1||(S.nw.mesoDone||0)>0||S.nw.deload||!!S2;
  return [
    {k:'plan',t:'Aktiver Plan & Wochenblock',d:`${actP?actP.n:'Standard'} · Woche ${S.nw.mesoWeek||1}/6${S2?' · Training läuft':''}`,has:planChanged},
    {k:'log',t:'Trainingsverlauf & Rekorde',d:S.log.length?`${S.log.length} gespeicherte Trainings`:'Noch keine Trainings gespeichert',has:S.log.length>0||!!S.nw.pendingSrpe||(S.nw.mesoHistory&&S.nw.mesoHistory.length>0)},
    {k:'body',t:'Körpergewicht & Größe',d:(S.body.length||S.h)?`${S.body.length} Gewichtseinträge${S.h?` · ${S.h} cm`:''}`:'Keine Körperdaten gespeichert',has:S.body.length>0||!!S.h},
    {k:'nutr',t:'Ernährungsrechner',d:nutrChanged?'Eigene Kalorien- & Makro-Werte aktiv':'Auf Standardwerten',has:nutrChanged},
    {k:'food',t:'Ernährungstagebuch',d:nFood?`${nFood} Tage, ${S.food.dish.length} Gerichte, ${S.food.own.length} eigene Lebensmittel`:'Keine Einträge vorhanden',has:!!(nFood||S.food.dish.length||S.food.own.length||S.food.fav.length)},
    {k:'cus',t:'Eigene Trainingspläne',d:S.cus.length?`${S.cus.length} eigene Pläne`:'Keine eigenen Pläne vorhanden',has:S.cus.length>0},
    {k:'readiness',t:'Tagesform-Check-ins',d:S.readiness.length?`${S.readiness.length} Einträge (Schlaf, Gelenke, Puls)`:'Keine Check-ins gespeichert',has:S.readiness.length>0},
    {k:'notes',t:'Geräte-Setup-Notizen',d:nNotes?`${nNotes} gespeicherte Notizen`:'Keine Notizen vorhanden',has:nNotes>0},
    {k:'fav',t:'Favoriten & Archiv',d:nFav?`${S.fav.length} Pläne · ${S.favE.length} Übungen · ${S.arch.length} archiviert`:'Leer',has:nFav>0},
    {k:'prefs',t:'Einstellungen & Filter',d:prefsChanged?'Eigene Profil-, Sprach- oder Geräte-Einstellungen':'Auf Standardwerten',has:prefsChanged}
  ];
}
function execResetPart(k){
  if(k==='plan'){
    const snap={activePlanId:S.nw.activePlanId,mesoWeek:S.nw.mesoWeek,mesoDone:S.nw.mesoDone,mesoDays:[...(S.nw.mesoDays||[])],mesoStart:S.nw.mesoStart,mesoStartTs:S.nw.mesoStartTs,deload:S.nw.deload,s2:S2?JSON.parse(JSON.stringify(S2)):null};
    S.nw.activePlanId=NW_DEF().activePlanId;S.nw.mesoWeek=1;resetMesoDays();S.nw.mesoStart='';S.nw.mesoStartTs=0;S.nw.deload=false;
    S2=null;pltOpen=null;stopTimer();syncWakeLock();save();render();
    toast('Aktiver Plan & Wochenblock zurückgesetzt',()=>{S.nw.activePlanId=snap.activePlanId;S.nw.mesoWeek=snap.mesoWeek;S.nw.mesoDone=snap.mesoDone;S.nw.mesoDays=snap.mesoDays;S.nw.mesoStart=snap.mesoStart;S.nw.mesoStartTs=snap.mesoStartTs;S.nw.deload=snap.deload;if(snap.s2){S2=snap.s2;saveAct()}save()});
  }else if(k==='log'){
    const snap={log:JSON.parse(JSON.stringify(S.log)),pend:S.nw.pendingSrpe?JSON.parse(JSON.stringify(S.nw.pendingSrpe)):null,mh:JSON.parse(JSON.stringify(S.nw.mesoHistory||[])),post:postSummary};
    S.log=[];S.nw.pendingSrpe=null;S.nw.mesoHistory=[];postSummary=null;openLog={};statEx='';save();render();
    toast('Trainingsverlauf zurückgesetzt',()=>{S.log=snap.log;S.nw.pendingSrpe=snap.pend;S.nw.mesoHistory=snap.mh;postSummary=snap.post;save()});
  }else if(k==='body'){
    const snap={body:JSON.parse(JSON.stringify(S.body)),h:S.h,nkg:S.nutr.kg,nh:S.nutr.h};
    S.body=[];S.h='';S.nutr.kg='';S.nutr.h='';save();render();
    toast('Körpergewicht & Größe zurückgesetzt',()=>{S.body=snap.body;S.h=snap.h;S.nutr.kg=snap.nkg;S.nutr.h=snap.nh;save()});
  }else if(k==='nutr'){
    const snap=JSON.parse(JSON.stringify(S.nutr));
    S.nutr=NUTR_DEF();cockpitDay='';rmrCmpOpen=false;save();render();
    toast('Ernährungsrechner zurückgesetzt',()=>{S.nutr=snap;save()});
  }else if(k==='food'){
    const snap=S.food;
    S.food=FOOD_DEF();save();render();
    toast('Ernährungstagebuch gelöscht',()=>{S.food=snap;save()});
  }else if(k==='cus'){
    const snap={cus:JSON.parse(JSON.stringify(S.cus)),fav:[...S.fav],arch:[...S.arch],actId:S.nw.activePlanId};
    const cusIds=new Set(S.cus.map(p=>p.id));
    S.cus=[];S.fav=S.fav.filter(id=>!cusIds.has(id));S.arch=S.arch.filter(id=>!cusIds.has(id));
    if(cusIds.has(S.nw.activePlanId))S.nw.activePlanId=NW_DEF().activePlanId;
    D=null;nwPlanDet=null;save();render();
    toast('Eigene Pläne gelöscht',()=>{S.cus=snap.cus;S.fav=snap.fav;S.arch=snap.arch;S.nw.activePlanId=snap.actId;save()});
  }else if(k==='readiness'){
    const snap=JSON.parse(JSON.stringify(S.readiness));
    S.readiness=[];chkDraft={sleep:4,joints:4,rhr:''};chkOpen=false;save();render();
    toast('Tagesform-Check-ins gelöscht',()=>{S.readiness=snap;save()});
  }else if(k==='notes'){
    const snap=JSON.parse(JSON.stringify(S.notes||{}));
    S.notes={};noteOpen={};save();render();
    toast('Geräte-Notizen gelöscht',()=>{S.notes=snap;save()});
  }else if(k==='fav'){
    const snap={fav:[...S.fav],favE:[...S.favE],arch:[...S.arch]};
    S.fav=[];S.favE=[];S.arch=[];save();render();
    toast('Favoriten & Archiv zurückgesetzt',()=>{S.fav=snap.fav;S.favE=snap.favE;S.arch=snap.arch;save()});
  }else if(k==='prefs'){
    const snap={nw:JSON.parse(JSON.stringify(S.nw)),pause,appMode,theme:curTheme};
    const d=NW_DEF();
    Object.assign(S.nw,{goal:d.goal,exp:d.exp,days:d.days,equip:d.equip,express:d.express,dup:d.dup,hybridKm:d.hybridKm,breath:d.breath,guard:d.guard,volMode:d.volMode,focus:d.focus,wakeLock:d.wakeLock,autoWarmup:d.autoWarmup,langLevel:d.langLevel,noAbbr:d.noAbbr,plates:d.plates});
    pause=60;appMode='nwos';
    fq={lv:'',fav:false,q:'',g:'',fe:false,eq:'',arch:false,art:'',m:'',pq:''};
    nwPlanF={goal:'',days:'',equip:'',q:''};nwExF={pat:'',m:'',q:'',safe:'',lat:'',rom:'',g:'',eq:''};
    try{localStorage.removeItem('fp2_mode');localStorage.removeItem('fp2_pause');localStorage.removeItem('fp2_theme')}catch(x){}
    save();saveAct();syncWakeLock();render();
    toast('Einstellungen zurückgesetzt',()=>{Object.assign(S.nw,snap.nw);pause=snap.pause;appMode=snap.appMode;applyTheme(snap.theme);try{localStorage.setItem('fp2_mode',appMode);localStorage.setItem('fp2_pause',String(pause))}catch(x){}save();saveAct();syncWakeLock()});
  }
}
function factoryResetApp(){
  fdNav=[];fdDraft=null;fdQ='';
  stopTimer();stopAni();stopGrip3D();gripModal='';gripSel='sz_cab';gripCat='all';aniStyle='sport';
  S2=null;D=null;sub=null;wz=null;cat=false;
  pltOpen=null;noteOpen={};openLog={};logq='';statEx='';esq='';
  postSummary=null;mesoRepOpen=false;chkOpen=false;chkDraft={sleep:4,joints:4,rhr:''};
  nwPlanDet=null;nwGenPlan=null;nwOpenWu={};nwRampDone={};nwAddOpen=false;nwAddQ='';
  nwSimDeload=false;nwRelEx='';cockpitDay='';rmrCmpOpen=false;glModal='';glQ='';glCat='all';glLetter='';glFocusId='';
  nwCalc={w:80,r:8,rir:2,ex:'bank'};
  fq={lv:'',fav:false,q:'',g:'',fe:false,eq:'',arch:false,art:'',m:'',pq:''};
  nwPlanF={goal:'',days:'',equip:'',q:''};
  nwExF={pat:'',m:'',q:'',safe:'',lat:'',rom:'',g:'',eq:''};
  dashOpen={meso:false,vol:false,bs:false,dl:false,prof:false};
  fltOpen={nwPlan:false,nwEx:false,clPlan:false};
  sessFocusIdx=0;sessShowAll=false;pause=60;
  ['fp2','fp2_act','fp2_bk','fp2_mode','fp2_pause','fp2_theme',...defektKeys()].forEach(k=>{try{localStorage.removeItem(k)}catch(x){}});
  loadErrRaw=null;saveBlocked=false;saveErr=false;lastRaw='';nutrTmp={};mesoRepSel=null;showNotice();
  S={fav:[],favE:[],cus:[],log:[],body:[],arch:[],h:'',notes:{},readiness:[],nutr:NUTR_DEF(),food:FOOD_DEF(),nw:NW_DEF()};
  appMode='nwos';mainTab='today';planSub='plans';progSub='log';moreSub='settings';nwPlanTab='lib';nwInfoTab='train';T='plans';nwT='nw_dash';
  try{
    const prefDark=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefDark?'dark':'light');
  }catch(x){applyTheme('light')}
  syncWakeLock();
  render();
  obDraft=obInitDraft();obStep=1;obOpen=true;renderOnbModal();
  toast('App wurde komplett zurückgesetzt');
}
function closeDlg(confirmed){
  const cb=!confirmed&&dlgState&&dlgState.onCancel;
  dlgState=null;
  const host=document.getElementById('dlgModal');
  if(host){host.classList.remove('open');host.innerHTML=''}
  if(typeof cb==='function')cb();
  syncHist();
}
