// Übersicht über alle Übungen: Suche, Gruppen, Filter und ein kleines Bild je Übung (beide Modi)
const UX_G=['Brust','Rücken','Schultern','Arme','Beine','Bauch','Ganzkörper','Ausdauer','Dehnen'];
const uxNorm=s=>String(s||'').toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[^a-z0-9 ]/g,'');
// Hier sagt das Ende der Bewegung mehr als die Ausgangslage
const UX_ENDE=new Set('vup situp butterflysit superman supermandiag bauchlagearme hipthrust hueft minibruecke khhueft lhhipbridge frogpump ballbruecke negcrunch kobra'.split(' '));
const UX_T={},UX_B={};let uxLast='';
function uxText(e){
  if(!UX_T[e.id])UX_T[e.id]=uxNorm([e.n,e.g,e.eq,(KG[e.id]||{}).reg,...[...e.p,...e.s].map(m=>MN[m])].join(' '));
  return UX_T[e.id];
}
// Trefferliste in der Reihenfolge der Anzeige, ohne Gruppe für die Zahlen an den Knöpfen
function uxList(ohneGruppe){
  const f=nwExF,q=uxNorm(f.q).split(' ').filter(Boolean);
  return E.filter(e=>{
    const k=KG[e.id]||{w:{},tags:[]};
    if(!ohneGruppe&&f.g&&(f.g==='fav'?!S.favE.includes(e.id):e.g!==f.g))return false;
    if(f.eq&&!eqHas(e.id,f.eq))return false;
    if(f.pat&&k.pat!==f.pat||f.m&&!k.w[f.m]||f.safe&&!k.tags.includes(f.safe)||f.lat&&k.lat!==f.lat||f.rom&&k.rom!==f.rom)return false;
    const t=uxText(e);return q.every(w=>t.includes(w));
  }).sort((a,b)=>UX_G.indexOf(a.g)-UX_G.indexOf(b.g)||a.n.localeCompare(b.n,'de'));
}
// Kleines Bild aus derselben Berechnung wie die 3D-Figur. Gezeigt wird das Ende, das sich stärker vom Stehen unterscheidet.
function uxBild(id){
  if(UX_B[id])return UX_B[id];
  const e=ex(id);
  if(!ANI[id])return UX_B[id]=`<span class="ux-b mus">${mapSvg(muskelBild(e).p,muskelBild(e).s)}</span>`;
  const P=patOf(id),G=gripOf(id),alt=[aniWT,aniCAB,aniMU];fehlerBild={};aniWT=G.wt;aniCAB=cabOf(id);aniMU=e;
  const steh={hd:[0,117,0],pel:[0,64,0],kl:[0,33,-8],kr:[0,33,8],zl:[0,2,-8],zr:[0,2,8],wl:[2,62,-15],wr:[2,62,15]},
    weit=J=>Object.keys(steh).reduce((s,k)=>s+Math.hypot(...J[k].map((v,i)=>v-steh[k][i])),0);
  const A=j3(P,0,G,id,0,0),B=j3(P,1,G,id,0,1),J=UX_ENDE.has(id)||weit(A)<=weit(B)+4?B:A;[aniWT,aniCAB,aniMU]=alt;
  const vorn=P.v==='f',q=a=>vorn?[a[2]*.95+a[0]*.34,-a[1]+a[0]*.12]:[a[0]+a[2]*.34,-a[1]+a[2]*.14],p=k=>q(J[k]);
  const pts=['hd','pel','wl','wr','el','er','kl','kr','zl','zr'].map(p),xs=pts.map(v=>v[0]),ys=pts.map(v=>v[1]),x0=Math.min(...xs)-13,x1=Math.max(...xs)+13,y0=Math.min(...ys)-13,y1=Math.max(6,Math.max(...ys)+6),
    s=Math.max(x1-x0,y1-y0,104),z=n=>n.toFixed(1),l=(a,b,c,w)=>`<path d="M${z(a[0])} ${z(a[1])}L${z(b[0])} ${z(b[1])}" class="${c}" stroke-width="${w}"/>`,o=(a,r,c)=>`<circle cx="${z(a[0])}" cy="${z(a[1])}" r="${r}" class="${c}"/>`;
  const seite=(k,c)=>l(p('h'+k),p('k'+k),c,10)+l(p('k'+k),p('z'+k),c,8.5)+l(p('s'+k),p('e'+k),c,7.5)+l(p('e'+k),p('w'+k),c,6.5);
  // Gewicht dort, wo es auch die 3D-Figur hält
  const wt=J.sack?'sack':V3_OHNE.has(id)||NOH.has(P.k)&&!V3[id]?'':G.wt,eine=J.g==='r'||V3_RECHTS.has(id)||wt==='db1',mitte=J.sack||(Array.isArray(J.g)?J.g:eine?J.wr:v3m(J.wl,J.wr,.5));
  const g=wt==='bb'||wt==='sz'?l(q(v3a(mitte,[0,0,-34])),q(v3a(mitte,[0,0,34])),'g',3)+o(q(v3a(mitte,[0,0,-34])),9,'g')+o(q(v3a(mitte,[0,0,34])),11,'g')
    :wt==='db'&&!eine?['l','r'].map(k=>l(v3a(p('w'+k),[-6,0]),v3a(p('w'+k),[6,0]),'g',9)).join(''):wt==='db'||wt==='db1'?l(v3a(q(mitte),[-6,0]),v3a(q(mitte),[6,0]),'g',9)
    :wt==='kb'?(V3_ZWEI.has(id)?[J.wl,J.wr]:[mitte]).map(m=>o(v3a(q(m),[0,8]),8,'g')).join(''):wt==='ball'?o(q(mitte),9,'g'):wt==='sack'?o(q(mitte),11,'g'):'';
  const bild=`<span class="ux-b"><svg viewBox="${z((x0+x1-s)/2)} ${z(y1-s)} ${z(s)} ${z(s)}" aria-hidden="true">${l([(x0+x1-s)/2,2],[(x0+x1+s)/2,2],'bo',2)}${seite('l','hi')}${l(p('pel'),p('nk'),'ru',17)}${l(p('sl'),p('sr'),'ru',9)}${o(p('hd'),9.5,'ko')}${seite('r','vo')}${g}</svg></span>`;
  return UX_B[id]=bild;
}
const uxRow=e=>`<button type="button" class="t-row ux-r" data-a="exo" data-i="${e.id}">${uxBild(e.id)}<span class="fd-n">${X(e.n)}<small>${X([...new Set([MN[e.p[0]],e.eq])].filter(Boolean).join(' · '))}</small></span><span class="t-val">${S.favE.includes(e.id)?'<span class="ux-s" aria-label="Favorit">★</span>':''}${CH_R}</span></button>`;
function uxResults(){
  const l=uxList(),f=nwExF;
  if(!l.length)return `<p class="fd-note">${f.g==='fav'&&!S.favE.length?'Du hast noch keine Favoriten. Tippe bei einer Übung auf den Stern.':'Keine Übung gefunden. Prüfe die Schreibweise oder setze die Filter zurück.'}</p>${f.g||f.q||uxFilterZahl()?'<button type="button" class="b" data-a="fltReset" data-i="nwEx">Alle Übungen zeigen</button>':''}`;
  return UX_G.map(g=>{const a=l.filter(e=>e.g===g);return a.length?`<h2 class="fd-h ux-h">${g}<small>${a.length}</small></h2><div class="t-list">${a.map(uxRow).join('')}</div>`:''}).join('');
}
const uxFilterZahl=()=>['eq','m','pat','safe','rom','lat'].filter(k=>nwExF[k]).length;
function uxChips(){
  const l=uxList(true),n=g=>g==='fav'?l.filter(e=>S.favE.includes(e.id)).length:g?l.filter(e=>e.g===g).length:l.length;
  return [['','Alle'],['fav','Favoriten'],...UX_G.map(g=>[g,g])].map(([k,t])=>`<button type="button" class="${(nwExF.g||'')===k?'on':''}" data-a="uxG" data-i="${k}" aria-pressed="${(nwExF.g||'')===k}">${t} <small>${n(k)}</small></button>`).join('');
}
function vUebungen(){
  const f=nwExF,c=uxFilterZahl(),sel=(k,erst,a)=>`<select data-f="nwx_${k}" aria-label="${erst}"><option value="">${erst}</option>${a.map(([v,t])=>`<option value="${X(v)}" ${f[k]===v?'selected':''}>${X(t)}</option>`).join('')}</select>`;
  return `<h1 class="t-h1 ux-t">Alle Übungen</h1>
  <div class="flt-bar">
    <input type="search" data-f="nwx_q" value="${X(f.q)}" placeholder="Übung, Muskel oder Gerät" aria-label="Übung suchen" autocomplete="off" enterkeyhint="search">
    <button type="button" class="b flt-btn ${c||fltOpen.nwEx?'active':''}" data-a="fltTog" data-i="nwEx" aria-expanded="${!!fltOpen.nwEx}">${FLT_SVG}Filter${c?` (${c})`:''}</button>
  </div>
  ${fltOpen.nwEx?`<div class="flt-panel"><div class="r" style="margin-top:0">
    ${sel('eq','Alle Geräte',eqAll().map(g=>[g,g]))}
    ${sel('m','Alle Muskeln',Object.entries(MN))}
    ${sel('pat','Alle Bewegungen',Object.entries(NW_PAT_NAMES))}
    ${sel('safe','Gelenke: egal',[['knee_safe','Knieschonend'],['no_axial_load','Kein Druck auf die Wirbelsäule'],['shoulder_friendly_under_45deg','Schulterschonend'],['flexion_intolerant_safe','Ohne Rundrücken']])}
    ${sel('rom','Schwerpunkt: egal',[['gedehnt','In der Dehnung schwer'],['mitte','In der Mitte schwer'],['verkuerzt','Am Ende schwer']])}
    ${sel('lat','Ein- und beidseitig',[['bilateral','Beidseitig'],['unilateral','Einseitig']])}
    ${c?'<button type="button" class="b s" data-a="fltReset" data-i="nwEx">Zurücksetzen</button>':''}
  </div></div>`:''}
  <div class="ux-g" id="uxChips" role="group" aria-label="Körperbereich">${uxChips()}</div>
  <div id="uxRes">${uxResults()}</div>`;
}
// Beim Tippen nur Liste und Zahlen erneuern, das Suchfeld behält Tastatur und Schreibmarke
function uxFill(){
  const r=document.getElementById('uxRes'),c=document.getElementById('uxChips');if(!r||!c)return;
  const x=c.scrollLeft;r.innerHTML=uxResults();c.innerHTML=uxChips();c.scrollLeft=x;applyLangDom(r);
}
// Blättern von Übung zu Übung in der Reihenfolge der Liste
const uxOffen=()=>mainTab==='plan'&&planSub==='ex'&&!!(sub&&sub.e)&&!sub.p&&!nwPlanDet&&!wz&&!cat&&!D;
function uxNav(id){
  if(!uxOffen())return '';
  const l=uxList(),i=l.findIndex(e=>e.id===id);if(i<0||l.length<2)return '';
  const b=(d,t,ico)=>`<button type="button" class="t-ico" data-a="uxNav" data-i="${l[(i+d+l.length)%l.length].id}" aria-label="${t}">${ico}</button>`;
  return `<span class="ux-n">${b(-1,'Vorherige Übung',CH_L)}<span>${i+1} von ${l.length}</span>${b(1,'Nächste Übung',CH_R)}</span>`;
}
// Nach dem Zurückgehen steht die Liste wieder bei der zuletzt angesehenen Übung
function uxZurueck(y){
  window.scrollTo(0,y||0);
  const r=uxLast&&document.querySelector(`.ux-r[data-i="${uxLast}"]`);if(!r)return;
  const k=r.getBoundingClientRect();if(k.top<70||k.bottom>innerHeight-80)r.scrollIntoView({block:'center'});
}
