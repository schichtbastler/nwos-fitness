function wkStart(d){const m=new Date(d);m.setHours(0,0,0,0);m.setDate(m.getDate()-(m.getDay()+6)%7);return m}
// Eine gemeinsame Regel für beide Modi: Maximalgewicht nur aus Sätzen bis 10 Wiederholungen (K11)
function est1RM(w,r,rir){return NW_MATH.std1RM(w,r,rir||0)}
// Vergleichswert für Rekorde: bis 10 Wdh. über das Maximalgewicht, darüber und ohne Gewicht getrennt
function prScore(s){const w=+s.w||0,r=+s.r||0;if(r<=0)return null;if(w<=0)return {k:'r',v:r};return r<=10?{k:'m',v:est1RM(w,r,s.rir)}:{k:'h',v:NW_MATH.epley(w,r)}}
function exStats(id){
  const logs=[...S.log].sort((a,b)=>a.date.localeCompare(b.date)||a.id-b.id);
  const pts=[];let prW={w:0,r:0,date:''},pr1={rm:0,w:0,r:0,date:''},prV={v:0,date:''},prR={r:0,date:''},totR=0;
  for(const e of logs){
    const ss=e.ss.filter(s=>s.ex===id);if(!ss.length)continue;
    let mw=0,mr=0,mrm=0,vol=0,bs=ss[0];
    for(const s of ss){
      const w=+s.w||0,r=+s.r||0,isWork=(!s.tp||s.tp==='W'),rm=isWork?est1RM(w,r,s.rir):0;
      vol+=w*r;totR+=r;
      if(isWork){
        if(w>mw||(w===mw&&r>mr)){mw=w;bs=s}
        if(r>mr)mr=r;
        if(rm>mrm)mrm=rm;
        if(w>prW.w||(w===prW.w&&r>prW.r))prW={w,r,date:e.date};
        if(rm>pr1.rm)pr1={rm,w,r,date:e.date};
        if(r>prR.r)prR={r,date:e.date};
      }
    }
    if(vol>prV.v)prV={v:Math.round(vol),date:e.date};
    pts.push({date:e.date,id:e.id,maxW:mw,maxR:mr,rm:mrm,vol:Math.round(vol),bs});
  }
  return {pts,prW,pr1,prV,prR,totR};
}
function prByWorkout(){
  const logs=[...S.log].sort((a,b)=>a.date.localeCompare(b.date)||a.id-b.id);
  const best={},map={};
  for(const e of logs){
    const seen={};
    for(const s of e.ss){
      if(s.tp==='D'||s.tp==='R')continue;
      const p=prScore(s);if(!p)continue;
      const k=s.ex+'|'+p.k;
      if(!seen[k]||p.v>seen[k])seen[k]=p.v;
    }
    for(const k in seen){
      if(best[k]!=null&&seen[k]>best[k]+0.05){if(!map[e.id])map[e.id]={};map[e.id][k.split('|')[0]]=1}
      if(best[k]==null||seen[k]>best[k])best[k]=seen[k];
    }
  }
  return map;
}
function calcStreak(){
  if(!S.log.length)return 0;
  const wks=new Set(S.log.map(e=>wkStart(new Date(e.date+'T00:00:00')).getTime()));
  let d=wkStart(new Date()),st=0;
  if(!wks.has(d.getTime()))d.setDate(d.getDate()-7);
  while(wks.has(d.getTime())){st++;d.setDate(d.getDate()-7)}
  return st;
}
// Trainingswochen seit der letzten Entlastungswoche (M2)
function weeksSinceDeload(){
  const wk=e=>wkStart(new Date(e.date+'T00:00:00')).getTime(),wks=new Set(S.log.map(wk)),dl=new Set(S.log.filter(e=>e.deload).map(wk));
  const d=wkStart(new Date());let n=0;
  if(!wks.has(d.getTime()))d.setDate(d.getDate()-7);
  while(wks.has(d.getTime())&&!dl.has(d.getTime())){n++;d.setDate(d.getDate()-7)}
  return n;
}
function vStat(){const now=wkStart(new Date()),W=[];
for(let i=7;i>=0;i--){const a=new Date(now);a.setDate(a.getDate()-7*i);const b=new Date(a);b.setDate(b.getDate()+7);const l=S.log.filter(e=>{const d=new Date(e.date+'T00:00:00');return d>=a&&d<b});W.push({n:l.length,s:l.reduce((t,e)=>t+e.ss.length,0),v:Math.round(l.reduce((t,e)=>t+e.ss.reduce((u,x)=>u+x.w*x.r,0),0)),l:a.getDate()+'.'+(a.getMonth()+1)+'.'})}
const c=W[7],p=W[6],dl=(x,y)=>x===y?'wie in der Vorwoche':(x>y?'+':'')+(x-y)+' zur Vorwoche',mx=Math.max(1,...W.map(w=>w.v));
const bars=`<svg viewBox="0 0 320 104" class="mm" role="img" aria-label="Volumen der letzten 8 Wochen">${W.map((w,i)=>{const h=w.v/mx*66;return `<rect x="${10+i*38}" y="${78-h}" width="28" height="${h}" rx="3" fill="${i===7?'var(--blue)':'var(--bar-sub)'}"/><text x="${24+i*38}" y="${73-h}" text-anchor="middle" font-size="9" fill="var(--ink)">${w.n||''}</text><text x="${24+i*38}" y="94" text-anchor="middle" font-size="9" fill="var(--mut)">${w.l}</text>`}).join('')}</svg>`;
const exCnt={},exLast={};
S.log.forEach(e=>e.ss.forEach(s=>{if(ex(s.ex)){exCnt[s.ex]=(exCnt[s.ex]||0)+1;if(!exLast[s.ex]||e.id>exLast[s.ex])exLast[s.ex]=e.id}}));
const loggedEx=Object.keys(exCnt).sort((a,b)=>exCnt[b]-exCnt[a]||exLast[b]-exLast[a]);
let prCard='<p class="m">Sobald du Trainings speicherst, siehst du hier deine persönlichen Rekorde (PRs) und Kraftkurven pro Übung.</p>';
if(loggedEx.length){
  if(!statEx||!exCnt[statEx])statEx=loggedEx[0];
  const st=exStats(statEx),hasW=st.prW.w>0,hasRm=st.pr1.rm>0;
  if(hasRm)st.pts=st.pts.filter(x=>x.rm>0);
  let chart='';
  if(st.pts.length>1){
    const vals=st.pts.map(x=>hasRm?x.rm:(hasW?x.maxW:x.maxR)),lo=Math.min(...vals),hi=Math.max(...vals),sp=hi-lo||1;
    const coords=st.pts.map((x,i)=>{const px=16+i*(288/(st.pts.length-1)),py=82-(vals[i]-lo)/sp*64;return [px,py]});
    const poly=coords.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ');
    const area=`16,86 ${poly} ${coords[coords.length-1][0].toFixed(1)},86`;
    const dots=coords.map((q,i)=>`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="3.5" fill="var(--blue)"/>`).join('');
    const unit=hasRm?'kg (1RM)':(hasW?'kg (Satzgewicht)':'Wdh.');
    const diff=vals[vals.length-1]-vals[0],dStr=(diff>=0?'+':'')+(hasW?diff.toFixed(1):Math.round(diff))+' '+(hasW?'kg':'Wdh.');
    chart=`<svg viewBox="0 0 320 104" class="mm" role="img" aria-label="Kraftverlauf"><polygon points="${area}" fill="var(--blue)" opacity=".12"/><polyline fill="none" stroke="var(--blue)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" points="${poly}"/>${dots}<text x="16" y="13" font-size="9" fill="var(--mut)">Max ${hasW?hi.toFixed(1):hi} ${unit}</text><text x="304" y="13" text-anchor="end" font-size="9" fill="var(--blue)" font-weight="700">${dStr}</text><text x="16" y="99" font-size="9" fill="var(--mut)">${st.pts[0].date}</text><text x="304" y="99" text-anchor="end" font-size="9" fill="var(--mut)">${st.pts[st.pts.length-1].date}</text></svg>`;
  } else {
    chart='<p class="m" style="margin:8px 0 2px">Nach dem zweiten Training mit dieser Übung erscheint hier deine Kraftkurve.</p>';
  }
  const curBw=bwAt(st.pr1.date||today());
  const relTag=hasRm&&curBw>0&&st.pr1.rm>0?` · ${(st.pr1.rm/curBw).toFixed(2).replace('.',',')}× BW`:'';
  const kpis=hasW
    ?`<div class="kpi-grid"><div class="kpi"><div class="v">${st.prW.w} kg</div><div class="k">Max · ×${st.prW.r||1} (${st.prW.date.slice(5)})</div></div><div class="kpi"><div class="v">${hasRm?Math.round(st.pr1.rm)+' kg':'–'}</div><div class="k">Gesch. 1RM${qBtn('1rm')}${relTag}</div></div><div class="kpi"><div class="v">${st.prV.v} kg</div><div class="k">Bestes Volumen</div></div></div>`
    :`<div class="kpi-grid"><div class="kpi"><div class="v">${st.prR.r}</div><div class="k">Max. Wdh.</div></div><div class="kpi"><div class="v">${st.pts.length}</div><div class="k">Einheiten</div></div><div class="kpi"><div class="v">${st.totR}</div><div class="k">Gesamt-Wdh.</div></div></div>`;
  const topPrs=loggedEx.slice(0,8).map(id=>{
    const o=exStats(id),hw=o.prW.w>0;
    const val=hw?`${o.prW.w} kg × ${o.prW.r||1} ${o.pr1.rm>0?`<span class="m">(1RM ~${Math.round(o.pr1.rm)} kg)</span>`:''}`:`${o.prR.r} Wdh.`;
    return `<button class="pr-row ${id===statEx?'on':''}" data-a="pickEx" data-i="${id}"><span><b>${X(ex(id).n)}</b></span><span>${val}</span></button>`;
  }).join('');
  prCard=`<div class="r" style="margin-top:6px"><select data-f="statEx" aria-label="Übung für Kraftverlauf" style="width:100%">${loggedEx.map(id=>`<option value="${id}" ${id===statEx?'selected':''}>${X(ex(id).n)} (${exCnt[id]} Sätze)</option>`).join('')}</select></div>${kpis}${chart}<div class="m" style="margin-top:10px">Top-Bestleistungen (antippen für Kurve):</div>${topPrs}`;
}
const since=new Date();since.setDate(since.getDate()-28);const cnt={};
S.log.filter(e=>new Date(e.date+'T00:00:00')>=since).forEach(e=>e.ss.forEach(x=>{const q=ex(x.ex);if(q)cnt[q.p[0]]=(cnt[q.p[0]]||0)+1}));
const ks=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]),tot=ks.reduce((t,k)=>t+cnt[k],0)||1,miss=['brust','ruecken','lat','schulter','bizeps','trizeps','bauch','quad','beuger','gesaess','waden'].filter(k=>!cnt[k]);
const dist=ks.length?mapSvg(ks.slice(0,3),ks.slice(3))+'<p class="m" style="text-align:center"><span class="kk-p"></span>am meisten trainiert &nbsp; <span class="kk-p n"></span>auch trainiert</p>'+ks.map(k=>`<div class="r sp" style="margin-bottom:0"><span>${MN[k]}</span><span class="m">${cnt[k]} Sätze · ${Math.round(cnt[k]/tot*100)} %</span></div><div style="height:6px;background:var(--bar-bg);border-radius:3px"><div style="width:${cnt[k]/tot*100}%;height:6px;background:var(--blue);border-radius:3px"></div></div>`).join('')+(miss.length?`<p class="m">Noch nicht trainiert: ${miss.map(k=>MN[k]).join(', ')}</p>`:''):'<p class="m">Sobald du Trainings speicherst, siehst du hier, welche Muskeln du belastest.</p>';
return `<h2>Auswertung</h2><div class="c"><h3>Diese Woche</h3><div class="r sp"><span>Trainings</span><b>${c.n}</b><span class="m">${dl(c.n,p.n)}</span></div><div class="r sp"><span>Sätze</span><b>${c.s}</b><span class="m">${dl(c.s,p.s)}</span></div><div class="r sp"><span>Volumen</span><b>${c.v} kg</b><span class="m">${dl(c.v,p.v)}</span></div></div><div class="c"><h3>Bestleistungen & Kraftverlauf</h3>${prCard}</div><div class="c"><h3>Letzte 8 Wochen</h3>${bars}<p class="m" style="margin:0">Balken: Volumen in kg. Zahl darüber: Trainings. Darunter: Wochenbeginn.</p></div><div class="c"><h3>Muskelverteilung (28 Tage)</h3>${dist}</div>`}
