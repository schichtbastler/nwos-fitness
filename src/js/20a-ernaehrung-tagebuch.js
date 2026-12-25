// ===== Ernährungstagebuch: Lebensmittel suchen, Mengen eintragen, eigene Gerichte, Wochenübersicht =====
// Nährwerte stehen immer in dieser Reihenfolge. Ein Lebensmittel nennt sie je 100 g, ein Eintrag für die gegessene Menge.
const FD_N=['kcal','Eiweiß','Kohlenhydrate','Fett','Ballaststoffe','Zucker','Salz'];
const FD_M=['Frühstück','Mittagessen','Abendessen','Snacks'];
let fdNav=[],fdDate='',fdDb=null,fdDbState='',fdQ='',fdDraft=null,fdWeek=0;
const fdTop=()=>fdNav[fdNav.length-1]||null;
const fdGo=p=>{fdNav.push(p);window.scrollTo(0,0)};
const fdNum=(n,d=0)=>(+n||0).toLocaleString('de-DE',{minimumFractionDigits:0,maximumFractionDigits:d});
const fdParse=s=>{const n=parseFloat(String(s==null?'':s).trim().replace(/\s/g,'').replace(',','.'));return Number.isFinite(n)?n:NaN};
const fdIso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const fdShift=(iso,n)=>{const d=new Date(iso+'T12:00:00');d.setDate(d.getDate()+n);return fdIso(d)};
const fdSum=a=>FD_N.map((_,k)=>a.reduce((s,x)=>s+(+x.v[k]||0),0));
const fdScale=(v,f)=>v.map((x,k)=>x==null?null:+(x*f).toFixed(k?2:1));
let fdLastId=0;
const fdId=p=>{fdLastId=Math.max(Date.now(),fdLastId+1);return p+fdLastId};
const fdDay=d=>S.food.log.filter(x=>x.d===d);
// Umlaute und Akzente vereinheitlichen, damit „Haehnchen“, „hahnchen“ und „Hähnchen“ dasselbe finden
const fdFold=s=>String(s).toLowerCase().replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ß/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ae/g,'a').replace(/oe/g,'o').replace(/ue/g,'u');

function fdLoad(){
  if(fdDb||fdDbState==='lädt')return;
  fdDbState='lädt';
  fetch('./lebensmittel.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{
    if(!j||!Array.isArray(j.d))throw 0;
    const map=new Map();
    const list=j.d.map(r=>{const o={id:r[0],n:r[1],v:r.slice(2,9),s:fdFold(r[1])};map.set(o.id,o);return o});
    fdDb={quelle:String(j.q||''),list,map};fdDbState='da';fdFill();
  }).catch(()=>{fdDbState='fehler';fdFill()});
}
// Ein Gericht ist die Summe seiner Zutaten, gerechnet auf eine Portion
function fdDishFood(g){
  const s=fdSum(g.it),por=g.por||1;
  return {id:g.id,n:g.n,dish:true,v:s.map(x=>x/por),w:g.it.reduce((a,x)=>a+x.g,0)/por};
}
function fdFind(id){
  const o=S.food.own.find(x=>x.id===id);if(o)return o;
  const g=S.food.dish.find(x=>x.id===id);if(g)return fdDishFood(g);
  return fdDb&&fdDb.map.get(id)||null;
}
// Alltagswörter zeigen auf die passenden BLS-Einträge. Nur Codes, die Nährwerte stehen allein in lebensmittel.json.
const FD_KURZ={
ei:'E111100 E111132 E111182 Y720143 Y710142 E113100',eier:'E111100 E111132 E111182 Y720143 Y710142',spiegelei:'Y710142',ruhrei:'Y720143',
milch:'M111300 M111200 M113300 M113200',vollmilch:'M111300 M113300',joghurt:'M141300 M141200 M141100',quark:'M713100 M713300 M713500',magerquark:'M713100',
kase:'M402600 M304600 M032100 M012200 M711100',huttenkase:'M711100',mozzarella:'M032100',butter:'Q611000 Q6A4000',
haferflocken:'C133000',musli:'C512300 C514200 C512000',brot:'B271000 B311000 B121000 B314000',mischbrot:'B271000',weissbrot:'B311000',toast:'B314000',toastbrot:'B314000',vollkornbrot:'B121000',brotchen:'B511000 B591000',
nudeln:'E401032 E432032 E500032 E401000',nudel:'E401032 E432032 E500032 E401000',pasta:'E401032 E500032 E401000',spaghetti:'E401032 E500032 E401000',vollkornnudeln:'E500032 E510000',
reis:'C352032 C351032 C352000 C351000',kartoffel:'K110132 K110100 X610042',kartoffeln:'K110132 K110100 X610042',pommes:'X654042',
hahnchen:'V416182 V416100 V413000 V414162',hahnchenbrust:'V416182 V416100 V416172 V416162',hahnchenfilet:'V416182 V416100',pute:'V486100 V481000 V486172',putenbrust:'V486100 V486172 W561000',
hackfleisch:'U050100 U010100 U020100 U010182',rinderhack:'U010100 U010182',schnitzel:'U543182 Y231322 U543100',steak:'U131182 U131100',schinken:'W424000 W423000',lachs:'T410100 T410072',
linsen:'H730132 H730032 H725100',kichererbsen:'H720902 G770432 G770400',kidneybohnen:'H742132 H742100',
mandeln:'H210100 H210600',mandel:'H210100',walnusse:'H120100',haselnusse:'H130100',cashew:'H170100',cashewkerne:'H170100',erdnusse:'H110600 H110700',erdnussmus:'H110800 H880200',
kaffee:'N410100 N415000',cola:'N330000 N331000 N340000',colazero:'N331000',wasser:'N110000 N120000',mineralwasser:'N120000',bier:'P163000',wein:'P2A3000 P210000',rotwein:'P2A3000',weisswein:'P210000',
zucker:'S111000 S112000',marmelade:'S132000 S135000',konfiture:'S132000',schokolade:'S539900 S500000',nutella:'S145000',ketchup:'R141100',senf:'R132000',mayonnaise:'Q991000',
rapsol:'Q180000',ol:'Q120000 Q180000 Q320000',champignons:'K701100',tortellini:'E609200',proteinisolat:'H011000',
brokkoli:'G312100 G312132',paprika:'G543100 G541100 G542100',gummibarchen:'S361000 S342000',bolognese:'Y038213 X740433',heidelbeeren:'F304100',blaubeeren:'F304100',trauben:'F310100',weintrauben:'F310100',zwiebel:'G480100',zwiebeln:'G480100',chips:'K280100 K290100',limonade:'N310300 N310400 N311000',wrap:'B783012 Y599112',doner:'Y921162 Y921062',erbsen:'G760132 G760100',frischkase:'M711100 M820100 M710800'};
// Mehrzahl und Einzahl gleich behandeln: „Tomaten“ findet auch „Tomate“
const fdStamm=t=>t.length>4&&/(en|er|n|s)$/.test(t)?t.replace(/(n|s)$/,''):t;
function fdSearch(q,noDish){
  const w=fdFold(q).split(/[^a-z0-9%]+/).filter(Boolean).map(t=>[t,fdStamm(t)]);if(!w.length)return [];
  const ganz=w.map(t=>t[0]).join(''),kurz=new Map();
  // Beim Tippen reicht der Wortanfang, ein genaues Wort hat Vorrang
  const tipp=FD_KURZ[ganz]||(ganz.length>2&&(k=>k?FD_KURZ[k]:'')(Object.keys(FD_KURZ).find(k=>k.startsWith(ganz))))||'';
  tipp.split(' ').filter(Boolean).forEach((c,k)=>kurz.set(c,k));
  const fav=new Set(S.food.fav),used=new Set(S.food.log.slice(-300).map(x=>x.f));
  const own=[...S.food.own,...(noDish?[]:S.food.dish.map(fdDishFood))].map(x=>({...x,s:fdFold(x.n),mine:true}));
  const hit=[];
  for(const x of [...own,...(fdDb?fdDb.list:[])]){
    // Der BLS trennt viele Wörter („Hafer Flocken“), deshalb zusätzlich ohne Leerzeichen vergleichen
    const z=x.z||(x.z=x.s.replace(/[^a-z0-9%,]/g,'')),k=kurz.get(x.id);
    if(k==null&&!w.every(t=>x.s.includes(t[0])||z.includes(t[0])||x.s.includes(t[1])))continue;
    let p=x.s.length/25;
    const [a,b]=w[0],kopf=x.s.split(/[,(]/)[0].trim();
    if(kopf===a||kopf===b||kopf.replace(/ /g,'')===ganz)p-=5;
    if(x.s.startsWith(a)||z.startsWith(ganz)||x.s.startsWith(b))p-=3;
    if(w.every(t=>new RegExp('(^|[ ,(/])('+t[0]+'|'+t[1]+')([ ,)/]|$)').test(x.s)))p-=3;
    if(!x.mine&&/^[XY]/.test(x.id))p+=1.5; // zubereitete Gerichte nach den einfachen Lebensmitteln
    if(/ mit |uberbacken|auflauf|torte|kuchen/.test(x.s))p+=1.5;
    if(/ (herz|leber|magen|innereien|niere|zunge|haut|pulver|starke|kleie)\b/.test(x.s))p+=2;
    if(k!=null)p=k-30; // feste Reihenfolge der Alltagswörter
    if(fav.has(x.id))p-=24;if(used.has(x.id))p-=22;if(x.mine)p-=22;
    hit.push([p,x]);
  }
  return hit.sort((a,b)=>a[0]-b[0]).slice(0,40).map(h=>h[1]);
}
function fdGoal(d){
  const r=calcNutrition();if(!r.ready)return null;
  if(!r.cycle)return {kcal:r.targetKcal,p:r.protG,c:r.carbG,f:r.fatG,fib:r.fibTarget};
  const t=(d===today()?nutrTodayIsTrain():S.log.some(e=>e.date===d))?r.cycle.t:r.cycle.r;
  return {kcal:t.kcal,p:t.p,c:t.c,f:t.f,fib:r.fibTarget};
}
// Text für die Zeile auf der Seite Heute
function fdHomeText(goalKcal){
  const a=fdDay(today());
  if(!a.length)return goalKcal?`${goalKcal.toLocaleString('de-DE')} kcal Ziel`:'Eintragen';
  const k=fdNum(fdSum(a)[0]);return goalKcal?`${k} von ${goalKcal.toLocaleString('de-DE')} kcal`:`${k} kcal`;
}
// Einträge älter als 400 Tage werden zu Tagessummen, damit der Speicher nicht vollläuft
function fdCompact(){
  const cut=fdShift(today(),-400);
  const alt=S.food.log.filter(x=>x.d<cut);if(!alt.length)return;
  for(const d of new Set(alt.map(x=>x.d)))S.food.hist[d]=fdSum(alt.filter(x=>x.d===d)).slice(0,5).map(x=>Math.round(x));
  S.food.log=S.food.log.filter(x=>x.d>=cut);
}
// Speichern erst nach Einwilligung, wie bei den übrigen Körperdaten
function fdAllow(fn){
  if(S.nw.healthConsent){fn();return}
  openDlg({title:'Tagebuch speichern?',text:'Was du isst, kann etwas über deine Gesundheit aussagen. Deine Einträge bleiben nur auf diesem Gerät und werden nirgendwohin gesendet. Du kannst das unter „Mehr“ jederzeit widerrufen.',okLabel:'Einwilligen',cancelLabel:'Nicht speichern',onOk:()=>{grantConsent();save();fn()}});
}
function fdPut(list,msg){
  fdAllow(()=>{
    const old=S.food.log;S.food.log=[...old,...list];fdCompact();
    if(!save()){S.food.log=old;render();return}
    render();toast(msg,()=>{const ids=new Set(list.map(x=>x.id));S.food.log=S.food.log.filter(x=>!ids.has(x.id));save()});
  });
}

// ---------- Ansichten ----------
const fdBack=t=>`<button type="button" class="t-back" data-a="fd" data-i="back">${CH_L}${t}</button>`;
const fdBar=(v,z)=>`<div class="fd-bar"><i style="width:${Math.min(100,z?v/z*100:0).toFixed(1)}%"></i></div>`;
const fdPer=x=>x.dish?`${fdNum(x.v[0])} kcal pro Portion`:`${x.v[0]==null?'keine Angabe':fdNum(x.v[0])+' kcal'} pro 100 g${x.v[1]==null?'':`, ${fdNum(x.v[1],1)} g Eiweiß`}`;
const fdMenge=x=>x.po?`${fdNum(x.g,2)} ${x.g===1?'Portion':'Portionen'}`:`${fdNum(x.g,1)} g`;
const fdRow=x=>`<button type="button" class="t-row" data-a="fd" data-i="pick:${x.id}"><span class="fd-n">${X(x.n)}<small>${x.dish?'Eigenes Gericht, ':x.id[0]==='e'?'Eigenes Lebensmittel, ':''}${fdPer(x)}</small></span>${CH_R}</button>`;
const fdQuelle=()=>fdDb&&fdDb.quelle&&fdDb.list.length?`<p class="fd-note">Nährwerte: ${X(fdDb.quelle)}. Durchschnittswerte, gerundet.</p>`:'';

function vFood(){
  const t=fdTop();
  const h=t.p==='day'?vFdDay():t.p==='add'?vFdAdd(t):t.p==='amt'?vFdAmt():t.p==='own'?vFdOwn():t.p==='dish'?vFdDish():t.p==='mine'?vFdMine():vFdWeek();
  return `<div class="fd" data-nolang="1">${h}</div>`;
}
function vFdDay(){
  const a=fdDay(fdDate),s=fdSum(a),z=fdGoal(fdDate),ist=fdDate===today(),vor=fdShift(fdDate,-1),vorA=fdDay(vor);
  const rest=z?z.kcal-Math.round(s[0]):0;
  const name=ist?'Heute':fdDate===fdShift(today(),-1)?'Gestern':new Date(fdDate+'T12:00:00').toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'});
  const mak=[['Eiweiß',s[1],z&&z.p],['Kohlenhydrate',s[2],z&&z.c],['Fett',s[3],z&&z.f],['Ballaststoffe',s[4],z&&z.fib]];
  return `${fdBack('Heute')}
  <h1 class="t-h1">Ernährung</h1>
  <div class="fd-date"><button type="button" class="t-ico" data-a="fd" data-i="date:-1" aria-label="Tag zurück">${CH_L}</button><b>${name}</b><button type="button" class="t-ico" data-a="fd" data-i="date:1" aria-label="Tag vor"${ist?' disabled':''}>${CH_R}</button></div>
  <section class="t-hero fd-hero">
    <div class="fd-big">${fdNum(s[0])}<small> ${z?`von ${fdNum(z.kcal)} `:''}kcal</small></div>
    ${z?fdBar(s[0],z.kcal)+`<div class="t-sub">${rest>=0?`Noch ${fdNum(rest)} kcal bis zu deinem Ziel`:`${fdNum(-rest)} kcal über deinem Ziel`}</div>`:'<button type="button" class="t-link" data-a="goNutr">Tagesziel berechnen</button>'}
    <div class="fd-mak">${mak.map(([n,v,m])=>`<div><span>${n}</span><b>${fdNum(v)}${m?` <small>von ${fdNum(m)} g</small>`:' <small>g</small>'}</b>${m?fdBar(v,m):''}</div>`).join('')}</div>
  </section>
  ${!a.length&&vorA.length?`<button type="button" class="b fd-wide" data-a="fd" data-i="copy:all">Alles wie ${ist?'gestern':'am Tag davor'} übernehmen</button>`:''}
  ${FD_M.map((m,k)=>{
    const e=a.filter(x=>x.m===k),v=vorA.filter(x=>x.m===k);
    return `<section class="fd-meal"><div class="fd-mh"><h2>${m}</h2>${e.length?`<span>${fdNum(fdSum(e)[0])} kcal</span>`:''}<button type="button" class="t-ico" data-a="fd" data-i="add:${k}" aria-label="${m}: Lebensmittel hinzufügen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button></div>
    ${e.map(x=>`<button type="button" class="t-row" data-a="fd" data-i="edit:${x.id}"><span class="fd-n">${X(x.n)}<small>${fdMenge(x)}</small></span><span class="t-val">${fdNum(x.v[0])} kcal</span></button>`).join('')}
    ${!e.length&&v.length?`<button type="button" class="fd-link" data-a="fd" data-i="copy:${k}">Wie ${ist?'gestern':'am Tag davor'}: ${X(v.map(x=>x.n.split(',')[0]).slice(0,3).join(', '))}${v.length>3?' und mehr':''}</button>`:''}
    ${e.length>1?`<button type="button" class="fd-link" data-a="fd" data-i="meal2dish:${k}">Als eigenes Gericht speichern</button>`:''}</section>`;
  }).join('')}
  <div class="t-list fd-more">
    <button type="button" class="t-row" data-a="fd" data-i="week"><span>Wochenübersicht</span>${CH_R}</button>
    <button type="button" class="t-row" data-a="fd" data-i="mine"><span>Eigene Gerichte und Lebensmittel</span>${CH_R}</button>
    <button type="button" class="t-row" data-a="goNutr"><span>Tagesziel ändern</span>${CH_R}</button>
  </div>${fdQuelle()}`;
}
// Trefferliste, wird beim Tippen allein ausgetauscht
function fdResults(){
  const t=fdTop()||{},nd=t.zutat;
  if(fdQ.trim()){
    const r=fdSearch(fdQ,nd);
    if(r.length)return `<div class="t-list">${r.map(fdRow).join('')}</div>`;
    return `<p class="fd-note">${fdDbState==='lädt'?'Lebensmittel werden geladen …':'Nichts gefunden. Versuch ein kürzeres Wort oder leg das Lebensmittel selbst an.'}</p>`;
  }
  const seen=new Set(),pick=ids=>ids.filter(id=>!seen.has(id)&&seen.add(id)).map(fdFind).filter(x=>x&&!(nd&&x.dish));
  const fav=pick(S.food.fav),last=pick([...S.food.log].reverse().map(x=>x.f)).slice(0,15),dish=nd?[]:pick(S.food.dish.map(g=>g.id));
  const sec=(h,a)=>a.length?`<h2 class="fd-h">${h}</h2><div class="t-list">${a.map(fdRow).join('')}</div>`:'';
  return sec('Favoriten',fav)+sec('Zuletzt gegessen',last)+sec('Eigene Gerichte',dish)
    ||'<p class="fd-note">Such oben nach einem Lebensmittel. Was du oft isst, erscheint später direkt hier.</p>';
}
function fdDbHint(){
  if(fdDbState==='da'&&!fdDb.list.length)return '<div class="fd-info">Die Lebensmittel-Datenbank ist in dieser Version noch nicht enthalten. Eigene Lebensmittel und Gerichte funktionieren schon.</div>';
  if(fdDbState==='fehler')return '<div class="fd-info">Die Lebensmittel-Datenbank konnte nicht geladen werden. Öffne die App einmal mit Internet. Eigene Lebensmittel funktionieren trotzdem.</div>';
  return '';
}
function vFdAdd(t){
  fdLoad();
  return `${fdBack(t.zutat?'Gericht':'Ernährung')}
  <h1 class="t-h1">${t.zutat?'Zutat hinzufügen':FD_M[t.m]}</h1>
  <input class="fd-in" type="search" data-fd="q" value="${X(fdQ)}" placeholder="Lebensmittel suchen" aria-label="Lebensmittel suchen" autocomplete="off" enterkeyhint="search">
  <div id="fdHint">${fdDbHint()}</div>
  <div id="fdRes">${fdResults()}</div>
  <div class="r fd-act"><button type="button" class="b" data-a="fd" data-i="own:new">Lebensmittel anlegen</button>${t.zutat?'':'<button type="button" class="b" data-a="fd" data-i="dish:new">Gericht anlegen</button>'}</div>
  <div id="fdSrc">${fdQuelle()}</div>`;
}
// Nur die Trefferliste erneuern, das Suchfeld behält Tastatur und Schreibmarke
function fdFill(){
  const r=document.getElementById('fdRes');if(!r)return;
  r.innerHTML=fdResults();
  document.getElementById('fdHint').innerHTML=fdDbHint();document.getElementById('fdSrc').innerHTML=fdQuelle();
}
const fdDraftV=()=>{const d=fdDraft,g=fdParse(d.g);return fdScale(d.food.v,g>0?(d.food.dish?g:g/100):0)};
function fdAmtOut(){
  const v=fdDraftV();
  return `<div class="fd-out"><b>${fdNum(v[0])} kcal</b>${[1,2,3,4,5,6].map(k=>`<div><span>${FD_N[k]}</span><span>${v[k]==null?'keine Angabe':fdNum(v[k],k===6?2:1)+' g'}</span></div>`).join('')}</div>`;
}
function vFdAmt(){
  const d=fdDraft,f=d.food,on=S.food.fav.includes(f.id),kann=!!fdFind(f.id);
  const ch=f.dish?[.5,1,1.5,2]:[...new Set([f.po,50,100,150,200,250].filter(Boolean))].slice(0,6);
  return `${fdBack('Zurück')}
  <div class="fd-tt"><h1 class="t-h1">${X(f.n)}</h1>${kann?`<button type="button" class="t-ico fd-star ${on?'on':''}" data-a="fd" data-i="fav" aria-pressed="${on}" aria-label="Favorit"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/></svg></button>`:''}</div>
  <div class="tr-tile fd-tile"><label for="fdG">${f.dish?'Portionen':'Gramm'}</label><input id="fdG" class="fd-g" type="text" inputmode="decimal" data-fd="g" value="${X(d.g)}" autocomplete="off"><div><button type="button" data-a="fd" data-i="step:-1" aria-label="Weniger">−</button><button type="button" data-a="fd" data-i="step:1" aria-label="Mehr">+</button></div></div>
  <div class="fd-chips">${ch.map(x=>`<button type="button" data-a="fd" data-i="set:${x}">${fdNum(x,1)}${f.dish?'':' g'}${x===f.po?' (Portion)':''}</button>`).join('')}</div>
  ${f.dish&&f.w?`<p class="fd-note">Eine Portion wiegt etwa ${fdNum(f.w)} g.</p>`:''}
  <div id="fdOut">${fdAmtOut()}</div>
  ${d.zutat?'':`<label class="fd-lbl" for="fdM">Mahlzeit</label><select id="fdM" class="fd-in" data-fd="m">${FD_M.map((m,k)=>`<option value="${k}" ${d.m===k?'selected':''}>${m}</option>`).join('')}</select>`}
  <button type="button" class="t-go" data-a="fd" data-i="save">${d.id?'Änderung speichern':d.zutat?'Zum Gericht hinzufügen':'Eintragen'}</button>
  ${d.id?'<button type="button" class="t-link t-red" data-a="fd" data-i="del">Eintrag löschen</button>':''}`;
}
const fdFld=(k,l,v,req)=>`<div><label class="fd-lbl" for="fdF${k}">${l}</label><input id="fdF${k}" class="fd-in" type="text" inputmode="decimal" data-fd="f${k}" value="${X(v)}" placeholder="${req?'':'freiwillig'}" autocomplete="off"></div>`;
function vFdOwn(){
  const d=fdDraft;
  return `${fdBack('Zurück')}
  <h1 class="t-h1">${d.id?'Lebensmittel ändern':'Eigenes Lebensmittel'}</h1>
  <label class="fd-lbl" for="fdName">Name</label><input id="fdName" class="fd-in" type="text" data-fd="n" value="${X(d.n)}" maxlength="80" placeholder="Zum Beispiel: Skyr von zu Hause" autocomplete="off">
  <p class="fd-note">Die Werte stehen auf der Packung, immer für 100 g oder 100 ml.</p>
  <div class="fd-grid">${fdFld(0,'Kalorien (kcal)',d.v[0],1)}${fdFld(1,'Eiweiß (g)',d.v[1],1)}${fdFld(2,'Kohlenhydrate (g)',d.v[2],1)}${fdFld(3,'Fett (g)',d.v[3],1)}${fdFld(4,'Ballaststoffe (g)',d.v[4])}${fdFld(5,'Zucker (g)',d.v[5])}${fdFld(6,'Salz (g)',d.v[6])}${fdFld(7,'Übliche Portion (g)',d.po)}</div>
  <p class="fd-err" id="fdErr" role="alert"></p>
  <button type="button" class="t-go" data-a="fd" data-i="ownsave">Speichern</button>
  ${d.id?'<button type="button" class="t-link t-red" data-a="fd" data-i="owndel">Lebensmittel löschen</button>':''}`;
}
function vFdDish(){
  const d=fdDraft,s=fdSum(d.it),por=fdParse(d.por)>0?fdParse(d.por):1;
  return `${fdBack('Zurück')}
  <h1 class="t-h1">${d.id?'Gericht ändern':'Eigenes Gericht'}</h1>
  <label class="fd-lbl" for="fdName">Name</label><input id="fdName" class="fd-in" type="text" data-fd="n" value="${X(d.n)}" maxlength="80" placeholder="Zum Beispiel: Chili für zwei Tage" autocomplete="off">
  <h2 class="fd-h">Zutaten</h2>
  ${d.it.length?`<div class="t-list">${d.it.map((x,k)=>`<div class="t-row fd-zut"><button type="button" class="fd-n" data-a="fd" data-i="zedit:${k}">${X(x.n)}<small>${fdNum(x.g,1)} g, ${fdNum(x.v[0])} kcal</small></button><button type="button" class="t-ico" data-a="fd" data-i="zdel:${k}" aria-label="${X(x.n)} entfernen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>`).join('')}</div>`:'<p class="fd-note">Noch keine Zutaten.</p>'}
  <button type="button" class="b fd-wide" data-a="fd" data-i="zadd">Zutat hinzufügen</button>
  <label class="fd-lbl" for="fdPor">Für wie viele Portionen reicht das?</label><input id="fdPor" class="fd-in" type="text" inputmode="decimal" data-fd="por" value="${X(d.por)}" autocomplete="off">
  <div class="fd-info" id="fdDishOut">${fdDishSum(s,por)}</div>
  <p class="fd-err" id="fdErr" role="alert"></p>
  <button type="button" class="t-go" data-a="fd" data-i="dishsave">Gericht speichern</button>
  ${d.id?'<button type="button" class="t-link t-red" data-a="fd" data-i="dishdel">Gericht löschen</button>':''}`;
}
const fdDishSum=(s,por)=>`<b>${fdNum(s[0]/por)} kcal pro Portion</b><br>${fdNum(s[1]/por)} g Eiweiß, ${fdNum(s[2]/por)} g Kohlenhydrate, ${fdNum(s[3]/por)} g Fett`;
function vFdMine(){
  const g=S.food.dish,o=S.food.own;
  const li=(a,c)=>`<div class="t-list">${a.map(x=>`<button type="button" class="t-row" data-a="fd" data-i="${c}:${x.id}"><span class="fd-n">${X(x.n)}<small>${fdPer(c==='dish'?fdDishFood(x):x)}</small></span>${CH_R}</button>`).join('')}</div>`;
  return `${fdBack('Ernährung')}
  <h1 class="t-h1">Eigene Gerichte und Lebensmittel</h1>
  <h2 class="fd-h">Gerichte</h2>${g.length?li(g,'dish'):'<p class="fd-note">Leg ein Gericht einmal an und trag es später mit einem Tipp ein.</p>'}
  <button type="button" class="b fd-wide" data-a="fd" data-i="dish:new">Gericht anlegen</button>
  <h2 class="fd-h">Lebensmittel</h2>${o.length?li(o,'own'):'<p class="fd-note">Für Produkte, die in der Suche fehlen.</p>'}
  <button type="button" class="b fd-wide" data-a="fd" data-i="own:new">Lebensmittel anlegen</button>`;
}
function fdWeekData(off){
  const mo=wkStart(new Date());mo.setDate(mo.getDate()+off*7);const m0=fdIso(mo);
  return Array.from({length:7},(_,k)=>{const d=fdShift(m0,k),a=fdDay(d),h=S.food.hist[d],s=a.length?fdSum(a):h||null;return {d,s,z:fdGoal(d)}});
}
function vFdWeek(){
  const W=fdWeekData(fdWeek),L=W.filter(x=>x.s),n=L.length,t=today();
  // Der laufende Tag ist noch nicht fertig und würde den Schnitt verfälschen
  const F=L.filter(x=>x.d!==t),avg=F.length?FD_N.slice(0,5).map((_,k)=>F.reduce((s,x)=>s+(x.s[k]||0),0)/F.length):null;
  const zG=W[0].z,zK=zG?W.reduce((s,x)=>s+x.z.kcal,0)/7:0,max=Math.max(zK*1.15,...L.map(x=>x.s[0]),1);
  const r=calcNutrition(),min=r.ready?(r.u.sex==='w'?1200:1500):0;
  const dt=x=>new Date(x+'T12:00:00').toLocaleDateString('de-DE',{day:'numeric',month:'numeric'});
  return `${fdBack('Ernährung')}
  <h1 class="t-h1">Wochenübersicht</h1>
  <div class="fd-date"><button type="button" class="t-ico" data-a="fd" data-i="wk:-1" aria-label="Woche zurück">${CH_L}</button><b>${fdWeek===0?'Diese Woche':`${dt(W[0].d)} bis ${dt(W[6].d)}`}</b><button type="button" class="t-ico" data-a="fd" data-i="wk:1" aria-label="Woche vor"${fdWeek>=0?' disabled':''}>${CH_R}</button></div>
  ${n?`<div class="fd-chart" role="img" aria-label="Kalorien pro Tag">${zK?`<div class="fd-ziel" style="bottom:${(zK/max*100).toFixed(1)}%"><span>Ziel ${fdNum(zK)}</span></div>`:''}${W.map(x=>`<div class="fd-col"><i class="${x.d===t?'now':''}" style="height:${x.s?Math.max(2,x.s[0]/max*100).toFixed(1):0}%"></i></div>`).join('')}</div>
  <div class="fd-days">${W.map((x,k)=>`<button type="button" data-a="fd" data-i="day:${x.d}"${x.d>t?' disabled':''}><span>${['Mo','Di','Mi','Do','Fr','Sa','So'][k]}</span><b>${x.s?fdNum(x.s[0]):'–'}</b></button>`).join('')}</div>
  ${avg?`<h2 class="fd-h">Durchschnitt pro Tag</h2><p class="fd-note">Aus ${F.length} ${F.length===1?'Tag':'Tagen'} mit Einträgen${F.length<n?', ohne den laufenden Tag':''}.</p>
  <div class="t-list">${[['Kalorien',0,'kcal',zK],['Eiweiß',1,'g',zG&&zG.p],['Kohlenhydrate',2,'g',zG&&W.reduce((s,x)=>s+x.z.c,0)/7],['Fett',3,'g',zG&&W.reduce((s,x)=>s+x.z.f,0)/7],['Ballaststoffe',4,'g',zG&&zG.fib]].map(([l,k,u,z])=>`<div class="t-row fd-st"><span>${l}</span><span class="t-val"><b>${fdNum(avg[k])} ${u}</b>${z?`Ziel ${fdNum(z)}`:''}</span></div>`).join('')}</div>
  ${min&&F.length>=3&&avg[0]<min?`<div class="fd-info">Dein Schnitt liegt unter ${fdNum(min)} kcal am Tag. Vielleicht fehlen Einträge. Isst du wirklich so wenig, ist das auf Dauer zu knapp. Iss dann mehr und sprich mit deiner Arztpraxis, wenn dir das schwerfällt.</div>`:''}`:'<p class="fd-note">Einen Durchschnitt gibt es ab dem ersten abgeschlossenen Tag.</p>'}`
  :'<p class="fd-note">In dieser Woche gibt es keine Einträge.</p>'}`;
}

// ---------- Aktionen: data-a="fd" data-i="befehl:wert" ----------
function fdPop(){
  const t=fdNav.pop();
  if(t&&t.back)fdDraft=t.back; // zurück zum unfertigen Gericht
  if(fdTop()&&fdTop().p==='add')fdQ=fdTop().q||'';
}
function fdErr(m){const e=document.getElementById('fdErr');if(e){e.textContent=m;e.scrollIntoView({block:'center'})}return true}
// Rückgabe true: Seite wurde schon aktualisiert oder bleibt, wie sie ist
function foodAct(i){
  const p=String(i).indexOf(':'),cmd=p<0?i:i.slice(0,p),arg=p<0?'':i.slice(p+1),t=fdTop();
  switch(cmd){
  case 'open':fdDate=today();fdNav=[{p:'day'}];window.scrollTo(0,0);fdLoad();return;
  case 'back':fdPop();window.scrollTo(0,0);return;
  case 'date':{const d=fdShift(fdDate,+arg);if(d<=today())fdDate=d;return}
  case 'day':fdDate=arg;fdNav=[{p:'day'}];window.scrollTo(0,0);return;
  case 'week':fdWeek=0;fdGo({p:'week'});return;
  case 'wk':fdWeek=Math.min(0,fdWeek+ +arg);return;
  case 'mine':fdGo({p:'mine'});return;
  case 'add':fdQ='';fdGo({p:'add',m:+arg});return;
  case 'pick':{
    const f=fdFind(arg);if(!f)return;
    t.q=fdQ;
    const last=[...S.food.log].reverse().find(x=>x.f===arg&&!!x.po===!!f.dish);
    const back=t.zutat?fdDraft:null;
    fdDraft={food:f,g:fdNum(f.dish?(last?last.g:1):(last?last.g:f.po||100),2).replace(/\./g,''),m:t.m,zutat:t.zutat,k:t.k};
    fdGo({p:'amt',back});return;
  }
  case 'edit':{
    const x=S.food.log.find(y=>y.id===arg);if(!x)return;
    // Aus dem Eintrag selbst rechnen: So bleibt er richtig, auch wenn das Lebensmittel später geändert wird
    const g=x.g||1,f=fdFind(x.f);
    fdDraft={id:x.id,food:{id:x.f,n:x.n,dish:!!x.po,po:f&&f.po,v:fdScale(x.v,x.po?1/g:100/g)},g:String(x.g).replace('.',','),m:x.m,v0:x.v,g0:x.g};
    fdGo({p:'amt'});return;
  }
  case 'set':fdDraft.g=String(arg).replace('.',',');return;
  case 'step':{const f=fdDraft.food,n=fdParse(fdDraft.g)||0,st=f.dish?.5:n>=100?10:5;fdDraft.g=String(Math.max(st,+(n+st*arg).toFixed(2))).replace('.',',');return}
  case 'fav':{const id=fdDraft.food.id,a=S.food.fav;S.food.fav=a.includes(id)?a.filter(x=>x!==id):[id,...a].slice(0,60);save();return}
  case 'save':{
    const d=fdDraft,g=fdParse(d.g),max=d.food.dish?50:5000;
    if(!(g>0&&g<=max)){toast(d.food.dish?'Gib eine Portionszahl zwischen 0,1 und 50 ein.':'Gib eine Menge zwischen 1 und 5.000 g ein.');return true}
    const v=(d.id&&g===d.g0?d.v0:fdDraftV());
    if(d.zutat){
      const z={f:d.food.id,n:d.food.n,g,v};
      const dish=fdTop().back;fdNav.pop();if(fdTop().p==='add')fdNav.pop();fdDraft=dish;
      if(d.k!=null)dish.it[d.k]=z;else dish.it.push(z);window.scrollTo(0,0);return;
    }
    if(d.id){
      const x=S.food.log.find(y=>y.id===d.id);if(x)Object.assign(x,{g,v,m:d.m});
      save();fdNav.pop();toast('Eintrag geändert');return;
    }
    const x={id:fdId('t'),d:fdDate,m:d.m,f:d.food.id,n:d.food.n,g,v,...(d.food.dish?{po:1}:{})};
    fdAllow(()=>{fdNav=[{p:'day'}];window.scrollTo(0,0);fdPut([x],`${d.food.n.split(',')[0]} eingetragen`)});return true;
  }
  case 'del':{
    const x=S.food.log.find(y=>y.id===fdDraft.id);S.food.log=S.food.log.filter(y=>y!==x);save();fdNav.pop();
    toast('Eintrag gelöscht',()=>{S.food.log.push(x);save()});return;
  }
  case 'copy':{
    const src=fdDay(fdShift(fdDate,-1)).filter(x=>arg==='all'||x.m===+arg);if(!src.length)return;
    fdPut(src.map(x=>({...x,v:[...x.v],id:fdId('t'),d:fdDate})),`${src.length} ${src.length===1?'Eintrag':'Einträge'} übernommen`);return true;
  }
  case 'own':{
    const o=S.food.own.find(x=>x.id===arg),z=x=>x==null?'':String(x).replace('.',','),back=t.zutat?fdDraft:null;
    fdDraft=o?{id:o.id,n:o.n,v:o.v.map(z),po:z(o.po)}:{n:t.p==='add'?fdQ.trim():'',v:['','','','','','',''],po:''};
    t.q=fdQ;fdGo({p:'own',back});return;
  }
  case 'ownsave':{
    const d=fdDraft,n=d.n.trim(),v=d.v.map(x=>String(x).trim()===''?null:fdParse(x)),po=String(d.po).trim()===''?0:fdParse(d.po);
    if(!n)return fdErr('Gib einen Namen ein.');
    if(v.slice(0,4).some(x=>x==null))return fdErr('Kalorien, Eiweiß, Kohlenhydrate und Fett werden gebraucht. Wenn etwas nicht enthalten ist, trag 0 ein.');
    if(v.some(x=>x!=null&&!(x>=0))||!(po>=0&&po<=5000))return fdErr('Eine Angabe ist keine gültige Zahl.');
    if(v[0]>900||v.slice(1).some(x=>x>100)||v[1]+v[2]+v[3]>101)return fdErr('Das passt nicht in 100 g. Prüf bitte, ob die Werte wirklich für 100 g gelten.');
    const soll=v[1]*4+v[2]*4+v[3]*9+(v[4]||0)*2,o={id:d.id||fdId('e'),n:n.slice(0,80),v,...(po?{po}:{})};
    const go=()=>{
      const a=S.food.own,k=a.findIndex(x=>x.id===o.id);if(k<0)a.unshift(o);else a[k]=o;save();
      const neu=!d.id;fdPop();
      if(neu&&fdTop().p==='add'){foodAct('pick:'+o.id)}
      render();toast('Lebensmittel gespeichert');
    };
    if(Math.abs(soll-v[0])>Math.max(40,v[0]*.3)){openDlg({title:'Stimmen die Kalorien?',text:`Aus Eiweiß, Kohlenhydraten und Fett ergeben sich etwa ${Math.round(soll)} kcal, eingetragen sind ${fdNum(v[0])} kcal. Bei Alkohol oder Süßstoffen kann das stimmen.`,okLabel:'Trotzdem speichern',cancelLabel:'Prüfen',onOk:go});return true}
    go();return true;
  }
  case 'owndel':{
    const id=fdDraft.id,a=S.food.own,f=S.food.fav;S.food.own=a.filter(x=>x.id!==id);S.food.fav=f.filter(x=>x!==id);save();fdPop();
    toast('Lebensmittel gelöscht',()=>{S.food.own=a;S.food.fav=f;save()});return;
  }
  case 'dish':{
    const g=S.food.dish.find(x=>x.id===arg);
    fdDraft=g?{id:g.id,n:g.n,por:String(g.por).replace('.',','),it:JSON.parse(JSON.stringify(g.it))}:{n:'',por:'1',it:[]};
    t.q=fdQ;fdGo({p:'dish'});return;
  }
  case 'meal2dish':{
    const e=fdDay(fdDate).filter(x=>x.m===+arg);
    // Enthaltene Gerichte werden mit ihrem Gewicht übernommen
    fdDraft={n:'',por:'1',it:e.map(x=>{const f=x.po?fdFind(x.f):null;return {f:x.f,n:x.n,g:x.po?Math.max(1,Math.round((f&&f.w||100)*x.g)):x.g,v:[...x.v]}})};
    fdGo({p:'dish'});return;
  }
  case 'zadd':fdQ='';fdGo({p:'add',m:0,zutat:1});return;
  case 'zedit':{
    const x=fdDraft.it[+arg],back=fdDraft;
    fdDraft={food:{id:x.f,n:x.n,v:fdScale(x.v,100/x.g)},g:String(x.g).replace('.',','),zutat:1,k:+arg};
    fdGo({p:'amt',back});return;
  }
  case 'zdel':fdDraft.it.splice(+arg,1);return;
  case 'dishsave':{
    const d=fdDraft,n=d.n.trim(),por=fdParse(d.por);
    if(!n)return fdErr('Gib dem Gericht einen Namen.');
    if(!d.it.length)return fdErr('Füg mindestens eine Zutat hinzu.');
    if(!(por>0&&por<=100))return fdErr('Gib an, für wie viele Portionen das Gericht reicht.');
    const g={id:d.id||fdId('g'),n:n.slice(0,80),por,it:d.it},a=S.food.dish,k=a.findIndex(x=>x.id===g.id);
    if(k<0)a.unshift(g);else a[k]=g;save();fdNav.pop();
    if(!d.id&&fdTop().p==='add')foodAct('pick:'+g.id);
    toast('Gericht gespeichert');return;
  }
  case 'dishdel':{
    const id=fdDraft.id,a=S.food.dish,f=S.food.fav;S.food.dish=a.filter(x=>x.id!==id);S.food.fav=f.filter(x=>x!==id);save();fdNav.pop();
    toast('Gericht gelöscht',()=>{S.food.dish=a;S.food.fav=f;save()});return;
  }}
}
// Eingaben: nur die abhängige Anzeige erneuern, damit die Tastatur offen bleibt
document.addEventListener('input',e=>{
  const k=e.target.dataset&&e.target.dataset.fd,v=e.target.value;if(!k)return;
  const set=(id,h)=>{const el=document.getElementById(id);if(el)el.innerHTML=h};
  if(k==='q'){fdQ=v;fdFill()}
  else if(!fdDraft)return;
  else if(k==='g'){fdDraft.g=v;set('fdOut',fdAmtOut())}
  else if(k==='m')fdDraft.m=+v;
  else if(k==='n')fdDraft.n=v;
  else if(k==='por'){fdDraft.por=v;set('fdDishOut',fdDishSum(fdSum(fdDraft.it),fdParse(v)>0?fdParse(v):1))}
  else if(k==='f7')fdDraft.po=v;
  else if(k[0]==='f')fdDraft.v[+k[1]]=v;
});
