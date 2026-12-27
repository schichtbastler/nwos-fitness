function vNwPlanDet(planId){
  const plan=nwAllPlans().find(p=>p.id===planId)||(nwGenPlan&&nwGenPlan.id===planId?nwGenPlan:NW_PLANS[0]);
  const isAct=S.nw.activePlanId===plan.id;
  const vol=nwPlanVol(plan);
  const chk=nwPlanCheck(plan);
  const mw=NW_MESO[(S.nw.mesoWeek||1)-1]||NW_MESO[0];
  const volChips=Object.entries(vol).sort((a,b)=>b[1]-a[1]).slice(0,12).map(([m,v])=>`<span class="nw-pill">${MN[m]||m}: ${String(+v.toFixed(1)).replace('.',',')}</span>`).join('');
  const alreadySaved=S.cus.some(c=>c.n===plan.n);

  return `${nwSyncBar()}
  <button class="b s" data-a="nwPlanClose">‹ Alle NWOS-Pläne</button>
  <div class="c" style="margin-top:8px;border-left:4px solid var(--accent,#0EA5A4)">
    <div class="r sp" style="margin:0"><h2 style="margin:0">${X(plan.n)}</h2>${isAct?'<span class="nw-pill">★ Aktiver Mesozyklus</span>':''}</div>
    <div style="margin-top:6px"><span class="tag">${plan.days.length} Tage/Wo.</span><span class="tag">${LV[plan.lv]||''}</span>${plan.m?`<span class="nw-pill">${X(plan.m)}</span>`:''}</div>
    ${plan.why||plan.d?`<div class="nw-safe">${X(plan.why||plan.d)}</div>`:''}
    <p class="m" style="margin:8px 0 2px"><b>Geplantes Wochenvolumen (Fractional Sets 1,0 / 0,5):</b></p>
    <div>${volChips}</div>
    ${chk.length?`<div class="nw-warn"><b>Evidenz-Check:</b> ${chk.map(X).join(' · ')}</div>`:'<div class="nw-ok"><b>Evidenz-Check bestanden:</b> Keine Blind Spots oder PUOS-Konflikte im Wochenplan.</div>'}
    <div class="r">
      <button class="b p" data-a="nwSetActive" data-i="${plan.id}" style="flex:1">${isAct?'★ Ist dein aktiver Mesozyklus':'Als aktiven Mesozyklus setzen'}</button>
      ${!alreadySaved&&!S.cus.includes(plan)?`<button class="b" data-a="nwCopyToCus" data-i="${plan.id}">Für Klassisch + NWOS speichern</button>`:''}
    </div>
  </div>

  ${warmupToggleCard(plan.days[0],plan,false)}

  <div class="c">
    <div class="r sp" style="margin:0"><h3>Mesozyklus-Woche für Start</h3><span class="nw-pill">Woche ${mw.w} · ${mw.tag}</span></div>
    <div class="meso-steps">${NW_MESO.map(m=>`<button type="button" class="meso-st ${m.w===mw.w?'on':''}" data-a="nwMesoW" data-i="${m.w}"><b>W${m.w}</b><span data-nolang="1">${m.deload?(isNormalLang()?'Entlastung':'Deload'):(isNormalLang()?m.rirTxt.replace(' RIR',' Res.'):m.rirTxt)}</span></button>`).join('')}</div>
    <p class="m" style="margin:6px 0 0;font-size:12.5px">${mw.desc}</p>
  </div>

  ${plan.days.map((d,di)=>`<div class="c">
    <div class="r sp" style="margin:0"><h3>${X(d.t)}</h3><button class="b s p" data-a="nwStartPlan" data-i="${plan.id}" data-j="${di}">▶ Starten (W${mw.w})</button></div>
    ${d.n?`<p class="m" style="margin:3px 0 6px;font-size:13px">${X(d.n)}</p>`:''}
    ${warmupDayPreview(d,plan)}
    <table class="nw-tbl"><tr><th>Übung & Biomechanik</th><th>Sätze</th><th>Ziel</th></tr>${d.ex.map((r,ri)=>{
      const baseS=+r[1]||3,effS=mw.deload?Math.max(1,Math.round(baseS*0.5)):(ri===0&&mw.setAdd>0?baseS+mw.setAdd:baseS);
      const k=KG[r[0]]||{};
      return `<tr><td>${r[4]?`<span class="ss-badge">${X(r[4])}</span>`:''}<a href="#" data-a="exo" data-i="${r[0]}"><b>${X(ex(r[0]).n)}</b></a><div class="m" style="font-size:11.5px">${NW_PAT_NAMES[k.pat]||''} · ${k.rom||''}${r[3]?' · '+X(r[3]):''}</div></td><td><b>${effS}</b>${effS!==baseS?`<span class="m" style="font-size:11px"> (${baseS})</span>`:''}</td><td>${X(r[2])}</td></tr>`;
    }).join('')}</table>
  </div>`).join('')}`;
}

function vNwPlan(){
  if(nwPlanDet)return vNwPlanDet(nwPlanDet);
  const cfg=S.nw,gd=cfg.guard,f=nwPlanF;

  const subBar=`<div class="r sp" style="margin:0 0 8px"><span class="m" style="font-size:13px">Unsicher bei der Auswahl?</span><button class="b s" data-a="obOpen">Geführte Einleitung starten</button></div><button type="button" class="b ed-neu" data-a="new">+ Eigenen Plan erstellen</button><div class="subtabs" role="tablist">
    <button class="${nwPlanTab==='lib'?'on':''}" data-a="nwPlanTab" data-i="lib">Evidenz-Pläne (${NW_PLANS.length})</button>
    <button class="${nwPlanTab==='gen'?'on':''}" data-a="nwPlanTab" data-i="gen">Generator</button>
    <button class="${nwPlanTab==='all'?'on':''}" data-a="nwPlanTab" data-i="all">Meine & Klassik</button>
  </div>`;

  if(nwPlanTab==='lib'){
    const q=(f.q||'').toLowerCase();
    const list=NW_PLANS.filter(p=>{
      if(f.goal&&p.goal!==f.goal)return false;
      if(f.days&&p.days.length!==+f.days)return false;
      if(f.equip&&p.equip!==f.equip)return false;
      if(q&&!p.n.toLowerCase().includes(q)&&!(p.why||'').toLowerCase().includes(q)&&!(p.m||'').toLowerCase().includes(q))return false;
      return true;
    });
    const cards=list.map(p=>{
      const isAct=S.nw.activePlanId===p.id;
      const vol=nwPlanVol(p);
      const topVol=Object.entries(vol).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([m,v])=>`<span class="tag">${MN[m]||m} ${String(+v.toFixed(1)).replace('.',',')}</span>`).join('');
      return `<div class="c" style="${isAct?'border-color:var(--accent,#0EA5A4);box-shadow:0 0 0 1px var(--accent,#0EA5A4)':''}">
        <div class="r sp" style="margin:0"><h3>${X(p.n)}</h3>${isAct?'<span class="nw-pill">★ Aktiv</span>':''}</div>
        <div style="margin-top:4px"><span class="nw-pill">${NW_GOALS[p.goal]?NW_GOALS[p.goal].short:p.goal}</span><span class="tag">${p.days.length} Tage/Wo.</span><span class="tag">${LV[p.lv]}</span><span class="tag">${X(p.m)}</span></div>
        <p class="m" style="margin:6px 0 6px;font-size:13px">${X(p.why)}</p>
        <div>${topVol}</div>
        <div class="r">
          <button class="b p" data-a="nwPlanOpen" data-i="${p.id}">Ansehen & Starten</button>
          <button class="b" data-a="nwSetActive" data-i="${p.id}">${isAct?'★ Aktiv':'Aktiv setzen'}</button>
        </div>
      </div>`;
    }).join('');

    const fCnt=(f.goal?1:0)+(f.days?1:0)+(f.equip?1:0);
    return `${subBar}
    <div class="flt-bar">
      <input type="search" data-f="nwp_q" value="${X(f.q)}" placeholder="Plan suchen…">
      <button type="button" class="b flt-btn ${fCnt||fltOpen.nwPlan?'active':''}" data-a="fltTog" data-i="nwPlan">${FLT_SVG}Filter${fCnt?` (${fCnt})`:''}</button>
    </div>
    ${fltOpen.nwPlan?`<div class="flt-panel"><div class="r" style="margin-top:0">
      <select data-f="nwp_goal"><option value="">Alle Ziele</option>${Object.entries(NW_GOALS).map(([k,v])=>`<option value="${k}" ${f.goal===k?'selected':''}>${v.short}</option>`).join('')}</select>
      <select data-f="nwp_days"><option value="">Alle Tage</option>${[2,3,4,5].map(n=>`<option value="${n}" ${+f.days===n?'selected':''}>${n} Tage/Wo.</option>`).join('')}</select>
      <select data-f="nwp_equip"><option value="">Alles Equipment</option><option value="alle" ${f.equip==='alle'?'selected':''}>Studio</option><option value="maschinen" ${f.equip==='maschinen'?'selected':''}>Maschinen/Kabel</option><option value="kurzhantel" ${f.equip==='kurzhantel'?'selected':''}>Home / Kurzhanteln</option></select>
      ${fCnt?'<button class="b s" data-a="fltReset" data-i="nwPlan">Zurücksetzen</button>':''}
    </div></div>`:''}
    ${cards||'<p class="m">Keine Pläne für diesen Filter gefunden – probiere den Generator!</p>'}`;
  }

  if(nwPlanTab==='gen'){
    if(!nwGenPlan)nwGenPlan=nwGeneratePlan();
    const plan=nwGenPlan;
    const volChips=Object.entries(plan.planVol).sort((a,b)=>b[1]-a[1]).slice(0,10).map(([m,v])=>`<span class="nw-pill">${MN[m]||m}: ${String(+v.toFixed(1)).replace('.',',')}</span>`).join('');
    return `${nwSyncBar()}<h2 style="margin-top:4px">Maßgeschneiderter NWOS-Generator</h2>${subBar}
    <div class="c">
      <div class="nw-grid2">
        <div><label class="m" style="display:block;margin-bottom:3px">Trainingsziel</label><select data-f="nw_goal" style="width:100%">${Object.entries(NW_GOALS).map(([k,v])=>`<option value="${k}" ${cfg.goal===k?'selected':''}>${v.short}</option>`).join('')}</select></div>
        <div><label class="m" style="display:block;margin-bottom:3px">Tage pro Woche</label><select data-f="nw_days" style="width:100%">${[2,3,4,5,6].map(n=>`<option value="${n}" ${cfg.days===n?'selected':''}>${n} Tage (${n<=3?'Ganzkörper':n===4?'OK/UK':'PPL/Hybrid'})</option>`).join('')}</select></div>
        <div><label class="m" style="display:block;margin-bottom:3px">Equipment</label><select data-f="nw_equip" style="width:100%"><option value="alle" ${cfg.equip==='alle'?'selected':''}>Studio (Alles)</option><option value="kurzhantel" ${cfg.equip==='kurzhantel'?'selected':''}>Home / Kurzhanteln</option><option value="maschinen" ${cfg.equip==='maschinen'?'selected':''}>Maschinen & Kabel</option><option value="koerper" ${cfg.equip==='koerper'?'selected':''}>Körpergewicht</option></select></div>
        <div><label class="m" style="display:block;margin-bottom:3px">Prioritäts-Fokus (+1 Satz)</label><select data-f="nw_focus" style="width:100%"><option value="balanced" ${cfg.focus==='balanced'?'selected':''}>Ausgewogen</option><option value="brust" ${cfg.focus==='brust'?'selected':''}>Brust</option><option value="ruecken" ${cfg.focus==='ruecken'?'selected':''}>Rücken & Lat</option><option value="schulter" ${cfg.focus==='schulter'?'selected':''}>Schultern</option><option value="beine" ${cfg.focus==='beine'?'selected':''}>Beine (Quads/Waden)</option><option value="gesaess" ${cfg.focus==='gesaess'?'selected':''}>Gesäß & Hamstrings</option><option value="arme" ${cfg.focus==='arme'?'selected':''}>Arme (Bizeps/Trizeps)</option></select></div>
      </div>
      <div class="r" style="margin-top:8px">
        <div style="flex:1;min-width:200px"><label class="m" style="display:block;margin-bottom:3px">Express-Modus</label><select data-f="nw_exp_m" style="width:100%"><option value="none" ${cfg.express==='none'?'selected':''}>Standard (Straight Sets)</option><option value="superset" ${cfg.express==='superset'?'selected':''}>Agonist-Antagonist (~36 % schneller)</option><option value="drop" ${cfg.express==='drop'?'selected':''}>Drop-Set-Finisher (nur Isolationen)</option><option value="restpause" ${cfg.express==='restpause'?'selected':''}>Rest-Pause (Home-Gym-Tool)</option></select></div>
      </div>
      <div class="r" style="margin-top:8px">
        <label class="m"><input type="checkbox" data-f="nw_dup" ${cfg.dup?'checked':''}> DUP-Abfolge (HPS: Hypertrophie → Power → Kraft)</label>
        <label class="m"><input type="checkbox" data-f="nw_deload" ${cfg.deload?'checked':''}> Aktiver Deload (−50 % Sätze, 3–5 RIR)</label>
        <label class="m"><input type="checkbox" data-f="auto_wu" ${cfg.autoWarmup?'checked':''}> Optimales Aufwärmen hinzufügen (RAMP, 7–9 Min.)</label>
      </div>
      <p class="m" style="margin:10px 0 4px"><b>Gelenk- & Komfort-Filter (Safety-Graph · keine medizinische Therapie):</b></p>
      <div class="r" style="margin-top:0">
        <button class="nw-chip-btn ${gd.knee?'on':''}" data-a="nwGuard" data-i="knee">Knieschonend</button>
        <button class="nw-chip-btn ${gd.axial?'on':''}" data-a="nwGuard" data-i="axial">Keine axiale Last</button>
        <button class="nw-chip-btn ${gd.shoulder?'on':''}" data-a="nwGuard" data-i="shoulder">Schulter &lt;45°</button>
        <button class="nw-chip-btn ${gd.flexion?'on':''}" data-a="nwGuard" data-i="flexion">Flexionssicher (McGill)</button>
      </div>
      <div class="r"><button class="b p" data-a="nwGen" style="flex:1">Plan neu berechnen</button></div>
    </div>

    <div class="c" style="border-left:3.5px solid var(--accent,#0EA5A4)">
      <div class="r sp" style="margin:0"><h3>${X(plan.n)}</h3><span class="nw-pill">${plan.days.length} Tage</span></div>
      <p class="m" style="margin:4px 0 6px">${X(plan.why)}</p>
      <p class="m" style="margin:4px 0 2px"><b>Geplantes Wochenvolumen (Fractional Sets 1,0 / 0,5):</b></p>
      <div>${volChips}</div>
      ${plan.days.map((d,di)=>`<div style="margin-top:10px;padding-top:8px;border-top:1px solid var(--line)"><div class="r sp" style="margin:0 0 4px"><b>${X(d.t)}</b><button class="b s p" data-a="nwStartGen" data-i="${di}">▶ Starten</button></div><p class="m" style="margin:0 0 4px;font-size:12px">${X(d.n||'')}</p><table class="nw-tbl"><tr><th>Übung (Muster)</th><th>Sätze</th><th>Ziel</th></tr>${d.ex.map(r=>`<tr><td>${r[4]?`<span class="ss-badge">${X(r[4])}</span>`:''}<a href="#" data-a="exo" data-i="${r[0]}">${X(ex(r[0]).n)}</a><div class="m" style="font-size:11px">${NW_PAT_NAMES[KG[r[0]].pat]}${r[3]?' · <b>'+X(r[3])+'</b>':''}</div></td><td>${r[1]}</td><td>${X(r[2])}</td></tr>`).join('')}</table></div>`).join('')}
      <div class="r"><button class="b p" data-a="nwSavePlan" style="flex:1">Speichern & als Mesozyklus aktivieren (Klassisch + NWOS)</button></div>
    </div>`;
  }

  // Subtab 'all': Eigene Pläne (S.cus) + Klassische Pläne (P)
  const q=(f.q||'').toLowerCase();
  const cusList=S.cus.filter(p=>!q||p.n.toLowerCase().includes(q));
  const clsList=P.filter(p=>!S.arch.includes(p.id)&&(!q||p.n.toLowerCase().includes(q)||(p.goal||'').toLowerCase().includes(q)));
  const renderList=arr=>arr.map(p=>{
    const isAct=S.nw.activePlanId===p.id;
    return `<div class="c" style="${isAct?'border-color:var(--accent,#0EA5A4)':''}"><div class="r sp" style="margin:0"><b>${X(p.n)}</b><div>${isAct?'<span class="nw-pill">★ Aktiv</span>':''}<span class="tag">${p.days.length} Tage</span></div></div><div class="r" style="margin-top:6px"><button class="b s" data-a="nwPlanOpen" data-i="${p.id}">Evidenz-Check & Details</button><button class="b s" data-a="nwSetActive" data-i="${p.id}">${isAct?'★ Aktiv':'Als Mesozyklus'}</button>${p.days.slice(0,S.cus.includes(p)?7:3).map((d,di)=>`<button class="b s p" data-a="nwStartPlan" data-i="${p.id}" data-j="${di}">▶ ${X(d.t)}</button>`).join('')}</div>${S.cus.includes(p)?`<div class="r"><button class="b s" data-a="edit" data-i="${p.id}">Bearbeiten</button><button class="b s" data-a="del" data-i="${p.id}">Löschen</button></div>`:''}</div>`;
  }).join('');

  return `${nwSyncBar()}<h2 style="margin-top:4px">Meine & Klassische Pläne in NWOS</h2>${subBar}
  <div class="c"><input type="search" data-f="nwp_q" value="${X(f.q)}" placeholder="Pläne durchsuchen…" style="width:100%"></div>
  ${cusList.length?`<h3>Eigene & gespeicherte Pläne (${cusList.length})</h3>${renderList(cusList)}`:''}
  <h3 style="margin-top:10px">Klassische Pläne (${clsList.length})</h3>
  ${renderList(clsList.slice(0,25))}${clsList.length>25?'<p class="m">Nutze die Suche oben, um alle weiteren klassischen Pläne zu finden.</p>':''}`;
}
