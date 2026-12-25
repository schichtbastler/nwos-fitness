const NW_DEF=()=>({goal:'hypertrophie',exp:'erfahren',days:4,equip:'alle',express:'none',dup:false,deload:false,hybridKm:0,breath:'standard',descMode:'steps',guard:{knee:false,axial:false,shoulder:false,flexion:false},volMode:'frac',healthConsent:false,consentTs:0,activePlanId:'nwp_hyp_okuk',mesoWeek:1,mesoAuto:true,mesoStart:'',mesoStartTs:0,mesoDays:[],mesoDone:0,mesoHistory:[],pendingSrpe:null,focus:'balanced',wakeLock:true,autoWarmup:true,langLevel:'normal',noAbbr:true,onboarded:false,plates:{bar:20,avail:[25,20,15,10,5,2.5,1.25]}});
function cleanNw(n){const d=NW_DEF();if(!n||typeof n!=='object')return d;
const g=n.guard&&typeof n.guard==='object'?{knee:!!n.guard.knee,axial:!!n.guard.axial,shoulder:!!n.guard.shoulder,flexion:!!n.guard.flexion}:d.guard;
const pl=n.plates&&typeof n.plates==='object'?{bar:[10,15,20].includes(+n.plates.bar)?+n.plates.bar:20,avail:Array.isArray(n.plates.avail)&&n.plates.avail.length?ALL_PLATES.filter(x=>n.plates.avail.map(Number).includes(x)):d.plates.avail}:d.plates;
const ps=n.pendingSrpe&&typeof n.pendingSrpe==='object'&&n.pendingSrpe.logId?{logId:+n.pendingSrpe.logId,ts:+n.pendingSrpe.ts||Date.now(),pn:String(n.pendingSrpe.pn||''),dn:String(n.pendingSrpe.dn||''),sRPE:Math.max(1,Math.min(10,+n.pendingSrpe.sRPE||7)),durMin:Math.max(5,Math.min(240,+n.pendingSrpe.durMin||45))}:null;
const mh=Array.isArray(n.mesoHistory)?n.mesoHistory.filter(x=>x&&typeof x==='object'&&isDate(x.endDate)).slice(-12).map(x=>({startDate:isDate(x.startDate)?x.startDate:x.endDate,endDate:x.endDate,planName:String(x.planName||'').slice(0,200),sessions:+x.sessions||0,consistency:+x.consistency||0,totTon:+x.totTon||0,...(+x.endTs?{startTs:+x.startTs||0,endTs:+x.endTs,planDays:+x.planDays||4}:{})})):[];
const md=Array.isArray(n.mesoDays)?[...new Set(n.mesoDays.map(x=>String(x).slice(0,12)))].slice(0,20):Array.from({length:Math.max(0,Math.min(20,+n.mesoDone||0))},(_,k)=>'alt'+k);
return {descMode:n.descMode==='focus'?'focus':'steps',goal:['hypertrophie','kraft','power','ausdauer'].includes(n.goal)?n.goal:d.goal,exp:['einsteiger','erfahren'].includes(n.exp)?n.exp:d.exp,days:Math.max(2,Math.min(6,+n.days||4)),equip:['alle','kurzhantel','maschinen','koerper'].includes(n.equip)?n.equip:d.equip,express:['none','superset','drop','restpause'].includes(n.express)?n.express:d.express,dup:!!n.dup,deload:!!n.deload,hybridKm:Math.max(0,Math.min(150,+n.hybridKm||0)),breath:['standard','schonend'].includes(n.breath)?n.breath:d.breath,guard:g,volMode:['frac','direct','total'].includes(n.volMode)?n.volMode:d.volMode,healthConsent:!!n.healthConsent,consentTs:+n.consentTs||0,activePlanId:typeof n.activePlanId==='string'&&n.activePlanId?n.activePlanId:d.activePlanId,mesoWeek:Math.max(1,Math.min(6,+n.mesoWeek||1)),mesoAuto:n.mesoAuto!==false,mesoStart:isDate(n.mesoStart)?n.mesoStart:'',mesoStartTs:+n.mesoStartTs||0,mesoDays:md,mesoDone:md.length,mesoHistory:mh,pendingSrpe:ps,focus:['balanced','brust','ruecken','schulter','beine','gesaess','arme'].includes(n.focus)?n.focus:d.focus,wakeLock:n.wakeLock!==false,autoWarmup:n.autoWarmup!==false,langLevel:n.langLevel==='fach'?'fach':'normal',noAbbr:n.noAbbr!==false,onboarded:!!n.onboarded,plates:pl}}
const NUTR_DEF=()=>({sex:'m',age:25,h:'',kg:'',bf:'',act:1.55,goal:'cut_mod',protG:0,meals:4,cycle:false,trainDays:0,cycleSpread:'std',diet:'omni',rmrMode:'auto',calAdj:0,calTs:0});
function cleanNutr(u){const d=NUTR_DEF();if(!u||typeof u!=='object')return d;
const goals=['cut_fast','cut_mod','cut_mild','recomp','bulk_lean','bulk_std'];
const acts=[1.2,1.375,1.55,1.725,1.9,2.1];
const actN=acts.includes(+u.act)?+u.act:d.act;
const bfN=(u.bf!==''&&u.bf!=null&&isFinite(+u.bf)&&+u.bf>=4&&+u.bf<=60)?+u.bf:'';
const pg=(u.protG&&isFinite(+u.protG)&&+u.protG>=1.0&&+u.protG<=3.4)?+Number(u.protG).toFixed(1):0;
const td=[0,2,3,4,5,6].includes(+u.trainDays)?+u.trainDays:0;
const sp=['mild','std','high'].includes(u.cycleSpread)?u.cycleSpread:d.cycleSpread;
const diet=['omni','veg','vegan'].includes(u.diet)?u.diet:d.diet;
const rmrMode=['auto','cunningham','tenhaaf_ffm','tenhaaf','katch','mifflin'].includes(u.rmrMode)?u.rmrMode:d.rmrMode;
const calAdj=isFinite(+u.calAdj)?Math.max(-800,Math.min(800,Math.round(+u.calAdj/50)*50)):0;
return {sex:['m','w','d'].includes(u.sex)?u.sex:d.sex,age:Math.max(14,Math.min(95,Math.round(+u.age||d.age))),h:(+u.h>=120&&+u.h<=230)?+u.h:'',kg:(+u.kg>=30&&+u.kg<=250)?+u.kg:'',bf:bfN,act:actN,goal:goals.includes(u.goal)?u.goal:d.goal,protG:pg,meals:[3,4,5].includes(+u.meals)?+u.meals:4,cycle:!!u.cycle,trainDays:td,cycleSpread:sp,diet,rmrMode,calAdj,calTs:Math.max(0,+u.calTs||0)}}
// Ernährungstagebuch: log = Einträge, own = eigene Lebensmittel, dish = eigene Gerichte, hist = alte Tagessummen
const FOOD_DEF=()=>({log:[],own:[],dish:[],fav:[],hist:{}});
function cleanFood(o){
  const r=FOOD_DEF();if(!o||typeof o!=='object')return r;
  const A=x=>Array.isArray(x)?x:[],ID=/^[\w-]{1,24}$/,T=x=>(typeof x==='string'||Number.isFinite(x)?String(x):'').slice(0,200);
  const V=(v,max)=>Array.from({length:7},(_,k)=>{const n=A(v)[k];return n==null||n===''||!isFinite(+n)?null:Math.max(0,Math.min(max,+n))});
  const M=(g,max)=>isFinite(+g)&&+g>0?Math.min(max,+g):0;
  const uniq=a=>{const s=new Set();return a.filter(x=>!s.has(x.id)&&s.add(x.id))};
  r.log=uniq(A(o.log).filter(x=>x&&ID.test(x.id)&&isDate(x.d)&&ID.test(x.f)&&M(x.g,5000)).map(x=>({id:x.id,d:x.d,m:[0,1,2,3].includes(+x.m)?+x.m:3,f:x.f,n:T(x.n)||'Lebensmittel',g:M(x.g,5000),v:V(x.v,50000),...(x.po?{po:1}:{})})));
  r.own=uniq(A(o.own).filter(x=>x&&/^e\d{1,16}$/.test(x.id)&&T(x.n)).map(x=>({id:x.id,n:T(x.n).slice(0,80),v:V(x.v,900),...(M(x.po,5000)?{po:M(x.po,5000)}:{})})));
  r.dish=uniq(A(o.dish).filter(x=>x&&/^g\d{1,16}$/.test(x.id)&&T(x.n)).map(x=>({id:x.id,n:T(x.n).slice(0,80),por:M(x.por,100)||1,it:A(x.it).filter(z=>z&&ID.test(z.f)&&M(z.g,50000)).map(z=>({f:z.f,n:T(z.n)||'Zutat',g:M(z.g,50000),v:V(z.v,50000)}))})).filter(x=>x.it.length));
  r.fav=[...new Set(A(o.fav).filter(x=>typeof x==='string'&&ID.test(x)))].slice(0,60);
  if(o.hist&&typeof o.hist==='object')for(const d in o.hist)if(isDate(d))r.hist[d]=V(o.hist[d],50000).slice(0,5).map(x=>x||0);
  return r;
}
const isDate=d=>typeof d==='string'&&/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(d)&&new Date(d+'T12:00:00Z').getUTCDate()===+d.slice(8);
const okKg=v=>+v>=30&&+v<=250,okH=v=>+v>=120&&+v<=230;
const setN=v=>{const n=Math.round(+v);return n>=1?Math.min(20,n):(n<1&&v!==''&&v!=null?1:3)};
function clean(o){const has=id=>typeof id==='string'&&E.some(e=>e.id===id),A=x=>Array.isArray(x)?x:[],notes={};
if(o&&o.notes&&typeof o.notes==='object'){for(const k in o.notes){if(has(k)&&typeof o.notes[k]==='string'&&o.notes[k].trim())notes[k]=o.notes[k].trim().slice(0,220)}}
// Strenge Prüfung: nur echte Datumswerte, eindeutige Zahlen-IDs und einfache Plan-IDs (K7)
const T1=(v,n)=>(typeof v==='string'||Number.isFinite(v)?String(v):'').slice(0,n),num=(v,lo,hi)=>Math.max(lo,Math.min(hi,+v||0));
const used=new Set();let nx=Date.now()-1e6;
const nid=(v,d)=>{let n=typeof v==='number'?v:(/^\d{1,16}$/.test(v)?+v:NaN);if(!Number.isFinite(n)||used.has(n)){n=new Date(d+'T12:00:00').getTime()||nx;while(used.has(n))n++}used.add(n);return n};
const idMap={},pids=new Set();
const cus=A(o.cus).filter(p=>p&&Array.isArray(p.days)).map(p=>{
  const old=T1(p.id,200);let id=/^[\w-]{1,60}$/.test(old)?old:'';
  if(!id||pids.has(id)){do{id='c'+(nx++)}while(pids.has(id))}
  pids.add(id);if(!(old in idMap))idMap[old]=id;
  const days=p.days.filter(d=>d&&Array.isArray(d.ex)).map(d=>({t:T1(d.t,120)||'Tag',n:T1(d.n,600),ex:d.ex.filter(r=>Array.isArray(r)&&has(r[0])).map(r=>[r[0],setN(r[1]),T1(r[2],40),...(r[3]||r[4]?[T1(r[3],200),/^[A-Z][12]$/.test(r[4])?r[4]:'']:[])])})).filter(d=>d.ex.length);
  return {id,n:T1(p.n,160)||'Eigener Plan',goal:T1(p.goal,60),lv:[1,2,3].includes(+p.lv)?+p.lv:1,m:T1(p.m,60),d:T1(p.d,900),...(/^[\w-]{1,60}$/.test(p.from||'')?{from:p.from}:{}),days};
}).filter(p=>p.days.length);
const mapId=x=>idMap[x]||x;
const readiness=A(o.readiness).filter(x=>x&&isDate(x.date)).map(x=>({date:x.date,sleep:Math.max(1,Math.min(5,+x.sleep||3)),joints:Math.max(1,Math.min(5,+x.joints||4)),rhr:x.rhr&&isFinite(+x.rhr)&&+x.rhr>=30&&+x.rhr<=140?Math.round(+x.rhr):0})).slice(-60);
const r={fav:A(o.fav).filter(x=>typeof x==='string').map(mapId),favE:A(o.favE).filter(has),grf:Object.fromEntries(Object.entries(o.grf&&typeof o.grf==='object'&&!Array.isArray(o.grf)?o.grf:{}).filter(([k,v])=>has(k)&&/^[a-z]{2,10}$/.test(v))),arch:A(o.arch).filter(x=>typeof x==='string').map(mapId),h:okH(o.h)?+o.h:'',notes,readiness,nutr:cleanNutr(o.nutr),food:cleanFood(o.food),
log:A(o.log).filter(e=>e&&isDate(e.date)&&Array.isArray(e.ss)).map(e=>({id:nid(e.id,e.date),date:e.date,pn:T1(e.pn,200),dn:T1(e.dn,200),ss:e.ss.filter(x=>x&&has(x.ex)).map(x=>({ex:x.ex,w:num(x.w,0,2000),r:num(x.r,0,9999),...(x.rir!=null&&x.rir!==''&&isFinite(+x.rir)?{rir:num(x.rir,0,10)}:{}),...(x.tp==='D'||x.tp==='R'?{tp:x.tp}:{})})),...(e.sRPE!=null&&isFinite(+e.sRPE)?{sRPE:num(e.sRPE,0,10)}:{}),...(e.durMin!=null&&isFinite(+e.durMin)?{durMin:num(e.durMin,0,1440)}:{}),...(e.mode?{mode:e.mode==='nwos'?'nwos':'classic'}:{}),...(e.deload?{deload:true}:{}),...(e.mesoW?{mesoW:num(e.mesoW,1,6)}:{}),...(e.warmup?{warmup:true}:{}),...(typeof e.pid==='string'&&Number.isInteger(e.di)?{pid:mapId(T1(e.pid,200)),di:num(e.di,0,50)}:{})})),
body:A(o.body).filter(b=>b&&isDate(b.date)&&okKg(b.kg)).map(b=>({id:nid(b.id,b.date),date:b.date,kg:Math.round(+b.kg*100)/100})),
cus,
nw:cleanNw(o.nw)};r.nw.activePlanId=mapId(r.nw.activePlanId);return r}
// Laufendes Training: beschädigte Angaben ergänzen, damit die App immer startet
function cleanAct(s){
  if(!s||typeof s!=='object'||!Array.isArray(s.ex))return null;
  const t=(v,n=200)=>(typeof v==='string'||Number.isFinite(v)?String(v):'').slice(0,n),wert=v=>{const x=t(v,12);return x!==''&&+x.replace(',','.')>=0?x:''},O=x=>x&&typeof x==='object'&&!Array.isArray(x);
  const e=s.ex.filter(x=>O(x)&&E.some(y=>y.id===x.id)&&Array.isArray(x.s)).map(x=>({...x,t:t(x.t,40),note:t(x.note),ss:/^[A-Z][12]$/.test(x.ss)?x.ss:'',s:x.s.filter(O).slice(0,40).map(z=>({...z,w:wert(z.w),r:wert(z.r),rir:wert(z.rir),d:z.d?1:0,tp:z.tp==='D'||z.tp==='R'?z.tp:undefined}))}));
  if(!e.length)return null;
  const jetzt=Date.now(),w=O(s.wu)&&Array.isArray(s.wu.items)?s.wu.items.filter(x=>O(x)&&E.some(y=>y.id===x.id)).map(x=>({...x,phase:t(x.phase,2),sets:Math.max(1,Math.min(9,+x.sets||1)),reps:t(x.reps,40),why:t(x.why,300)})):[];
  return {...s,pn:t(s.pn)||'Training',dn:t(s.dn),goal:['hypertrophie','kraft','power','ausdauer'].includes(s.goal)?s.goal:'hypertrophie',mode:s.mode==='nwos'?'nwos':'classic',rest:+s.rest>0&&+s.rest<=900?+s.rest:0,startedAt:+s.startedAt>0&&+s.startedAt<=jetzt?+s.startedAt:jetzt,sRPE:Math.max(1,Math.min(10,+s.sRPE||7)),mesoWeek:Math.max(1,Math.min(6,+s.mesoWeek||1)),
    ani:null,swp:null,wu:w.length?{...s.wu,label:t(s.wu.label)||'Aufwärmen',mins:t(s.wu.mins,40),ani:null,items:w}:null,ex:e};
}
let S={fav:[],favE:[],grf:{},cus:[],log:[],body:[],arch:[],h:'',notes:{},readiness:[],nutr:NUTR_DEF(),food:FOOD_DEF(),nw:NW_DEF()};
// Laden: Unlesbare Daten werden gesichert statt überschrieben (S7)
let loadErrRaw=null,saveBlocked=false,saveErr=false,lastRaw='';
const DEFEKT='fp2_defekt_';
const defektKeys=()=>{const o=[];try{for(let k=0;k<localStorage.length;k++){const n=localStorage.key(k);if(n&&n.startsWith(DEFEKT))o.push(n)}}catch(x){}return o.sort()};
(()=>{
  let raw=null;
  try{raw=localStorage.getItem('fp2')}catch(x){return}
  if(raw==null||raw==='')return;
  try{
    const d=JSON.parse(raw);
    if(!d||typeof d!=='object'||Array.isArray(d))throw new Error('Format');
    Object.assign(S,clean(d));lastRaw=raw;
  }catch(x){
    loadErrRaw=raw;
    try{
      if(!defektKeys().some(k=>localStorage.getItem(k)===raw)){
        localStorage.setItem(DEFEKT+Date.now(),raw);
        const ks=defektKeys();while(ks.length>2)localStorage.removeItem(ks.shift());
      }
    }catch(y){saveBlocked=true}
  }
})();
// Speichern: meldet Erfolg zurück und zeigt eine dauerhafte Warnung bei Fehlern (S6)
const save=()=>{
  if(saveBlocked){showNotice();return false}
  try{
    const raw=JSON.stringify(S);
    localStorage.setItem('fp2',raw);lastRaw=raw;
    if(saveErr){saveErr=false;showNotice()}
    return true;
  }catch(x){saveErr=true;showNotice();return false}
};
function showNotice(){
  const el=document.getElementById('sysNote');if(!el)return;
  let h='';
  if(saveErr)h+=`<div class="sys-n"><b>Speichern fehlgeschlagen.</b> Neue Eingaben sind nur im Moment da. Sichere sie jetzt, bevor du die App schließt.<div class="r"><button type="button" class="b s p" data-a="exp">Backup herunterladen</button><button type="button" class="b s" data-a="saveRetry">Erneut versuchen</button></div></div>`;
  if(loadErrRaw!=null)h+=`<div class="sys-n"><b>Deine gespeicherten Daten waren nicht lesbar.</b> ${saveBlocked?'Sie sind noch unverändert da. Bis du dich entscheidest, wird nichts gespeichert.':'Eine Kopie des alten Stands wurde gesichert.'}<div class="r"><button type="button" class="b s p" data-a="rawExp">Rohdaten herunterladen</button><label class="b s">Backup importieren<input type="file" accept="application/json" data-f="imp" class="hide"></label><button type="button" class="b s" data-a="loadErrOk">${saveBlocked?'Neu anfangen':'Verstanden'}</button></div></div>`;
  el.innerHTML=h;
}
// Änderungen aus einem zweiten Tab übernehmen (K6)
function adoptRaw(raw){
  if(!raw||raw===lastRaw||saveErr||saveBlocked||loadErrRaw!=null)return;
  try{const d=JSON.parse(raw);if(!d||typeof d!=='object')return;Object.assign(S,clean(d));lastRaw=raw;deferRender()}catch(x){}
}
function dlFile(name,blob){const a=document.createElement('a');const u=URL.createObjectURL(blob);a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000)}
