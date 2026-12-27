function vTodayClassic(){
  const m=wkStart(new Date()),wk=S.log.filter(e=>new Date(e.date+'T00:00:00')>=m).length,st=calcStreak();
  const okP=p=>p.days&&p.days.length,actPlan=all().find(p=>p.id===S.nw.activePlanId&&okP(p))||all().find(p=>S.fav.includes(p.id)&&okP(p))||P[0];
  const nextIdx=nwNextDayIdx(actPlan);
  const nextDay=actPlan.days[nextIdx]||actPlan.days[0];
  const nr=calcNutrition();
  const isT=nutrTodayIsTrain(),dayObj=nr.ready?(nr.cycle?(isT?nr.cycle.t:nr.cycle.r):{kcal:nr.targetKcal,p:nr.protG,c:nr.carbG,f:nr.fatG}):null;
  return `<h2 style="margin-top:4px">Heute</h2>
  <div class="c" style="border-left:4px solid var(--blue)">
    <div class="r sp" style="margin:0"><h3>${S2?'Aktives Training':'Nächstes Training'}</h3><button class="b s" data-a="navTab" data-i="plan">Plan wählen</button></div>
    ${S2
      ?`<div style="margin-top:6px"><b>${X(S2.pn)} · ${X(S2.dn)}</b></div><div class="r"><button class="b p" data-a="navTab" data-i="tr" style="flex:1">Training fortsetzen</button></div>`
      :`<div style="margin-top:5px"><b>${X(actPlan.n)}</b> · <span class="m">${X(nextDay.t)}</span></div>
        <div class="m" style="font-size:12.5px;margin-top:2px">${nextDay.ex.map(r=>ex(r[0])?ex(r[0]).n:'').filter(Boolean).join(' · ')}</div>
        <div class="r"><button class="b p" data-a="start" data-i="${actPlan.id}" data-j="${nextIdx}" style="flex:1">Jetzt starten: ${X(nextDay.t)}</button></div>
        ${actPlan.days.length>1?`<div class="r" style="margin-top:6px">${actPlan.days.map((d,di)=>`<button class="b s" data-a="start" data-i="${actPlan.id}" data-j="${di}">${X(d.t)}</button>`).join('')}</div>`:''}`}
  </div>
  <div class="c" style="padding:11px 14px">
    ${nr.ready
      ?`<div class="r sp" style="margin:0;gap:6px"><div><b>Heute (${X(nr.G.short)}):</b> <span style="color:var(--blue);font-weight:800">${dayObj.kcal.toLocaleString('de-DE')} kcal</span> · <b>${dayObj.p} g P</b> <span class="m">(${dayObj.c} g KH · ${dayObj.f} g F)</span></div><div style="display:flex;gap:5px;align-items:center">${nr.cycle?`<button class="day-pill" data-a="nutrDayTog">${isT?'Trainingstag':'Ruhetag'}</button>`:''}<button class="b s" data-a="goNutr">Rechner</button></div></div>`
      :`<div class="r sp" style="margin:0"><span class="m"><b>Ernährungsrechner:</b> Kalorien &amp; Protein berechnen.</span><button class="b s" data-a="goNutr">Öffnen</button></div>`}
  </div>
  <button type="button" class="c t-row" style="padding:6px 14px" data-a="fd" data-i="open"><span>Ernährungstagebuch</span><span class="t-val">${fdHomeText(dayObj&&dayObj.kcal)}${CH_R}</span></button>
  <div class="kpi-grid"><div class="kpi"><div class="v">${wk}</div><div class="k">Diese Woche</div></div><div class="kpi"><div class="v">${st}</div><div class="k">Wochen-Serie</div></div><div class="kpi"><div class="v">${S.log.length}</div><div class="k">Trainings gesamt</div></div></div>
  <div class="c" style="margin-top:10px">
    <div class="r sp" style="margin:0"><h3>Schnellzugriff</h3><button class="b s" data-a="obOpen">Geführte Einleitung</button></div>
    <div class="r"><button class="b s" data-a="exAll">Alle Übungen</button><button class="b s" data-a="navTab" data-i="prog">Verlauf &amp; Auswertung</button><button class="b s" data-a="navTab" data-i="more">Einstellungen &amp; Modus</button></div>
  </div>`;
}
function vPlanHub(){
  if(D)return vEdit();
  if(sub&&sub.p)return vPlanDet(sub.p);
  if(nwPlanDet)return vNwPlanDet(nwPlanDet);
  if(wz)return vWiz();
  if(cat)return vCat();
  const topSw=`<div class="subtabs" role="tablist">
    <button type="button" class="${planSub==='plans'?'on':''}" data-a="planSub" data-i="plans">Pläne</button>
    <button type="button" class="${planSub==='ex'?'on':''}" data-a="planSub" data-i="ex">Übungen</button>
    <button type="button" class="${planSub==='grips'?'on':''}" data-a="planSub" data-i="grips">Griffe (3D)</button>
  </div>`;
  if(planSub==='grips')return topSw+vGrips();
  if(planSub==='ex')return topSw+vUebungen();
  return topSw+(appMode==='nwos'?vNwPlan():vPlans());
}
function vProgHub(){
  const isNw=appMode==='nwos';
  const tabsBar=isNw
    ?`<div class="subtabs4" role="tablist">
      <button type="button" class="${progSub==='log'?'on':''}" data-a="progSub" data-i="log">Verlauf</button>
      <button type="button" class="${progSub==='stat'?'on':''}" data-a="progSub" data-i="stat">Auswertung</button>
      <button type="button" class="${progSub==='body'?'on':''}" data-a="progSub" data-i="body">Körper</button>
      <button type="button" class="${progSub==='engine'?'on':''}" data-a="progSub" data-i="engine">Rechner</button>
    </div>`
    :`<div class="subtabs" role="tablist">
      <button type="button" class="${progSub==='log'?'on':''}" data-a="progSub" data-i="log">Verlauf</button>
      <button type="button" class="${progSub==='stat'?'on':''}" data-a="progSub" data-i="stat">Auswertung</button>
      <button type="button" class="${progSub==='body'?'on':''}" data-a="progSub" data-i="body">Körper</button>
    </div>`;
  if(progSub==='stat')return tabsBar+vStat();
  if(progSub==='body')return tabsBar+vBody();
  if(progSub==='engine'&&isNw)return tabsBar+vNwStat();
  return tabsBar+vLog();
}
function vMoreSettings(){
  const cfg=S.nw,norm=isNormalLang();
  return `<div class="c">
    <h3>App-Modus</h3>
    <p class="m" style="margin:3px 0 0;font-size:13px">Beide Ansichten teilen sich automatisch denselben Verlauf, deine eigenen Pläne und deine Körperdaten.</p>
    <div class="lang-seg">
      <button type="button" class="${appMode==='nwos'?'on':''}" data-a="mode" data-i="nwos">${norm?'Smart-Training':'The New Way of Sports'}<small>Gewichtsvorschläge, Fokus-Training &amp; Wochen-Auswertung</small></button>
      <button type="button" class="${appMode==='classic'?'on':''}" data-a="mode" data-i="classic">Klassisch<small>Schlichte Plan-Übersicht und direktes Abhaken</small></button>
    </div>
  </div>
  ${langSettingsCard(false)}
  <div class="c">
    <div class="r sp" style="margin:0"><h3>3D-Griffe &amp; Kabelzug-Aufsätze</h3><button type="button" class="b s" data-a="goGrips">Alle 12 ansehen</button></div>
    <p class="m" style="margin:4px 0 0;font-size:13px">Drehbare 3D-Modelle von SZ-Stange, Latzugstange, V-Griff, Trizepsseil, D-Griff, MAG-Griff, Knöchelmanschette &amp; mehr.</p>
  </div>
  <div class="c">
    <div class="r sp" style="margin:0"><h3>Geführte Einleitung</h3><button class="b s p" data-a="obOpen">Jetzt starten</button></div>
    <p class="m" style="margin:4px 0 0;font-size:13px">Beantworte 4 kurze Fragen zu Erfahrung, Ziel, Zeit und Ausstattung und erhalte einen konkreten Start-Vorschlag.</p>
  </div>
  ${warmupToggleCard(null,null,false)}
  <div class="c">
    <div class="r sp" style="margin:0"><h3>Studio-Komfort</h3>${wakeLockBtn()}</div>
    <p class="m" style="margin:4px 0 0;font-size:12.5px">Hält dein Display während einer aktiven Trainingseinheit wach, solange der Browser das unterstützt.</p>
  </div>
  <div class="c">
    <h3>Datensicherung &amp; Exporte</h3>
    <p class="m" style="margin:3px 0 8px;font-size:13px">${S.log.length} Trainings · ${S.body.length} Gewichtseinträge · ${S.cus.length} eigene Pläne lokal gespeichert.${(()=>{const b=getBk();if(!b.ts)return '';return ' Letztes Backup: '+new Date(b.ts).toLocaleDateString('de-DE')+'.'})()}</p>
    <div class="r">
      <button class="b p s" data-a="exp">JSON-Backup</button>
      <label class="b s">Importieren<input type="file" accept="application/json" data-f="imp" class="hide"></label>
      ${S.log.length?'<button class="b s" data-a="expCsv">Satz-CSV</button><button class="b s" data-a="expWkCsv">Wochen-CSV</button>':''}
    </div>
  </div>
  ${pwaStatusCard()}
  <div class="c">
    <h3>Datenschutz (DSGVO) &amp; Hinweise</h3>
    <div class="nw-safe" style="margin-top:6px">
      <b>Lokale Speicherung (Art. 9 DSGVO):</b> Körpergewicht, Größe, Ernährungstagebuch und Komfort-Angaben bleiben ausschließlich lokal auf diesem Gerät. Reines Trainings-Logging funktioniert auch ohne diese Einwilligung.
      <label style="display:flex;gap:8px;align-items:flex-start;margin-top:8px;font-weight:600"><input type="checkbox" data-f="nw_consent" ${cfg.healthConsent?'checked':''}><span>Ich willige in die lokale Verarbeitung meiner optionalen Körper- &amp; Komfortdaten ein (jederzeit widerrufbar).</span></label>
      ${cfg.healthConsent&&cfg.consentTs?`<div class="m" style="font-size:11px;margin-top:4px">Einwilligung protokolliert am ${new Date(cfg.consentTs).toLocaleString('de-DE')}.</div>`:''}
    </div>
    <p class="m" style="margin:8px 0 0;font-size:12.5px">Allgemeine Trainings- und Wellness-Software für gesunde Erwachsene — kein Medizinprodukt, keine Diagnose. Bei Schmerzen oder Vorerkrankungen bitte ärztlich abklären.</p>
  </div>
  <div class="c" data-nolang="1">
    <h3>Fehler gefunden oder eine Idee?</h3>
    <p class="m" style="margin:4px 0 0;font-size:13px">Schreib kurz, was nicht stimmt oder was dir fehlt. Die App füllt die Meldung aus, du schickst sie auf GitHub ab.</p>
    <div class="r">${meldKnopf('','Fehler melden oder Wunsch äußern')}</div>
  </div>
  <div class="c" id="kiVermerk" data-nolang="1">
    <h3>Über diese App</h3>
    <p class="m" style="margin:4px 0 0;font-size:13px">Version ${APP_VERSION}</p>
    <div class="r"><button type="button" class="b s" data-a="updCheck">Nach neuer Version suchen</button></div>
    <p class="m" style="margin:8px 0 0;font-size:13px"><b>KI-Vermerk:</b> Der Programmcode dieser App wurde mit künstlicher Intelligenz erstellt, und zwar mit Gemini (Google) und Claude (Anthropic). Idee, Vorgaben und Auswahl stammen vom Projektinhaber.</p>
    <p class="m" style="margin:8px 0 0;font-size:13px">Auch Texte und Trainingsinhalte sind mit KI entstanden und können Fehler enthalten. Google und Anthropic sind nicht Anbieter dieser App.</p>
    <p class="m" style="margin:8px 0 0;font-size:13px">Die 3D-Darstellung nutzt Three.js (MIT-Lizenz).</p>
    <p class="m" style="margin:8px 0 0;font-size:13px">Nährwerte im Ernährungstagebuch: Max Rubner-Institut (2025): Bundeslebensmittelschlüssel (BLS), Version 4.0, Lizenz CC BY 4.0. Auszug, Werte gerundet.</p>
  </div>
  <div class="c danger-zone">
    <div class="r sp" style="margin:0">
      <h3>Daten zurücksetzen</h3>
      ${S.log.length||S.cus.length||S.body.length?'<button type="button" class="b s" data-a="exp">Vorher Backup</button>':''}
    </div>
    <p class="m" style="margin:4px 0 2px;font-size:13px">Einzelne Bereiche gezielt leeren (mit 5-Sekunden-Rückgängig) oder die gesamte App auf Werkseinstellungen zurücksetzen.</p>
    <div class="rst-list">
      ${resetPartMeta().map(item=>`<div class="rst-row"><div class="rst-info"><b>${X(item.t)}</b><span>${X(item.d)}</span></div><button type="button" class="b s" data-a="resetPart" data-i="${item.k}"${item.has?'':' disabled'}>Zurücksetzen</button></div>`).join('')}
    </div>
    <hr class="rst-sep">
    <div class="r sp" style="margin:0">
      <div class="rst-info"><b>Kompletter Werksreset</b><span>Löscht alle lokalen Daten &amp; Einstellungen unwiderruflich.</span></div>
      <button type="button" class="b s danger-out" data-a="appReset">Alles löschen</button>
    </div>
  </div>`;
}
function vMoreHub(){
  const subBar=`<div class="subtabs5" role="tablist">
    <button type="button" class="${moreSub==='settings'?'on':''}" data-a="moreSub" data-i="settings">Einstell.</button>
    <button type="button" class="${moreSub==='train'?'on':''}" data-a="moreSub" data-i="train">Wissen</button>
    <button type="button" class="${moreSub==='safety'?'on':''}" data-a="moreSub" data-i="safety">Sicherheit</button>
    <button type="button" class="${moreSub==='nutr'?'on':''}" data-a="moreSub" data-i="nutr">Ernährung</button>
    <button type="button" class="${moreSub==='gloss'?'on':''}" data-a="moreSub" data-i="gloss">Glossar</button>
  </div>`;
  if(moreSub==='settings')return `<h2 style="margin-top:4px">Einstellungen &amp; Mehr</h2>${subBar}${vMoreSettings()}`;
  if(moreSub==='safety')return `<h2 style="margin-top:4px">Technik &amp; Sicherheit</h2>${subBar}${vNwInfoSafety()}`;
  if(moreSub==='nutr')return `<h2 style="margin-top:4px">Ernährung im Kraftsport</h2>${subBar}${vNwInfoNutr()}`;
  if(moreSub==='gloss')return `<h2 style="margin-top:4px">Begriffs-Bibliothek</h2>${subBar}${vNwInfoGloss()}`;
  return `<h2 style="margin-top:4px">Trainingswissen</h2>${subBar}${vNwInfo()}`;
}
