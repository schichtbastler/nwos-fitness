function exp(){dlFile('fitness-planer-backup-'+today()+'.json',new Blob([JSON.stringify(S)],{type:'application/json'}));markBk();render();toast('JSON-Backup gespeichert')}
function expCsv(){const q=s=>'"'+String(s).replace(/"/g,'""')+'"',z=n=>String(n).replace('.',',');const rows=[['Datum','Plan','Tag','Modus','Übung','Satz','Satztyp','Gewicht_kg','Wiederholungen','RIR','Volumen_kg','sRPE','Dauer_Min'].join(';')];[...S.log].sort((a,b)=>a.date.localeCompare(b.date)||a.id-b.id).forEach(e=>{const c={};e.ss.forEach(s=>{c[s.ex]=(c[s.ex]||0)+1;const nm=ex(s.ex)?ex(s.ex).n:s.ex;rows.push([e.date,q(e.pn),q(e.dn),e.mode||'classic',q(nm),c[s.ex],s.tp==='D'?'Drop-Set':(s.tp==='R'?'Rest-Pause':'Arbeitssatz'),z(s.w||0),z(s.r||0),s.rir!=null?z(s.rir):'',Math.round((s.w||0)*(s.r||0)),e.sRPE!=null?z(e.sRPE):'',e.durMin!=null?e.durMin:''].join(';'))})});dlFile('fitness-planer-verlauf-'+today()+'.csv',new Blob(['\uFEFF'+rows.join('\n')],{type:'text/csv;charset=utf-8'}));toast('CSV-Verlauf exportiert')}

function bwAt(dateStr){
  if(!S.body||!S.body.length)return 0;
  const sorted=[...S.body].sort((a,b)=>a.date.localeCompare(b.date));
  if(!dateStr)return +sorted[sorted.length-1].kg||0;
  let match=0;
  for(const b of sorted){if(b.date<=dateStr)match=+b.kg||0;else break}
  return match||(+sorted[0].kg||0);
}
function expWeeklyCsv(){
  if(!S.log.length){toast('Noch keine Trainings für Wochen-Export vorhanden');return}
  const q=s=>'"'+String(s).replace(/"/g,'""')+'"';
  const fde=(n,d=1)=>n==null||n===''?'':String(Number(n).toFixed(d)).replace('.',',');
  const fMus=['brust','lat','ruecken','schulter','quad','beuger','gesaess','bizeps','trizeps','waden','bauch'];
  const hdr=['Woche_Start','Einheiten','Arbeitssaetze','Intensitaet_DR','Tonnage_kg','Wochen_TL_AU','Foster_Monotony','Foster_Strain','Avg_sRPE','Koerpergewicht_kg','Max_Wochen_INOL','Top_INOL_Uebung','Deload_Einheiten','Meso_Wochen',...fMus.map(m=>(MN[m]||m)+'_FS')];
  const byWk={};
  const isoStr=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  [...S.log].sort((a,b)=>a.date.localeCompare(b.date)||a.id-b.id).forEach(e=>{
    const dt=new Date(e.date+'T00:00:00');
    const ws=wkStart(dt),wkKey=isoStr(ws);
    const dayIdx=Math.max(0,Math.min(6,Math.round((dt-ws)/864e5)));
    if(!byWk[wkKey])byWk[wkKey]={ws,entries:[],daily:[0,0,0,0,0,0,0],work:0,dr:0,ton:0,srpeSum:0,srpeN:0,deload:0,mesos:new Set(),fs:{},inolByEx:{}};
    const W=byWk[wkKey];
    W.entries.push(e);
    const tlObj=NW_MATH.sessionTL(e);
    W.daily[dayIdx]+=tlObj.tl;
    if(e.sRPE!=null){W.srpeSum+=+e.sRPE;W.srpeN++}
    if(e.deload)W.deload++;
    if(e.mesoW)W.mesos.add(e.mesoW);
    e.ss.forEach(s=>{
      const w=+s.w||0,r=+s.r||0;
      W.ton+=w*r;
      if(s.tp==='D'||s.tp==='R'){W.dr++;return}
      W.work++;
      const g=KG[s.ex];
      if(g){for(const m in g.w)W.fs[m]=(W.fs[m]||0)+g.w[m]}
      if(w>0&&r>0){
        const b=NW_MATH.best1RM(s.ex).rm||NW_MATH.epley(w,Math.min(12,r));
        if(b>0){
          const val=NW_MATH.inol(r,Math.min(95,(w/b)*100));
          W.inolByEx[s.ex]=(W.inolByEx[s.ex]||0)+val;
        }
      }
    });
  });
  const rows=[hdr.join(';')];
  Object.keys(byWk).sort().forEach(wkKey=>{
    const W=byWk[wkKey];
    const weekTL=W.daily.reduce((a,b)=>a+b,0);
    const mean=weekTL/7;
    const sd=Math.sqrt(W.daily.reduce((a,x)=>a+(x-mean)*(x-mean),0)/6);
    const mono=sd>0.01?mean/sd:0;
    const strain=weekTL*mono;
    const avgSrpe=W.srpeN?(W.srpeSum/W.srpeN):'';
    const sunD=new Date(W.ws);sunD.setDate(sunD.getDate()+6);
    const bw=bwAt(isoStr(sunD));
    let topInol=0,topEx='';
    for(const eid in W.inolByEx){if(W.inolByEx[eid]>topInol){topInol=W.inolByEx[eid];topEx=ex(eid)?ex(eid).n:eid}}
    rows.push([
      wkKey,W.entries.length,W.work,W.dr,Math.round(W.ton),
      weekTL,fde(mono,2),Math.round(strain),avgSrpe!==''?fde(avgSrpe,1):'',
      bw?fde(bw,1):'',topInol?fde(topInol,2):'',q(topEx),W.deload,q([...W.mesos].sort((a,b)=>a-b).join(',')),
      ...fMus.map(m=>fde(W.fs[m]||0,1))
    ].join(';'));
  });
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob(['\uFEFF'+rows.join('\n')],{type:'text/csv;charset=utf-8'}));
  a.download='fitness-planer-wochen-metriken-'+today()+'.csv';
  a.click();
  toast('Wochen-CSV (NWOS-Metriken) exportiert');
}
function imp(f){
  if(!f)return;
  const r=new FileReader();
  r.onerror=()=>toast('Die Datei konnte nicht gelesen werden.');
  r.onload=()=>{
    let n;
    try{const d=JSON.parse(r.result);if(!d||typeof d!=='object'||!Array.isArray(d.log))throw 0;n=clean(d)}
    catch(x){toast('Das ist kein gültiges Backup dieser App.');return}
    const z=o=>`${o.log.length} Trainings, ${o.body.length} Gewichtseinträge, ${o.cus.length} eigene Pläne, ${new Set(o.food.log.map(x=>x.d)).size} Tage im Ernährungstagebuch`;
    const less=n.log.length<S.log.length;
    openDlg({title:'Backup importieren?',
      text:`Jetzt gespeichert: ${z(S)}. Nach dem Import: ${z(n)}. Der Import ersetzt alle vorhandenen Daten.${less?` Achtung: Das Backup enthält ${S.log.length-n.log.length} Trainings weniger als jetzt.`:''}`,
      okLabel:'Ersetzen',danger:less,onOk:()=>{
        const snap=JSON.stringify(S),wasErr=loadErrRaw,wasBl=saveBlocked;
        loadErrRaw=null;saveBlocked=false;
        Object.assign(S,n);
        if(!save()){Object.assign(S,JSON.parse(snap));loadErrRaw=wasErr;saveBlocked=wasBl;showNotice();render();toast('Import fehlgeschlagen: Der Speicher ist voll.');return}
        sub=null;D=null;nwPlanDet=null;nwGenPlan=null;openLog={};postSummary=null;mesoRepSel=null;nutrTmp={};
        showNotice();markBk();render();
        toast('Backup importiert',()=>{Object.assign(S,JSON.parse(snap));save()});
      }});
  };
  r.readAsText(f);
}
