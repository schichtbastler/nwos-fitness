
// =============================================================================
// NWOS TAB 5: ANALYTICS (7 e1RM Formulas, RPE Matrix, INOL, Foster, Banister)
// =============================================================================

// =============================================================================
// OPTION 3: RELATIVE KRAFTWERTE (× BW) & OFFLINE-PWA STATUS
// =============================================================================
const REL_BENCH={
  knie:[1.0,1.4,1.75],frontknie:[0.85,1.2,1.5],
  kreuz:[1.25,1.75,2.15],sumo:[1.25,1.75,2.15],rdl:[0.9,1.3,1.65],
  bank:[0.75,1.1,1.4],schraeg:[0.65,0.95,1.25],khbank:[0.6,0.9,1.15],
  lhschulter:[0.45,0.7,0.9],lhmilitary:[0.45,0.7,0.9],schulter:[0.4,0.65,0.85],
  hipthrust:[1.1,1.6,2.1],presse:[1.5,2.2,2.8],langrudern:[0.65,0.95,1.2],latzug:[0.65,0.95,1.2]
};
const REL_PRIO=['knie','kreuz','sumo','bank','schraeg','lhschulter','lhmilitary','rdl','hipthrust','presse','langrudern','latzug','schulter'];

function nwRelTier(id,ratio){
  const b=REL_BENCH[id];
  if(!b||!ratio)return '';
  if(ratio>=b[2])return 'Sehr stark';
  if(ratio>=b[1])return 'Stark';
  if(ratio>=b[0])return 'Solide';
  return 'Aufbau';
}

function nwRelativeStrength(){
  const curBw=bwAt(today());
  if(!curBw)return {hasBw:false,curBw:0,lifts:[],series:[]};
  const logs=[...S.log].sort((a,b)=>a.date.localeCompare(b.date)||a.id-b.id);
  const byEx={};
  logs.forEach(e=>{
    const bw=bwAt(e.date)||curBw;
    const per={};
    e.ss.forEach(s=>{
      if(s.tp==='D'||s.tp==='R')return;
      const w=+s.w||0,r=+s.r||0;
      if(w<=0||r<=0)return;
      const capped=(r<=10);
      const rm=capped?NW_MATH.std1RM(w,r,s.rir||0):NW_MATH.epley(w,r);
      if(rm>0&&(!per[s.ex]||rm>per[s.ex].rm))per[s.ex]={date:e.date,rm,bw,ratio:rm/bw,capped};
    });
    for(const id in per){
      if(!byEx[id])byEx[id]={id,pts:[],best:null,latest:null};
      const pt=per[id];
      byEx[id].pts.push(pt);
      byEx[id].latest=pt;
      if(!byEx[id].best||pt.ratio>byEx[id].best.ratio)byEx[id].best=pt;
    }
  });
  const lifts=Object.values(byEx).sort((a,b)=>{
    const pa=REL_PRIO.indexOf(a.id),pb=REL_PRIO.indexOf(b.id);
    if(pa>=0&&pb>=0)return pa-pb;
    if(pa>=0)return -1;
    if(pb>=0)return 1;
    return b.pts.length-a.pts.length||b.best.ratio-a.best.ratio;
  });
  return {hasBw:true,curBw,lifts};
}

function nwRelStrengthCard(){
  const rs=nwRelativeStrength();
  if(!rs.hasBw){
    return `<div class="c">
      <div class="r sp" style="margin:0"><h3>Relative Kraft (e1RM / Körpergewicht)</h3><span class="nw-pill">× BW</span></div>
      <p class="m" style="margin:5px 0 8px">Trage mindestens einmal dein Körpergewicht im Reiter <b>Körper</b> ein — dann berechnet NWOS automatisch deine relative Kraft (z. B. 1,4× BW Kniebeuge, 1,1× BW Bankdrücken) inklusive Verlaufskurve.</p>
      <button class="b s p" data-a="goBody">Körpergewicht eintragen</button>
    </div>`;
  }
  if(!rs.lifts.length){
    return `<div class="c">
      <div class="r sp" style="margin:0"><h3>Relative Kraft (e1RM / Körpergewicht)</h3><span class="nw-pill">BW ${String(rs.curBw).replace('.',',')} kg</span></div>
      <p class="m" style="margin:5px 0 0">Sobald du gewichtete Arbeitssätze speicherst, erscheinen hier deine ×-BW-Faktoren und Verläufe.</p>
    </div>`;
  }
  if(!nwRelEx||!rs.lifts.some(x=>x.id===nwRelEx))nwRelEx=rs.lifts[0].id;
  const sel=rs.lifts.find(x=>x.id===nwRelEx)||rs.lifts[0];
  let chart='';
  if(sel.pts.length>1){
    const vals=sel.pts.map(p=>p.ratio),lo=Math.min(...vals),hi=Math.max(...vals),sp=hi-lo||0.1;
    const coords=sel.pts.map((p,i)=>[16+i*(288/(sel.pts.length-1)),82-(p.ratio-lo)/sp*64]);
    const poly=coords.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ');
    const area=`16,86 ${poly} ${coords[coords.length-1][0].toFixed(1)},86`;
    const dots=coords.map(q=>`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="3.4" fill="var(--accent,#0EA5A4)"/>`).join('');
    const d=vals[vals.length-1]-vals[0],dStr=(d>=0?'+':'')+d.toFixed(2).replace('.',',')+'× BW';
    chart=`<svg viewBox="0 0 320 104" class="mm" role="img" aria-label="Relative Kraft Verlauf"><polygon points="${area}" fill="var(--accent,#0EA5A4)" opacity=".14"/><polyline fill="none" stroke="var(--accent,#0EA5A4)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" points="${poly}"/>${dots}<text x="16" y="13" font-size="9" fill="var(--mut)">Peak ${hi.toFixed(2).replace('.',',')}× BW</text><text x="304" y="13" text-anchor="end" font-size="9" fill="var(--accent,#0EA5A4)" font-weight="700">${dStr}</text><text x="16" y="99" font-size="9" fill="var(--mut)">${sel.pts[0].date}</text><text x="304" y="99" text-anchor="end" font-size="9" fill="var(--mut)">${sel.pts[sel.pts.length-1].date}</text></svg>`;
  }else{
    chart='<p class="m" style="margin:6px 0 2px;font-size:12.5px">Ab dem zweiten Training mit dieser Übung wird der ×-BW-Verlauf als Kurve gezeichnet.</p>';
  }
  const tier=nwRelTier(sel.id,sel.best.ratio);
  const rows=rs.lifts.slice(0,8).map(l=>{
    const t=nwRelTier(l.id,l.best.ratio);
    return `<tr><td><a href="#" data-a="nwRelPick" data-i="${l.id}"><b>${X(ex(l.id).n)}</b></a></td><td>${l.best.rm.toFixed(1)} kg${!l.best.capped?'*':''}</td><td><b>${l.best.ratio.toFixed(2).replace('.',',')}× BW</b></td><td>${t?`<span class="nw-pill">${t}</span>`:'<span class="m">–</span>'}</td></tr>`;
  }).join('');
  return `<div class="c">
    <div class="r sp" style="margin:0"><h3>Relative Kraft (e1RM / Körpergewicht)</h3><span class="nw-pill">BW ${String(rs.curBw).replace('.',',')} kg</span></div>
    <p class="m" style="margin:3px 0 6px;font-size:12.5px">Nutzt dein zeitlich passendes Körpergewicht aus dem gemeinsamen Reiter <b>Körper</b> (rein beschreibend). Die Stufen sind grobe Erfahrungswerte ohne Studienbeleg und unterscheiden nicht nach Geschlecht oder Alter.</p>
    <div class="r" style="margin-top:4px"><select data-f="nw_relex" style="width:100%" aria-label="Übung für relative Kraft">${rs.lifts.map(l=>`<option value="${l.id}" ${l.id===sel.id?'selected':''}>${X(ex(l.id).n)} · ${l.best.ratio.toFixed(2).replace('.',',')}× BW (${l.best.rm.toFixed(1)} kg)</option>`).join('')}</select></div>
    <div class="kpi-grid">
      <div class="kpi"><div class="v">${sel.best.ratio.toFixed(2).replace('.',',')}×</div><div class="k">Bestwert (× BW)</div></div>
      <div class="kpi"><div class="v">${sel.best.rm.toFixed(1)} kg</div><div class="k">e1RM (${sel.best.date.slice(5)})</div></div>
      <div class="kpi"><div class="v">${tier||sel.pts.length+'×'}</div><div class="k">${tier?'Richt-Stufe':'Einheiten'}</div></div>
    </div>
    ${chart}
    <table class="nw-tbl"><tr><th>Übung</th><th>Best e1RM</th><th>Faktor</th><th>Richtwert</th></tr>${rows}</table>
  </div>`;
}

function pwaStatusCard(){
  const online=(typeof navigator==='undefined'||navigator.onLine!==false);
  const swTxt=pwaSwState==='active'?'Aktiv · Offline-Cache bereit':(pwaSwState==='unsupported'?'Nicht unterstützt':(pwaSwState==='file'?'Lokale Datei (PWA benötigt HTTPS/Server)':'Wird geprüft…'));
  const threeTxt=(typeof THREE!=='undefined')?'Geladen (3D bereit)':'Wird bei 3D-Ansicht geladen';
  return `<div class="c">
    <div class="r sp" style="margin:0"><h3>PWA & Studio-Modus</h3><span class="rec-pill ${online?'ok':'warn'}">● ${online?'Online':'Offline-Modus'}</span></div>
    <p class="m" style="margin:4px 0 6px;font-size:12.5px">Für 100 % Offline-Betrieb im Keller-Gym (inkl. 3D-Engine ohne Netz) nutze das PWA-Bündel (<code>index.html</code> + <code>sw.js</code> + <code>three.min.js</code> + <code>manifest.json</code>) auf GitHub Pages oder einem lokalen Server.</p>
    <div><span class="tag">Service Worker: ${swTxt}</span><span class="tag">3D-Engine: ${threeTxt}</span><span class="tag">Speicher: lokal (localStorage)</span></div>
    <div class="r">
      <button class="b s" data-a="updCheck">Nach neuer Version suchen</button>
      ${S.log.length?'<button class="b s p" data-a="expWkCsv">Wochen-CSV (NWOS)</button>':''}
    </div>
  </div>`;
}

function vNwStat(){
  const c=nwCalc,re=Math.min(12,(+c.r||1)+(+c.rir||0)),capped=(+c.r||0)>10;
  const fRows=[
    ['Epley (1985)',NW_MATH.epley(c.w,re),'Standard (mit r=1 Ausnahme)'],
    ['Brzycki (1993)',NW_MATH.brzycki(c.w,re),'Sehr präzise 1–5 Wdh. Bank'],
    ['Wathen (1994, NSCA)',NW_MATH.wathen(c.w,re),'~2,2 % Fehler Kniebeuge'],
    ['Mayhew et al. (1992)',NW_MATH.mayhew(c.w,re),'Exponentielle Kurve'],
    ['Lander (1985)',NW_MATH.lander(c.w,re),'Lineare Prozent-Steigung'],
    ['Lombardi (1989)',NW_MATH.lombardi(c.w,re),'Potenzgesetz w·r^0,10'],
    ['O’Conner (1989)',NW_MATH.oconner(c.w,re),'Konservativ linear']
  ];
  const stdRm=capped?0:NW_MATH.std1RM(c.w,c.r,c.rir);

  // INOL Table from last 7 days
  const inols=NW_MATH.weeklyInol();
  const inolList=Object.entries(inols).sort((a,b)=>b[1].week-a[1].week);

  // Foster 7-Day Monotony & Strain
  const f=NW_MATH.fosterWeek(),fMax=Math.max(500,...f.daily);
  const fBars=`<svg viewBox="0 0 320 94" class="mm" role="img" aria-label="Foster 7-Tage Trainingslast">${f.daily.map((v,i)=>{const h=v/fMax*58;return `<rect x="${12+i*44}" y="${70-h}" width="30" height="${Math.max(2,h)}" rx="4" fill="${v>0?'var(--accent,#0EA5A4)':'var(--bar-bg)'}"/><text x="${27+i*44}" y="${65-h}" text-anchor="middle" font-size="9" fill="var(--ink)">${v||''}</text><text x="${27+i*44}" y="86" text-anchor="middle" font-size="9" fill="var(--mut)">${f.labels[i]}</text>`}).join('')}</svg>`;

  // Banister 35-Day Fitness / Fatigue / Readiness SVG Chart
  const ban=NW_MATH.banister(nwSimDeload);
  const allVals=[...ban.G,...ban.H,...ban.P],lo=Math.min(-2,...allVals),hi=Math.max(2,...allVals),sp=hi-lo||1;
  const toPts=arr=>arr.map((v,i)=>`${(14+i*(292/(arr.length-1))).toFixed(1)},${(86-(v-lo)/sp*72).toFixed(1)}`).join(' ');
  const y0=(86-(0-lo)/sp*72).toFixed(1);
  const banSvg=`<svg viewBox="0 0 320 104" class="mm" role="img" aria-label="Banister Fitness Fatigue Readiness"><line x1="14" y1="${y0}" x2="306" y2="${y0}" stroke="var(--line)" stroke-dasharray="3 3"/><polyline fill="none" stroke="#1E78FF" stroke-width="2" points="${toPts(ban.G)}"/><polyline fill="none" stroke="#F59E0B" stroke-width="1.8" stroke-dasharray="4 2" points="${toPts(ban.H)}"/><polyline fill="none" stroke="#10B981" stroke-width="2.6" points="${toPts(ban.P)}"/><text x="14" y="11" font-size="8.5" fill="#1E78FF">● Fitness (τ₁=45d)</text><text x="112" y="11" font-size="8.5" fill="#F59E0B">● Ermüdung (τ₂=15d)</text><text x="220" y="11" font-size="8.5" fill="#10B981">● Readiness</text><text x="14" y="99" font-size="8.5" fill="var(--mut)">${ban.labels[0]}</text><text x="306" y="99" text-anchor="end" font-size="8.5" fill="var(--mut)">${ban.labels[ban.labels.length-1]}</text></svg>`;

  // Recent Classic workouts without sRPE so user can enrich them in 1 click!
  const recentLogs=[...S.log].sort((a,b)=>b.id-a.id).slice(0,5);

  return `${nwSyncBar()}
  <h2 style="margin-top:4px">Mathematische Trainings-Engine</h2>

  <div class="c">
    <div class="r sp" style="margin:0"><h3>Gekappte e1RM-Engine${qBtn('1rm')} (7 Formeln + RIR${qBtn('rir')})</h3><span class="nw-pill">Strikt r ≤ 10</span></div>
    <p class="m" style="margin:3px 0 8px">App-Standard: Mittelwert aus Epley, Brzycki & Wathen (LeSuer 1997). Sätze &gt;10 Wdh. werden für e1RM-Rekorde wegen hoher Fehlerquote (±8–15 %) ausgeklammert.</p>
    <div class="r">
      <label class="m">Last (kg)<br><input class="n" type="number" inputmode="decimal" value="${c.w}" data-f="nwc_w"></label>
      <label class="m">Wdh. (1–10)<br><input class="n" type="number" min="1" max="20" value="${c.r}" data-f="nwc_r"></label>
      <label class="m">RIR (0–5)<br><input class="n" type="number" min="0" max="5" step="0.5" value="${c.rir}" data-f="nwc_rir"></label>
    </div>
    ${capped
      ?'<div class="nw-warn"><b>Wiederholungs-Kappung aktiv (r &gt; 10):</b> Über 10 Wdh. steigt der Schätzfehler auf ±8–15 % und Nenner-Formeln divergieren. Nutze 1–10 Wdh. (Sweet-Spot 1–5 Wdh.) für valide e1RM-Werte.</div>'
      :`<div class="nw-ok"><b>NWOS-Standard e1RM: ${stdRm.toFixed(1)} kg</b> (eff. Wdh. ${re} · RPE ${(10-(+c.rir||0)).toFixed(1)})<br><span class="m">Hinweis Kreuzheben: Alle Formeln unterschätzen das reale 1RM um ca. 9–14 % (konservativer Richtwert).</span></div>`}
    <table class="nw-tbl"><tr><th>Formel</th><th>e1RM</th><th>Besonderheit</th></tr>${fRows.map(([n,v,h])=>`<tr><td>${n}</td><td><b>${capped?'–':v.toFixed(1)+' kg'}</b></td><td class="m">${h}</td></tr>`).join('')}</table>
  </div>

  <div class="c">
    <h3>INOL-Belastungsmonitor${qBtn('inol')} (7 Tage)</h3>
    <p class="m" style="margin:2px 0 6px">Formel: Wdh. / (100 − %1RM), sicher gekappt bei 95 % 1RM. Optimal/Einheit: <b>0,4–1,0</b> (fordernd 1,0–2,0; &gt;2,0 sehr fordernd) · Woche: <b>2,0–3,0</b>. Das sind Erfahrungswerte aus der Trainerpraxis, nicht durch Studien bestätigt.</p>
    ${inolList.length?`<table class="nw-tbl"><tr><th>Übung</th><th>Woche</th><th>Max/Einheit</th><th>Status</th></tr>${inolList.map(([id,o])=>{const st=o.week>4?'Sehr hoch':o.week>=2?'Im Richtwert':o.week>=1?'Moderat':'Leicht';return `<tr><td><a href="#" data-a="exo" data-i="${id}">${X(ex(id).n)}</a></td><td><b>${o.week.toFixed(2)}</b></td><td>${o.maxSess.toFixed(2)}</td><td><span class="nw-pill">${st}</span></td></tr>`}).join('')}</table>`:'<p class="m">Noch keine gewichteten Sätze in den letzten 7 Tagen geloggt.</p>'}
  </div>

  <div class="c">
    <div class="r sp" style="margin:0"><h3>Foster sRPE${qBtn('srpe')}, Monotony${qBtn('monotony')} &amp; Strain${qBtn('strain')}</h3><span class="nw-pill">7 Tage</span></div>
    <div class="kpi-grid">
      <div class="kpi"><div class="v">${f.weekTL}</div><div class="k">Wochen-TL (AU)</div></div>
      <div class="kpi"><div class="v" >${f.monotony?f.monotony.toFixed(2):'–'}</div><div class="k">Monotony</div></div>
      <div class="kpi"><div class="v">${Math.round(f.strain)}</div><div class="k">Strain</div></div>
    </div>
    ${fBars}
    ${f.monotony>2?'<div class="nw-safe"><b>Hohe Monotony (&gt;2,0):</b> Deine Tage sind sehr gleichförmig belastet. Die Grenze stammt aus dem Ausdauersport und ist für Krafttraining nicht bestätigt. Nimm sie nur als Hinweis.</div>':''}
    ${f.estCnt?`<p class="m" style="margin:4px 0 0">${f.estCnt} klassische Einheit(en) ohne sRPE wurden mit Standardwert geschätzt — du kannst sie unten direkt nachtragen:</p>`:''}
    ${recentLogs.length?`<div style="margin-top:8px">${recentLogs.map(e=>`<div class="r sp" style="margin-top:5px;padding-top:5px;border-top:1px dashed var(--line);font-size:13px"><span><b>${e.date}</b> · ${X(e.dn)}</span><span style="display:flex;align-items:center;gap:4px"><span class="m">sRPE</span><input class="rir" style="width:52px;min-height:30px;padding:3px" type="number" min="1" max="10" step="0.5" value="${e.sRPE!=null?e.sRPE:''}" placeholder="7" data-f="log_srpe" data-i="${e.id}"><span class="m">Min</span><input class="rir" style="width:54px;min-height:30px;padding:3px" type="number" min="5" max="240" value="${e.durMin!=null?e.durMin:''}" placeholder="45" data-f="log_dur" data-i="${e.id}"></span></div>`).join('')}</div>`:''}
  </div>

  <div class="c">
    <div class="r sp" style="margin:0"><h3>Banister Fitness-Fatigue-Readiness${qBtn('banister')}</h3><button class="b s ${nwSimDeload?'p':''}" data-a="nwSimTog">${nwSimDeload?'Eigene Daten':'5-Wochen-Deload-Demo'}</button></div>
    <p class="m" style="margin:4px 0 6px">${nwSimDeload?'Simulation: 4 Ladewochen + Woche 5 Aktiver Deload (−50 % Last) → Ermüdung (τ₂=15d) fällt schneller als Fitness (τ₁=45d), Readiness schnellt nach oben.':'Trend- & Deload-Indikator aus deinem echten Trainingsverlauf (35 Tage, rein deskriptiv).'}</p>
    ${banSvg}
    <p class="m" style="margin:4px 0 0"><b>Bewusst kein ACWR-Verletzungsscore:</b> Impellizzeri et al. (2020/2021) wiesen mathematische Kopplungsartefakte nach; Lasttrends dienen hier rein der Trainingskonsistenz (kein Medizinprodukt).</p>
  </div>

  ${nutrCalcCard()}

  ${nwRelStrengthCard()}

  ${nwMesoReportHtml(false)}

  <div class="c">
    <h3>Tabellen- & Daten-Exporte</h3>
    <p class="m" style="margin:2px 0 6px;font-size:12.5px">Exportiere Rohsätze oder aggregierte Wochen-Metriken (Fractional Sets je Muskel, Wochen-INOL, Foster TL/Monotony/Strain & Körpergewicht) für Excel / Google Sheets.</p>
    <div class="r">
      <button class="b p s" data-a="expWkCsv">Wochen-CSV (NWOS)</button>
      <button class="b s" data-a="expCsv">Satz-CSV (Rohdaten)</button>
      <button class="b s" data-a="exp">JSON-Backup</button>
    </div>
  </div>`;
}
