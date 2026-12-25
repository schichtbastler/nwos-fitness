
// =============================================================================
// NWOS TAB 3: SMART TRAINING (Gezielte Umsetzung: Smart Load, Aufwärm-Pills,
// Auto-Rest, Live-PUOS, Drop-Set-Rechner, Live-PR, + Übung hinzufügen)
// =============================================================================
function vNwTr(){
  const cfg=sessCfg(),G=NW_GOALS[cfg.goal],mw=NW_MESO[(cfg.mesoWeek||1)-1]||NW_MESO[0];
  if(!S2)return '';
  const doneCnt=S2.ex.reduce((a,e)=>a+e.s.filter(s=>s.d).length,0),totCnt=S2.ex.reduce((a,e)=>a+e.s.length,0),pct=totCnt?Math.round(doneCnt/totCnt*100):0;
  const elapsedMin=calcSafeDur(S2.startedAt,totCnt,S2.durMin,!!S2.durManual);
  if(!S2.durManual)S2.durMin=elapsedMin;
  if(S2.sRPE==null)S2.sRPE=S2.deload?5:7;

  // Live Fractional Sets accumulated in THIS session (Working sets only; D/R tracked separately!)
  const sessVol={};let sessExtra=0;
  S2.ex.forEach(e=>{
    const doneWork=e.s.filter(s=>s.d&&s.tp!=='D'&&s.tp!=='R').length;
    sessExtra+=e.s.filter(s=>s.d&&(s.tp==='D'||s.tp==='R')).length;
    if(!doneWork)return;
    const k=KG[e.id];if(!k)return;
    for(const m in k.w)sessVol[m]=(sessVol[m]||0)+doneWork*k.w[m];
  });
  const puosLim=nwSetCap(cfg.goal,'frac');
  const sessVolChips=Object.entries(sessVol).sort((a,b)=>b[1]-a[1]).map(([m,v])=>{
    const over=v>puosLim;
    return `<span class="nw-pill" ${over?`title="Ab etwa ${puosLim} Sätzen kein weiterer Vorteil nachgewiesen"`:''}>${MN[m]||m}: ${String(+v.toFixed(1)).replace('.',',')}${over?' · genug':''}</span>`;
  }).join('');

  const hasSafetyBars=S2.ex.some(e=>KG[e.id]&&KG[e.id].tags.includes('safety_bars'));
  const hasValsalva=S2.ex.some(e=>KG[e.id]&&KG[e.id].tags.includes('valsalva_zone'));
  const hasLwsClash=S2.ex.some(e=>e.id==='kreuz'||e.id==='sumo')&&S2.ex.some(e=>e.id==='langrudern'||e.id==='pendlay');
  const seenPrimary=new Set();

  const breathTxt=cfg.breath==='schonend'
    ?'<b>Blutdruck- &amp; Beckenbodenschonendes Protokoll aktiv:</b> Stimmritze offen halten (Konzentrik aus-, Exzentrik einatmen, <b>kein Valsalva</b>) · kein Muskelversagen · Pausen <b>≥90 s</b> (automatisch aktiv) · bevorzugt unilateral statt maximaler Beinpresse · langsam aufstehen (Schwindel) · bei Blutdruck- oder Herzmedikamenten das Training vorher ärztlich besprechen.'
    :'<b>3-Stufen-Atemguide:</b> &lt;70 % 1RM fließend atmen (offene Stimmritze) · Standard: 360°-Bracing · kurzes Valsalva nur für gesunde, erfahrene Athleten bei &gt;80 % MVC ohne Risikofaktoren.';

  const rampSteps=[
    ['R','Raise: 3–5 min leichtes Aufwärmen (Puls & Muskeltemperatur erhöhen)'],
    ['A','Activate: 360°-Bracing & Zielmuskel kurz aktivieren'],
    ['M','Mobilize: Dynamisch mobilisieren (statisches Dehnen max. ~20 s; ≥60 s hemmt Kraft!)'],
    ['P','Potentiate: Skalierte Aufwärmsätze unten abhaken (7–10 Min. gesamt)']
  ];

  if(sessFocusIdx<0||sessFocusIdx>=S2.ex.length)sessFocusIdx=sessFirstOpenIdx();
  let fx=null;
  const exCards=S2.ex.map((e,i)=>{
    const exObj=ex(e.id),k=KG[e.id]||{},lp=lastPerf(e.id),ls=lp?lp.sets:[];
    const best=NW_MATH.best1RM(e.id);
    const rx=nwPrescribe(e.id,e.t,cfg);
    const firstForMuscle=!seenPrimary.has(exObj.p[0])&&k.mech==='verbund';
    if(firstForMuscle)seenPrimary.add(exObj.p[0]);

    const exDone=e.s.filter(s=>s.d).length,exTot=e.s.length,allDone=exDone===exTot&&exTot>0;
    const isOpen=!sessShowAll&&i===sessFocusIdx;
    const bestDone=e.s.find(s=>s.d&&(+s.w||+s.r))||e.s[0];
    const sumTxt=`${exDone}/${exTot} Sätze`+(bestDone&&(+bestDone.w||+bestDone.r)?` · ${bestDone.w?bestDone.w+' kg × ':''}${bestDone.r||'–'}`:(rx.w?` · Vorschlag ${rx.w} kg × ${rx.r}`:` · Ziel ${e.t}`));

    if(!isOpen){
      return `<div class="ex-col ${allDone?'all-done':''}">
        <button type="button" class="ex-col-hd" data-a="sessFocus" data-i="${i}">
          <div style="display:flex;align-items:center;gap:9px;min-width:0">
            <span class="ex-st">${allDone?'✓':(i+1)}</span>
            <div style="min-width:0">
              <div style="font-weight:700;font-size:14.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${e.ss?`<span class="ss-badge">${X(e.ss)}</span>`:''}${X(exObj.n)}</div>
              <div class="m" style="font-size:12px">${X(sumTxt)}</div>
            </div>
          </div>
          ${CHEV_SVG}
        </button>
      </div>`;
    }

    const isBB=hasBarbell(e.id),nk='n_'+i;
    const refW=+(e.s[0]&&e.s[0].w)||rx.w||(ls[0]&&+ls[0].w)||0;
    let wuHtml='';
    if(firstForMuscle&&refW>0){
      const w40=Math.max(2.5,Math.round(refW*0.4*2)/2),w80=Math.max(5,Math.round(refW*0.8*2)/2),w90=Math.round(refW*0.9*2)/2;
      const wuList=[['40',w40,`40 % · ${w40} kg × 6`],['80',w80,`80 % · ${w80} kg × ${cfg.goal==='kraft'?3:5}`]];
      if(cfg.goal==='kraft')wuList.push(['90',w90,`90 % · ${w90} kg × 1–2`]);
      wuHtml=`<div class="nw-safe" style="margin-top:7px"><div class="m" style="font-size:12px"><b>Aufwärmsätze (antippen = erledigt + 60 s Pause):</b></div><div class="wu-row">${wuList.map(([wk,ww,lbl])=>{const key=i+'_'+wk;return `<span style="display:inline-flex;align-items:center;gap:2px"><button class="wu-btn ${nwOpenWu[key]?'done':''}" data-a="nwWuTog" data-i="${key}">${nwOpenWu[key]?'✓ ':''}${lbl}</button>${isBB?`<button class="plt-btn" style="min-height:28px;min-width:26px;font-size:11px" data-a="pltOpenW" data-i="${i}" data-j="${ww}" title="Scheiben für ${ww} kg">${UI_ICO.plates}</button>`:''}</span>`}).join('')}</div></div>`;
    }

    const autoR=nwLiveAutoreg(e,rx);
    const autoHtml=autoR?(autoR.kind==='ok'
      ?`<div class="m" style="font-size:12px;margin-top:6px;color:var(--ok)">${autoR.msg}</div>`
      :`<div class="${autoR.kind==='up'?'autoreg-up':'autoreg-dn'}"><span><b>Tipp:</b> ${autoR.msg}</span><button class="b s p" data-a="nwAutoApply" data-i="${i}" data-j="${autoR.newW}">Auf ${autoR.newW} kg</button></div>`):'';

    const lastMaxW=ls.length?Math.max(...ls.map(s=>+s.w||0)):0;
    const curMaxW=Math.max(...e.s.map(s=>+s.w||0));
    const jumpWarn=lastMaxW>0&&curMaxW>lastMaxW*1.15?`<div class="nw-warn"><b>Lastsprung (+${Math.round((curMaxW/lastMaxW-1)*100)} %):</b> Deutlich über dem letzten Training (${lastMaxW} kg) — Technik &amp; Sicherheitsablagen prüfen.</div>`:'';

    let exInol=0;
    e.s.forEach(s=>{
      if(s.tp==='D'||s.tp==='R')return;
      const w=+s.w||0,r=+s.r||0;
      if(w>0&&r>0&&s.d){
        const rm=best.rm||NW_MATH.std1RM(w,Math.min(10,r),s.rir||0)||NW_MATH.epley(w,r);
        if(rm>0)exInol+=NW_MATH.inol(r,(w/rm)*100);
      }
    });
    const inolBadge=exInol>0?`<span class="nw-pill">INOL ${exInol.toFixed(2)}</span>`:'';
    const recRest=nwRestFor(e,i);
    const restPill=recRest===0?'<span class="ss-badge">Direkt zu Partner</span>':`<span class="tag">Pause ${recRest}s</span>`;
    const isDrop=e.note&&/drop-set/i.test(e.note);
    const dropW=isDrop&&refW>0?Math.max(2.5,Math.round(refW*0.75*2)/2):0;

    const alts=S2.swp===i?nwSmartAlts(e.id,cfg.guard).slice(0,8):[];
    const swpHtml=S2.swp===i?`<div class="swp"><div class="m" style="margin-bottom:6px">Smart-Tausch · Muster <b>${NW_PAT_NAMES[k.pat]||''}</b> + aktive Gelenkfilter:</div><div class="r" style="margin-top:0">${e.origId&&e.origId!==e.id&&ex(e.origId)?`<button class="b s p swp-btn" data-a="swapDo" data-i="${e.origId}" data-j="${i}">↩ Zurück: ${X(ex(e.origId).n)}</button>`:''}${alts.length?alts.map(x=>`<button class="b s swp-btn" data-a="swapDo" data-i="${x.id}" data-j="${i}">${X(x.n)} <span class="m">(${X(x.eq)})</span></button>`).join(''):'<span class="m">Keine Alternative mit aktiven Filtern.</span>'}</div></div>`:'';

    const rowsHtml=e.s.map((s,j)=>{
          const ps=ls[j]||ls[ls.length-1],isWork=(!s.tp||s.tp==='W'),rj=repTargets(e.t)?nwPrescribe(e.id,e.t,cfg,j):rx;
          const liveRm=isWork&&s.w&&s.r&&+s.r<=10?NW_MATH.std1RM(+s.w,+s.r,s.rir!==''&&s.rir!=null?+s.rir:0):0;
          const isPR=isWork&&s.d&&liveRm>0&&best.rm>0&&liveRm>best.rm+0.1;
          return `<div class="srow ${s.d?'done':''}">${setTypeBtn(i,j,s.tp)}<input class="n" type="number" inputmode="decimal" placeholder="${rj.w?rj.w:(ps&&ps.w?ps.w:'kg')}" value="${s.w}" data-f="sw" data-i="${i}" data-j="${j}" aria-label="Gewicht">${isBB?`<button class="plt-btn ${pltOpen&&pltOpen.i===i&&pltOpen.j===j?'on':''}" data-a="pltOpen" data-i="${i}" data-j="${j}" title="Scheibenrechner für diesen Satz" aria-label="Scheibenrechner">${UI_ICO.plates}</button>`:''}<input class="n" type="number" inputmode="numeric" placeholder="${rj.r?rj.r:(ps&&ps.r?ps.r:(isTimeT(e.t)?'Wert':'Wdh.'))}" value="${s.r}" data-f="sr" data-i="${i}" data-j="${j}" aria-label="Wiederholungen">${cfg.exp==='erfahren'?`<input class="rir" type="number" min="0" max="5" step="0.5" inputmode="decimal" placeholder="${rx.rir}" value="${s.rir!=null?s.rir:''}" data-f="srir" data-i="${i}" data-j="${j}" aria-label="RIR" title="Wiederholungen in Reserve">`:''}${e.s.length>1?`<button class="rm-btn" data-a="rmset" data-i="${i}" data-j="${j}" aria-label="Satz entfernen">×</button>`:''}<button class="b done-btn ${s.d?'ok':''}" data-a="done" data-i="${i}" data-j="${j}" aria-label="Satz erledigt">✓</button></div><div data-live="rm${i}_${j}">${liveRm?`<div class="m" style="font-size:11px;text-align:right;margin-top:1px">${isPR?'<span class="pr-tag">Neuer e1RM-PR!</span> ':''}e1RM ≈ <b>${liveRm.toFixed(1)} kg</b></div>`:(!isWork?`<div class="m" style="font-size:11px;text-align:right;margin-top:1px"><span class="tp-tag ${s.tp}">${STP_META[s.tp].name}</span> separat von e1RM / INOL / PUOS</div>`:'')}</div>`;
        }).join('');
    fx={e,i,exObj,k,rx,ls,lp,isBB,nk,wuHtml,autoHtml,jumpWarn,swpHtml,rowsHtml,dropW,exDone,exTot,allDone,recRest,exInol};
    return '';
  }).join('');

  // Quick Add Exercise panel inside live session (e.g., to close a blind spot on the fly!)
  const addQ=(nwAddQ||'').toLowerCase();
  const addCandidates=nwAddOpen?E.filter(x=>!S2.ex.some(e=>e.id===x.id)&&(!addQ||x.n.toLowerCase().includes(addQ)||NW_PAT_NAMES[KG[x.id].pat].toLowerCase().includes(addQ))).slice(0,10):[];
  const addExHtml=nwAddOpen?`<div class="c"><h3>Übung zu diesem Training hinzufügen</h3><input type="search" data-f="nw_addq" value="${X(nwAddQ)}" placeholder="Übung suchen…" style="width:100%;margin-top:6px"><div class="r" style="margin-top:8px">${addCandidates.map(x=>`<button class="b s" data-a="nwAddExDo" data-i="${x.id}">+ ${X(x.n)} <span class="m">(${NW_PAT_NAMES[KG[x.id].pat]})</span></button>`).join('')}</div><div class="r"><button class="b s" data-a="nwAddExTog">Schließen</button></div></div>`:`<div class="r" style="margin-bottom:10px"><button class="b s" data-a="nwAddExTog">Übung hinzufügen</button></div>`;

  const top=(l,la,mid)=>`<div class="tr-top"><button type="button" class="t-ico" data-a="${la[0]}" data-i="${la[1]}" aria-label="${l}">${la[2]}</button>${mid}<button type="button" class="t-ico" data-a="trMenu" aria-label="Weitere Optionen" aria-expanded="${trMenu}"><svg viewBox="0 0 22 22" aria-hidden="true" style="stroke-width:2.8"><path d="M5 11h.01M11 11h.01M17 11h.01"/></svg></button></div>
  <div class="pbar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Fortschritt"><div style="width:${pct}%"></div></div>${trMenu?`<div class="tr-menu t-list">
    <button type="button" class="t-row" data-a="sessMode" data-i="all"><span>Alle Übungen</span><span class="t-val">${doneCnt} von ${totCnt} Sätzen${CH_R}</span></button>
    <label class="t-row"><span>Pausenzeit</span><select data-f="pause" aria-label="Pausenzeit"><option value="0" ${!S2.rest?'selected':''}>Automatisch</option>${PAUSES.map(s=>`<option value="${s}" ${+S2.rest===s?'selected':''}>${s} Sekunden</option>`).join('')}</select></label>
    <button type="button" class="t-row" data-a="wakeTog"><span>Bildschirm bleibt an</span><span class="t-val">${S.nw.wakeLock?'Ein':'Aus'}</span></button>
    <button type="button" class="t-row" data-a="trFin" data-i="1"><span>Training beenden</span>${CH_R}</button>
    <button type="button" class="t-row t-red" data-a="cancel"><span>Training verwerfen</span></button>
  </div>`:''}`;
  const X_ICO='<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M5 5l12 12M17 5L5 17"/></svg>',B_ICO='<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M14 4l-7 7 7 7"/></svg>';
  const leave=['navTab','today',X_ICO];

  // 1) Alle Übungen
  if(sessShowAll)return `${top('Zurück zur Übung',['sessMode','focus',B_ICO],'<span class="tr-mid">Alle Übungen</span>')}
  <h1 class="t-h1" style="margin-top:22px">${X(shortT(S2.dn))}</h1>
  ${exCards}
  ${addExHtml}
  ${S2.wu?'':`<button type="button" class="t-link" data-a="wuAddNow">Aufwärmen hinzufügen</button>`}
  ${sessVolChips?`<h3 style="margin-top:18px">Heute trainiert</h3><p class="m" style="margin:2px 0 6px">Sätze je Muskel, Hilfsmuskeln zählen halb</p><div>${sessVolChips}</div>`:''}
  ${hasSafetyBars||hasValsalva||cfg.breath==='schonend'||hasLwsClash?`<div class="c" style="padding:10px 13px">
    <div class="r sp" style="margin:0"><b style="font-size:14px">Atmung &amp; Technik-Sicherheit</b><span class="nw-pill">${cfg.breath==='schonend'?'Schonendes Protokoll':'Standard-Atemguide'}</span></div>
    ${hasSafetyBars||hasValsalva||cfg.breath==='schonend'?`<div class="nw-safe">${breathTxt}</div>`:''}
    ${hasLwsClash?'<div class="nw-warn"><b>LWS-Hinweis (Fenwick 2009):</b> Kreuzheben + freies Langhantelrudern am selben Tag — nutze <b>Smart-Tausch</b> für brustgestütztes Rudern.</div>':''}
  </div>`:''}

  <button type="button" class="t-go" data-a="trFin" data-i="1">Training beenden</button>`;

  // 2) Abschluss
  if(trFin||doneCnt===totCnt){
    const w=['','Sehr leicht','Leicht','Leicht','Mittel','Mittel','Anstrengend','Anstrengend','Sehr anstrengend','Sehr anstrengend','Maximal'][Math.round(S2.sRPE)]||'';
    return `${top('Zurück',['sessMode','all',B_ICO],'<span class="tr-mid">Abschluss</span>')}
    <h1 class="t-h1" style="margin-top:28px">${doneCnt===totCnt?'Alles geschafft':'Training beenden'}</h1>
    <div class="t-sub">${doneCnt} von ${totCnt} Sätzen${doneCnt<totCnt?'. Offene Sätze werden nicht gespeichert.':''}</div>
    <label class="tr-f" for="trRpe"><span>Wie anstrengend war es insgesamt?${qBtn('srpe')}</span><b>${String(S2.sRPE).replace('.',',')} von 10${w?', '+w.toLowerCase():''}</b></label>
    <input id="trRpe" type="range" min="1" max="10" step="0.5" value="${S2.sRPE}" data-f="nw_srpe" class="tr-range">
    <label class="tr-f" for="trDur"><span>Dauer in Minuten</span><input id="trDur" class="n" type="number" inputmode="numeric" min="5" max="240" value="${S2.durMin}" data-f="nw_dur"></label>
    <div class="tr-bar"><button type="button" class="t-go" data-a="nwFin">Training speichern</button></div>`;
  }

  // 3) Aufwärmen als eigener Schritt vor der ersten Übung
  if(S2.wu&&!S2.wuGo&&doneCnt===0&&S2.wu.items.length){
    const wu=S2.wu,n=wu.items.filter(x=>x.d).length;
    return `${top('Training verlassen',leave,'<span class="tr-mid">Schritt 1</span>')}
    <h1 class="t-h1" style="margin-top:28px">Aufwärmen</h1>
    <div class="t-sub">${X(wu.mins)}, ${n} von ${wu.items.length} erledigt</div>
    <div class="t-list" style="margin-top:18px">${wu.items.map((it,q)=>{const eo=ex(it.id);if(!eo)return '';return `<div class="t-row wu ${it.d?'done':''}"><button type="button" class="wu-n" data-a="${ANI[it.id]?'wuAni':'exo'}" data-i="${ANI[it.id]?q:it.id}"><b>${X(eo.n)}</b><small>${it.sets>1?it.sets+' × ':''}${X(String(it.reps).replace(' / Seite',' pro Seite'))}${/^\d+$/.test(String(it.reps))?' Wiederholungen':''}</small></button><button type="button" class="t-chk ${it.d?'on':''}" data-a="wuDone" data-i="${q}" aria-label="${X(eo.n)} ${it.d?'erledigt':'abhaken'}" aria-pressed="${!!it.d}">${CHK_SVG}</button></div>${wu.ani===q?`<div class="t-in">${aniBox(it.id)}</div>`:''}`}).join('')}</div>
    <div class="tr-bar"><div class="tr-next">Danach: ${X(ex(S2.ex[0].id).n)}</div><button type="button" class="t-go" data-a="trWuGo">${n===wu.items.length?'Weiter':n?'Weiter zum Training':'Überspringen'}</button></div>`;
  }

  // 4) Eine Übung im Fokus
  if(!fx)return '';
  const {e,i,exObj,k,rx,lp,ls,isBB,nk}=fx;
  let sj=e.s.findIndex(s=>!s.d);const open=sj>=0;if(!open)sj=e.s.length-1;
  const s=e.s[sj],time=isTimeT(e.t),de=x=>String(x).replace('.',',');
  const rj=repTargets(e.t)?nwPrescribe(e.id,e.t,cfg,sj):rx,ps=ls[sj]||ls[ls.length-1];
  const bw=exObj.eq==='Körpergewicht'||/Klimmzugstange|Barren/.test(exObj.eq);
  const stp=((+s.w||rj.w||(ps&&+ps.w)||0)||20)<20?1:2.5;
  const phW=rj.w||(ps&&ps.w)||'–',phR=rj.r||(ps&&ps.r)||(time?'–':parseInt(e.t)||'–');
  const rLbl=time?(/Min/.test(e.t)?'Minuten':/Sek/.test(e.t)?'Sekunden':'Wert'):'Wiederholungen';
  const nx=S2.ex.find((x,q)=>q>i&&x.s.some(y=>!y.d))||S2.ex.find((x,q)=>q!==i&&x.s.some(y=>!y.d));
  const setN2=(x,q)=>x.tp==='D'?'Reduktion':x.tp==='R'?'Kurzpause':`Satz ${q+1}`;
  const setV=x=>(+x.w?de(x.w)+' kg × ':'')+(x.r||'–')+(time?' '+(/Min/.test(e.t)?'Min.':/Sek/.test(e.t)?'Sek.':''):+x.w?'':' Wiederholungen');
  const lastTxt=lp&&ls.length?`zuletzt ${setV(ls.reduce((a,b)=>(+b.w||0)>(+a.w||0)?b:a,ls[0]))}`:'';
  const gid=gripIdForEx(e.id);
  const tile=(lbl,f,val,ph,a,d)=>`<div class="tr-tile"><label for="tr_${f}">${lbl}</label><input id="tr_${f}" type="number" inputmode="${f==='sw'?'decimal':'numeric'}" value="${val}" placeholder="${ph}" data-f="${f}" data-i="${i}" data-j="${sj}" class="${String(val!==''&&val!=null?val:ph).length>4?'lg':''}" oninput="this.classList.toggle('lg',this.value.length>4)"><div><button type="button" data-a="${a}" data-i="${i}" data-j="${-d}" aria-label="${lbl} verringern">−</button><button type="button" data-a="${a}" data-i="${i}" data-j="${d}" aria-label="${lbl} erhöhen">+</button></div></div>`;
  return `${top('Training verlassen',leave,`<button type="button" class="tr-mid" data-a="sessMode" data-i="all" aria-label="Alle Übungen anzeigen">Übung ${i+1} von ${S2.ex.length}<svg viewBox="0 0 16 16" class="t-ch" aria-hidden="true"><path d="M3.5 6L8 10.5 12.5 6"/></svg></button>`)}
  <h1 class="tr-h1">${X(exObj.n)}</h1>
  <div class="t-sub">${e.ss?`Supersatz ${X(e.ss)}, `:''}Ziel ${X(String(e.t).replace(/(\d)-(\d)/g,repTargets(e.t)?'$1-$2':'$1–$2'))}${/[a-z]/i.test(e.t)?'':' Wiederholungen'}${lastTxt?', '+lastTxt:''}</div>
  ${cfg.breath==='schonend'?'<div class="tr-note">Ruhig weiteratmen, nie die Luft anhalten oder pressen.</div>':''}
  ${hasLwsClash&&(e.id==='langrudern'||e.id==='pendlay')&&!fx.exDone?'<div class="tr-note">Nach Kreuzheben ist brustgestütztes Rudern besser für den unteren Rücken. Tippe auf „Tauschen“.</div>':''}
  ${open&&!trEdit?`<div class="tr-tiles">${tile(bw?'Zusatzgewicht (kg)':'Kilogramm','sw',s.w,phW,'stepW',stp)}${tile(rLbl,'sr',s.r,phR,'stepR',time&&/Sek/.test(e.t)?5:1)}</div>
  ${cfg.exp==='erfahren'&&!time?`<div class="tr-rir" role="group" aria-label="Wiederholungen in Reserve"><span>Noch möglich gewesen${qBtn('rir')}</span><div data-nolang="1">${[0,1,2,3,4].map(n=>`<button type="button" class="${s.rir!==''&&s.rir!=null&&+s.rir===n?'on':''}" data-a="trRir" data-i="${i}" data-j="${n}" aria-pressed="${s.rir!==''&&s.rir!=null&&+s.rir===n}">${n}</button>`).join('')}</div></div>`:''}`:''}
  <div data-live="fb${i}">${fx.exDone===0?fx.wuHtml:''}${fx.autoHtml}${fx.jumpWarn}</div>
  ${k.tags&&k.tags.includes('safety_bars')&&!fx.exDone?'<div class="tr-note">Sicherheitsablagen einstellen und Verschlüsse sichern.</div>':''}
  ${trEdit?`<div class="tr-edit"><div class="shead" data-nolang="1"><span class="sh-s">Satz</span><span class="sh-w">kg</span><span class="sh-r">Wdh.</span>${cfg.exp==='erfahren'?'<span class="sh-rir">Res.</span>':''}<span class="sh-d">✓</span></div>${fx.rowsHtml}
    <div data-live="pl${i}">${plateCalcBox(i,e.id)}</div>
    <div class="r"><button class="b s" data-a="addset" data-i="${i}">Satz hinzufügen</button><button class="b s" data-a="addSpec" data-i="${i}" data-j="D">Drop-Set</button><button class="b s" data-a="addSpec" data-i="${i}" data-j="R">Rest-Pause</button></div></div>`
  :`<div class="tr-sets">${e.s.map((x,q)=>`<button type="button" data-a="trEdit" class="${x.d?'done':q===sj?'now':''}"><span>${setN2(x,q)}</span><span>${x.d?setV(x)+CHK_SVG:q===sj?'Jetzt':''}</span></button>`).join('')}</div>`}
  <div class="tr-links">
    ${ANI[e.id]?`<button type="button" data-a="ani" data-i="${i}" aria-expanded="${S2.ani===i}">Ausführung</button>`:`<button type="button" data-a="exo" data-i="${e.id}">Ausführung</button>`}
    <button type="button" data-a="swapOpen" data-i="${i}" aria-expanded="${S2.swp===i}">Tauschen</button>
    <button type="button" data-a="trEdit" aria-expanded="${trEdit}">${trEdit?'Fertig':'Sätze ändern'}</button>
    <button type="button" data-a="trMore" aria-expanded="${trMore}">Mehr</button>
  </div>
  ${fx.swpHtml}${S2.ani===i?`<div class="cue-box">${X(e.note||k.cue||exObj.tip||'')}</div>${aniBox(e.id)}<div class="tr-desc">${descBox(e.id)}</div>`:''}
  ${trMore||(S.notes&&S.notes[e.id])?setupNoteBox(e.id,nk):''}
  ${trMore?`<div class="tr-more">
    <p><b>Warum dieser Vorschlag?</b><br>${X(rx.reason)}</p>
    <p><b>Technik</b><br>${X(e.note||k.cue||exObj.tip||'')}</p>
    <p><b>Tempo</b><br>${G.tempo}</p>
    ${fx.dropW?`<p><b>Gewicht für den Drop-Set</b><br>${de(fx.dropW)} kg</p>`:''}
    <div class="r">${rx.w>0||rx.r?`<button class="b s" data-a="nwFillRx" data-i="${i}">Vorschlag eintragen</button>`:''}${lp?`<button class="b s" data-a="copyLast" data-i="${i}">Werte vom letzten Mal</button>`:''}<button class="b s" data-a="noteTog" data-i="${nk}">Geräte-Notiz</button>${isBB?`<button class="b s" data-a="pltOpen" data-i="${i}" data-j="${sj}">Scheiben</button>`:''}${gid?`<button class="b s" data-a="gripOpen" data-i="${gid}">Griff in 3D</button>`:''}<button class="b s" data-a="exo" data-i="${e.id}">Übungsseite</button></div>
    ${trEdit?'':`<div data-live="pl${i}">${plateCalcBox(i,e.id)}</div>`}
  </div>`:''}
  <div class="tr-bar"><div class="tr-next">${nx?`Danach: ${X(ex(nx.id).n)}`:'Das ist die letzte Übung'}</div>${open?`<button type="button" class="t-go" data-a="done" data-i="${i}" data-j="${sj}">${s.tp==='D'||s.tp==='R'?setN2(s,sj):`Satz ${sj+1}`} fertig</button>`:nx?`<button type="button" class="t-go" data-a="sessFocus" data-i="${S2.ex.indexOf(nx)}">Weiter</button>`:`<button type="button" class="t-go" data-a="trFin" data-i="1">Training beenden</button>`}</div>`;
}
