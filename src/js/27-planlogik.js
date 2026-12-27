
function nwAllPlans(){return [...NW_PLANS,...S.cus,...P]}
const cpRow=r=>r[3]||r[4]?[r[0],r[1],r[2],r[3]||'',r[4]||'']:[r[0],r[1],r[2]];
// Supersatz-Kennungen ohne Partner entfernen
function fixPairs(day){day.ex.forEach((r,k)=>{if(!r[4])return;const L=r[4][0],p=r[4][1]==='1'?day.ex[k+1]:day.ex[k-1];if(!p||!p[4]||p[4][0]!==L||p[4]===r[4]){r[4]='';if(/Partner|2 min Pause/.test(r[3]||''))r[3]=''}})}
function uniqName(n){let r=n,k=2;while(S.cus.some(c=>c.n===r))r=`${n} (${k++})`;return r}
function resetMesoDays(){S.nw.mesoDays=[];S.nw.mesoDone=0}
function nwGetActivePlan(){
  const id=S.nw.activePlanId;
  return nwAllPlans().find(p=>p.id===id&&p.days&&p.days.length)||NW_PLANS[0];
}
function nwPlanVol(plan){
  const v={};
  (plan.days||[]).forEach(d=>d.ex.forEach(r=>{
    const k=KG[r[0]];if(!k)return;
    for(const m in k.w)v[m]=(v[m]||0)+(+r[1]||3)*k.w[m];
  }));
  return v;
}
function nwPlanCheck(plan){
  const ids=new Set((plan.days||[]).flatMap(d=>d.ex.map(r=>r[0])));
  const notes=[];
  const hasLeg=['knie','frontknie','presse','beinpresseein','hacksquat','goblet'].some(x=>ids.has(x));
  if(hasLeg&&!ids.has('beinstrecker'))notes.push('Rectus femoris: Beinstrecker fehlt als Ergänzung zu Kniebeuge/Beinpresse');
  if(ids.has('sitzwaden')&&!ids.has('waden')&&!ids.has('wadenstehend'))notes.push('Waden: Stehende Variante effektiver für Gastrocnemius');
  const maxDayPuos=Math.max(0,...(plan.days||[]).map(d=>{
    const dm={};d.ex.forEach(r=>{const k=KG[r[0]];if(k)for(const m in k.w)dm[m]=(dm[m]||0)+(+r[1]||3)*k.w[m]});
    return Math.max(0,...Object.values(dm));
  }));
  if(maxDayPuos>11)notes.push(`Ein Tag hat bis zu ${maxDayPuos.toFixed(1).replace('.',',')} frakt. Sätze für einen Muskel (ab etwa 11 ist kein weiterer Vorteil nachgewiesen)`);
  return notes;
}

// Recovery Status based on shared S.log (2024 Microcycle Review: Upper <=24h, Heavy Lower 48-72h, Failure +24-48h)
function nwRecoveryStatus(){
  const now=Date.now(),lowerM=new Set(['quad','beuger','gesaess','waden','adduktor']);
  let lastUp=null,lastLow=null,lowFail=false,upFail=false;
  const sorted=[...S.log].sort((a,b)=>b.id-a.id);
  for(const e of sorted){
    const ts=e.id>1e12?e.id:new Date(e.date+'T12:00:00').getTime();
    const hrs=Math.max(0,Math.round((now-ts)/36e5));
    const hasLow=e.ss.some(s=>ex(s.ex)&&lowerM.has(ex(s.ex).p[0]));
    const hasUp=e.ss.some(s=>ex(s.ex)&&!lowerM.has(ex(s.ex).p[0])&&ex(s.ex).g!=='Ausdauer'&&ex(s.ex).g!=='Dehnen');
    const hadMV=e.ss.some(s=>s.rir!=null&&+s.rir===0);
    if(hasUp&&lastUp==null){lastUp=hrs;upFail=hadMV}
    if(hasLow&&lastLow==null){lastLow=hrs;lowFail=hadMV}
    if(lastUp!=null&&lastLow!=null)break;
  }
  const upNeed=upFail?48:24,lowNeed=lowFail?72:48;
  return {
    up:{hrs:lastUp,need:upNeed,ready:lastUp==null||lastUp>=upNeed,fail:upFail},
    low:{hrs:lastLow,need:lowNeed,ready:lastLow==null||lastLow>=lowNeed,fail:lowFail}
  };
}

// Detect next due day of active plan from shared S.log (works across Classic & NWOS!)
function nwNextDayIdx(plan){
  if(!plan||!plan.days||!plan.days.length)return 0;
  const sorted=[...S.log].sort((a,b)=>b.id-a.id);
  for(const e of sorted){
    if(e.pid!=null){ // neue Einträge: Plan-ID und Tagesnummer statt Namen (M11)
      if(e.pid===plan.id||(plan.from&&e.pid===plan.from))return (e.di+1)%plan.days.length;
      continue;
    }
    if(e.pn===plan.n){
      const idx=plan.days.findIndex(d=>d.t===e.dn);
      if(idx>=0)return (idx+1)%plan.days.length;
    }
  }
  return 0;
}

// Zielangaben: "12-10-8-6" = Vorgabe je Satz, "8-12" = Bereich, "30 Sek." = Zeit oder Strecke (M8)
const isTimeT=t=>/Sek|Min|\d\s*m$/.test(String(t||''));
const repTargets=t=>{const s=String(t||'').trim();return /^\d+(\s*-\s*\d+){2,}$/.test(s)||/^\d+(\s*\/\s*\d+)+$/.test(s)?s.split(/[-/]/).map(Number):null};
const daysAgo=d=>{const t=new Date();t.setHours(0,0,0,0);return Math.round((t-new Date(d+'T00:00:00'))/864e5)};
const sessCfg=()=>S2&&S2.goal?{...S.nw,goal:S2.goal}:S.nw;
// Sätze für den Trainingsstart vorbelegen
function nwMkSets(id,t,n,cfg){
  const time=isTimeT(t),tg=repTargets(t);let rx=null;
  return Array.from({length:Math.max(1,Math.min(20,Math.round(+n)||3))},(_,k)=>{
    if(!rx||tg)rx=nwPrescribe(id,t,cfg,k);
    return {w:rx.w?String(rx.w):'',r:time?'':String(rx.r||parseInt(t)||''),rir:S.nw.exp==='erfahren'?String(rx.rir):'',d:0};
  });
}
// Smart Load & Progression Prescription per exercise using shared S.log + RPE Matrix
function nwPrescribe(id,targetRepsStr,cfg,setIdx){
  const G=NW_GOALS[cfg.goal]||NW_GOALS.hypertrophie;
  const mw=NW_MESO[(cfg.mesoWeek||1)-1]||NW_MESO[0];
  const targetRir=cfg.deload||mw.deload?4:(cfg.goal==='kraft'?3:cfg.goal==='power'?4:(cfg.mesoAuto?mw.rir:1.5));
  const tg=repTargets(targetRepsStr),time=isTimeT(targetRepsStr),k=Math.max(0,+setIdx||0);
  const nums=tg?[tg[Math.min(k,tg.length-1)]]:(String(targetRepsStr||'10').match(/\d+/g)||[10]).map(Number);
  const loR=Math.min(...nums)||8,hiR=Math.max(...nums)||loR,midR=Math.round((loR+hiR)/2);
  const lp=lastPerf(id),ls=lp?lp.sets:[];
  const best=NW_MATH.best1RM(id,56); // nur aktuelle Leistung, keine alten Rekorde (S4)
  const roundW=w=>w<=0?0:(w<20?Math.round(w*2)/2:Math.round(w/2.5)*2.5);
  const floorW=w=>w<=0?0:(w<20?Math.floor(w*2+1e-6)/2:Math.floor(w/2.5+1e-6)*2.5);
  const repTxt=loR+(hiR!==loR?'–'+hiR:''),kgTxt=w=>String(w).replace('.',',');
  const lastTop=ls.length?Math.max(...ls.filter(s=>s.tp!=='D'&&s.tp!=='R').map(s=>+s.w||0),0):0;
  const gap=lp?daysAgo(lp.date):0;
  let recW=0,recR=midR,reason='',badge='';

  if(time){
    return {w:ls.length?+ls[0].w||0:0,r:0,rir:targetRir,reason:`Ziel: ${targetRepsStr} sauber und kontrolliert.`,badge:`Ziel ${targetRepsStr}`,loR,hiR};
  }
  if(gap>28&&lastTop>0){
    recW=floorW(lastTop*0.85);recR=loR;
    reason=`Wiedereinstieg nach Pause (${gap} Tage): Starte mit höchstens 85 % deines letzten Gewichts, also ${kgTxt(recW)} kg × ${repTxt} Wdh., und steigere dich in den nächsten Einheiten.`;
    badge='Wiedereinstieg';
  }else   if(cfg.deload||mw.deload){
    recW=ls.length&&+ls[0].w?+(tg?ls[Math.min(k,ls.length-1)]:ls[0]).w||0:(best.rm?roundW(best.rm*0.75):0);
    recR=Math.max(4,loR);
    reason='Aktiver Deload: Arbeitsgewicht halten, −50 % Sätze, locker bei 3–5 RIR beenden.';
    badge='Deload · 3–5 RIR';
  }else if(cfg.exp==='einsteiger'&&lp&&ls.length){
    const lastW=+(tg?ls[Math.min(k,ls.length-1)]:ls[0]).w||0;
    const allHit=tg?ls.length>=tg.length&&ls.every((s,q)=>(+s.r||0)>=tg[Math.min(q,tg.length-1)]):ls.every(s=>(+s.r||0)>=hiR);
    if(allHit&&lastW>0){
      recW=roundW(lastW*(lastW<25?1.05:1.025));
      if(recW<=lastW)recW=lastW+(lastW<20?1:2.5);
      recR=loR;
      reason=`Doppelte Progression: Letztes Mal alle Sätze ${tg?'im Ziel':`≥${hiR} Wdh.`} geschafft → heute +Last auf ${recW} kg × ${loR} Wdh.!`;
      badge='↑ Gewicht steigern';
    }else{
      recW=lastW;
      const avgR=Math.round(ls.reduce((a,s)=>a+(+s.r||loR),0)/ls.length);
      recR=tg?midR:Math.min(hiR,avgR+1);
      reason=`Doppelte Progression: Gleiche Last (${lastW||'Körpergewicht'}${lastW?' kg':''}), ${tg?`Ziel ${recR} Wdh. in diesem Satz.`:`Ziel heute +1 saubere Wdh. (${recR} Wdh.).`}`;
      badge='↑ +1 Wdh. Ziel';
    }
  }else if(best.rm>0){
    // Compute exact %1RM from RPE Matrix!
    const rpeKey=Math.max(6.5,Math.min(10,Math.round((10-targetRir)*2)/2));
    const row=RPE_MAT[rpeKey]||RPE_MAT[8.0];
    const rIdx=Math.max(0,Math.min(9,midR-1));
    let pct=row[rIdx]/100;
    if(cfg.goal==='power')pct=0.58;
    else if(midR>10)pct=Math.max(0.45,row[9]/100-(midR-10)*0.02);
    const own=cfg.goal==='power'?0:NW_MATH.personalRef(id,midR,targetRir);
    recW=roundW((own||best.rm)*pct);
    recR=midR;
    // Höchstens 10 % über dem schwersten Satz der letzten 3 Einheiten dieser Übung (S4)
    const tops=[...S.log].filter(e=>daysAgo(e.date)<=56&&e.ss.some(s=>s.ex===id&&+s.w>0)).sort((a,b)=>b.date.localeCompare(a.date)||b.id-a.id).slice(0,3).flatMap(e=>e.ss.filter(s=>s.ex===id&&s.tp!=='D'&&s.tp!=='R').map(s=>+s.w||0));
    const cap=tops.length?Math.max(...tops)*1.1:0;
    const capped=cap>0&&recW>cap;
    if(capped)recW=Math.max(floorW(cap),Math.min(recW,Math.max(...tops)));
    reason=capped
      ?`Vorsichtige Steigerung: ${recW} kg × ${repTxt} Wdh. @ RIR ${targetRir} (höchstens 10 % über deinen letzten Einheiten).`
      :own?`Angepasst an deine eigenen Sätze mit ähnlicher Wiederholungszahl: ${kgTxt(recW)} kg × ${repTxt} Wdh. @ RIR ${targetRir}.`
      :`RPE-Matrix (Mittelwert, ${Math.round(pct*100)} % von e1RM ${best.rm.toFixed(1)} kg): ${recW} kg × ${repTxt} Wdh. @ RIR ${targetRir}.`;
    badge=own&&!capped?`RIR ${targetRir} · angepasst`:`RIR ${targetRir} · ~${Math.round(pct*100)}%`;
  }else if(lp&&ls.length&&+ls[0].w){
    recW=+ls[0].w;recR=midR;
    reason=`Startwert aus letztem Training (${lp.date}): ${recW} kg × ${loR}${hiR!==loR?'–'+hiR:''} Wdh. @ RIR ${targetRir}.`;
    badge=`RIR ${targetRir}`;
  }else{
    reason=`Erst-Kalibrierung (${G.short}): Wähle eine Last für ${loR}${hiR!==loR?'–'+hiR:''} saubere Wdh. bei ~${targetRir} RIR.`;
    badge=`Ziel ${targetRir} RIR`;
  }
  if(tg&&setIdx==null)reason=`Vorgabe je Satz: ${tg.join('-')} Wdh. Satz 1: ${reason}`;
  return {w:recW,r:recR,rir:targetRir,reason,badge,loR,hiR};
}

// Smart Rest Time per Exercise & Goal (ACSM 2026 & Singer 2024)
function nwRestFor(exItem,idx){
  idx=+idx;
  const cfg=sessCfg(),k=KG[exItem.id]||{};
  // Superset first partner (e.g. A1 followed by A2) -> 0 s rest (go directly to A2!)
  if(exItem.ss&&exItem.ss.endsWith('1')){
    const nxt=S2&&S2.ex[idx+1];
    if(nxt&&nxt.ss&&nxt.ss[0]===exItem.ss[0])return 0;
  }
  if(S2&&+S2.rest>0)return +S2.rest; // von Hand gewählte Pause
  if(exItem.ss&&exItem.ss.endsWith('2'))return 120;
  let base=cfg.goal==='ausdauer'?(k.mech==='verbund'?60:45):((cfg.goal==='kraft'||cfg.goal==='power')?(k.mech==='verbund'?210:120):(k.mech==='verbund'?150:90));
  if(cfg.breath==='schonend')base=Math.max(90,base);
  return base;
}

// Upgraded Generator with Priority Muscle Focus!
function nwGeneratePlan(overrideCfg){
  const cfg=overrideCfg||S.nw,G=NW_GOALS[cfg.goal],eq=cfg.equip,gd=cfg.guard,dl=cfg.deload,foc=cfg.focus||'balanced';
  const pick=arr=>arr; // Übungsliste nach Vorrang, die Auswahl passiert je Tag ohne Doppelungen
  const KNIE_1=pick(['knie','presse','hacksquat','bulgar','goblet','khknie','multipresse','ausfallrueck','airsquat','sumosq','tiefehocke']);
  const KNIE_2=pick(['presse','bulgar','frontknie','khsplit','khlunge','multipresse','ausfallrueck','stepup','curtsy','sumosq','airsquat']);
  const RF_ISO=pick(['beinstrecker','bulgar','stepup','wandsitz','seitausfall','kosaken']);
  const HINGE_1=pick(['rdl','kreuz','sumo','khrdl','hipthrust','einbeinrdl','kabelkick','hueft']);
  const HINGE_2=pick(['hipthrust','khhueft','rdl','khrdl','kabelkick','hueft','einbeinhueft','glutemarsch','donkey']);
  const HAM_ISO=pick(['beinbeuger','beinbeugerstehend','khrdl','ballbeincurl','einbeinrdl','einbeinhueft','glutemarsch']);
  const CALF_1=pick(['wadenstehend','waden','khwade','wadenein','wadenpresse']);
  const GLUTE_ISO=pick(['abduktor','kabelabduktion','bandwalk','clamshell','standseit']);
  const HPUSH_1=pick(['bank','khbank','brustpresse','liege','inclinepush','knieliege']);
  const HPUSH_2=pick(['schraeg','khschraeg','schraegmasch','kabelfly','fliegende','declinepush','spiderman','inclinepush','knieliege']);
  const VPUSH_1=pick(['schulter','lhschulter','schulterpresse','khsitz','khdrueckenein','bandschulter','pike']);
  const LAT_ISO=pick(['seithebenkabel','seit','khseit','ytband','frontkabel','schulterklopf']);
  const HPULL_1=pick(['khrudernst','ruderm','rudern','khrudern','australian','bandrudern','bandpull']);
  const HPULL_2=pick(['rudern','seilrudern','facepull','revfly','australian','bandpull','bandrudern']);
  const VPULL_1=pick(['latzug','klimm','latuntergriff','klimmeng','pullover','khpullover','negklimm','bandrudern']);
  const VPULL_2=pick(['latzugeng','klimmeng','einarmkabel','latzug','negklimm','australian','khpullover']);
  const TRI_OH=pick(['overheadtri','lhtrizeps','trizeps','kabeltrizeps','trizepsmasch','pushdownrev','kickback','khtriz','diamant']);
  const BI_1=pick(['inclinecurl','scottcurl','kabelcurl','curl','hammer','kabelhammer','khcurlsitz','bandcurl']);
  const CORE_1=pick(gd.flexion?['deadbug','pallof','birddog','plank']:['kabelcrunch','crunch','deadbug','pallof','plank']);
  const CORE_2=pick(['pallof','birddog','seitplank','deadbug','plank']);
  const PWR_1=pick(['kbswing','sprungknie','box','cleanpress','kbsnatch','skater','frosch']);

  const focBonus=id=>{
    if(foc==='balanced')return 0;
    const p=ex(id)?ex(id).p[0]:'';
    if(foc==='brust'&&p==='brust')return 1;
    if(foc==='ruecken'&&(p==='lat'||p==='ruecken'))return 1;
    if(foc==='schulter'&&p==='schulter')return 1;
    if(foc==='beine'&&(p==='quad'||p==='waden'))return 1;
    if(foc==='gesaess'&&(p==='gesaess'||p==='beuger'))return 1;
    if(foc==='arme'&&(p==='bizeps'||p==='trizeps'))return 1;
    return 0;
  };
  const baseSets=cfg.goal==='kraft'?3:cfg.goal==='power'?4:3;
  const sc=(id,s)=>dl?Math.max(1,Math.round(s*0.5)):Math.min(5,s+focBonus(id));
  const repStr=(isComp,dayMode)=>{
    if(dayMode==='H')return '8-12';
    if(dayMode==='P')return '3-5 (explosiv)';
    if(dayMode==='S')return '3-5';
    if(cfg.goal==='kraft')return isComp?'3-5':'6-10';
    if(cfg.goal==='power')return isComp?'3-5 (explosiv)':'6-8';
    if(cfg.goal==='ausdauer')return '15-20';
    return isComp?'6-10':'10-15';
  };
  const mkEx=(l,s,isComp=true,dayMode=null)=>({l,s,isComp,dayMode});

  let days=[],splitName='';
  const N=cfg.days;
  if(cfg.dup&&N>=3){
    splitName='DUP (HPS: Hypertrophie → Power → Kraft)';
    days=[
      {t:'Tag 1 · Hypertrophie (H)',n:'Volumen-Tag (1–2 RIR). Danach dient Tag 2 (Power) als Erholungsbrücke.',ex:[mkEx(KNIE_1,3,true,'H'),mkEx(HPUSH_1,3,true,'H'),mkEx(HPULL_1,3,true,'H'),mkEx(RF_ISO,2,false,'H'),mkEx(HAM_ISO,2,false,'H'),mkEx(TRI_OH,2,false,'H')]},
      {t:'Tag 2 · Power (P)',n:'Explosive Brücke (30–70 % 1RM, maximal schnelle Konzentrik, 3–5 min Pause).',ex:[mkEx(PWR_1,4,true,'P'),mkEx(KNIE_2,3,true,'P'),mkEx(HPUSH_2,3,true,'P'),mkEx(VPULL_1,3,true,'P'),mkEx(LAT_ISO,2,false,'H'),mkEx(CORE_1,2,false,'H')]},
      {t:'Tag 3 · Maximalkraft (S)',n:'Schwerer Kraft-Tag (≥80–85 % 1RM, 2–4 RIR, Ziellift Position 1).',ex:[mkEx(KNIE_1,3,true,'S'),mkEx(HPUSH_1,3,true,'S'),mkEx(HINGE_1,3,true,'S'),mkEx(VPULL_1,3,true,'S'),mkEx(CALF_1,3,false,'H'),mkEx(BI_1,2,false,'H')]}
    ];
    if(N>=4)days.push({t:'Tag 4 · Ergänzung & Blind Spots',n:'Rectus femoris, Hamstrings, Gluteus medius & Schultern.',ex:[mkEx(HINGE_2,3,true,'H'),mkEx(VPUSH_1,3,true,'H'),mkEx(HPULL_2,3,true,'H'),mkEx(RF_ISO,3,false,'H'),mkEx(GLUTE_ISO,2,false,'H'),mkEx(CORE_2,3,false,'H')]});
  }else if(N<=3){
    splitName=`Ganzkörper (${N} Tage)`;
    days=[
      {t:'Ganzkörper A',n:'Knie-Fokus + Horizontal Push/Pull + Rectus-femoris-Schutz.',ex:[mkEx(KNIE_1,baseSets,true),mkEx(HPUSH_1,baseSets,true),mkEx(HPULL_1,baseSets,true),mkEx(RF_ISO,2,false),mkEx(TRI_OH,2,false),mkEx(CORE_1,2,false)]},
      {t:'Ganzkörper B',n:'Hinge-Fokus + Vertikal Push/Pull + sitzender Beinbeuger & stehende Waden.',ex:[mkEx(HINGE_1,baseSets,true),mkEx(VPUSH_1,baseSets,true),mkEx(VPULL_1,baseSets,true),mkEx(HAM_ISO,3,false),mkEx(CALF_1,3,false),mkEx(BI_1,2,false)]}
    ];
    if(N===3)days.push({t:'Ganzkörper C',n:'Unilateral + 30° Schrägbank + Schulter/Glute-Balance.',ex:[mkEx(KNIE_2,baseSets,true),mkEx(HPUSH_2,baseSets,true),mkEx(HPULL_2,baseSets,true),mkEx(HINGE_2,2,true),mkEx(LAT_ISO,3,false),mkEx(CORE_2,2,false)]});
  }else if(N===4){
    splitName='Oberkörper / Unterkörper (4 Tage)';
    days=[
      {t:'Oberkörper A (Push/Pull)',n:'Horizontal & Vertikal + Überkopf-Trizeps (Maeo 2023).',ex:[mkEx(HPUSH_1,baseSets,true),mkEx(HPULL_1,baseSets,true),mkEx(VPUSH_1,3,true),mkEx(VPULL_1,3,true),mkEx(LAT_ISO,3,false),mkEx(TRI_OH,3,false)]},
      {t:'Unterkörper A (Knie + RF)',n:'Kniebeuge/Beinpresse + Beinstrecker (Rectus femoris) + stehende Waden.',ex:[mkEx(KNIE_1,baseSets,true),mkEx(HINGE_1,3,true),mkEx(RF_ISO,3,false),mkEx(HAM_ISO,3,false),mkEx(CALF_1,3,false),mkEx(CORE_1,3,false)]},
      {t:'Oberkörper B (Schräg + Zug)',n:'30° Schrägbank + Latzug + Bizeps/hintere Schulter.',ex:[mkEx(HPUSH_2,baseSets,true),mkEx(VPULL_2,baseSets,true),mkEx(HPULL_2,3,true),mkEx(LAT_ISO,3,false),mkEx(BI_1,3,false),mkEx(TRI_OH,2,false)]},
      {t:'Unterkörper B (Hinge + Glute)',n:'Hüftstreckung + Unilateral + Abduktion + Core.',ex:[mkEx(HINGE_2,baseSets,true),mkEx(KNIE_2,3,true),mkEx(HAM_ISO,3,false),mkEx(GLUTE_ISO,3,false),mkEx(CALF_1,3,false),mkEx(CORE_2,3,false)]}
    ];
  }else{
    splitName=`Push / Pull / Beine (${N} Tage)`;
    days=[
      {t:'Push A',n:'Flach/Schrägbank + Schultern + Überkopf-Trizeps.',ex:[mkEx(HPUSH_1,baseSets,true),mkEx(VPUSH_1,3,true),mkEx(HPUSH_2,3,true),mkEx(LAT_ISO,3,false),mkEx(TRI_OH,3,false)]},
      {t:'Pull A',n:'Vertikal & Horizontal Pull (brustgestützt) + hintere Schulter + Bizeps.',ex:[mkEx(VPULL_1,baseSets,true),mkEx(HPULL_1,3,true),mkEx(HPULL_2,3,true),mkEx(BI_1,3,false)]},
      {t:'Beine A',n:'Knie-dominant + Beinstrecker (Rectus femoris) + Beinbeuger + stehende Waden.',ex:[mkEx(KNIE_1,baseSets,true),mkEx(HINGE_1,3,true),mkEx(RF_ISO,3,false),mkEx(HAM_ISO,3,false),mkEx(CALF_1,3,false),mkEx(CORE_1,3,false)]},
      {t:'Oberkörper B (Hybrid)',n:'2. Frequenz/Woche für alle Oberkörpermuskeln.',ex:[mkEx(HPUSH_2,3,true),mkEx(VPULL_2,3,true),mkEx(HPULL_1,3,true),mkEx(LAT_ISO,3,false),mkEx(BI_1,2,false),mkEx(TRI_OH,2,false)]},
      {t:'Unterkörper B (Glute/Ham)',n:'Hüft-dominant + Unilateral + Abduktion + Core.',ex:[mkEx(HINGE_2,3,true),mkEx(KNIE_2,3,true),mkEx(RF_ISO,2,false),mkEx(GLUTE_ISO,3,false),mkEx(CALF_1,3,false),mkEx(CORE_2,3,false)]}
    ];
    if(N===6){
      days[3]={t:'Push B',n:'30° Schrägbank-Fokus + Schultern + Trizeps.',ex:[mkEx(HPUSH_2,baseSets,true),mkEx(HPUSH_1,3,true),mkEx(LAT_ISO,4,false),mkEx(TRI_OH,3,false)]};
      days[4]={t:'Pull B',n:'Latzug/Klimmzug + Rudern + Bizeps.',ex:[mkEx(VPULL_2,baseSets,true),mkEx(HPULL_1,3,true),mkEx(HPULL_2,3,true),mkEx(BI_1,3,false)]};
      days.push({t:'Beine B',n:'Hinge/Glute + Unilateral + Waden & Core.',ex:[mkEx(HINGE_2,baseSets,true),mkEx(KNIE_2,3,true),mkEx(HAM_ISO,3,false),mkEx(GLUTE_ISO,3,false),mkEx(CALF_1,3,false),mkEx(CORE_2,3,false)]});
    }
  }

  // Übungen je Tag auswählen: passend zu Geräten und Gelenkfiltern, nie doppelt am selben Tag
  days.forEach(d=>{
    const used=new Set(),miss=[];
    d.ex=d.ex.map(m=>{
      const id=nwPick(m.l,eq,gd,used);
      if(!id){const ref=ex(m.l[0]);miss.push(MN[ref.p[0]]||ref.g);return null}
      used.add(id);return [id,sc(id,m.s),repStr(m.isComp,m.dayMode),'',''];
    }).filter(Boolean);
    if(miss.length)d.n+=` Ausgelassen, weil mit deinen Geräten und Filtern nichts passt: ${[...new Set(miss)].join(', ')}.`;
  });

  // Express Mode tagging (with real superset pairing A1/A2, B1/B2!)
  let expressNote='';
  if(cfg.express==='superset'){
    expressNote='Express: Agonist-Antagonist-Supersätze (~36 % Zeitersparnis, Burke 2025/2026).';
    const pairLbl=['A1','A2','B1','B2','C1','C2'];
    days.forEach(d=>{
      d.n=(d.n?d.n+' ':'')+expressNote;
      d.ex=d.ex.map((r,idx,al)=>idx%2===0&&idx===al.length-1?r:[r[0],r[1],r[2],idx%2===0?'Direkt weiter zum Partner':'Danach 2 min Pause',pairLbl[idx]||'']);
    });
  }else if(cfg.express==='drop'){
    expressNote='Express: Drop-Set-Finisher (−25 % Last) nur auf dem letzten Satz sicherer Isolationen.';
    days.forEach(d=>{
      let cnt=0;
      d.ex=d.ex.map(r=>{
        const k=KG[r[0]];
        if(cnt<2&&k&&k.mech==='isolation'&&!k.tags.includes('lws_heavy')){cnt++;return [r[0],r[1],r[2],'Drop-Set im letzten Satz (−25 % Last)','']}
        return r;
      });
    });
  }else if(cfg.express==='restpause'){
    expressNote='Express: Rest-Pause (15–20 s Pause) nur bei sicheren Kurzhantel-/Maschinenübungen.';
    days.forEach(d=>{
      let cnt=0;
      d.ex=d.ex.map(r=>{
        const e=ex(r[0]),k=KG[r[0]];
        if(cnt<2&&e&&e.eq!=='Langhantel'&&k&&!k.tags.includes('lws_heavy')){cnt++;return [r[0],Math.max(1,r[1]-1),r[2],'Rest-Pause (15–20 s)','']}
        return r;
      });
    });
  }

  const focNames={balanced:'',brust:' · Fokus Brust',ruecken:' · Fokus Rücken',schulter:' · Fokus Schultern',beine:' · Fokus Beine',gesaess:' · Fokus Gesäß/Ham',arme:' · Fokus Arme'};
  const planObj={
    id:'nw_gen',
    n:`NWOS ${G.short} · ${splitName}${focNames[foc]||''}${dl?' (Deload)':''}`,
    goal:cfg.goal,
    lv:cfg.exp==='einsteiger'?1:2,
    equip:eq,
    m:dl?'Entlastung (Deload)':(cfg.dup?'DUP (HPS)':(cfg.express==='superset'?'Supersätze':cfg.express==='drop'?'Drop-Sätze':'ACSM 2026')),
    why:`ACSM 2026 · ${G.load} · Ziel ${dl?'3–5 RIR (Aktiver Deload)':G.rir} · Pause ${G.restTxt}. ${expressNote}`,
    d:`ACSM 2026 · ${G.load} · Ziel ${dl?'3–5 RIR (Aktiver Deload)':G.rir} · Pause ${G.restTxt}.`,
    days:days.map(d=>({t:d.t,n:d.n,ex:d.ex}))
  };
  planObj.planVol=nwPlanVol(planObj);
  return planObj;
}
