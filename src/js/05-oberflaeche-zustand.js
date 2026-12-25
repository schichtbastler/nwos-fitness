let appMode='nwos',mainTab='today',planSub='plans',progSub='log',moreSub='settings',nwT='nw_dash',nwPlanTab='lib',nwPlanDet=null,nwPlanF={goal:'',days:'',equip:'',q:''},nwExF={pat:'',m:'',q:'',safe:'',lat:'',rom:'',g:'',eq:''},nwGenPlan=null,nwCalc={w:80,r:8,rir:2,ex:'bank'},nwSimDeload=false,nwOpenWu={},nwRampDone={},nwAddOpen=false,nwAddQ='',pltOpen=null,noteOpen={},wlActive=false,chkDraft={sleep:4,joints:4,rhr:''},chkOpen=false,postSummary=null,mesoRepOpen=false,nwRelEx='',pwaSwState='checking',cockpitDay='',rmrCmpOpen=false,nwInfoTab='train',fibSort='port',glQ='',glCat='all',glLetter='',glFocusId='',glModal='',obOpen=false,obStep=1,obDraft=null;
let updNeu='',updWeg='',updLetzt=0; // bereitliegende Version, weggetippte Version, letzte Suche
let dashSub=false,dayPick=false,trMenu=false,trEdit=false,trMore=false,trFin=false;
let dashOpen={meso:false,vol:false,bs:false,dl:false,prof:false},fltOpen={nwPlan:false,nwEx:false,clPlan:false},sessFocusIdx=0,sessShowAll=false;
try{const sm=localStorage.getItem('fp2_mode');if(sm==='nwos'||sm==='classic')appMode=sm}catch(x){}
if(S2)mainTab='tr';
function applyModeUi(){
  document.documentElement.dataset.mode=appMode;
  const norm=typeof isNormalLang==='function'?isNormalLang():true;
  const bd=$('#hdBadge'),lb=$('#langBtn');
  const mc=document.querySelector('meta[name="theme-color"]'),dk=document.documentElement.dataset.theme==='dark';
  if(mc)mc.setAttribute('content',appMode==='nwos'?(dk?'#111417':'#FFFFFF'):(dk?'#090E16':'#0F1B2D'));
  if(bd){
    bd.classList.toggle('cl',appMode!=='nwos');
    bd.textContent=appMode==='nwos'?(norm?'Smart':'NWOS'):'Klassisch';
  }
  if(lb){
    lb.classList.toggle('norm',norm);
    lb.textContent=norm?'Normal':'Fach';
    lb.title=norm?'Aktiv: Normale Sprache (antippen für Fachsprache)':'Aktiv: Fachsprache (antippen für normale Sprache)';
  }
}
applyModeUi();
const MAIN_TABS=[['today','Heute'],['tr','Training'],['plan','Pläne'],['prog','Fortschritt'],['more','Mehr']];
const NAV_ICO={
  today:'<svg viewBox="0 0 24 24"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/></svg>',
  tr:'<svg viewBox="0 0 24 24"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
  plan:'<svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 10h6M9 14h6M9 18h4"/></svg>',
  prog:'<svg viewBox="0 0 24 24"><path d="M4 20h16M7 16v-5M12 16V7M17 16v-8"/></svg>',
  more:'<svg viewBox="0 0 24 24"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>'
};
const CHEV_SVG='<svg viewBox="0 0 24 24" class="acc-chev" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';
const FLT_SVG='<svg viewBox="0 0 24 24" class="uico-sm" aria-hidden="true"><polygon points="3 5 21 5 14 13 14 19 10 21 10 13 3 5"/></svg>';
const CH_R='<svg viewBox="0 0 16 16" class="t-ch" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5"/></svg>',CH_L='<svg viewBox="0 0 16 16" class="t-ch" aria-hidden="true"><path d="M10 3.5L5.5 8 10 12.5"/></svg>',CHK_SVG='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7"/></svg>';
const shortT=s=>String(s||'').replace(/\s*\([^)]*\)\s*$/,'')||String(s||'');
function accCard(key,title,subTxt,badgeHtml,bodyHtml){
  const isO=!!dashOpen[key];
  return `<div class="acc ${isO?'open':''}">
    <button type="button" class="acc-hd" data-a="dashTog" data-i="${key}" aria-expanded="${isO}">
      <div style="min-width:0"><div class="acc-t">${title}</div>${subTxt?`<div class="acc-sub">${subTxt}</div>`:''}</div>
      <div class="acc-r">${badgeHtml||''}${CHEV_SVG}</div>
    </button>
    ${isO?`<div class="acc-bd">${bodyHtml}</div>`:''}
  </div>`;
}
function calcSafeDur(startedAt,setsLen,manualDur,isManual){
  if(isManual&&isFinite(+manualDur)&&+manualDur>=5)return Math.max(5,Math.min(240,Math.round(+manualDur)));
  const est=Math.max(15,Math.min(120,Math.round((setsLen||6)*3.5)));
  if(!startedAt)return est;
  const el=Math.round((Date.now()-startedAt)/60000);
  if(el>=5&&el<=180)return el;
  return est;
}
function sessFirstOpenIdx(){
  if(!S2||!S2.ex||!S2.ex.length)return 0;
  const idx=S2.ex.findIndex(e=>e.s.some(s=>!s.d));
  return idx>=0?idx:0;
}
function sessStepperBar(exIdx,e,rx,ls){
  let sj=e.s.findIndex(s=>!s.d);
  if(sj<0)sj=e.s.length-1;
  const s=e.s[sj]||e.s[0];if(!s)return '';
  const refW=+s.w||(rx&&rx.w)||(ls&&ls[sj]&&+ls[sj].w)||0;
  const step=(refW>0&&refW<20)?1:2.5;
  const stepTxt=String(step).replace('.',',');
  return `<div class="qstep">
    <span class="m" style="font-weight:600">Satz ${sj+1}:</span>
    <span class="qstep-g"><span class="m">kg</span><button type="button" class="qstep-b" data-a="stepW" data-i="${exIdx}" data-j="${-step}">−${stepTxt}</button><button type="button" class="qstep-b" data-a="stepW" data-i="${exIdx}" data-j="${step}">+${stepTxt}</button></span>
    <span class="qstep-g" data-nolang="1"><span class="m">Wdh.</span><button type="button" class="qstep-b" data-a="stepR" data-i="${exIdx}" data-j="-1">−1</button><button type="button" class="qstep-b" data-a="stepR" data-i="${exIdx}" data-j="1">+1</button></span>
  </div>`;
}
function getBk(){try{return JSON.parse(localStorage.getItem('fp2_bk')||'{}')||{}}catch(x){return {}}}
function setBk(o){try{localStorage.setItem('fp2_bk',JSON.stringify(o))}catch(x){}}
function markBk(){setBk({ts:Date.now(),logN:S.log.length,snoozeUntil:0})}
function bkNotice(){
  if(S.log.length<3)return '';
  if(mainTab==='tr'&&S2)return '';
  const bk=getBk(),now=Date.now();
  if(bk.snoozeUntil&&now<bk.snoozeUntil)return '';
  const days=bk.ts?Math.floor((now-bk.ts)/864e5):null;
  const diff=S.log.length-(bk.logN||0);
  let msg='';
  if(!bk.ts)msg=`Du hast bereits ${S.log.length} Trainings gespeichert, aber noch kein Backup erstellt.`;
  else if(days>=14)msg=`Letztes Backup vor ${days} Tagen – kurz sichern?`;
  else if(diff>=5)msg=`${diff} neue Trainings seit deinem letzten Backup.`;
  if(!msg)return '';
  return `<div class="bk-ban"><span><b>Datensicherung:</b> ${msg}</span><div style="display:flex;gap:6px"><button class="b s p" data-a="exp">Jetzt sichern</button><button class="b s" data-a="bkSnooze">Später</button></div></div>`;
}
function mapSvg(p,s){const f=k=>p.includes(k)?'var(--blue)':s.includes(k)?'var(--bar-sub)':'var(--mus-off)';let o='<svg class="mm" viewBox="0 0 200 138" role="img" aria-label="Beanspruchte Muskeln">';
[[50,'f','Vorne'],[150,'b','Hinten']].forEach(([c,v,l])=>{o+=`<circle cx="${c}" cy="12" r="8" fill="var(--sil)"/><rect x="${c-16}" y="22" width="32" height="54" rx="12" fill="var(--sil)"/><rect x="${c-34}" y="26" width="9" height="46" rx="4" fill="var(--sil)"/><rect x="${c+25}" y="26" width="9" height="46" rx="4" fill="var(--sil)"/><rect x="${c-18}" y="76" width="16" height="50" rx="6" fill="var(--sil)"/><rect x="${c+2}" y="76" width="16" height="50" rx="6" fill="var(--sil)"/><text x="${c}" y="136" text-anchor="middle" font-size="7" fill="var(--mut)">${l}</text>`;
M.filter(m=>m[5].includes(v)).forEach(m=>{[-1,1].forEach(d=>{o+=`<ellipse cx="${c+d*m[1]}" cy="${m[2]}" rx="${m[3]}" ry="${m[4]}" fill="${f(m[0])}"/>`})})});return o+'</svg>'}
