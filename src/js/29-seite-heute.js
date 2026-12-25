
function vNwDash(){
  const cfg=S.nw,G=NW_GOALS[cfg.goal];
  const actPlan=nwGetActivePlan();
  const nextIdx=nwNextDayIdx(actPlan);
  const nextDay=actPlan.days[nextIdx]||actPlan.days[0];
  const mw=NW_MESO[(cfg.mesoWeek||1)-1]||NW_MESO[0];
  const rec=nwRecoveryStatus();
  const {vol,sessMax}=NW_MATH.weeklyVolume(7,cfg.volMode);
  const f=NW_MATH.fosterWeek();
  const dl=NW_MATH.deloadStatus();
  const bs=NW_MATH.blindSpots();
  const ban=NW_MATH.banister(false);
  const muscles=['brust','lat','ruecken','schulter','quad','beuger','gesaess','bizeps','trizeps','waden','bauch'];
  const puosLim=nwSetCap(cfg.goal,cfg.volMode);

  const volBars=muscles.map(m=>{
    const v=+(vol[m]||0).toFixed(1),lm=nwLandmarks(m),sm=+(sessMax[m]||0).toFixed(1);
    const pct=Math.min(100,(v/Math.max(lm.mrv,22))*100);
    const col=v===0?'var(--mus-off)':v<lm.mev?'#F5A400':v<=lm.mrv?'var(--accent,#0EA5A4)':'#F5A400';
    const zone=v===0?'0':v<lm.mev?'unter MEV':v<=lm.mav?'Optimal (MAV)':v<=lm.mrv?'Hoch (nahe MRV)':'Über MRV';
    const puosFlag=sm>puosLim?`<span class="tag" style="margin:0 0 0 6px" title="Ab etwa ${puosLim} Sätzen pro Einheit ist kein weiterer Vorteil nachgewiesen">${String(sm).replace('.',',')} Sätze/Einheit</span>`:'';
    return `<div style="margin-top:7px"><div class="r sp" style="margin:0;font-size:13px"><span><b>${MN[m]}</b>${puosFlag}</span><span><b>${String(v).replace('.',',')}</b> <span class="m">Sätze · ${zone} (MAV ~${lm.mav})</span></span></div><div class="nw-bar-wrap"><div class="nw-bar-fill" style="width:${pct}%;background:${col}"></div><div class="nw-bar-mark" style="left:${(lm.mev/Math.max(lm.mrv,22))*100}%" title="MEV ${lm.mev}"></div><div class="nw-bar-mark" style="left:${(lm.mav/Math.max(lm.mrv,22))*100}%" title="MAV ${lm.mav}"></div></div></div>`;
  }).join('');

  const bsHtml=bs.length?bs.map(x=>{
    const patched=nwPlanHasPatch(actPlan,x.key);
    return `<div class="nw-warn"><b>${X(x.t)}:</b> ${X(x.m)}<div class="r" style="margin-top:6px">${patched?'<span class="nw-pill">✓ Bereits im aktiven Plan</span>':`<button class="b s p" data-a="nwPatchBs" data-i="${x.key}">${X(x.patchLbl||'1-Klick einbauen')}</button>`}<button class="b s" data-a="exo" data-i="${x.ex}">3D-Übung: ${X(ex(x.ex).n)}</button></div></div>`;
  }).join(''):`<div class="nw-ok"><b>Keine biomechanischen Blind Spots erkannt.</b>${S.log.length?' Deine Übungsauswahl der letzten 14 Tage deckt die wichtigsten Dehnungs- & MRT-Regeln sauber ab.':' Sobald du Trainings speicherst (in Klassisch oder NWOS), prüft der Detektor automatisch auf Rectus femoris, sitzenden Beinbeuger, stehende Waden, Überkopf-Trizeps und LWS-Last.'}</div>`;

  const dlHtml=cfg.deload||mw.deload
    ?`<div class="nw-ok"><b>Aktive Deload-Woche aktiv (Woche ${cfg.mesoWeek}):</b> Satzvolumen −50 %, Arbeitsgewichte bleiben zum Krafterhalt konstant, jeder Satz locker bei 3–5 RIR. Das ist eine Praxisempfehlung von Trainern.<div class="r"><button class="b s" data-a="nwDeloadTog">${cfg.deload?'Deload-Schalter aus':'Zurück zu Woche 1'}</button></div></div>`
    :(dl.recommend
      ?`<div class="nw-warn"><b>${dl.strong?'Aktiver Deload sinnvoll':'Aktiver Deload möglich'}:</b> ${dl.reasons.map(X).join(' · ')}.<div class="r"><button class="b s p" data-a="nwDeloadTog">Aktive Deload-Woche starten</button></div></div>`
      :`<div class="r sp" style="margin-top:6px"><span class="m">Mesozyklus-Serie: <b>${dl.streak} Wo.</b> (Richtwert: alle 5–6 Wo. aktiver Deload)</span><button class="b s" data-a="nwDeloadTog">Deload aktivieren</button></div>`);

  const recUp=rec.up.hrs==null?'<span class="rec-pill ok">● Oberkörper: Bereit</span>':(rec.up.ready?`<span class="rec-pill ok">● Oberkörper: Bereit (${rec.up.hrs} h her)</span>`:`<span class="rec-pill warn">● Oberkörper: ${rec.up.hrs} h / ${rec.up.need} h Erholung</span>`);
  const recLow=rec.low.hrs==null?'<span class="rec-pill ok">● Unterkörper: Bereit</span>':(rec.low.ready?`<span class="rec-pill ok">● Unterkörper: Bereit (${rec.low.hrs} h her)</span>`:`<span class="rec-pill warn">● Unterkörper: ${rec.low.hrs} h / ${rec.low.need} h Erholung</span>`);

  const optCnt=muscles.filter(m=>{const v=vol[m]||0,lm=nwLandmarks(m);return v>=lm.mev&&v<=lm.mrv}).length;
  const mesoBody=`<p class="m" style="margin:8px 0 6px">${mw.desc}</p>
    <div class="meso-steps" aria-label="6-Wochen-Mesozyklus">${NW_MESO.map(m=>`<button type="button" class="meso-st ${m.w===mw.w?'on':''}" data-a="nwMesoW" data-i="${m.w}" title="${m.desc}"><b>W${m.w}</b><span data-nolang="1">${m.deload?(isNormalLang()?'Entlastung':'Deload'):(isNormalLang()?m.rirTxt.replace(' RIR',' Res.'):m.rirTxt)}</span></button>`).join('')}</div>
    <div class="r sp" style="margin-top:8px;font-size:12.5px">
      <span class="m">Woche ${mw.w}: <b>${Math.min(cfg.mesoDone||0,actPlan.days.length)}/${actPlan.days.length}</b> Einheiten · <label style="cursor:pointer"><input type="checkbox" data-f="nw_mauto" ${cfg.mesoAuto?'checked':''}> Auto-Woche</label></span>
      <button class="b s" data-a="mesoRepTog">${mesoRepOpen?'Bericht zu':'W1 vs. W6 Bericht'}</button>
    </div>
    ${mesoRepOpen?nwMesoReportHtml(true):''}`;

  const volBody=`<div class="r sp" style="margin:8px 0 4px"><span class="m" style="font-size:12.5px">Zählmethode${qBtn('frac')}</span><select data-f="nw_volm" aria-label="Zählmethode" style="padding:4px 8px;font-size:12.5px"><option value="frac" ${cfg.volMode==='frac'?'selected':''}>Fractional (1,0 / 0,5) ★</option><option value="direct" ${cfg.volMode==='direct'?'selected':''}>Nur Direkt (1,0 / 0)</option><option value="total" ${cfg.volMode==='total'?'selected':''}>Total (1,0 / 1,0)</option></select></div>
    <p class="m" style="margin:0 0 6px;font-size:12px">Pro Einheit ist ab etwa ${puosLim} ${cfg.volMode==='direct'?'direkten':cfg.volMode==='total'?'':'fraktionellen'} Sätzen je Muskel kein weiterer Vorteil nachgewiesen${qBtn('puos')}. Mehr ist nicht verboten. Die Striche zeigen MEV und MAV. MEV, MAV und MRV sind Erfahrungswerte von Trainern, keine gemessenen Grenzen.</p>
    ${volBars}`;

  const bsBody=`<p class="m" style="margin:8px 0 6px;font-size:12.5px">Prüft deine Trainingsdaten der letzten 14 Tage auf MRT-belegte Lücken.</p>${bsHtml}`;

  const dlBody=`<p class="m" style="margin:8px 0 6px;font-size:12.5px">Prüft Wochen-Serie, Belastung und deinen Check-in. Die Entlastungswoche ist ein Vorschlag aus der Trainerpraxis, keine Pflicht.</p>
    ${dlHtml}
    ${dl.infos.length&&!(cfg.deload||mw.deload)?`<p class="m" id="dlInfo" style="margin:8px 0 0;font-size:12.5px"><b>Nur zur Info:</b> ${dl.infos.map(X).join(' · ')}. Das allein ist kein Grund für eine Entlastungswoche.</p>`:''}
    ${dl.stag&&dl.stag.hasAlert?`<div style="margin-top:8px;font-size:12.5px"><b>Erkannte Stagnation (≥2 Wo.):</b>${dl.stag.items.slice(0,4).map(s=>`<div class="m" style="margin-top:2px">• <b>${X(s.name)}</b>: ${s.isW?s.prev.toFixed(1)+' → '+s.cur.toFixed(1)+' kg e1RM':Math.round(s.prev)+' → '+Math.round(s.cur)+' Wdh.'} (<span class="delta-dn">${s.deltaPct>0?'+':''}${s.deltaPct} %</span>)</div>`).join('')}</div>`:''}`;

  const profBody=`<div class="nw-grid2" style="margin-top:10px">
      <div><label class="m" style="display:block;margin-bottom:3px">Primäres Ziel</label><select data-f="nw_goal" style="width:100%">${Object.entries(NW_GOALS).map(([k,v])=>`<option value="${k}" ${cfg.goal===k?'selected':''}>${v.n}</option>`).join('')}</select></div>
      <div><label class="m" style="display:block;margin-bottom:3px">Trainingsalter</label><select data-f="nw_exp" style="width:100%"><option value="einsteiger" ${cfg.exp==='einsteiger'?'selected':''}>Einsteiger (&lt;6 Mon. · Doppelte Progr.)</option><option value="erfahren" ${cfg.exp==='erfahren'?'selected':''}>Erfahren (≥6 Mon. · RIR/RPE)</option></select></div>
    </div>
    <div class="r sp" style="margin-top:8px"><label class="m">Hybrid-Laufumfang (km/Woche): <b style="color:var(--ink)">${cfg.hybridKm} km</b>${cfg.hybridKm>=30?' · <span style="color:var(--blue)">UK-Volumen angepasst</span>':''}</label><input type="range" min="0" max="80" step="5" value="${cfg.hybridKm}" data-f="nw_km" style="width:140px;padding:0;border:0"></div>
    <div class="kpi-grid">
      <div class="kpi"><div class="v">${f.weekTL}</div><div class="k">7-Tage-TL (AU)${qBtn('srpe')}</div></div>
      <div class="kpi"><div class="v">${f.monotony?f.monotony.toFixed(2):'–'}</div><div class="k">Monotony${qBtn('monotony')}</div></div>
      <div class="kpi"><div class="v">${ban.curP>=0?'+':''}${ban.curP.toFixed(1)}</div><div class="k">Readiness-Trend${qBtn('banister')}</div></div>
    </div>`;

  const inDl=!!(cfg.deload||mw.deload);
  const dlBadge=inDl?'<span class="rec-pill ok" style="margin:0">Läuft</span>':dl.recommend?'<span class="rec-pill warn" style="margin:0">Deload prüfen</span>':'<span class="rec-pill ok" style="margin:0">Bereit</span>';
  const bsBadge=bs.length?`<span class="rec-pill warn" style="margin:0">${bs.length} Hinweis${bs.length>1?'e':''}</span>`:'<span class="rec-pill ok" style="margin:0">Abgedeckt</span>';

  if(dashSub)return `<button type="button" class="t-back" data-a="dashSub" data-i="0">${CH_L}Heute</button>
  <h1 class="t-h1">Planung und Auswertung</h1>
  <div style="margin:0 0 14px">${recUp}${recLow}</div>
  ${accCard('meso','6-Wochen-Block',`${X(actPlan.n)} · ${Math.min(cfg.mesoDone||0,actPlan.days.length)}/${actPlan.days.length} Einheiten diese Woche`,`<span class="nw-pill" style="margin:0">W${mw.w}/6</span>`,mesoBody)}
  ${accCard('vol','Wochenvolumen (7 Tage)',`${optCnt} von ${muscles.length} Muskelgruppen im Zielbereich`,'',volBody)}
  ${accCard('bs','Übungs-Check',bs.length?'Vorschläge für deinen Plan':'Alle wichtigen Bewegungen sind dabei',bsBadge,bsBody)}
  ${accCard('dl','Erholung und Entlastung',inDl?'Entlastungswoche läuft':dl.recommend?(dl.strong?'Entlastungswoche sinnvoll':'Entlastungswoche möglich'):'Kein Anlass für eine Entlastungswoche',dlBadge,dlBody)}
  ${accCard('prof','Ziel und Erfahrung',`${G.short} · ${cfg.exp==='einsteiger'?'Einsteiger':'Erfahren'}${cfg.hybridKm?` · ${cfg.hybridKm} km/Wo.`:''}`,'',profBody)}
  <div class="r"><button class="b" data-a="navTab" data-i="plan">Pläne ansehen</button><button class="b" data-a="obOpen">Einleitung starten</button></div>`;

  const nr=calcNutrition();
  const dayObj=nr.ready?(nr.cycle?(nutrTodayIsTrain()?nr.cycle.t:nr.cycle.r):{kcal:nr.targetKcal,p:nr.protG}):null;
  const hints=bs.filter(x=>!nwPlanHasPatch(actPlan,x.key)).length+(dl.recommend&&!inDl?1:0);
  const wu=S.nw.autoWarmup?buildOptimalWarmup(nextDay,actPlan):null;
  const rdy=NW_MATH.readinessCheck(),td=rdy.todayEntry;
  const chkV=td?(rdy.score>=75?'Gut':rdy.score>=50?'Mittel':'Niedrig'):'Noch offen';
  const wk0=wkStart(new Date()),iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  const trained=new Set(S.log.map(e=>e.date));
  const week=['Mo','Di','Mi','Do','Fr','Sa','So'].map((n,q)=>{const d=new Date(wk0);d.setDate(d.getDate()+q);const k=iso(d),on=trained.has(k),now=k===today();return `<span class="t-day ${on?'on':''} ${now?'now':''}"><i>${on?CHK_SVG:''}</i>${n}</span>`}).join('');
  const setCnt=nextDay.ex.reduce((s,x)=>s+setN(x[1]),0);
  return `<div class="t-date">${new Date().toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'})}</div>
  <h1 class="t-h1">Heute</h1>
  <section class="t-hero">
    ${S2?`<div class="t-over">Training läuft</div><div class="t-title">${X(shortT(S2.dn))}</div>
      <div class="t-sub">${S2.ex.reduce((s,e)=>s+e.s.filter(x=>x.d).length,0)} von ${S2.ex.reduce((s,e)=>s+e.s.length,0)} Sätzen geschafft</div>
      <button type="button" class="t-go" data-a="navTab" data-i="tr">Training fortsetzen</button>`
    :`<div class="t-over">${inDl?'Entlastungswoche':`Woche ${mw.w} von 6`}</div><div class="t-title">${X(shortT(nextDay.t))}</div>
      <div class="t-sub">${nextDay.ex.length} Übungen${inDl?', halbe Satzzahl':`, ${setCnt} Sätze`}</div>
      <button type="button" class="t-go" data-a="nwStartPlan" data-i="${actPlan.id}" data-j="${nextIdx}">Training starten</button>
      ${actPlan.days.length>1?`<button type="button" class="t-link" data-a="dayPick" aria-expanded="${dayPick}">${dayPick?'Auswahl schließen':'Anderen Tag wählen'}</button>`:''}
      ${dayPick?`<div class="t-days">${actPlan.days.map((d,di)=>di===nextIdx?'':`<button type="button" class="t-row" data-a="nwStartPlan" data-i="${actPlan.id}" data-j="${di}"><span>${X(shortT(d.t))}</span><span class="t-val">${d.ex.length} Übungen${CH_R}</span></button>`).join('')}</div>`:''}`}
  </section>
  <div class="t-week" aria-label="Trainings diese Woche">${week}</div>
  <div class="t-list">
    ${S2?'':`<label class="t-row"><span>Aufwärmen</span><span class="t-val">${wu&&!wu.skip?X(wu.mins):S.nw.autoWarmup?'':'Aus'}<span class="tog" style="margin:0"><input type="checkbox" data-f="auto_wu" ${S.nw.autoWarmup?'checked':''}><span class="tog-sw"></span></span></span></label>`}
    <button type="button" class="t-row" data-a="chkTog" aria-expanded="${!!chkOpen}"><span>Tages-Check</span><span class="t-val">${chkV}${CH_R}</span></button>
    ${chkOpen||(td&&(rdy.triggers.length||td.joints<=2))?`<div class="t-in">${nwCheckinCard()}</div>`:''}
    <button type="button" class="t-row" data-a="fd" data-i="open"><span>Ernährung</span><span class="t-val">${fdHomeText(dayObj&&dayObj.kcal)}${CH_R}</span></button>
    <button type="button" class="t-row" data-a="exAll"><span>Alle Übungen</span><span class="t-val">${E.length}${CH_R}</span></button>
    <button type="button" class="t-row" data-a="dashSub" data-i="1"><span>Planung und Auswertung</span><span class="t-val">${hints?`${hints} ${hints===1?'Hinweis':'Hinweise'}`:''}${CH_R}</span></button>
  </div>`;
}
