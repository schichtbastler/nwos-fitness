
// =============================================================================
// SHARED SYNC BANNER & EXERCISE NWOS BIOMECHANICS CARD
// =============================================================================
function nwSyncBar(){return ''}

function nwExCard(id){
  const k=KG[id];if(!k)return '';
  const tagLbl={knee_safe:'Knieschonend',no_axial_load:'Keine axiale Last',shoulder_friendly_under_45deg:'Schulter <45°',flexion_intolerant_safe:'Flexionssicher',lws_heavy:'Hohe LWS-Last',safety_bars:'Safety Bars nutzen',valsalva_zone:'Bracing/Valsalva >80%'};
  const fw=Object.entries(k.w).map(([m,wt])=>`<span class="nw-pill">${MN[m]||m}: ${String(wt).replace('.',',')}×</span>`).join('');
  const stags=k.tags.map(t=>`<span class="tag">${tagLbl[t]||t}</span>`).join('');
  const rm=NW_MATH.best1RM(id);
  const rmLine=rm.rm?`<p class="m" style="margin:6px 0 0"><b>Gekapptes e1RM (≤10 Wdh.):</b> ${rm.rm.toFixed(1)} kg (${rm.date})${DEADLIFT_IDS.has(id)?' · <i>konservativer Richtwert (Kreuzheben −9–14 %)</i>':''}</p>`:'';
  const alts=nwSmartAlts(id,S.nw.guard).slice(0,5);
  const rackHtml=k.rack?`<div class="rack-box"><b>Rack-Sicherheit &amp; Spotting:</b> ${X(k.rack)}</div>`:'';
  if(appMode!=='nwos'){
    return `<div class="c" style="border-left:3.5px solid #0EA5A4"><div class="r sp" style="margin:0"><b style="font-size:14px">NWOS-Biomechanik</b><span class="nw-pill">${NW_PAT_NAMES[k.pat]||k.pat}</span></div><div style="margin-top:4px">${fw}</div>${k.sci?`<p class="m" style="margin:6px 0 0">${X(k.sci)}</p>`:''}${rackHtml}</div>`;
  }
  return `<div class="c" style="border-left:3.5px solid var(--accent,#0EA5A4)"><div class="r sp" style="margin:0"><h3>Biomechanik & Evidenz</h3><span class="nw-pill">${NW_PAT_NAMES[k.pat]||k.pat}</span></div><div style="margin-top:6px"><span class="tag">${k.mech==='verbund'?'Verbundübung':'Isolation'}</span><span class="tag">${k.lat==='unilateral'?'Unilateral':'Bilateral'}</span><span class="tag">ROM-Fokus: ${k.rom}</span><span class="tag">Widerstand: ${k.res}</span></div><p class="m" style="margin:6px 0 2px"><b>Fractional-Set-Gewichte (Pelland 2026):</b></p><div>${fw}</div><p class="m" style="margin:6px 0 2px"><b>Regionaler Fokus:</b> ${X(k.reg)}</p>${k.sci?`<div class="nw-safe"><b>Studienlage:</b> ${X(k.sci)}</div>`:''}${rackHtml}${rmLine}<div style="margin-top:8px">${stags}</div>${alts.length?`<p class="m" style="margin:8px 0 2px"><b>Biomechanisch passende Alternativen (gleiches Muster):</b></p><div>${alts.map(x=>`<a href="#" class="tag" data-a="exo" data-i="${x.id}">${X(x.n)}</a>`).join('')}</div>`:''}</div>`;
}

// =============================================================================
// NWOS TAB 1: COCKPIT (Aktiver Mesozyklus + Nächstes Training + Fractional Sets + Blind Spots)
// =============================================================================

// =============================================================================
// OPTION 2: 1-KLICK BLIND-SPOT-PATCH, FOSTER 30-MIN-PROMPT, CHECK-IN & MESO-BERICHT
// =============================================================================
function nwPlanHasPatch(plan,bsKey){
  if(!plan||!plan.days)return false;
  const ids=new Set(plan.days.flatMap(d=>d.ex.map(r=>r[0])));
  if(bsKey==='rectus')return ids.has('beinstrecker');
  if(bsKey==='ham_seat')return ids.has('beinbeuger');
  if(bsKey==='calf_stand')return (ids.has('wadenstehend')||ids.has('waden')||ids.has('khwade')||ids.has('wadenein'))&&!ids.has('sitzwaden');
  if(bsKey==='tri_oh')return ids.has('overheadtri')||ids.has('lhtrizeps');
  if(bsKey==='lws_row')return !plan.days.some(d=>{const s=new Set(d.ex.map(r=>r[0]));return (s.has('kreuz')||s.has('sumo'))&&(s.has('langrudern')||s.has('pendlay'))});
  return false;
}

function nwPatchBlindSpot(bsKey){
  let plan=nwGetActivePlan();
  if(!plan||!plan.days||!plan.days.length)return;
  if(nwPlanHasPatch(plan,bsKey)){toast('Dieser Blind Spot ist im aktiven Plan bereits behoben!');return}
  // Ensure we edit a custom copy in S.cus so both Klassisch & NWOS share it cleanly!
  let target=S.cus.find(p=>p.id===plan.id);
  if(!target){
    const nid='c'+Date.now();
    target={
      id:nid,
      n:plan.n.includes('(Optimiert)')?plan.n:(plan.n+' (Optimiert)'),
      goal:NW_GOALS[plan.goal]?NW_GOALS[plan.goal].short:(plan.goal||'Hypertrophie'),
      lv:plan.lv||2,
      m:plan.m||'NWOS Optimiert',
      d:plan.why||plan.d||'',
      from:plan.id,
      days:plan.days.map(d=>({t:d.t,n:d.n||'',ex:d.ex.map(cpRow)}))
    };
    S.cus.push(target);
    S.nw.activePlanId=nid;
  }
  const hasAny=(d,arr)=>d.ex.some(r=>arr.includes(r[0]));
  let msg='';
  if(bsKey==='rectus'){
    const d=target.days.find(x=>hasAny(x,['knie','frontknie','presse','beinpresseein','hacksquat','bulgar','goblet']))||target.days[0];
    d.ex.push(['beinstrecker',3,'12-15']);
    msg=`Beinstrecker (3×12–15) zu „${d.t}“ hinzugefügt!`;
  }else if(bsKey==='ham_seat'){
    const d=target.days.find(x=>hasAny(x,['rdl','kreuz','sumo','khrdl','hipthrust','knie','presse']))||target.days[0];
    d.ex.push(['beinbeuger',3,'10-14']);
    msg=`Beinbeuger sitzend (3×10–14) zu „${d.t}“ hinzugefügt!`;
  }else if(bsKey==='calf_stand'){
    let swapped=false;
    target.days.forEach(d=>{
      d.ex.forEach(r=>{if(r[0]==='sitzwaden'){r[0]='wadenstehend';r[3]='';swapped=true}});
    });
    if(swapped){
      msg='Sitzendes Wadenheben im aktiven Plan auf stehendes Wadenheben umgestellt!';
    }else{
      const d=target.days.find(x=>hasAny(x,['knie','presse','rdl','hipthrust','bulgar']))||target.days[0];
      d.ex.push(['wadenstehend',3,'12-15']);
      msg=`Stehendes Wadenheben (3×12–15) zu „${d.t}“ hinzugefügt!`;
    }
  }else if(bsKey==='tri_oh'){
    const d=target.days.find(x=>hasAny(x,['bank','schraeg','khbank','khschraeg','brustpresse','schulter','trizeps','kabeltrizeps']))||target.days[0];
    d.ex.push(['overheadtri',3,'10-14']);
    msg=`Überkopf-Trizepsstrecken (3×10–14) zu „${d.t}“ hinzugefügt!`;
  }else if(bsKey==='lws_row'){
    let cnt=0;
    target.days.forEach(d=>{
      if(hasAny(d,['kreuz','sumo'])){
        d.ex.forEach(r=>{if(r[0]==='langrudern'||r[0]==='pendlay'){r[0]='khrudernst';r[3]='';cnt++}});
      }
    });
    if(cnt)msg=`Langhantelrudern am Kreuzheben-Tag durch brustgestütztes Rudern ersetzt (${cnt}×)!`;
    else msg='Keine LWS-Kollision im aktiven Plan gefunden.';
  }
  save();toast(msg||'Plan gepatcht!');
}

// 10-Second Readiness Check-in Card (Cockpit & Pre-Training)
function nwCheckinCard(){
  const rdy=NW_MATH.readinessCheck();
  const td=rdy.todayEntry;
  const sLbl=['','Sehr schlecht','Schlecht','Okay','Gut','Top'];
  const jLbl=['','Schmerzhaft','Reizung','Spürbar','Stabil','Frisch'];
  if(td&&!chkOpen){
    const cls=rdy.score>=75?'ok':(rdy.score>=50?'':'warn');
    const stTxt=rdy.score>=75?'Gut':(rdy.score>=50?'Mittel, achte auf saubere Technik':'Niedrig, mach heute lieber leichter');
    return `<div class="c">
      <div class="r sp" style="margin:0"><h3>10-Sekunden-Check-in (Heute)</h3><button class="b s" data-a="chkTog">Ändern</button></div>
      <div style="margin-top:6px">
        <span class="rec-pill ${cls}">● Bereitschaft: <b>${stTxt}</b></span>
        <span class="tag">Schlaf ${td.sleep}/5</span>
        <span class="tag">Gelenke ${td.joints}/5</span>
        ${td.rhr?`<span class="tag">Ruhepuls ${td.rhr} bpm${rdy.rhrDelta>=5?` (+${rdy.rhrDelta}!)`:''}</span>`:''}
      </div>
      ${rdy.triggers.length?`<div class="nw-warn"><b>Bereitschafts-Signal:</b> ${rdy.triggers.map(X).join(' · ')}.</div>`:''}
      ${td.joints<=2?`<div class="red-flag" style="margin-top:6px"><b>Gelenk-/Sehnenreizung gemeldet (${td.joints}/5):</b> Stechender, einseitiger oder zunehmender Schmerz ist kein normaler Muskelkater (DOMS).<div class="r" style="margin-top:6px"><button class="b s" data-a="goSafety">DOMS vs. Verletzung &amp; Red Flags prüfen</button></div></div>`:''}
    </div>`;
  }
  const sl=chkDraft.sleep||4,jt=chkDraft.joints||4,rhr=chkDraft.rhr||'';
  return `<div class="c">
    <div class="r sp" style="margin:0"><h3>Wie geht es dir heute?</h3>${td?'<button class="b s" data-a="chkTog">Fertig</button>':'<span class="nw-pill">Optional</span>'}</div>
    <p class="m" style="margin:3px 0 6px;font-size:12.5px">Freiwillig. Bei schlechtem Schlaf oder Beschwerden schlägt die App ein leichteres Training vor.</p>
    <div style="margin-top:6px"><span class="m" style="font-size:12.5px"><b>Schlafqualität:</b> ${sLbl[sl]}</span><div class="chk-scale">${[1,2,3,4,5].map(v=>`<button class="chk-btn ${v<=2?'bad':''} ${sl===v?'on':''}" data-a="chkSet" data-i="sleep" data-j="${v}">${v}</button>`).join('')}</div></div>
    <div style="margin-top:8px"><span class="m" style="font-size:12.5px"><b>Gelenk- & Sehnengefühl:</b> ${jLbl[jt]}</span><div class="chk-scale">${[1,2,3,4,5].map(v=>`<button class="chk-btn ${v<=2?'bad':''} ${jt===v?'on':''}" data-a="chkSet" data-i="joints" data-j="${v}">${v}</button>`).join('')}</div></div>${jt<=2?`<div class="red-flag" style="margin-top:6px"><b>Gelenk-Check:</b> Bei stechendem, punktuellem oder akutem Schmerz Übung abbrechen.<div class="r" style="margin-top:5px"><button class="b s" data-a="goSafety">DOMS vs. Verletzung &amp; Red Flags</button></div></div>`:''}
    <div class="r sp" style="margin-top:8px">
      <label class="m" style="font-size:12.5px">Morgendlicher Ruhepuls (optional, bpm)${rdy.baseRhr?` · Basis Ø ${rdy.baseRhr}`:''}<br><input class="n" style="width:92px;min-height:36px;margin-top:3px" type="number" min="35" max="130" placeholder="z. B. 56" value="${X(rhr)}" data-f="chk_rhr"></label>
      <button class="b p" data-a="chkSave" style="margin-top:14px">Check-in speichern</button>
    </div>
  </div>`;
}

// Foster 30-Minute Post-Workout sRPE Prompt Banner (Foster 1998/2001)
function fosterPromptBanner(){
  const ps=S.nw&&S.nw.pendingSrpe;
  if(!ps||S2)return '';
  const lg=S.log.find(x=>x.id===ps.logId);
  if(!lg)return '';
  const mins=Math.floor((Date.now()-ps.ts)/60000);
  if(mins<30)return '';
  const tl=Math.round((+ps.sRPE||7)*(+ps.durMin||45));
  return `<div class="foster-ban">
    <div class="r sp" style="margin:0"><b>Foster 30-Minuten-sRPE-Check</b><button class="b s" style="min-height:26px;padding:2px 8px" data-a="fosterDismiss">Später / ×</button></div>
    <p class="m" style="margin:4px 0 6px;font-size:13px">Vor <b>${mins} Min.</b> hast du <b>${X(ps.dn||ps.pn)}</b> beendet. Laut Foster-Protokoll ist die Belastungseinschätzung ~30 Min. nach Trainingsende am präzisesten — passt dein sRPE?</p>
    <div class="r sp" style="margin:4px 0">
      <span style="font-size:14px">Session-RPE (1–10): <b style="color:var(--blue);font-size:17px">${ps.sRPE}</b> <span class="m">(${ps.durMin} Min. → <b>${tl} AU</b>)</span></span>
      <input type="range" min="1" max="10" step="0.5" value="${ps.sRPE}" data-f="foster_rpe" style="width:150px;padding:0;border:0">
    </div>
    <div class="r"><button class="b p s" data-a="fosterConfirm" style="flex:1">✓ sRPE bestätigen (${tl} AU speichern)</button><button class="b s" data-a="fosterDismiss">Verwerfen</button></div>
  </div>`;
}

// Immediate Post-Workout Summary Card (after saving in Klassisch OR NWOS)
function postSummaryCard(){
  if(!postSummary||S2)return '';
  const ps=postSummary;
  const prHtml=ps.prs&&ps.prs.length
    ?`<div style="margin-top:6px"><b style="font-size:13px">Neue Bestleistungen:</b><div style="margin-top:3px">${ps.prs.map(p=>`<span class="pr-tag">${X(ex(p.id)?ex(p.id).n:p.id)}: ${p.rm?p.rm.toFixed(1)+' kg e1RM':(p.w?p.w+' kg × ':'')+p.r+' Wdh.'}</span>`).join('')}</div></div>`
    :'';
  const advHtml=ps.mesoAdv
    ?(ps.mesoAdv.finished
      ?`<div class="nw-ok" style="margin-top:8px"><b>6-Wochen-Mesozyklus abgeschlossen!</b> Dein Abschlussbericht (Woche 1 vs. Woche 6) ist bereit, der nächste Block startet mit Woche 1.<div class="r"><button class="b s p" data-a="mesoRepOpen">Abschlussbericht ansehen</button></div></div>`
      :`<div class="nw-ok" style="margin-top:8px"><b>Mesozyklus automatisch weiter:</b> Woche ${ps.mesoAdv.from} → <b>Woche ${ps.mesoAdv.to} (${NW_MESO[ps.mesoAdv.to-1].tag})</b>.</div>`)
    :'';
  const pend=S.nw.pendingSrpe&&S.nw.pendingSrpe.logId===ps.logId;
  const minsLeft=pend?Math.max(1,30-Math.floor((Date.now()-S.nw.pendingSrpe.ts)/60000)):0;
  return `<div class="post-card">
    <div class="r sp" style="margin:0"><h3>${appMode==="nwos"?"Geschafft: "+X(ps.dn.replace(/\s*\(.*\)\s*$/,"")):"✓ Training abgeschlossen: "+X(ps.dn)}</h3><button class="b s" style="min-height:26px;padding:2px 8px" data-a="postClose" aria-label="Schließen">×</button></div>
    <div class="kpi-grid">
      <div class="kpi"><div class="v">${ps.workSets}</div><div class="k">Arbeitssätze${ps.extraSets?` (+${ps.extraSets})`:''}</div></div>
      <div class="kpi"><div class="v">${ps.vol.toLocaleString('de-DE')} kg</div><div class="k">Volumen</div></div>
      <div class="kpi"><div class="v">${ps.tl.toLocaleString('de-DE')}</div><div class="k">Belastung · ${ps.durMin} Min.</div></div>
    </div>
    ${prHtml}${advHtml}
    ${pend&&minsLeft>0?`<div class="m" style="font-size:12px;margin-top:8px;display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap"><span>Foster-Check: In ca. ${minsLeft} Min. fragen wir kurz nach, ob sRPE ${ps.sRPE} noch stimmt.</span><button class="b s" style="min-height:26px;padding:2px 8px;font-size:11.5px" data-a="fosterConfirm">Jetzt schon bestätigen</button></div>`:''}
  </div>`;
}

// Mesozyklus Progress & Week 1 vs Week 6 Report Engine
let mesoRepSel=null; // abgeschlossener Block, dessen Bericht gerade gezeigt wird
function archiveMeso(){
  const rep=nwMesoReport();if(!rep.sessions)return;
  if(!Array.isArray(S.nw.mesoHistory))S.nw.mesoHistory=[];
  S.nw.mesoHistory.push({startDate:rep.startDate,endDate:today(),planName:rep.planName,sessions:rep.sessions,consistency:rep.consistency,totTon:rep.totTon,startTs:S.nw.mesoStartTs||0,endTs:Date.now(),planDays:nwGetActivePlan().days.length});
  S.nw.mesoHistory=S.nw.mesoHistory.slice(-12);
}
function nwMesoReport(h){
  const actPlan=h?{n:h.planName,days:Array.from({length:h.planDays||4})}:nwGetActivePlan();
  const startTs=h?h.startTs||0:S.nw.mesoStartTs||0;
  const startStr=h?h.startDate:S.nw.mesoStart||(()=>{const d=new Date();d.setDate(d.getDate()-42);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')})();
  const logs=[...S.log].filter(e=>e.date>=startStr&&(!startTs||e.id>startTs||e.date>startStr)&&(!h||(h.endTs?e.id<=h.endTs:e.date<=h.endDate))).sort((a,b)=>a.date.localeCompare(b.date)||a.id-b.id);
  const weeksElapsed=h?6:Math.max(1,Math.min(6,S.nw.mesoWeek||1));
  const plannedTotal=weeksElapsed*(actPlan.days?actPlan.days.length:4);
  const consistency=plannedTotal?Math.min(100,Math.round((logs.length/plannedTotal)*100)):0;

  // Earliest vs Latest/Peak e1RM per lift in this mesocycle
  const liftMap={};
  logs.forEach(e=>{
    const per={};
    e.ss.forEach(s=>{
      if(s.tp==='D'||s.tp==='R')return;
      const w=+s.w||0,r=+s.r||0;if(w<=0&&r<=0)return;
      const val=w>0?(r<=10?NW_MATH.std1RM(w,r,s.rir||0):NW_MATH.epley(w,r)):r;
      if(!per[s.ex]||val>per[s.ex].val)per[s.ex]={date:e.date,val,isW:w>0};
    });
    for(const id in per){if(!liftMap[id])liftMap[id]=[];liftMap[id].push(per[id])}
  });
  const liftDiffs=[];
  for(const id in liftMap){
    const arr=liftMap[id];
    if(arr.length<2)continue;
    const first=arr[0].val,peak=Math.max(...arr.slice(1).map(x=>x.val)),last=arr[arr.length-1].val;
    const cmp=peak;
    const diff=cmp-first,pct=first>0?(diff/first)*100:0;
    liftDiffs.push({id,name:ex(id)?ex(id).n:id,first,last,peak,diff,pct,isW:arr[0].isW,n:arr.length});
  }
  liftDiffs.sort((a,b)=>b.pct-a.pct);

  // Average weekly fractional volume per muscle in this mesocycle
  const totVol={};
  let totTon=0,srpeSum=0,srpeN=0;
  logs.forEach(e=>{
    if(e.sRPE!=null){srpeSum+=+e.sRPE;srpeN++}
    e.ss.forEach(s=>{
      totTon+=(+s.w||0)*(+s.r||0);
      if(s.tp==='D'||s.tp==='R')return;
      const g=KG[s.ex];if(!g)return;
      for(const m in g.w)totVol[m]=(totVol[m]||0)+g.w[m];
    });
  });
  const avgVol=Object.entries(totVol).map(([m,v])=>[m,+(v/weeksElapsed).toFixed(1)]).sort((a,b)=>b[1]-a[1]);
  return {
    planName:actPlan.n,startDate:startStr,weeks:weeksElapsed,
    sessions:logs.length,plannedTotal,consistency,
    liftDiffs,avgVol,totTon:Math.round(totTon),
    avgSrpe:srpeN?+(srpeSum/srpeN).toFixed(1):null
  };
}

function nwMesoReportHtml(compact=false){
  const h=compact?mesoRepSel:null,rep=nwMesoReport(h);
  const topLifts=rep.liftDiffs.slice(0,compact?5:10);
  const liftTbl=topLifts.length
    ?`<table class="nw-tbl"><tr><th>Übung</th><th>Start (W1)</th><th>Peak/Aktuell</th><th>Δ</th></tr>${topLifts.map(x=>{
      const u=x.isW?' kg':' Wdh.';
      const dStr=(x.diff>=0?'+':'')+(x.isW?x.diff.toFixed(1):Math.round(x.diff))+u;
      const pStr=(x.pct>=0?'+':'')+x.pct.toFixed(1)+' %';
      return `<tr><td><b>${X(x.name)}</b> <span class="m">(${x.n}×)</span></td><td>${x.isW?x.first.toFixed(1):Math.round(x.first)}${u}</td><td><b>${x.isW?x.peak.toFixed(1):Math.round(x.peak)}${u}</b></td><td class="${x.diff>=0?'delta-up':'delta-dn'}">${dStr}<div style="font-size:11px">${pStr}</div></td></tr>`;
    }).join('')}</table>`
    :'<p class="m" style="margin:6px 0 0">Nach mindestens 2 Einheiten je Übung im aktuellen Mesozyklus erscheint hier dein W1-vs.-W6-Kraftvergleich.</p>';
  const volChips=rep.avgVol.slice(0,8).map(([m,v])=>`<span class="nw-pill">${MN[m]||m}: Ø ${String(v).replace('.',',')}/Wo.</span>`).join('');
  const hist=S.nw.mesoHistory||[];
  const histHtml=!compact&&hist.length?`<div style="margin-top:10px;padding-top:8px;border-top:1px solid var(--line)"><b style="font-size:13px">Abgeschlossene Mesozyklen (${hist.length}):</b>${[...hist].reverse().slice(0,4).map(h=>`<div class="m" style="font-size:12px;margin-top:4px">• <b>${h.startDate} – ${h.endDate}</b> · ${X(h.planName)} · ${h.sessions} Einheiten (${h.consistency} %) · ${h.totTon} kg Tonnage</div>`).join('')}</div>`:'';

  return `<div class="${compact?'meso-rep':'c'}">
    <div class="r sp" style="margin:0"><h3>Mesozyklus-Bericht (W1 vs. W${rep.weeks})</h3>${compact?'<button class="b s" style="min-height:26px;padding:2px 8px" data-a="mesoRepTog">Schließen</button>':`<span class="nw-pill">Seit ${rep.startDate}</span>`}</div>
    <div class="kpi-grid">
      <div class="kpi"><div class="v">${rep.sessions}/${rep.plannedTotal}</div><div class="k">Konstanz (${rep.consistency} %)</div></div>
      <div class="kpi"><div class="v">${rep.totTon>=1000?(rep.totTon/1000).toFixed(1)+'t':rep.totTon+'kg'}</div><div class="k">Gesamt-Tonnage</div></div>
      <div class="kpi"><div class="v">${rep.avgSrpe!=null?rep.avgSrpe:'–'}</div><div class="k">Ø Session-RPE</div></div>
    </div>
    ${liftTbl}
    ${volChips?`<p class="m" style="margin:8px 0 2px;font-size:12px"><b>Ø Fraktionelles Wochenvolumen:</b></p><div>${volChips}</div>`:''}
    ${histHtml}
    ${h?`<p class="m" style="margin:8px 0 0;font-size:12px">Abgeschlossen: ${X(h.startDate)} bis ${X(h.endDate)} · ${X(h.planName)}. Der neue Block läuft schon.</p>`:'<div class="r"><button class="b s p" data-a="mesoReset">Neuen 6-Wochen-Mesozyklus starten (W1)</button></div>'}
  </div>`;
}

// Helper called when finishing ANY workout (Klassisch or NWOS) to compute PRs, Foster 30-min prompt & Auto Mesozyklus advance
function nwOnWorkoutSaved(nid,pn,dn,ss,durMin,sRPE,pid,di){
  const prevBest={};
  S.log.filter(e=>e.id!==nid).forEach(e=>e.ss.forEach(s=>{
    if(s.tp==='D'||s.tp==='R')return;
    const p=prScore(s);if(!p)return;
    const k=s.ex+'|'+p.k;if(!prevBest[k]||p.v>prevBest[k])prevBest[k]=p.v;
  }));
  const curBest={},prs=[];
  let vol=0,workSets=0,extraSets=0;
  ss.forEach(s=>{
    const w=+s.w||0,r=+s.r||0;
    vol+=w*r;
    if(s.tp==='D'||s.tp==='R'){extraSets++;return}
    workSets++;
    const p=prScore(s);if(!p)return;
    const k=s.ex+'|'+p.k;
    if(!curBest[k]||p.v>curBest[k].v)curBest[k]={v:p.v,rm:p.k==='m'?p.v:0,w,r};
  });
  for(const k in curBest){
    const id=k.split('|')[0];
    if(prevBest[k]&&curBest[k].v>prevBest[k]+0.15&&!prs.some(x=>x.id===id))prs.push({id,rm:curBest[k].rm,w:curBest[k].w,r:curBest[k].r});
  }

  // Auto-advance Mesozyklus week when all days of active plan are completed in current week!
  let mesoAdv=null;
  if(!S.nw.mesoStart)S.nw.mesoStart=today();
  const actPlan=nwGetActivePlan();
  const needDays=(actPlan&&actPlan.days&&actPlan.days.length)||S.nw.days||4;
  // Nur verschiedene Tage des aktiven Plans zählen (M5)
  if(!Array.isArray(S.nw.mesoDays))S.nw.mesoDays=[];
  const dayIx=pid!=null?(pid===actPlan.id?di:-1):(pn===actPlan.n?actPlan.days.findIndex(d=>d.t===dn):-1);
  if(dayIx>=0&&!S.nw.mesoDays.includes(String(dayIx)))S.nw.mesoDays.push(String(dayIx));
  S.nw.mesoDone=S.nw.mesoDays.length;
  if(S.nw.mesoAuto&&dayIx>=0&&S.nw.mesoDone>=needDays){
    const fromW=S.nw.mesoWeek||1;
    resetMesoDays();
    if(fromW<6){
      S.nw.mesoWeek=fromW+1;
      S.nw.deload=(S.nw.mesoWeek===6);
      mesoAdv={from:fromW,to:S.nw.mesoWeek,finished:false};
    }else{
      // Block genau einmal archivieren und direkt neu starten (M4)
      archiveMeso();
      S.nw.mesoWeek=1;S.nw.deload=false;S.nw.mesoStart=today();S.nw.mesoStartTs=Date.now();
      mesoAdv={from:6,to:1,finished:true};
      mesoRepSel=S.nw.mesoHistory[S.nw.mesoHistory.length-1]||null;mesoRepOpen=!!mesoRepSel;
    }
  }

  // Schedule 30-Minute Foster sRPE Check
  S.nw.pendingSrpe={logId:nid,ts:Date.now(),pn,dn,sRPE:sRPE!=null?+sRPE:7,durMin:+durMin||45};
  postSummary={logId:nid,pn,dn,sets:ss.length,workSets,extraSets,vol:Math.round(vol),durMin:+durMin||45,sRPE:sRPE!=null?+sRPE:7,tl:Math.round((sRPE!=null?+sRPE:7)*(+durMin||45)),prs,mesoAdv};
}
