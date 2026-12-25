
// OPTIMAL RAMP WARM-UP ENGINE (Automatisch passend zum Trainingstag · v18)
// =============================================================================
function buildOptimalWarmup(day,plan){
  const rows=(day&&Array.isArray(day.ex))?day.ex:[];
  const exObjs=rows.map(r=>ex(Array.isArray(r)?r[0]:r.id)).filter(Boolean);
  if(!exObjs.length)return {skip:true,label:'Kein Aufwärmen nötig',mins:0,focus:'none',items:[]};
  const allStretch=exObjs.every(e=>e.g==='Dehnen');
  if(allStretch||(plan&&plan.goal==='Beweglichkeit'))return {skip:true,label:'Mobilitäts-/Dehntag',mins:0,focus:'mob',items:[]};
  const allCardio=exObjs.every(e=>e.g==='Ausdauer');
  const gd=(S.nw&&S.nw.guard)||{};
  const firstId=exObjs[0]?exObjs[0].id:'';
  const dayIds=new Set(exObjs.map(e=>e.id));

  let push=0,pull=0,lower=0,core=0;
  exObjs.forEach(e=>{
    const m=e.p[0]||'';
    if(['brust','schulter','trizeps'].includes(m))push++;
    else if(['lat','ruecken','bizeps','unterarm','nacken'].includes(m))pull++;
    else if(['quad','beuger','gesaess','waden','adduktor','hueftbeuger'].includes(m))lower++;
    else if(['bauch','uruecken'].includes(m))core++;
  });

  let focus='full',label='Ganzkörper-RAMP',mins='7–9 Min.',raw=[];
  if(allCardio){
    focus='cardio';label='Ausdauer-Einlaufen';mins='5 Min.';
    raw=[
      {id:'hampelmann',sets:1,reps:'60 Sek.',phase:'R',why:'Puls & Kreislauf sanft hochfahren'},
      {id:'beinpendel',sets:1,reps:'10 / Seite',phase:'M',why:'Hüftbeweglichkeit dynamisch öffnen'},
      {id:'schulterkreisen',sets:1,reps:'10',phase:'M',why:'Schultergürtel lockern'},
      {id:'airsquat',sets:1,reps:'12',phase:'P',why:'Knie & Sprunggelenke vorbereiten'}
    ];
  }else if(lower>0&&push===0&&pull===0){
    focus='lower';label='Unterkörper-RAMP';mins='7–9 Min.';
    raw=[
      {id:'hampelmann',sets:1,reps:'60 Sek.',phase:'R',why:'Körpertemperatur & Durchblutung steigern'},
      {id:'katzekuh',sets:1,reps:'10',phase:'M',why:'Wirbelsäule & Becken mobilisieren'},
      {id:'beinpendel',sets:1,reps:'10 / Seite',phase:'M',why:'Hüfte dynamisch in alle Richtungen öffnen'},
      {id:'hueft',sets:2,reps:'12',phase:'A',why:'Gesäß & Beckenstabilität aktivieren'},
      gd.knee
        ?{id:'birddog',sets:1,reps:'8 / Seite',phase:'A',why:'360°-Core & Hüftkontrolle (knieschonend)'}
        :{id:'airsquat',sets:2,reps:'10',phase:'P',why:'Knie-, Hüft- & Sprunggelenks-Bahn einschleifen'}
    ];
  }else if((push+pull)>0&&lower===0){
    if(push>pull*1.5){
      focus='push';label='Oberkörper Push-RAMP';mins='7–8 Min.';
      raw=[
        {id:'hampelmann',sets:1,reps:'60 Sek.',phase:'R',why:'Puls & Oberkörperdurchblutung erhöhen'},
        {id:'schulterkreisen',sets:1,reps:'10',phase:'M',why:'Schultergürtel kontrolliert mobilisieren'},
        {id:'thoraxrot',sets:1,reps:'8 / Seite',phase:'M',why:'Brustwirbelsäule für sichere Schulterbahn öffnen'},
        {id:'wandengel',sets:1,reps:'10',phase:'A',why:'Skapula-Aufwärtsrotation & unteren Trapez aktivieren'},
        gd.shoulder
          ?{id:'bandaussen',sets:1,reps:'12 / Seite',phase:'A',why:'Rotatorenmanschette langsam aktivieren (Schulterschutz)'}
          :{id:'serratus',sets:1,reps:'10',phase:'A',why:'Serratus & Schulterblatt-Stabilität vor Drückübungen'}
      ];
    }else if(pull>push*1.5){
      focus='pull';label='Oberkörper Pull-RAMP';mins='7–8 Min.';
      raw=[
        {id:'hampelmann',sets:1,reps:'60 Sek.',phase:'R',why:'Puls & Durchblutung sanft steigern'},
        {id:'thoraxrot',sets:1,reps:'8 / Seite',phase:'M',why:'Brustwirbelsäule für volle Zug-ROM öffnen'},
        {id:'bandpull',sets:2,reps:'12',phase:'A',why:'Hintere Schulter & Schulterblatt-Retraktion aktivieren'},
        {id:'bandaussen',sets:1,reps:'12 / Seite',phase:'A',why:'Infraspinatus & Rotatorenmanschette langsam vorbereiten'},
        {id:'birddog',sets:1,reps:'8 / Seite',phase:'A',why:'360°-Rumpfstabilität vor Zug- & Ruderübungen'}
      ];
    }else{
      focus='upper';label='Oberkörper-RAMP';mins='7–8 Min.';
      raw=[
        {id:'hampelmann',sets:1,reps:'60 Sek.',phase:'R',why:'Puls & Muskeltemperatur erhöhen'},
        {id:'armkreisen',sets:1,reps:'10',phase:'M',why:'Schultergelenk dynamisch durchbewegen'},
        {id:'thoraxrot',sets:1,reps:'8 / Seite',phase:'M',why:'Brustwirbelsäule mobilisieren'},
        {id:'wandengel',sets:1,reps:'10',phase:'A',why:'Skapulakontrolle & aufrechte Haltung aktivieren'},
        {id:'bandaussen',sets:1,reps:'12 / Seite',phase:'A',why:'Rotatorenmanschette gezielt vorbereiten'}
      ];
    }
  }else{
    focus='full';label='Ganzkörper-RAMP';mins='7–9 Min.';
    raw=[
      {id:'hampelmann',sets:1,reps:'60 Sek.',phase:'R',why:'Puls & Körpertemperatur anheben'},
      {id:'katzekuh',sets:1,reps:'10',phase:'M',why:'Wirbelsäule sanft durchmobilisieren'},
      {id:'ausfallrot',sets:1,reps:'6 / Seite',phase:'M',why:'Hüfte & Brustwirbelsäule kombiniert öffnen'},
      {id:'wandengel',sets:1,reps:'10',phase:'A',why:'Schulterblätter & oberen Rücken aktivieren'},
      gd.knee
        ?{id:'hueft',sets:2,reps:'12',phase:'A',why:'Gesäß & Rumpf knieschonend aktivieren'}
        :{id:'airsquat',sets:2,reps:'10',phase:'P',why:'Beine & Rumpf auf Grundübungen vorbereiten'}
    ];
  }

  // Avoid repeating the exact first working exercise; keep only valid IDs in E
  const items=raw.filter(it=>ex(it.id)&&it.id!==firstId&&!(dayIds.has(it.id)&&it.phase==='P'));
  return {skip:false,label,mins,focus,items};
}

function warmupToggleCard(sampleDay,plan,compact){
  const on=!!S.nw.autoWarmup;
  const wu=sampleDay?buildOptimalWarmup(sampleDay,plan):null;
  const subTxt=on
    ?(wu&&!wu.skip
      ?`Aktiv · Passt sich automatisch an den Tag an (${wu.label}, ${wu.mins}, ${wu.items.length} Übungen) — zählt nicht in deine Arbeitssätze.`
      :(wu&&wu.skip
        ?`Aktiv · Für diesen Mobilitäts-/Dehntag wird kein extra Kraft-Warm-up vorangestellt.`
        :`Aktiv · Stellt automatisch 4–5 passende RAMP-Übungen (7–9 Min.) vor deine erste Arbeitsübung — ohne deine Auswertung zu verfälschen.`))
    :`Aus · Das Training startet direkt mit der ersten Arbeitsübung.`;
  return `<div class="wu-opt ${on?'on':''}" style="${compact?'margin-top:8px;margin-bottom:0':''}">
    <div class="r sp" style="margin:0;gap:8px">
      <div style="flex:1;min-width:0"><b>Optimales Aufwärmen <span class="nowrap-end">hinzufügen${qBtn('ramp')}</span></b></div>
      <label class="tog" style="margin:0"><input type="checkbox" data-f="auto_wu" ${on?'checked':''}><span class="tog-sw"></span></label>
    </div>
    <div class="m" style="font-size:12px;margin-top:4px">${subTxt}</div>
  </div>`;
}

function warmupDayPreview(day,plan){
  if(!S.nw.autoWarmup)return '';
  const wu=buildOptimalWarmup(day,plan);
  if(wu.skip||!wu.items.length)return '';
  const names=wu.items.map(it=>ex(it.id)?ex(it.id).n:'').filter(Boolean).join(' · ');
  return `<div class="wu-prev"><b>Aufwärmen inklusive (${wu.label} · ${wu.mins}):</b> <span class="m">${X(names)}</span></div>`;
}

function renderSessionWarmupCard(){
  if(!S2)return '';
  if(!S2.wu){
    return `<div class="c" style="padding:9px 12px"><div class="r sp" style="margin:0"><span class="m" style="font-size:13px"><b>Aufwärmen:</b> Ohne vorangestellten RAMP-Block gestartet.</span><button class="b s" data-a="wuAddNow">+ Optimales Aufwärmen</button></div></div>`;
  }
  const wu=S2.wu;
  const doneN=wu.items.filter(x=>x.d).length,totN=wu.items.length,allDone=totN>0&&doneN===totN;
  const phaseTitle={R:'Raise',M:'Mobilize',A:'Activate',P:'Potentiate'};
  const bodyHtml=wu.open===false?'':`
    <div style="margin-top:6px">${wu.items.map((it,idx)=>{
      const eo=ex(it.id);if(!eo)return '';
      const hasA=!!ANI[it.id],isAni=wu.ani===idx;
      return `<div class="wu-item ${it.d?'done':''}">
        <span class="wu-ph" title="${phaseTitle[it.phase]||it.phase}">${it.phase}</span>
        <div style="flex:1;min-width:0">
          <div style="font-size:14px"><a href="#" data-a="exo" data-i="${it.id}"><b>${X(eo.n)}</b></a> <span class="m" style="font-size:12.5px">· ${it.sets}× ${X(it.reps)}</span></div>
          <div class="m" style="font-size:11.5px">${X(it.why)}</div>
        </div>
        ${hasA?`<button class="b s ${isAni?'p':''}" style="min-height:32px;padding:3px 7px;font-size:12px" data-a="wuAni" data-i="${idx}" title="Bewegungsanimation zeigen">${isAni?'✕':'3D'}</button>`:''}
        <button class="b done-btn ${it.d?'ok':''}" style="min-width:38px;min-height:36px;font-size:16px" data-a="wuDone" data-i="${idx}" aria-label="Aufwärmübung erledigt">✓</button>
      </div>${isAni?`<div style="margin-top:6px">${aniBox(it.id)}</div>`:''}`;
    }).join('')}</div>
    <div class="r" style="margin-top:8px">
      ${!allDone?`<button class="b s p" data-a="wuAll">✓ Alle abhaken</button>`:`<span class="m" style="color:var(--ok);font-weight:700;font-size:13px">✓ Aufgewärmt — bereit für deine Arbeitssätze!</span>`}
      <button class="b s" data-a="wuDrop" style="margin-left:auto">Entfernen</button>
    </div>`;
  return `<div class="wu-card ${allDone?'all-done':''}">
    <div class="r sp" style="margin:0">
      <div><b>${X(wu.label)}</b> <span class="m" style="font-size:12.5px">(${wu.mins} · ${doneN}/${totN})</span>${qBtn('ramp')}</div>
      <button class="b s" style="min-height:28px;padding:2px 9px;font-size:12px" data-a="wuFold">${wu.open===false?'Aufklappen':'Einklappen'}</button>
    </div>
    ${allDone&&wu.open===false?'<div class="m" style="font-size:12.5px;margin-top:4px;color:var(--ok)">✓ Optimales Aufwärmen erledigt (zählt nicht in Arbeitssätze/Volumen).</div>':''}
    ${bodyHtml}
  </div>`;
}
