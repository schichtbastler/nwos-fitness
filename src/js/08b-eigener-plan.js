// Eigenen Plan erstellen und ändern: Name und Zahl der Tage, dann je Tag Übungen mit Sätzen und Wiederholungen.
// D ist der Entwurf. Ein neuer Plan wird laufend unter fp2_entwurf gemerkt, damit er einen Neustart übersteht.
const ED_KEY='fp2_entwurf',ED_MAX=7;
let ed={start:false,tag:0,wahl:false,tausch:-1,q:'',g:''};
const edStart=()=>{ed={start:false,tag:0,wahl:false,tausch:-1,q:'',g:''}};
function edMerken(){if(D&&D.isNew)try{localStorage.setItem(ED_KEY,JSON.stringify(D))}catch(x){}}
function edVergessen(){try{localStorage.removeItem(ED_KEY)}catch(x){}}
function edGemerkt(){
  try{
    const o=JSON.parse(localStorage.getItem(ED_KEY)||'null'),s=(v,n)=>typeof v==='string'?v.slice(0,n):'';
    if(!o||!Array.isArray(o.days))return null;
    const days=o.days.filter(d=>d&&Array.isArray(d.ex)).slice(0,ED_MAX).map((d,k)=>({t:s(d.t,120)||'Tag '+(k+1),ex:d.ex.filter(r=>Array.isArray(r)&&ex(r[0])).map(r=>[r[0],setN(r[1]),s(r[2],40)])}));
    if(!days.some(d=>d.ex.length))return null;
    return {isNew:1,id:'c'+Date.now(),n:s(o.n,160),goal:s(o.goal,60),lv:[1,2,3].includes(+o.lv)?+o.lv:1,days};
  }catch(x){return null}
}
function edNeu(){
  edStart();sub=null;wz=null;cat=false;nwPlanDet=null;
  const alt=edGemerkt();
  if(alt){D=alt;D0='';toast('Dein angefangener Plan ist wieder da');return}
  ed.start=true;D={isNew:1,id:'c'+Date.now(),n:'',goal:'',lv:1,days:[1,2,3].map(k=>({t:'Tag '+k,ex:[]}))};D0=JSON.stringify(D);
  window.scrollTo(0,0);
}
// Vorgabe für Sätze und Wiederholungen: so, wie die Übung in den fertigen Plänen vorkommt
function edVorgabe(id){
  for(const p of P)for(const d of p.days)for(const r of d.ex)if(r[0]===id)return [id,setN(r[1]),String(r[2])];
  const e=ex(id);return [id,3,e.g==='Dehnen'?'30 Sek.':e.g==='Ausdauer'?'10 Min.':'10'];
}
const edTagName=()=>{let n=D.days.length+1;while(D.days.some(d=>d.t.trim()==='Tag '+n))n++;return 'Tag '+n};
function edEingabe(f,v,i,j){
  if(f==='n'||f==='goal')D[f]=v;else if(f==='lv')D.lv=+v;
  else if(f==='t'){if(D.days[i])D.days[i].t=v}
  else if(f==='x2'){const r=D.days[i]&&D.days[i].ex[j];if(r)r[2]=v}
  edMerken();
}
function vEdit(){
  if(ed.start)return vEdStart();
  if(ed.wahl)return vEdWahl();
  ed.tag=Math.max(0,Math.min(D.days.length-1,ed.tag));
  const k=ed.tag,d=D.days[k],saetze=d.ex.reduce((s,r)=>s+(+r[1]||0),0);
  return `<h1 class="t-h1">${D.isNew?'Neuer Plan':'Plan bearbeiten'}</h1>
  <label class="ed-l">Name des Plans<input data-f="n" value="${X(D.n)}" maxlength="160" placeholder="Mein Plan"></label>
  <div class="ux-g ed-tage" role="group" aria-label="Trainingstage">${D.days.map((x,n)=>`<button type="button" class="${n===k?'on':''}" aria-pressed="${n===k}" data-a="ed" data-i="tag" data-j="${n}">${X(x.t||'Tag '+(n+1))} <small>${x.ex.length}</small></button>`).join('')}${D.days.length<ED_MAX?'<button type="button" data-a="ed" data-i="tagNeu">+ Tag</button>':''}</div>
  <div class="c">
    <label class="ed-l" style="margin-top:0">Name des Tages<input data-f="t" data-i="${k}" value="${X(d.t)}" maxlength="120" placeholder="z. B. Oberkörper"></label>
    ${d.ex.length?`<p class="m" style="margin:8px 0 0">${d.ex.length} ${d.ex.length===1?'Übung':'Übungen'}, ${saetze} ${saetze===1?'Satz':'Sätze'}</p>`:'<p class="m" style="margin:12px 0 0">Noch keine Übungen. Tippe auf „Übungen hinzufügen“.</p>'}
    ${d.ex.map((r,j)=>edZeile(r,k,j,d.ex.length)).join('')}
    <button type="button" class="b p ed-voll" data-a="ed" data-i="wahl">+ Übungen hinzufügen</button>
    <div class="r">${D.days.length<ED_MAX&&d.ex.length?'<button type="button" class="b s" data-a="ed" data-i="tagKopie">Tag kopieren</button>':''}${D.days.length>1?'<button type="button" class="b s" data-a="ed" data-i="tagWeg">Tag löschen</button>':''}</div>
  </div>
  <details class="c ed-mehr"><summary>Weitere Angaben (freiwillig)</summary>
    <label class="ed-l">Level<select data-f="lv">${[1,2,3].map(i=>`<option value="${i}" ${D.lv==i?'selected':''}>${LV[i]}</option>`).join('')}</select></label>
    <label class="ed-l">Ziel<input data-f="goal" value="${X(NW_GOALS[D.goal]?NW_GOALS[D.goal].short:D.goal)}" maxlength="60" placeholder="z. B. Muskelaufbau"></label></details>
  <div class="ed-fuss"><button type="button" class="b" data-a="back">Abbrechen</button><button type="button" class="b p" data-a="sv">Plan speichern</button></div>`;
}
// Eigene Wiederholungszahl je Satz, gespeichert als „12/10/8“. Kürzere Listen füllt der letzte Wert auf
function edJe(r){const t=repTargets(r[2]);return t&&Array.from({length:setN(r[1])},(_,k)=>t[Math.min(k,t.length-1)])}
function edZeile(r,i,j,n){
  const e=ex(r[0]),zeit=isTimeT(r[2]),je=edJe(r),kn=(c,t,l,aus)=>`<button type="button" class="b s" data-a="ed" data-i="${c}" data-j="${j}" aria-label="${X(l+': '+e.n)}" ${aus?'disabled':''}>${t}</button>`;
  return `<div class="ed-u">
    <div class="ed-k">${uxBild(e.id)}<b>${X(e.n)}<small>${X([MN[e.p[0]],e.eq].filter(Boolean).join(' · '))}</small></b></div>
    <div class="ed-w"><div><span>Sätze</span><div class="ed-z">${kn('minus','−','Ein Satz weniger',+r[1]<=1)}<output>${X(r[1])}</output>${kn('plus','+','Ein Satz mehr',+r[1]>=20)}</div></div>
    ${je?'':`<label><span>${zeit?'Dauer':'Wiederholungen'}</span><input data-f="x2" data-i="${i}" data-j="${j}" value="${X(r[2])}" maxlength="40" placeholder="8-12" autocomplete="off"></label>`}</div>
    ${je?`<div class="ed-je"><span>Wiederholungen je Satz</span><div>${je.map((w,s)=>`<label>${s+1}.<input type="number" inputmode="numeric" min="1" max="100" data-f="edje" data-j="${j}" data-s="${s}" value="${w}" aria-label="${X(e.n)}: Wiederholungen in Satz ${s+1}"></label>`).join('')}</div></div>`:''}
    ${!zeit&&(je||+r[1]>1)?`<button type="button" class="ed-um" data-a="ed" data-i="je" data-j="${j}">${je?'Für alle Sätze gleich':'Je Satz unterschiedlich'}</button>`:''}
    <div class="ed-b">${kn('hoch','↑','Nach oben',j===0)}${kn('runter','↓','Nach unten',j===n-1)}${kn('tausch','Tauschen','Übung tauschen')}${kn('weg','Entfernen','Übung entfernen')}</div>
  </div>`;
}
function vEdStart(){
  const n=D.days.length;
  return `<h1 class="t-h1">Eigenen Plan erstellen</h1>
  <div class="c">
    <label class="ed-l" style="margin-top:0">Wie soll dein Plan heißen?<input data-f="n" value="${X(D.n)}" maxlength="160" placeholder="Mein Plan"></label>
    <p class="ed-l" id="edTageL">Wie viele Trainingstage pro Woche?</p>
    <div class="ed-zahl" role="group" aria-labelledby="edTageL">${[1,2,3,4,5,6,7].map(k=>`<button type="button" class="${k===n?'on':''}" aria-pressed="${k===n}" data-a="ed" data-i="tage" data-j="${k}">${k}</button>`).join('')}</div>
    <p class="m" style="margin:12px 0 0">Danach legst du für jeden Tag die Übungen, Sätze und Wiederholungen fest. Die Zahl der Tage kannst du später ändern.</p>
  </div>
  <div class="ed-fuss"><button type="button" class="b" data-a="back">Abbrechen</button><button type="button" class="b p" data-a="ed" data-i="los">Weiter</button></div>`;
}
function edListe(){
  const q=uxNorm(ed.q).split(' ').filter(Boolean),drin=new Set(D.days[ed.tag].ex.map(r=>r[0]));
  const l=E.filter(e=>(!ed.g||(ed.g==='fav'?S.favE.includes(e.id):e.g===ed.g))&&q.every(w=>uxText(e).includes(w))).sort((a,b)=>UX_G.indexOf(a.g)-UX_G.indexOf(b.g)||a.n.localeCompare(b.n,'de'));
  if(!l.length)return `<p class="fd-note">${ed.g==='fav'&&!S.favE.length?'Du hast noch keine Favoriten.':'Keine Übung gefunden. Prüfe die Schreibweise oder wähle „Alle“.'}</p>`;
  return `<div class="t-list">${l.map(e=>{const an=ed.tausch<0&&drin.has(e.id);return `<button type="button" class="t-row ux-r ed-r${an?' an':''}" data-a="ed" data-i="nimm:${e.id}" aria-pressed="${an}">${uxBild(e.id)}<span class="fd-n">${X(e.n)}<small>${X([MN[e.p[0]],e.eq].filter(Boolean).join(' · '))}</small></span><span class="ed-h" aria-hidden="true"></span></button>`}).join('')}</div>`;
}
const edFertig=()=>{const n=D.days[ed.tag].ex.length;return ed.tausch>=0?'Abbrechen':`Fertig (${n} ${n===1?'Übung':'Übungen'})`};
function vEdWahl(){
  const t=ed.tausch>=0&&D.days[ed.tag].ex[ed.tausch];
  return `<h1 class="t-h1">${t?'Übung tauschen':'Übungen wählen'}</h1><p class="m" style="margin:-4px 0 10px">${X(D.days[ed.tag].t)}${t?': statt '+X(ex(t[0]).n):'. Tippe alle an, die du machen willst.'}</p>
  <input type="search" id="edSuche" class="ed-s" value="${X(ed.q)}" placeholder="Übung, Muskel oder Gerät" aria-label="Übung suchen" autocomplete="off" enterkeyhint="search">
  <div class="ux-g" role="group" aria-label="Körperbereich">${[['','Alle'],['fav','Favoriten'],...UX_G.map(g=>[g,g])].map(([k,n])=>`<button type="button" class="${ed.g===k?'on':''}" aria-pressed="${ed.g===k}" data-a="ed" data-i="gruppe:${k}">${n}</button>`).join('')}</div>
  <div id="edRes">${edListe()}</div>
  <div class="ed-fuss"><button type="button" class="b p" id="edFertig" data-a="ed" data-i="fertig">${edFertig()}</button></div>`;
}
let edY=0;
function edWahlAuf(tausch){edY=window.scrollY;Object.assign(ed,{wahl:true,tausch,q:'',g:''});render();window.scrollTo(0,0)}
function edWahlZu(){Object.assign(ed,{wahl:false,tausch:-1});render();window.scrollTo(0,edY)}
document.addEventListener('input',e=>{
  if(!D)return;const t=e.target,f=t.dataset.f;
  if(t.id==='edSuche'){ed.q=t.value;const r=document.getElementById('edRes');if(r)r.innerHTML=edListe()}
  else if(f==='edje'){
    const r=D.days[ed.tag].ex[+t.dataset.j],je=r&&edJe(r),w=Math.round(+t.value);
    if(je&&w>=1&&w<=100){je[+t.dataset.s]=w;r[2]=je.join('/');edMerken()}
  }
  else if(['n','goal','t','x2'].includes(f)){
    edEingabe(f,t.value,t.dataset.i,t.dataset.j);
    if(f==='t'){const b=document.querySelector('.ed-tage .on');if(b&&b.firstChild)b.firstChild.nodeValue=(t.value||'Tag '+(+t.dataset.i+1))+' '}
  }
});
function edAktion(c,j){
  if(!D)return;
  const d=D.days[ed.tag],L=d&&d.ex,r=L&&L[+j],neu=()=>{edMerken();render()};
  if(c==='tage'){const n=Math.max(1,Math.min(ED_MAX,+j||1));D.days=Array.from({length:n},(_,k)=>D.days[k]||{t:'Tag '+(k+1),ex:[]});neu()}
  else if(c==='los'){if(!D.n.trim())D.n=uniqName('Mein Plan');ed.start=false;ed.tag=0;neu();window.scrollTo(0,0)}
  else if(c==='tag'){ed.tag=+j;render()}
  else if(c==='tagNeu'){D.days.push({t:edTagName(),ex:[]});ed.tag=D.days.length-1;neu()}
  else if(c==='tagKopie'){const k={...JSON.parse(JSON.stringify(d)),t:edTagName()};D.days.push(k);ed.tag=D.days.length-1;neu();toast('Kopiert als '+k.t)}
  else if(c==='tagWeg'){
    const weg=()=>{D.days.splice(ed.tag,1);ed.tag=Math.max(0,ed.tag-1);neu()};
    if(!L.length){weg();return}
    openDlg({title:'Tag löschen?',text:`„${d.t}“ mit ${L.length===1?'einer Übung':L.length+' Übungen'} wird aus dem Plan entfernt.`,okLabel:'Löschen',danger:true,onOk:weg});
  }
  else if(c==='wahl')edWahlAuf(-1);
  else if(c==='fertig')edWahlZu();
  else if(c==='gruppe'){ed.g=j||'';render();const x=document.querySelector('.ux-g .on');if(x)x.scrollIntoView({block:'nearest',inline:'center'})}
  else if(c==='nimm'){
    if(!ex(j))return;
    if(ed.tausch>=0){const a=L[ed.tausch];if(a){a[0]=j;if(a[3])a[3]='';if(isTimeT(a[2])!==isTimeT(edVorgabe(j)[2]))a[2]=edVorgabe(j)[2]}edMerken();edWahlZu();return}
    const k=L.findIndex(x=>x[0]===j);
    if(k<0)L.push(edVorgabe(j));else{L.splice(k,1);fixPairs(d)}
    edMerken();
    const b=document.querySelector(`.ed-r[data-i="nimm:${j}"]`),f=document.getElementById('edFertig');
    if(b){b.classList.toggle('an',k<0);b.setAttribute('aria-pressed',k<0)}if(f)f.textContent=edFertig();
  }
  else if(!r)return;
  else if(c==='minus'||c==='plus'){const je=edJe(r);r[1]=Math.max(1,Math.min(20,(+r[1]||1)+(c==='plus'?1:-1)));if(je)r[2]=r[1]>1?edJe(r).join('/'):String(je[0]);neu()}
  else if(c==='je'){
    const je=edJe(r);
    if(je){const a=Math.min(...je),b=Math.max(...je);r[2]=a===b?String(a):a+'-'+b}
    else{const z=String(r[2]).match(/\d+/g)||['10'];r[2]=Array(setN(r[1])).fill(Math.max(1,Math.min(100,Math.max(...z.map(Number))))).join('/')}
    neu();
  }
  else if(c==='hoch'||c==='runter'){const z=+j+(c==='hoch'?-1:1);if(z<0||z>=L.length)return;[L[+j],L[z]]=[L[z],L[+j]];fixPairs(d);neu()}
  else if(c==='tausch')edWahlAuf(+j);
  else if(c==='weg'){L.splice(+j,1);fixPairs(d);neu()}
}
function edSpeichern(){
  if(!D)return;
  if(!D.n.trim()){toast('Bitte gib dem Plan einen Namen');return}
  if(!D.days.some(d=>d.ex.length)){toast('Füge zuerst mindestens eine Übung hinzu');return}
  const zu=D.days.findIndex(d=>d.ex.some(r=>!String(r[2]).trim()));
  if(zu>=0){ed.tag=zu;render();toast(`Bitte Wiederholungen eintragen (${D.days[zu].t}: ${ex(D.days[zu].ex.find(r=>!String(r[2]).trim())[0]).n})`);return}
  const leer=D.days.filter(d=>!d.ex.length).map(d=>d.t);
  if(leer.length){openDlg({title:'Leere Tage weglassen?',text:`Noch ohne Übungen: ${leer.join(', ')}. Gespeichert werden nur Tage mit Übungen.`,okLabel:'So speichern',cancelLabel:'Weiter bearbeiten',onOk:edSichern});return}
  edSichern();
}
function edSichern(){
  const neu=!!D.isNew;D.n=D.n.trim();
  D.days=D.days.filter(d=>d.ex.length);
  D.days.forEach((d,k)=>{d.t=d.t.trim()||'Tag '+(k+1);d.ex.forEach(r=>{r[1]=setN(r[1]);r[2]=String(r[2]).trim()})});
  const plan=D,k=S.cus.findIndex(p=>p.id===plan.id);delete plan.isNew;
  k<0?S.cus.push(plan):S.cus[k]=plan;
  save();edVergessen();D=null;edStart();
  if(appMode==='nwos'){mainTab='plan';planSub='plans';nwPlanTab='all';nwPlanDet=null}
  render();window.scrollTo(0,0);toast('Plan gespeichert');
  if(neu&&appMode==='nwos'&&S.nw.activePlanId!==plan.id)openDlg({title:'Plan gleich benutzen?',text:`Dann schlägt dir „Heute“ ab jetzt die Trainings aus „${plan.n}“ vor.`,okLabel:'Ja, benutzen',cancelLabel:'Später',onOk:()=>act('nwSetActive',plan.id)});
}
