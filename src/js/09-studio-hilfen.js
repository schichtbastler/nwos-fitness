
// =============================================================================
// OPTION 1 GYM TOOLS: PLATE CALCULATOR, LIVE RIR AUTOREG, SETUP NOTES, WAKELOCK
// =============================================================================
const PLATE_COLORS={25:'#DC2626',20:'#2563EB',15:'#CA8A04',10:'#16A34A',5:'#64748B',2.5:'#1E293B',1.25:'#94A3B8'};
const PLATE_HEIGHT={25:38,20:36,15:32,10:28,5:24,2.5:20,1.25:17};
function hasBarbell(id){const e=ex(id);return !!(e&&(e.eq==='Langhantel'||e.eq==='SZ-Stange'||e.eq==='Multipresse'))}
function defaultBarFor(id){const e=ex(id);if(e&&e.eq==='SZ-Stange')return 10;return (S.nw.plates&&S.nw.plates.bar)||20}
function calcPlates(totalKg,barKg,avail){
  totalKg=Math.max(0,Math.min(1000,+totalKg||0));barKg=+barKg||20;
  const list=(avail&&avail.length?avail:ALL_PLATES).slice().sort((a,b)=>b-a);
  if(totalKg<=barKg)return {bar:barKg,perSide:[],loaded:barKg,diff:+(totalKg-barKg).toFixed(2),tooLight:totalKg>0&&totalKg<barKg};
  let rem=(totalKg-barKg)/2;
  const perSide=[];
  for(const p of list){
    while(rem+1e-6>=p){perSide.push(p);rem-=p}
  }
  const loaded=barKg+perSide.reduce((a,b)=>a+b,0)*2;
  return {bar:barKg,perSide,loaded:+loaded.toFixed(2),diff:+(totalKg-loaded).toFixed(2),tooLight:false};
}
function plateCalcBox(exIdx,exId){
  if(!pltOpen||pltOpen.i!==exIdx)return '';
  const cfg=S.nw.plates||{bar:20,avail:ALL_PLATES};
  const bar=pltOpen.bar!=null?pltOpen.bar:defaultBarFor(exId);
  const w=+pltOpen.w||0;
  const res=calcPlates(w,bar,cfg.avail);
  const grouped=[];
  res.perSide.forEach(p=>{const last=grouped[grouped.length-1];if(last&&last.p===p)last.c++;else grouped.push({p,c:1})});
  const txt=grouped.length?grouped.map(g=>`${g.c}×${String(g.p).replace('.',',')} kg`).join(' + '):(res.tooLight?`Unter Stangengewicht (${bar} kg)`:'Nur leere Stange');
  const discs=res.perSide.map(p=>`<span class="plt-disc" style="height:${PLATE_HEIGHT[p]||22}px;background:${PLATE_COLORS[p]||'#475569'}">${String(p).replace('.',',')}</span>`).join('');
  return `<div class="plt-box">
    <div class="r sp" style="margin:0"><b>Scheibenrechner (pro Seite)</b><button class="b s" style="min-height:26px;padding:2px 8px" data-a="pltClose">×</button></div>
    <div class="r" style="margin-top:6px">
      <label class="m">Gesamt (kg)<br><input class="n" style="width:80px;min-height:34px" type="number" inputmode="decimal" step="0.5" value="${w}" data-f="plt_w"></label>
      <div><span class="m" style="display:block;font-size:12px">Stange</span><div class="r" style="margin-top:2px;gap:4px">${[20,15,10].map(b=>`<button class="nw-chip-btn ${bar===b?'on':''}" style="padding:4px 8px;font-size:12px" data-a="pltBar" data-i="${b}">${b} kg</button>`).join('')}</div></div>
    </div>
    <div class="plt-vis" aria-label="Scheiben pro Seite"><span class="plt-bar"></span><span class="plt-col"></span>${discs||'<span class="m" style="font-size:12px;margin-left:6px">Leere Stange</span>'}</div>
    <div><b>Pro Seite:</b> ${txt} <span class="m">(Gesamt geladen: <b>${String(res.loaded).replace('.',',')} kg</b>${Math.abs(res.diff)>=0.1?` · Differenz ${res.diff>0?'+':''}${String(res.diff).replace('.',',')} kg`:''})</span></div>
    <div style="margin-top:6px"><span class="m" style="font-size:11.5px;display:block;margin-bottom:3px">Verfügbare Scheiben im Studio (antippen):</span>${ALL_PLATES.map(p=>`<button class="nw-chip-btn ${cfg.avail.includes(p)?'on':''}" style="padding:3px 7px;font-size:11.5px;margin:2px 3px 0 0" data-a="pltTog" data-i="${p}">${String(p).replace('.',',')}</button>`).join('')}</div>
  </div>`;
}

// Live Setup Note Strip + Inline Editor (shared across Klassisch, NWOS & Exercise Details)
function setupNoteBox(id,contextKey){
  const cur=(S.notes&&S.notes[id])||'';
  const isOpen=!!noteOpen[contextKey];
  if(isOpen){
    return `<div class="setup-bar" style="display:block"><div class="r sp" style="margin:0"><b style="font-size:12.5px">Geräte-Setup-Notiz (Klassisch & NWOS)</b><button class="b s" style="min-height:26px;padding:2px 8px" data-a="noteTog" data-i="${contextKey}">Fertig</button></div><input class="setup-inp" type="text" maxlength="220" placeholder="z. B. Sitz 4, Polster 3…" value="${X(cur)}" data-f="ex_note" data-i="${id}"></div>`;
  }
  if(cur){
    return `<div class="setup-bar"><span><b>Setup:</b> ${X(cur)}</span><button class="b s" style="min-height:26px;padding:2px 8px;font-size:12px" data-a="noteTog" data-i="${contextKey}">Ändern</button></div>`;
  }
  return '';
}

// Live Inter-Set RIR Autoregulation (checks last completed working set vs target RIR)
function nwLiveAutoreg(exItem,rx){
  if(S.nw.exp!=='erfahren'||S.nw.deload||repTargets(exItem.t)||isTimeT(exItem.t))return null;
  let lastDone=null,lastIdx=-1,nextOpen=-1;
  exItem.s.forEach((s,idx)=>{
    const isW=(!s.tp||s.tp==='W');
    if(isW&&s.d&&(+s.w||0)>0&&s.rir!==''&&s.rir!=null){lastDone=s;lastIdx=idx}
    if(isW&&!s.d&&nextOpen<0)nextOpen=idx;
  });
  if(!lastDone||nextOpen<0)return null;
  const w=+lastDone.w,actRir=+lastDone.rir,tgt=rx.rir;
  const roundW=v=>v<=0?0:(v<20?Math.round(v*2)/2:Math.round(v/2.5)*2.5);
  if(actRir>=tgt+1.5){
    const factor=actRir>=tgt+2.5?1.05:1.025;
    let nw=roundW(w*factor);
    if(nw<=w)nw=w+(w<20?1:2.5);
    return {kind:'up',newW:nw,msg:`Satz ${lastIdx+1} war leichter als geplant (RIR ${String(actRir).replace('.',',')} statt Ziel ${String(tgt).replace('.',',')}) → Für offene Sätze auf <b>${nw} kg</b> erhöhen (+${Math.round((nw/w-1)*100)} %).`};
  }
  if(actRir<=0&&tgt>=1){
    const factor=tgt>=2.5?0.925:0.95;
    let nw=Math.max(2.5,roundW(w*factor));
    if(nw>=w)nw=Math.max(2.5,w-(w<=20?1:2.5));
    return {kind:'dn',newW:nw,msg:`Ungeplantes Muskelversagen in Satz ${lastIdx+1} (RIR 0 statt Ziel ${String(tgt).replace('.',',')}) → Für offene Sätze auf <b>${nw} kg</b> senken (−${Math.round((1-nw/w)*100)} %), um +24–48 h ZNS-Ermüdung zu vermeiden.`};
  }
  if(actRir<=tgt-1.5){
    let nw=Math.max(2.5,roundW(w*0.95));
    if(nw>=w)nw=Math.max(2.5,w-(w<=20?1:2.5));
    return {kind:'dn',newW:nw,msg:`Satz ${lastIdx+1} war härter als geplant (RIR ${String(actRir).replace('.',',')} statt Ziel ${String(tgt).replace('.',',')}) → Für offene Sätze leicht auf <b>${nw} kg</b> reduzieren.`};
  }
  return {kind:'ok',newW:w,msg:`✓ Satz ${lastIdx+1} genau im RIR-Zielkorridor (${String(actRir).replace('.',',')} ≈ Ziel ${String(tgt).replace('.',',')}) — Last von ${w} kg halten.`};
}

// Wake Lock Pill HTML (shown in both Classic & NWOS workout header)
function wakeLockBtn(){
  const sup=('wakeLock' in navigator);
  const on=!!S.nw.wakeLock;
  return `<button class="wk-btn ${on?'on':''}" data-a="wakeTog" title="${sup?'Hält das Display während des Trainings aktiv':'Wake Lock wird von diesem Browser ggf. nicht unterstützt'}">${on?(wlActive?'Display: wach':'Display: bereit'):'Display: normal'}</button>`;
}

// Set-Type Label & Helper
const STP_META={W:{short:'',name:'Arbeitssatz'},D:{short:'D',name:'Drop-Set'},R:{short:'R',name:'Rest-Pause'}};
function setTypeBtn(i,j,tp){
  const k=(tp==='D'||tp==='R')?tp:'W';
  const norm=isNormalLang(),noAb=isNoAbbr();
  const lbl=noAb?(k==='W'?`Satz ${j+1}`:(k==='D'?(norm?'Reduktion':'Drop-Set'):(norm?'Kurzpause':'Rest-Pause'))):(k==='W'?`S${j+1}`:`${k}${j+1}`);
  return `<button class="stp-btn tp-${k}" data-a="setType" data-i="${i}" data-j="${j}" title="Satztyp wechseln: Arbeitssatz / Drop-Set / Rest-Pause (${STP_META[k].name})">${lbl}</button>`;
}

function vExDet(id){const e=ex(id),nm=a=>a.filter(Boolean).map(k=>`<span class="tag">${MN[k]}${schulterText(e,k)}</span>`).join('');const curNote=(S.notes&&S.notes[id])||'';return `<div class="ux-kopf"><button type="button" class="t-back" data-a="back">${CH_L}${uxOffen()?'Alle Übungen':'Zurück'}</button>${uxNav(id)}</div><div class="r sp"><h2 style="margin:8px 0">${e.n}</h2><button class="star ${S.favE.includes(id)?'on':''}" data-a="favE" data-i="${id}" aria-label="Favorit">★</button></div>${aniBox(id)}<div class="c"><h3>Übungsausführung</h3>${descBox(id,`${ablaufVon(id)?`<p class="m"><b>Kurz gesagt:</b> ${e.how}</p>`:''}${e.tip?`<p class="m"><b>Tipp:</b> ${e.tip}</p>`:''}`)}</div><div class="c"><h3>Meine Geräte-Setup-Notiz</h3><p class="m" style="margin:2px 0 6px">Wird lokal gespeichert & beim Training in Klassisch + NWOS direkt angezeigt.</p><input class="setup-inp" style="margin-top:0" type="text" maxlength="220" placeholder="z. B. Sitz 4, Polster 3…" value="${X(curNote)}" data-f="ex_note" data-i="${id}"></div>${nwExCard(id)}${mapSvg(muskelBild(e).p,muskelBild(e).s)}<div class="c"><p class="m" style="margin:0 0 4px"><span class="kk-p"></span>Hauptmuskel (rot · 1,0 Satz)</p>${nm(e.p)}${(t=>t.length?`<p class="m" style="margin:6px 0 0">Auf der Karte auch orange: ${t.map(x=>MN_TEIL[x]).join(', ')}. ${t.length>1?'Diese Teile helfen':'Dieser Teil hilft'} etwas mit.</p>`:'')(e.p.includes('schulter')?muskelBild(e).s.filter(x=>MN_TEIL[x]):[])}<p class="m" style="margin:10px 0 4px"><span class="kk-p n"></span>Unterstützend (orange · 0,5 Fraktionalsatz)</p>${nm(e.s)||'–'}<p class="m" style="margin:10px 0 0">${e.eq} · ${LV[e.lv]}</p></div><div class="c"><h3>Benötigtes Equipment</h3>${eqChips(eqOf(id))}</div>${altBox(e)}<div class="meld-fuss">${meldKnopf(id,'Fehler bei dieser Übung melden')}</div>`}
function exOpts(sel){const q=esq.toLowerCase();return [...new Set(E.map(e=>e.g))].map(g=>{const l=E.filter(e=>e.g===g&&(e.id===sel||e.n.toLowerCase().includes(q))).sort((a,b)=>a.n.localeCompare(b.n,'de'));return l.length?`<optgroup label="${g}">${l.map(e=>`<option value="${e.id}" ${e.id===sel?'selected':''}>${e.n}</option>`).join('')}</optgroup>`:''}).join('')}
