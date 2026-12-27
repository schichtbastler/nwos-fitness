
// Gemeinsamer Start für gespeicherte und frisch erzeugte Pläne im Smart-Modus
function startNw(p,di,goalKey){
  const d=p.days[di];
  if(!d||!d.ex.length){toast('Dieser Tag enthält keine Übungen.');return}
  const run=()=>{
    const mw=NW_MESO[(S.nw.mesoWeek||1)-1]||NW_MESO[0],isDl=!!(S.nw.deload||mw.deload),cfg={...S.nw,goal:goalKey};
    const wu=S.nw.autoWarmup?buildOptimalWarmup(d,p):{skip:true};
    S2={pn:p.n,dn:d.t,pid:p.id,di,goal:goalKey,rest:0,startedAt:Date.now(),durMin:null,durManual:false,sRPE:isDl?5:7,mode:'nwos',deload:isDl,mesoWeek:mw.w,wu:!wu.skip?{label:wu.label,mins:wu.mins,open:true,ani:null,items:wu.items.map(x=>({...x,d:0}))}:null,ex:d.ex.map((r,ri)=>{
      const baseS=setN(r[1]),effS=isDl?Math.max(1,Math.round(baseS*0.5)):(ri===0&&mw.setAdd>0&&S.nw.mesoAuto?baseS+mw.setAdd:baseS);
      return {id:r[0],t:r[2],note:r[3]||'',ss:r[4]||'',s:nwMkSets(r[0],r[2],effS,cfg)};
    })};
    nwOpenWu={};nwRampDone={};nwAddOpen=false;sessFocusIdx=0;sessShowAll=false;trMenu=trEdit=trMore=trFin=false;dayPick=false;stopTimer();saveAct();syncWakeLock();window.scrollTo(0,0);mainTab='tr';nwPlanDet=null;sub=null;render();toast(`Start: ${d.t} (Woche ${mw.w})`);
  };
  if(S2&&S2.ex.some(e=>e.s.some(x=>x.d))){openDlg({title:'Laufendes Training ersetzen?',text:'Es läuft noch ein Training mit erledigten Sätzen. Möchtest du es verwerfen und das neue Training starten?',okLabel:'Neu starten',danger:true,onOk:run});return}
  run();
}
// Training speichern: Beendet wird es nur, wenn das Speichern wirklich geklappt hat (S6)
function finishSess(mode){
  if(!S2)return false;
  const ss=[];S2.ex.forEach(e=>e.s.forEach(s=>{if(s.d)ss.push({ex:e.id,w:Math.max(0,+s.w||0),r:Math.max(0,+s.r||0),...(s.rir!==''&&s.rir!=null?{rir:+s.rir}:{}),...(s.tp==='D'||s.tp==='R'?{tp:s.tp}:{})})}));
  if(!ss.length){toast('Hake zuerst mindestens einen Satz mit ✓ ab.');return false}
  const snap={n:S.log.length,nw:JSON.stringify(S.nw),ps:postSummary,ro:mesoRepOpen,rs:mesoRepSel};
  const nid=Date.now(),dur=calcSafeDur(S2.startedAt,ss.length,S2.durMin,!!S2.durManual),nw=mode==='nwos',srpe=nw?+S2.sRPE||7:7;
  const wuDone=!!(S2.wu&&S2.wu.items&&S2.wu.items.some(x=>x.d)),where=S2.pid!=null&&Number.isInteger(S2.di)?{pid:S2.pid,di:S2.di}:{};
  S.log.push({id:nid,date:today(),pn:S2.pn,dn:S2.dn,ss,durMin:dur,...(nw?{sRPE:srpe}:{}),mode,...(nw?{mesoW:S2.mesoWeek||S.nw.mesoWeek||1}:{}),...(S2.deload?{deload:true}:{}),...(wuDone?{warmup:true}:{}),...where});
  nwOnWorkoutSaved(nid,S2.pn,S2.dn,ss,dur,srpe,S2.pid,S2.di);
  if(!save()){
    S.log.length=snap.n;S.nw=JSON.parse(snap.nw);postSummary=snap.ps;mesoRepOpen=snap.ro;mesoRepSel=snap.rs;
    render();toast('Nicht gespeichert! Dein Training bleibt geöffnet.');return false;
  }
  openLog[nid]=true;S2=null;pltOpen=null;stopTimer();syncWakeLock();toast('Training gespeichert');return true;
}
let D0='';
function draftDirty(){return !!D&&JSON.stringify(D)!==D0}
function askDraft(onDrop){openDlg({title:'Änderungen verwerfen?',text:'Dein Plan ist noch nicht gespeichert. Ohne Speichern gehen die Änderungen verloren.',okLabel:'Verwerfen',cancelLabel:'Weiter bearbeiten',danger:true,onOk:()=>{if(D&&D.isNew)edVergessen();onDrop()}})}
