const WD={3:['Mo','Mi','Fr'],4:['Mo','Di','Do','Fr'],5:['Mo','Di','Mi','Fr','Sa'],6:['Mo','Di','Mi','Do','Fr','Sa']};
function sched(p,n){return WD[n].map((d,i)=>`${d}: ${X(p.days[i%p.days.length].t)}`).join(' · ')}
function vWiz(){const hd=t=>`<h2>${t}</h2>`,bk='<div class="r"><button class="b" data-a="wzback">‹ Zurück</button><button class="b" data-a="wzend">Abbrechen</button></div>';
if(wz.s===1)return hd('Wie viel Erfahrung hast du?')+[[1,'Anfänger','Du startest neu oder nach einer langen Pause.'],[2,'Erste Erfahrungen','Du trainierst seit einigen Monaten regelmäßig.'],[3,'Fortgeschritten','Du trainierst seit Jahren und kennst die Grundübungen.']].map(([i,t,h])=>`<div class="c"><h3>${t}</h3><p class="m" style="margin:2px 0 0">${h}</p><div class="r"><button class="b p" data-a="wzl" data-i="${i}">Auswählen</button></div></div>`).join('')+bk;
if(wz.s===2)return hd('Wie viele Tage pro Woche?')+`<p class="m">${LV[wz.lv]}</p><div class="r">${[3,4,5,6].map(n=>`<button class="b p" data-a="wzn" data-i="${n}">${n} Tage</button>`).join('')}</div>${wz.lv===1?'<p class="m">Für den Einstieg sind 3 bis 4 Tage meist genug. Plane Ruhetage ein.</p>':''}`+bk;
if(wz.s===3)return hd('Womit möchtest du trainieren?')+`<p class="m">${LV[wz.lv]} · ${wz.n} Tage pro Woche</p>`+[['Maschinen','Maschinen','Geführte Geräte und Kabelzug, gut zum Lernen der Bewegungen.'],['Frei','Freie Übungen','Hanteln, Kettlebell, Band und Körpergewicht, mehr Koordination.'],['Gemischt','Gemischt','Freie Grundübungen, ergänzt durch Maschinen.'],['','Egal','Alle passenden Pläne anzeigen.']].map(([k,t,h])=>`<div class="c"><h3>${t}</h3><p class="m" style="margin:2px 0 0">${h}</p><div class="r"><button class="b p" data-a="wza" data-i="${k}">Auswählen</button></div></div>`).join('')+bk;
const N=wz.n,sc=p=>p.days.length===N?0:N%p.days.length===0?1:2,L=all().filter(p=>p.lv===wz.lv&&(!wz.a||artOf(p)===wz.a)&&p.goal!=='Aufwärmen'&&!S.arch.includes(p.id)&&p.days.length<=N&&(N%p.days.length===0||N-p.days.length<=1)).sort((a,b)=>sc(a)-sc(b));
return hd('Passende Pläne')+warmupToggleCard(null,null,false)+`<p class="m">${LV[wz.lv]} · ${N} Tage pro Woche${wz.a?' · '+({Maschinen:'Maschinen',Frei:'Freie Übungen',Gemischt:'Gemischt'})[wz.a]:''}${N>=5?'. Plane mindestens einen Ruhetag ein.':''}</p>`+(L.map(p=>card(p).replace('<div class="r"><button class="b" data-a="open"',`<p class="m" style="margin:6px 0 0">${sched(p,N)}</p><div class="r"><button class="b" data-a="open"`)).join('')||'<p class="m">Dafür gibt es noch keinen passenden Plan. Probiere eine andere Art oder Tageszahl.</p>')+bk}
function altList(e){const d=x=>x.g==='Dehnen';return E.filter(x=>x.id!==e.id&&x.p[0]===e.p[0]&&d(x)===d(e)).sort((x,y)=>(x.eq===e.eq)-(y.eq===e.eq)||Math.abs(x.lv-e.lv)-Math.abs(y.lv-e.lv))}
function altBox(e){const a=altList(e).slice(0,6);return a.length?`<div class="c"><h3>Alternative Übungen</h3><p class="m" style="margin:2px 0 6px">Gleicher Hauptmuskel, möglichst anderes Gerät.</p>${a.map(x=>`<a href="#" class="tag" data-a="exo" data-i="${x.id}">${x.n}</a>`).join('')}</div>`:''}
function lastPerf(id){const l=[...S.log].sort((a,b)=>b.date.localeCompare(a.date)||b.id-a.id);for(const entry of l){const sets=entry.ss.filter(s=>s.ex===id);if(sets.length)return {date:entry.date,sets}}return null}
function vTr(){if(S2)return vSess();return '<h2>Training starten</h2>'+warmupToggleCard(null,null,false)+all().filter(p=>!S.arch.includes(p.id)).map(p=>`<div class="c"><h3>${X(p.n)}</h3><div class="r">${p.days.map((d,i)=>`<button class="b" data-a="start" data-i="${p.id}" data-j="${i}">${X(d.t)}</button>`).join('')}</div></div>`).join('')}
function vSess(){
const doneCnt=S2.ex.reduce((a,e)=>a+e.s.filter(s=>s.d).length,0),totCnt=S2.ex.reduce((a,e)=>a+e.s.length,0),pct=totCnt?Math.round(doneCnt/totCnt*100):0;
if(sessFocusIdx<0||sessFocusIdx>=S2.ex.length)sessFocusIdx=sessFirstOpenIdx();
const focusBar=`<div class="seg-pill"><button type="button" class="${!sessShowAll?'on':''}" data-a="sessMode" data-i="focus">Fokus</button><button type="button" class="${sessShowAll?'on':''}" data-a="sessMode" data-i="all">Alle</button></div>`;
return `<div class="r sp" style="margin:2px 0 8px"><h2 style="margin:0">${X(S2.pn)} · ${X(S2.dn)}</h2>${focusBar}</div>
<div class="c" style="padding:10px 14px"><div class="r sp" style="margin:0"><span class="m"><b>${doneCnt} / ${totCnt}</b> Sätze (${pct} %)</span><div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">${wakeLockBtn()}<select data-f="pause" aria-label="Pausenzeit">${PAUSES.map(s=>`<option value="${s}" ${pause===s?'selected':''}>${s} Sek.</option>`).join('')}</select></div></div><div class="pbar"><div style="width:${pct}%;background:${pct===100?'var(--ok)':'var(--blue)'}"></div></div></div>`+renderSessionWarmupCard()+S2.ex.map((e,i)=>{
const exObj=ex(e.id),lp=lastPerf(e.id),ls=lp?lp.sets:[],alts=S2.swp===i?altList(exObj).slice(0,8):[],isBB=hasBarbell(e.id),nk='c_'+i;
const exDone=e.s.filter(s=>s.d).length,exTot=e.s.length,allDone=exDone===exTot&&exTot>0;
const isOpen=sessShowAll||i===sessFocusIdx;
const bestSet=e.s.find(s=>s.d&&(+s.w||+s.r))||e.s[0];
const sumTxt=`${exDone}/${exTot} Sätze`+(bestSet&&(+bestSet.w||+bestSet.r)?` · ${bestSet.w?bestSet.w+' kg × ':''}${bestSet.r||'–'}`:` · Ziel ${e.t}`);
if(!isOpen){
  return `<div class="ex-col ${allDone?'all-done':''}"><button type="button" class="ex-col-hd" data-a="sessFocus" data-i="${i}"><div style="display:flex;align-items:center;gap:9px;min-width:0"><span class="ex-st">${allDone?'✓':(i+1)}</span><div style="min-width:0"><div style="font-weight:700;font-size:14.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${X(exObj.n)}</div><div class="m" style="font-size:12px">${X(sumTxt)}</div></div></div>${CHEV_SVG}</button></div>`;
}
const lpTxt=lp?ls.map(s=>(s.tp==='D'?'[D] ':s.tp==='R'?'[R] ':'')+(s.w?s.w+' kg × ':'')+(s.r||'–')).join(' · '):'';
const swpHtml=S2.swp===i?`<div class="swp"><div class="m" style="margin-bottom:6px">Gerät besetzt? Alternative (${X(MN[exObj.p[0]]||'')}) wählen:</div><div class="r" style="margin-top:0">${e.origId&&e.origId!==e.id&&ex(e.origId)?`<button class="b s p swp-btn" data-a="swapDo" data-i="${e.origId}" data-j="${i}">↩ Zurück: ${X(ex(e.origId).n)}</button>`:''}${alts.length?alts.map(x=>`<button class="b s swp-btn" data-a="swapDo" data-i="${x.id}" data-j="${i}">${X(x.n)} <span class="m">(${X(x.eq)})</span></button>`).join(''):'<span class="m">Keine direkte Alternative gefunden.</span>'}</div></div>`:'';
return `<div class="ex-col ${allDone?'all-done':'active'}">
  <button type="button" class="ex-col-hd" data-a="sessFocus" data-i="${i}">
    <div style="display:flex;align-items:center;gap:9px;min-width:0"><span class="ex-st">${allDone?'✓':(i+1)}</span><div style="min-width:0"><div style="font-weight:700;font-size:15px">${X(exObj.n)}</div><div class="m" style="font-size:12px">Ziel ${X(e.t)} · ${exDone}/${exTot} Sätze</div></div></div>
    <span class="m" style="font-size:12px">Aktiv</span>
  </button>
  <div class="ex-col-bd">
    ${e.origId&&e.origId!==e.id&&ex(e.origId)?`<div class="m" style="font-size:12px;margin-top:6px">Getauscht (urspr. ${X(ex(e.origId).n)})</div>`:''}
    ${setupNoteBox(e.id,nk)}
    ${lp?`<div class="prev"><span>Letztes Mal (${lp.date}): <b>${X(lpTxt)}</b></span><button class="b s" data-a="copyLast" data-i="${i}">Übernehmen</button></div>`:''}
    <div class="tool-strip">
      ${ANI[e.id]?`<button type="button" class="tbtn ${S2.ani===i?'on':''}" data-a="ani" data-i="${i}">${S2.ani===i?'3D zu':'3D-Technik'}</button>`:''}
      <button type="button" class="tbtn ${S2.swp===i?'on':''}" data-a="swapOpen" data-i="${i}">Tauschen</button>
      <button type="button" class="tbtn ${noteOpen[nk]?'on':''}" data-a="noteTog" data-i="${nk}">Setup</button>
      ${isBB?`<button type="button" class="tbtn ${pltOpen&&pltOpen.i===i?'on':''}" data-a="pltOpen" data-i="${i}" data-j="0">Scheiben</button>`:''}
      ${(()=>{const gid=gripIdForEx(e.id);return gid?`<button type="button" class="tbtn" data-a="gripOpen" data-i="${gid}">Griff 3D</button>`:""})()}<button type="button" class="tbtn" data-a="exo" data-i="${e.id}">Info</button>
    </div>
    ${plateCalcBox(i,e.id)}${swpHtml}${S2.ani===i?aniBox(e.id)+`<div class="tr-desc">${descBox(e.id)}</div>`:''}
    <div class="shead" data-nolang="1"><span class="sh-s">Satz</span><span class="sh-w">kg</span><span class="sh-r">Wdh.</span><span class="sh-d">✓</span></div>
    ${e.s.map((s,j)=>{const ps=ls[j]||ls[ls.length-1];return `<div class="srow ${s.d?'done':''}">${setTypeBtn(i,j,s.tp)}<input class="n" type="number" inputmode="decimal" placeholder="${ps&&ps.w?ps.w:'kg'}" value="${s.w}" data-f="sw" data-i="${i}" data-j="${j}" aria-label="Gewicht">${isBB?`<button class="plt-btn ${pltOpen&&pltOpen.i===i&&pltOpen.j===j?'on':''}" data-a="pltOpen" data-i="${i}" data-j="${j}" title="Scheibenrechner für diesen Satz" aria-label="Scheibenrechner">${UI_ICO.plates}</button>`:''}<input class="n" type="number" inputmode="numeric" placeholder="${ps&&ps.r?ps.r:'Wdh.'}" value="${s.r}" data-f="sr" data-i="${i}" data-j="${j}" aria-label="Wiederholungen">${e.s.length>1?`<button class="rm-btn" data-a="rmset" data-i="${i}" data-j="${j}" aria-label="Satz entfernen" title="Satz entfernen">×</button>`:''}<button class="b done-btn ${s.d?'ok':''}" data-a="done" data-i="${i}" data-j="${j}" aria-label="Satz erledigt">✓</button></div>`}).join('')}
    ${sessStepperBar(i,e,null,ls)}
    <div class="r"><button class="b s" data-a="addset" data-i="${i}">+ Satz</button><span class="m" style="font-size:11.5px;margin-left:auto">Tippe ✓ übernimmt Vorschlag automatisch</span></div>
  </div>
</div>`}).join('')+`<div class="r" style="margin-top:12px"><button class="b p" data-a="fin" style="flex:1">Training beenden</button><button class="b" data-a="cancel">Abbrechen</button></div>`}
function vLog(){const m=wkStart(new Date()),wk=S.log.filter(e=>new Date(e.date+'T00:00:00')>=m).length,st=calcStreak(),prMap=prByWorkout();
const q=logq.trim().toLowerCase();
const l=[...S.log].sort((a,b)=>b.date.localeCompare(a.date)||b.id-a.id).filter(e=>{
  if(!q)return true;
  const hay=(e.date+' '+e.pn+' '+e.dn+' '+e.ss.map(s=>ex(s.ex)?ex(s.ex).n:'').join(' ')).toLowerCase();
  return hay.includes(q);
});
const cards=l.map(e=>{
  const v=e.ss.reduce((a,s)=>a+s.w*s.r,0);
  const groups=[],gMap={};
  e.ss.forEach(s=>{if(!gMap[s.ex]){gMap[s.ex]=[];groups.push([s.ex,gMap[s.ex]])}gMap[s.ex].push(s)});
  const nm=groups.map(([id])=>ex(id)?ex(id).n:'').filter(Boolean).join(', ');
  const isO=!!openLog[e.id],ePr=prMap[e.id]||{};
  const hasPr=Object.keys(ePr).length>0;
  const det=isO?`<div class="log-det">${groups.map(([id,sets])=>{
    const exo=ex(id),ev=Math.round(sets.reduce((a,s)=>a+s.w*s.r,0));
    const pills=sets.map((s,idx)=>`<span class="tag">${s.tp==='D'?'<span class="tp-tag D">D</span>':s.tp==='R'?'<span class="tp-tag R">R</span>':''}${idx+1}: ${s.w?s.w+' kg × ':''}${s.r||'–'}${s.rir!=null?' @RIR'+s.rir:''}</span>`).join('');
    return `<div class="log-ex"><div class="r sp" style="margin:0 0 4px">${exo?`<a href="#" data-a="exo" data-i="${id}"><b>${X(exo.n)}</b></a>`:'<b>Übung</b>'}${ePr[id]?'<span class="pr-tag">PR</span>':''}<span class="m" style="margin-left:auto">${ev?ev+' kg':sets.length+' Sätze'}</span></div><div>${pills}</div></div>`;
  }).join('')}</div>`:'';
  return `<div class="c"><div class="r sp" style="margin:0"><div><b>${X(e.date)} · ${X(e.pn)} · ${X(e.dn)}</b>${hasPr?'<span class="pr-tag">PR</span>':''}${e.mode==='nwos'?'<span class="nw-pill" style="margin-left:5px">NWOS</span>':''}${e.warmup?'<span class="tag" style="margin-left:4px">Warm-up</span>':''}${e.deload?'<span class="tag" style="margin-left:4px">Deload</span>':''}${e.sRPE!=null?`<span class="tag" style="margin-left:4px">sRPE ${e.sRPE}${e.durMin?' · '+e.durMin+'m':''}</span>`:''}</div><div style="display:flex;gap:6px"><button class="b s" data-a="logTog" data-i="${X(e.id)}">${isO?'Weniger':'Details'}</button><button class="b s" data-a="dlog" data-i="${X(e.id)}" aria-label="Löschen">×</button></div></div><div class="m" style="margin-top:4px">${e.ss.length} Sätze · Volumen ${Math.round(v)} kg</div>${!isO?`<div class="m">${X(nm)}</div>`:''}${det}</div>`;
}).join('');
return `<div class="kpi-grid"><div class="kpi"><div class="v">${wk}</div><div class="k">Diese Woche</div></div><div class="kpi"><div class="v">${st}</div><div class="k">Wochen-Serie</div></div><div class="kpi"><div class="v">${S.log.length}</div><div class="k">Gesamt</div></div></div><h2>Verlauf</h2>${S.log.length?`<div class="r" style="margin:0 0 10px"><input type="search" placeholder="Verlauf durchsuchen…" value="${X(logq)}" data-f="logq" style="width:100%" aria-label="Verlauf durchsuchen"></div>`:''}`+(cards||(S.log.length?'<p class="m">Keine Trainings für diesen Filter gefunden.</p>':'<p class="m">Noch kein Training gespeichert. Starte eines im Tab Training.</p>'))+`<h2>Datensicherung</h2><div class="c"><p class="m" style="margin-top:0">Sichere deinen Verlauf (${S.log.length} Trainings), Körperdaten (${S.body.length}), Favoriten und eigenen Pläne lokal als Datei.${(()=>{const b=getBk();if(!b.ts)return '';const d=new Date(b.ts);return ' Letztes Backup: '+d.toLocaleDateString('de-DE')+'.'})()}</p><div class="r"><button class="b p" data-a="exp">JSON-Backup</button><label class="b">Importieren<input type="file" accept="application/json" data-f="imp" class="hide"></label>${S.log.length?'<button class="b" data-a="expCsv">Satz-CSV</button><button class="b" data-a="expWkCsv">Wochen-CSV (NWOS)</button>':''}</div></div>`}
