
// =============================================================================
// NWOS TAB 6: WISSEN, MYTHEN, RPE-MATRIX, ATEMTECHNIK & RECHT/DSGVO (2026)
// =============================================================================

// =============================================================================

// =============================================================================

// =============================================================================

// =============================================================================
// GEFÜHRTE EINLEITUNG (START-ASSISTENT · ÜBERSPRINGBAR · v21)
// =============================================================================
const OB_EXP=[
  ['beginner','Neu einsteigen','Du startest ganz neu oder nach einer längeren Pause. Fokus auf saubere Grundtechnik und überschaubaren Einstieg.'],
  ['intermediate','Erste Erfahrungen','Du trainierst seit einigen Monaten regelmäßig und kennst die wichtigsten Grundbewegungen.'],
  ['advanced','Gezielt steigern','Du trainierst regelmäßig, beherrschst die Grundübungen sicher und möchtest strukturiert weiterkommen.']
];
const OB_GOALS=[
  ['fatloss','Abnehmen und straffen','Körperfett reduzieren, Muskeln erhalten und ein sinnvolles Energiedefizit einplanen.'],
  ['muscle','Muskeln aufbauen','Gezielter Muskelaufbau mit ausgewogenem Wochenvolumen für alle Muskelgruppen.'],
  ['strength','Stärker werden','Maximalkraft in den großen Grundübungen systematisch erhöhen.'],
  ['fitness','Fitter und gesünder werden','Allgemeine Fitness, stabile Körperhaltung und ein starker Rücken für den Alltag.'],
  ['glutes','Beine und Gesäß betonen','Schwerpunkt auf Unterkörper und Gesäß, ergänzt durch ausgewogenes Oberkörpertraining.'],
  ['express','Kurz und zeiteffizient','Kompakte Einheiten für einen vollen Alltag mit hoher Wirksamkeit pro Minute.']
];
const OB_EQUIP=[
  ['alle','Fitnessstudio (alles vorhanden)','Freie Gewichte, Kabelzug und geführte Maschinen kombiniert.'],
  ['maschinen','Maschinen und Kabelzug','Geführte Bewegungsbahnen — ideal für sicheren Einstieg oder hohe Gelenkschonung.'],
  ['kurzhantel','Zuhause mit Kurzhanteln','Komplettes Training mit Kurzhanteln und einer Bank oder Matte.'],
  ['koerper','Zuhause ohne Geräte','Training rein mit dem eigenen Körpergewicht, ohne feste Ausstattung.']
];

function obInitDraft(){
  const cfg=S.nw||NW_DEF(),u=nutrEffective();
  return {
    exp:cfg.exp==='einsteiger'?'beginner':'intermediate',
    goal:cfg.focus==='gesaess'?'glutes':(cfg.express==='superset'?'express':(cfg.goal==='kraft'?'strength':(u.goal&&u.goal.startsWith('cut')?'fatloss':'muscle'))),
    days:Math.max(2,Math.min(6,+cfg.days||3)),
    equip:['alle','maschinen','kurzhantel','koerper'].includes(cfg.equip)?cfg.equip:'alle',
    guard:{knee:!!(cfg.guard&&cfg.guard.knee),axial:!!(cfg.guard&&cfg.guard.axial),shoulder:!!(cfg.guard&&cfg.guard.shoulder),flexion:!!(cfg.guard&&cfg.guard.flexion)},
    breath:cfg.breath==='schonend'?'schonend':'standard',
    autoWarmup:cfg.autoWarmup!==false,
    useNutr:!!(u.h&&u.kg),
    sex:u.sex||'m',
    age:u.age||25,
    h:u.h?String(u.h):'',
    kg:u.kg?String(u.kg):'',
    consent:!!cfg.healthConsent,
    pickIdx:0,
    targetMode:appMode==='classic'&&S.log.length>0?'classic':'nwos'
  };
}

function obGoalConfig(goalKey){
  if(goalKey==='fatloss')return {nwGoal:'hypertrophie',nutrGoal:'cut_mod',focus:'balanced',express:'none',pGoals:['Abnehmen','Fitness']};
  if(goalKey==='strength')return {nwGoal:'kraft',nutrGoal:'recomp',focus:'balanced',express:'none',pGoals:['Kraft']};
  if(goalKey==='fitness')return {nwGoal:'hypertrophie',nutrGoal:'recomp',focus:'balanced',express:'none',pGoals:['Fitness','Gesundheit']};
  if(goalKey==='glutes')return {nwGoal:'hypertrophie',nutrGoal:'recomp',focus:'gesaess',express:'none',pGoals:['Gesäß','Muskelaufbau']};
  if(goalKey==='express')return {nwGoal:'hypertrophie',nutrGoal:'recomp',focus:'balanced',express:'superset',pGoals:['Fitness','Kondition','Muskelaufbau']};
  return {nwGoal:'hypertrophie',nutrGoal:'bulk_lean',focus:'balanced',express:'none',pGoals:['Muskelaufbau','Fitness']};
}

function obClassicFitsEquip(plan,eq){
  const art=artOf(plan);
  const eqSet=new Set(plan.days.flatMap(d=>d.ex.map(r=>ex(r[0])?ex(r[0]).eq:'')).filter(Boolean));
  if(eq==='koerper')return [...eqSet].every(x=>x==='Körpergewicht');
  if(eq==='kurzhantel')return [...eqSet].every(x=>['Kurzhanteln','Kurzhantel','Körpergewicht','Widerstandsband','Miniband'].includes(x));
  if(eq==='maschinen')return art==='Maschinen';
  return true;
}

function obComputeRec(d){
  const gc=obGoalConfig(d.goal);
  const lv=d.exp==='beginner'?1:(d.exp==='intermediate'?2:3);
  const hasGuard=d.guard.knee||d.guard.axial||d.guard.shoulder||d.guard.flexion;
  const simCfg={
    ...S.nw,
    goal:gc.nwGoal,
    exp:d.exp==='beginner'?'einsteiger':'erfahren',
    days:d.days,
    equip:d.equip,
    express:gc.express,
    focus:gc.focus,
    dup:d.goal==='strength'&&d.exp==='advanced'&&d.days>=3,
    deload:false,
    guard:{...d.guard},
    breath:d.breath,
    autoWarmup:d.autoWarmup
  };

  // Build tailored custom plan via pure nwGeneratePlan(simCfg)
  const genPlan=nwGeneratePlan(simCfg);
  const gLbl=OB_GOALS.find(x=>x[0]===d.goal)[1];
  const eLbl=OB_EQUIP.find(x=>x[0]===d.equip)[1].split(' (')[0];
  genPlan.n=`Mein Startplan: ${gLbl} (${d.days} Tage)`;
  genPlan.isGen=true;
  genPlan.recReason=hasGuard
    ?`Direkt auf deine ${d.days} Trainingstage, ${eLbl} und deine aktiven Gelenk-Filter abgestimmt.`
    :`Maßgeschneiderter ${d.days}-Tage-Plan für ${gLbl.toLowerCase()} mit ${eLbl}.`;

  // Score NW_PLANS presets
  const nwScored=NW_PLANS.map(p=>{
    let sc=0;
    if(p.equip===d.equip)sc+=32;
    else if(d.equip==='alle'&&p.equip==='alle')sc+=30;
    else if(d.equip==='alle')sc+=8;
    else sc-=35;

    const dayDiff=Math.abs(p.days.length-d.days);
    sc+=Math.max(-25,28-dayDiff*14);

    if(d.goal==='strength'&&p.id==='nwp_kraft_dup')sc+=34;
    if(d.goal==='glutes'&&p.id==='nwp_glute_leg')sc+=38;
    if(d.goal==='express'&&(p.id==='nwp_exp_ss'||p.id==='nwp_min_mv'))sc+=34;
    if(d.goal==='fitness'&&(p.id==='nwp_hyp_gk3'||p.id==='nwp_safe_mach'||p.id==='nwp_min_mv'))sc+=22;
    if(d.goal==='fatloss'&&(p.id==='nwp_hyp_gk3'||p.id==='nwp_exp_ss'||p.id==='nwp_hyp_okuk'))sc+=20;
    if(d.goal==='muscle'&&(p.id==='nwp_hyp_okuk'||p.id==='nwp_ppl_5'||p.id==='nwp_hyp_gk3'||p.id==='nwp_home_uni'))sc+=24;
    if(d.days===2&&p.id==='nwp_min_mv')sc+=32;
    if(d.equip==='maschinen'&&p.id==='nwp_safe_mach')sc+=32;
    if(d.equip==='kurzhantel'&&p.id==='nwp_home_uni')sc+=32;

    sc+=Math.max(-10,12-Math.abs((p.lv||2)-lv)*8);
    if(hasGuard)sc-=18; // tailored plan wins when guards are active
    return {plan:p,sc,isGen:false,src:'nwos',recReason:`Bewährter ${p.days.length}-Tage-Fertigplan, der zu deinem Ziel „${gLbl}“ und deinem Erfahrungsstand passt.`};
  }).sort((a,b)=>b.sc-a.sc);

  // Score Classic plans P (exclude mobility-only & deload)
  const clScored=P.filter(p=>p.goal!=='Beweglichkeit'&&p.goal!=='Erholung').map(p=>{
    if(!obClassicFitsEquip(p,d.equip))return null;
    let sc=0;
    if(gc.pGoals.includes(p.goal))sc+=30;
    const dayDiff=Math.abs(p.days.length-d.days);
    sc+=Math.max(-20,24-dayDiff*12);
    sc+=Math.max(-12,16-Math.abs((p.lv||1)-lv)*9);
    if(d.goal==='express'&&p.id==='p56')sc+=30;
    if(d.goal==='fitness'&&p.id==='p6')sc+=15;
    if(d.goal==='fatloss'&&p.goal==='Abnehmen')sc+=14;
    return {plan:p,sc,isGen:false,src:'classic',recReason:`Klassischer ${p.days.length}-Tage-Plan (${LV[p.lv]||''}) — klar strukturiert und direkt ohne Einarbeitung startbar.`};
  }).filter(Boolean).sort((a,b)=>b.sc-a.sc);

  const recs=[];
  const pushRec=item=>{
    if(!item||!item.plan)return;
    if(recs.some(r=>r.plan.id===item.plan.id))return;
    recs.push(item);
  };

  // Pick best #1 recommendation
  const topNw=nwScored[0];
  if(hasGuard||d.equip==='koerper'||!topNw||topNw.sc<45){
    pushRec({plan:genPlan,sc:99,isGen:true,src:'gen',recReason:genPlan.recReason,badge:'Beste Passung (Maßgeschneidert)'});
    if(topNw&&topNw.sc>=10)pushRec({...topNw,badge:'Bewährter Fertigplan'});
    if(clScored[0])pushRec({...clScored[0],badge:'Klassische Alternative'});
    if(recs.length<3&&clScored[1])pushRec({...clScored[1],badge:'Weitere Alternative'});
  }else{
    pushRec({...topNw,badge:'Beste Passung'});
    pushRec({plan:genPlan,sc:90,isGen:true,src:'gen',recReason:genPlan.recReason,badge:'Maßgeschneiderte Alternative'});
    if(clScored[0])pushRec({...clScored[0],badge:'Klassische Alternative'});
    else if(nwScored[1])pushRec({...nwScored[1],badge:'Weitere Alternative'});
  }

  // Optional nutrition preview if height & weight entered
  let nutrPrev=null;
  const hN=+d.h,kgN=+d.kg;
  if(d.useNutr&&hN>=120&&hN<=230&&kgN>=30&&kgN<=250){
    nutrPrev=calcNutrition({
      ...nutrEffective(),
      sex:d.sex||'m',
      age:Math.max(14,Math.min(95,+d.age||25)),
      h:hN,
      kg:kgN,
      goal:gc.nutrGoal,
      trainDays:d.days
    });
  }

  return {recs:recs.slice(0,3),simCfg,gc,nutrPrev,hasGuard};
}

function renderOnbModal(){
  const host=document.getElementById('onbModal');
  if(!host)return;
  if(!obOpen){host.classList.remove('open');host.innerHTML='';return}
  if(!obDraft)obDraft=obInitDraft();
  const d=obDraft,norm=isNormalLang();
  const bars=[1,2,3,4,5].map(n=>`<span class="${n<=obStep?'on':''}"></span>`).join('');
  let body='',foot='';

  if(obStep===1){
    body=`<h2 style="margin:2px 0 4px">Willkommen beim Fitness Planer</h2>
    <p class="m" style="margin:0 0 10px">In wenigen kurzen Schritten stellen wir dir einen passenden Trainingsplan und die richtigen Einstellungen zusammen. Du kannst jederzeit überspringen und alles frei selbst wählen.</p>
    <div style="font-size:14px;font-weight:700;margin-top:8px">Wo stehst du gerade?</div>
    <div class="ob-grid">${OB_EXP.map(([k,t,desc])=>`<button type="button" class="ob-opt ${d.exp===k?'on':''}" data-a="obSet" data-i="exp:${k}"><b>${t}</b><small>${desc}</small></button>`).join('')}</div>
    <div style="font-size:14px;font-weight:700;margin-top:14px">Welche Sprache soll die App verwenden?</div>
    <div class="lang-seg" data-nolang="1">
      <button type="button" class="${norm?'on':''}" data-a="setLang" data-i="normal">Normale Sprache<small>Verständlich, ohne Abkürzungen</small></button>
      <button type="button" class="${!norm?'on':''}" data-a="setLang" data-i="fach">Fachsprache<small>Sportwissenschaftliche Begriffe</small></button>
    </div>`;
    foot=`<button type="button" class="ob-skip" data-a="obSkip">Überspringen und selbst wählen</button><button type="button" class="b p" data-a="obNext">Weiter</button>`;
  }else if(obStep===2){
    body=`<h2 style="margin:2px 0 4px">Was möchtest du erreichen?</h2>
    <p class="m" style="margin:0 0 8px">Wähle dein wichtigstes Ziel. Danach richten sich Übungsauswahl, Wiederholungsbereich und die optionale Ernährungs-Empfehlung.</p>
    <div class="ob-grid2">${OB_GOALS.map(([k,t,desc])=>`<button type="button" class="ob-opt ${d.goal===k?'on':''}" data-a="obSet" data-i="goal:${k}"><b>${t}</b><small>${desc}</small></button>`).join('')}</div>`;
    foot=`<button type="button" class="b" data-a="obPrev">Zurück</button><button type="button" class="b p" data-a="obNext">Weiter</button>`;
  }else if(obStep===3){
    const dayHints={2:'2 Tage: Kompaktes Ganzkörpertraining (Minimal-Dosis)',3:'3 Tage: Ausgewogenes Ganzkörpertraining mit genug Erholung',4:'4 Tage: Aufteilung in Oberkörper und Unterkörper',5:'5 Tage: Hohes Trainingsvolumen mit klarer Schwerpunkt-Verteilung',6:'6 Tage: Sehr hohe Frequenz — auf Schlaf und Erholung achten'};
    body=`<h2 style="margin:2px 0 4px">Wie viel Zeit und welche Ausstattung hast du?</h2>
    <div style="font-size:14px;font-weight:700;margin-top:10px">Wie viele Tage pro Woche möchtest du trainieren?</div>
    <div class="ob-days">${[2,3,4,5,6].map(n=>`<button type="button" class="ob-day-btn ${d.days===n?'on':''}" data-a="obSet" data-i="days:${n}">${n} Tage</button>`).join('')}</div>
    <p class="m" style="margin:6px 0 12px;font-size:12.5px">${dayHints[d.days]||''}</p>
    <div style="font-size:14px;font-weight:700">Wo und womit trainierst du?</div>
    <div class="ob-grid">${OB_EQUIP.map(([k,t,desc])=>`<button type="button" class="ob-opt ${d.equip===k?'on':''}" data-a="obSet" data-i="equip:${k}"><b>${t}</b><small>${desc}</small></button>`).join('')}</div>`;
    foot=`<button type="button" class="b" data-a="obPrev">Zurück</button><button type="button" class="b p" data-a="obNext">Weiter</button>`;
  }else if(obStep===4){
    body=`<h2 style="margin:2px 0 4px">Besonderheiten und Komfort (optional)</h2>
    <p class="m" style="margin:0 0 10px">Alle Angaben auf dieser Seite sind freiwillig — du kannst auch direkt weiter zum Vorschlag gehen.</p>
    <div style="font-size:14px;font-weight:700;margin-bottom:6px">Gelenke oder Rücken besonders schonen?</div>
    <div class="r" style="margin-top:0">
      <button type="button" class="nw-chip-btn ${d.guard.knee?'on':''}" data-a="obGuard" data-i="knee">Knieschonend</button>
      <button type="button" class="nw-chip-btn ${d.guard.axial?'on':''}" data-a="obGuard" data-i="axial">Keine Drucklast auf der Wirbelsäule</button>
      <button type="button" class="nw-chip-btn ${d.guard.shoulder?'on':''}" data-a="obGuard" data-i="shoulder">Schulterschonend</button>
      <button type="button" class="nw-chip-btn ${d.guard.flexion?'on':''}" data-a="obGuard" data-i="flexion">Empfindlicher unterer Rücken</button>
      <button type="button" class="nw-chip-btn ${d.breath==='schonend'?'on':''}" data-a="obSet" data-i="breath:${d.breath==='schonend'?'standard':'schonend'}">Blutdruck- und Beckenbodenschonend</button>
    </div>
    <div class="wu-opt ${d.autoWarmup?'on':''}" style="margin-top:12px;margin-bottom:0">
      <div class="r sp" style="margin:0">
        <div style="flex:1;min-width:0"><b>Optimales Aufwärmen automatisch hinzufügen</b><div class="m" style="font-size:12px;margin-top:2px">Stellt 4 bis 5 passende Aufwärmübungen vor deine erste Arbeitsübung (zählt nicht in deine Arbeitssätze).</div></div>
        <label class="tog" style="margin:0"><input type="checkbox" data-f="ob_wu" ${d.autoWarmup?'checked':''}><span class="tog-sw"></span></label>
      </div>
    </div>
    <div class="c" style="margin-top:12px;margin-bottom:0;background:var(--sub)">
      <div class="r sp" style="margin:0">
        <b>Kalorien- und Protein-Richtwerte gleich mit berechnen (optional)</b>
        <label class="tog" style="margin:0"><input type="checkbox" data-f="ob_nutr" ${d.useNutr?'checked':''}><span class="tog-sw"></span></label>
      </div>
      ${d.useNutr?`<div class="nutr-grid2" style="margin-top:8px">
        <div><label class="nutr-lbl">Geschlecht</label><select class="nutr-fld" data-f="ob_sex"><option value="m" ${d.sex==='m'?'selected':''}>Männlich</option><option value="w" ${d.sex==='w'?'selected':''}>Weiblich</option><option value="d" ${d.sex==='d'?'selected':''}>Divers / Mittelwert</option></select></div>
        <div><label class="nutr-lbl">Alter (Jahre)</label><input class="nutr-fld" type="number" inputmode="numeric" min="14" max="95" value="${X(d.age)}" data-f="ob_age"></div>
        <div><label class="nutr-lbl">Größe (Zentimeter)</label><input class="nutr-fld" type="number" inputmode="numeric" min="120" max="230" placeholder="z. B. 178" value="${X(d.h)}" data-f="ob_h"></div>
        <div><label class="nutr-lbl">Gewicht (Kilogramm)</label><input class="nutr-fld" type="number" inputmode="decimal" step="0.1" min="30" max="250" placeholder="z. B. 80" value="${X(d.kg)}" data-f="ob_kg"></div>
      </div>
      <label style="display:flex;gap:7px;align-items:flex-start;font-size:12px;margin-top:8px;color:var(--mut)"><input type="checkbox" data-f="ob_consent" ${d.consent?'checked':''}><span>Ich bin einverstanden, dass diese optionalen Körperdaten ausschließlich lokal auf diesem Gerät gespeichert werden (jederzeit widerrufbar).</span></label>`:'<p class="m" style="margin:5px 0 0;font-size:12px">Kannst du jetzt leer lassen und bei Bedarf später im Bereich Körper oder Rechner ausfüllen.</p>'}
    </div>`;
    foot=`<button type="button" class="b" data-a="obPrev">Zurück</button><button type="button" class="b p" data-a="obNext">Vorschlag anzeigen</button>`;
  }else{
    const res=obComputeRec(d);
    if(d.pickIdx>=res.recs.length)d.pickIdx=0;
    const picked=res.recs[d.pickIdx]||res.recs[0];
    const recCards=res.recs.map((rc,idx)=>{
      const p=rc.plan;
      const dayPrev=(p.days||[]).map(day=>`<b>${X(day.t)}:</b> ${day.ex.slice(0,4).map(r=>ex(r[0])?ex(r[0]).n:'').filter(Boolean).join(', ')}${day.ex.length>4?' …':''}`).join('<br>');
      return `<button type="button" class="ob-rec ${idx===d.pickIdx?'on':''}" data-a="obPick" data-i="${idx}">
        <div class="ob-rec-hd">
          <div><b style="font-size:15px">${X(p.n)}</b><div class="m" style="font-size:12.5px;margin-top:2px">${X(rc.recReason)}</div></div>
          <span class="nw-pill" style="margin:0;flex-shrink:0">${X(rc.badge)}</span>
        </div>
        <div style="margin-top:6px"><span class="tag">${p.days.length} Tage pro Woche</span>${d.autoWarmup?'<span class="tag">Optimales Aufwärmen inklusive</span>':''}</div>
        <div class="ob-rec-days">${dayPrev}</div>
      </button>`;
    }).join('');

    const nutrBox=res.nutrPrev&&res.nutrPrev.ready
      ?`<div class="nw-safe" style="margin-top:10px"><b>Passender Ernährungs-Richtwert (${X(res.nutrPrev.G.short)}):</b> Etwa <b>${res.nutrPrev.targetKcal.toLocaleString('de-DE')} Kilokalorien</b> pro Tag · <b>${res.nutrPrev.protG} Gramm Protein</b> · ${res.nutrPrev.carbG} Gramm Kohlenhydrate · ${res.nutrPrev.fatG} Gramm Fett.${!d.consent?' <span class="m">(Setze auf Schritt 4 das Einverständnis, damit wir die Werte speichern — sonst bleiben sie unverbindlich.)</span>':''}</div>`
      :`<div class="m" style="font-size:12.5px;margin-top:10px">Tipp: Den Kalorien- und Proteinrechner kannst du jederzeit später im Tab <b>Körper</b> oder <b>Rechner</b> nutzen.</div>`;

    body=`<h2 style="margin:2px 0 4px">Dein persönlicher Start-Vorschlag</h2>
    <p class="m" style="margin:0 0 6px">Wähle den Plan, der dir am besten gefällt — du kannst später jederzeit wechseln oder eigene Pläne erstellen.</p>
    ${recCards}
    <div style="font-size:14px;font-weight:700;margin-top:14px">Wie möchtest du trainieren?</div>
    <div class="lang-seg">
      <button type="button" class="${d.targetMode==='nwos'?'on':''}" data-a="obSet" data-i="targetMode:nwos">${norm?'Smart-Training':'The New Way of Sports'}<small>Mit Gewichts- und Satzvorschlägen sowie Wochen-Auswertung</small></button>
      <button type="button" class="${d.targetMode==='classic'?'on':''}" data-a="obSet" data-i="targetMode:classic">Klassisch<small>Schlichte Plan-Übersicht und direktes Abhaken</small></button>
    </div>
    ${nutrBox}`;
    foot=`<button type="button" class="b" data-a="obPrev">Zurück</button><div style="display:flex;gap:8px;flex-wrap:wrap;margin-left:auto"><button type="button" class="b" data-a="obSkip">Selbst wählen</button><button type="button" class="b p" data-a="obApply">Vorschlag übernehmen</button></div>`;
  }

  host.innerHTML=`<div class="ob-sheet">
    <div class="ob-top">
      <span class="ob-step-lbl">Geführte Einleitung · Schritt ${obStep} von 5</span>
      <button type="button" class="b s" style="min-height:30px;padding:3px 10px;font-size:12.5px" data-a="obSkip">Überspringen</button>
    </div>
    <div class="ob-pbar" aria-hidden="true">${bars}</div>
    ${body}
    <div class="ob-foot">${foot}</div>
  </div>`;
  applyLangDom(host);
  host.classList.add('open');
}

function obApplySelection(){
  if(!obDraft)return;
  const d=obDraft,res=obComputeRec(d);
  const chosen=res.recs[d.pickIdx]||res.recs[0];
  if(!chosen||!chosen.plan)return;

  // Apply training configuration
  S.nw.goal=res.simCfg.goal;
  S.nw.exp=res.simCfg.exp;
  S.nw.days=res.simCfg.days;
  S.nw.equip=res.simCfg.equip;
  S.nw.express=res.simCfg.express;
  S.nw.focus=res.simCfg.focus;
  S.nw.dup=res.simCfg.dup;
  S.nw.guard={...d.guard};
  S.nw.breath=d.breath;
  S.nw.autoWarmup=!!d.autoWarmup;
  S.nw.onboarded=true;

  // Resolve plan ID (save tailored or NWOS-only plan to S.cus when needed for Classic mode)
  let activeId=chosen.plan.id;
  const needsCusCopy=chosen.isGen||(d.targetMode==='classic'&&!P.some(p=>p.id===activeId)&&!S.cus.some(p=>p.id===activeId));
  if(needsCusCopy){
    // Nur wiederverwenden, wenn auch die Übungen gleich sind (S5)
    const days=chosen.plan.days.map(day=>({t:day.t,n:day.n||'',ex:day.ex.map(cpRow)}));
    const base=chosen.plan.n,existing=S.cus.find(c=>(c.n===base||c.n.startsWith(base+' ('))&&JSON.stringify(c.days)===JSON.stringify(days));
    if(existing){
      activeId=existing.id;
    }else{
      const nid='c_ob_'+Date.now();
      S.cus.push({
        id:nid,
        n:uniqName(base),
        goal:chosen.plan.goal||'Fitness',
        lv:chosen.plan.lv||2,
        m:chosen.plan.m||'',
        d:chosen.plan.d||chosen.plan.why||'',
        days
      });
      activeId=nid;
    }
  }
  if(S.nw.activePlanId!==activeId)resetMesoDays();
  S.nw.activePlanId=activeId;
  nwGenPlan=null;

  // Apply optional nutrition / body data only with explicit local-storage consent
  S.nutr.goal=res.gc.nutrGoal;
  S.nutr.trainDays=d.days;
  if(d.useNutr&&d.consent){
    const hN=+d.h,kgN=+d.kg;
    grantConsent();
    S.nutr.sex=d.sex||'m';
    S.nutr.age=Math.max(14,Math.min(95,+d.age||25));
    if(hN>=120&&hN<=230){S.h=hN;S.nutr.h=hN}
    if(kgN>=30&&kgN<=250){
      S.nutr.kg=kgN;
      if(!S.body.some(b=>b.date===today()))S.body.push({id:Date.now(),date:today(),kg:kgN});
    }
  }

  appMode=d.targetMode==='classic'?'classic':'nwos';
  try{localStorage.setItem('fp2_mode',appMode)}catch(x){}
  mainTab='plan';planSub='plans';sub=null;wz=null;cat=false;
  if(appMode==='nwos'){nwPlanDet=activeId;}else{sub={p:activeId};nwPlanDet=null;}
  obOpen=false;obDraft=null;
  save();
  renderOnbModal();
  toast('Start-Vorschlag übernommen — dein Plan ist bereit.');
}
