// Fehler melden oder Wunsch äußern. Die App verschickt nichts selbst:
// Sie öffnet nur das ausgefüllte Formular bei GitHub, abgesendet wird dort.
const MELD_URL='https://github.com/schichtbastler/nwos-fitness/issues/new',MELD_MAX=1500;
let meld={art:'fehler',text:'',ex:'',tech:true};
function meldGeraet(){
  const u=navigator.userAgent,sys=/iPhone|iPad/.test(u)?'iPhone oder iPad':/Android/.test(u)?'Android':/Windows/.test(u)?'Windows':/Mac OS X/.test(u)?'Mac':/Linux/.test(u)?'Linux':'unbekannt',
    b=u.match(/(SamsungBrowser|Firefox|FxiOS|EdgA?|OPR|CriOS|Chrome)\/(\d+)/)||u.match(/(Version)\/(\d+)/),
    n={SamsungBrowser:'Samsung Internet',FxiOS:'Firefox',Edg:'Edge',EdgA:'Edge',OPR:'Opera',CriOS:'Chrome',Version:'Safari'};
  return sys+(b?', '+(n[b[1]]||b[1])+' '+b[2]:'');
}
// Nur diese Angaben kommen mit. Trainings-, Körper- und Ernährungsdaten gehören nie hierher
function meldTechnik(){
  const app=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  return [['App-Version',APP_VERSION],['Gerät',meldGeraet()],['Geöffnet als',app?'installierte App':'Seite im Browser'],['Anzeige',`${innerWidth} × ${innerHeight}, ${document.documentElement.dataset.theme==='dark'?'dunkel':'hell'}`]];
}
function meldInhalt(){
  const e=meld.ex&&ex(meld.ex),art=meld.art==='wunsch'?'Wunsch':'Fehler',t=meld.text.trim(),kurz=t.split('\n')[0].slice(0,70);
  const zeilen=[t];
  if(e)zeilen.push('',`**Übung:** ${e.n}`);
  if(meld.tech)zeilen.push('','---',...meldTechnik().map(([k,v])=>`- ${k}: ${v}`));
  return {titel:`${art}: ${e?e.n+' – ':''}${kurz}`,text:zeilen.join('\n')};
}
function meldLink(){
  const {titel,text}=meldInhalt(),voll=`${MELD_URL}?title=${encodeURIComponent(titel)}&body=${encodeURIComponent(text)}`;
  return voll.length<7500?voll:`${MELD_URL}?title=${encodeURIComponent(titel)}`;
}
function meldOeffnen(id){
  if(id!==undefined&&(id||'')!==meld.ex){meld.ex=ex(id)?id:''}
  dlgState={meld:true};
  const host=document.getElementById('dlgModal');if(!host)return;
  const e=meld.ex&&ex(meld.ex),w=meld.art==='wunsch';
  host.innerHTML=`<div class="dlg-box meld" data-nolang="1" role="dialog" aria-label="Fehler melden oder Wunsch äußern"><h3>Fehler melden oder Wunsch äußern</h3>
    <div class="lang-seg" style="margin-top:10px">${[['fehler','Fehler'],['wunsch','Wunsch']].map(([k,n])=>`<button type="button" class="${meld.art===k?'on':''}" aria-pressed="${meld.art===k}" data-a="meldArt" data-i="${k}">${n}</button>`).join('')}</div>
    ${e?`<div class="meld-ex"><span>Übung: <b>${X(e.n)}</b></span><button type="button" class="b s" data-a="meldOhneEx">Entfernen</button></div>`:''}
    <label class="meld-l" for="meldText">${w?'Was wünschst du dir?':'Was ist passiert, und was hättest du erwartet?'}</label>
    <textarea id="meldText" rows="5" maxlength="${MELD_MAX}" placeholder="${w?'z. B. Ich möchte Übungen nach Gerät sortieren.':'z. B. Beim Seitheben sind die Schultern verschoben.'}">${X(meld.text)}</textarea>
    <label class="dlg-chk"><input type="checkbox" id="meldTech" ${meld.tech?'checked':''}><span>Diese Angaben mitschicken<small>${meldTechnik().map(([k,v])=>X(k+': '+v)).join('<br>')}</small></span></label>
    <p class="meld-h"><b>Öffentlich:</b> Jeder kann die Meldung auf GitHub lesen. Schreib nichts Persönliches hinein. Deine Trainings- und Ernährungsdaten sind nicht dabei.</p>
    <button type="button" class="b p meld-w" data-a="meldSenden">Weiter zu GitHub</button>
    <p class="meld-h">Dort tippst du auf „Absenden“ (Create oder Submit). Du brauchst ein GitHub-Konto. Bilder kannst du dort anhängen.</p>
    <div class="dlg-act"><button type="button" class="b s" data-a="dlgCancel">Schließen</button><button type="button" class="b s" data-a="meldKopie">Text kopieren</button></div></div>`;
  document.getElementById('meldText').addEventListener('input',x=>{meld.text=x.target.value.slice(0,MELD_MAX)});
  document.getElementById('meldTech').addEventListener('change',x=>{meld.tech=x.target.checked});
  host.classList.add('open');syncHist();
}
async function meldKopieren(){
  const {titel,text}=meldInhalt(),t=titel+'\n\n'+text;
  try{await navigator.clipboard.writeText(t);return true}catch(_){}
  const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();
  let ok=false;try{ok=document.execCommand('copy')}catch(_){}
  a.remove();return ok;
}
function meldPruefen(){
  if(meld.text.trim().length>=10)return true;
  toast('Beschreib es bitte kurz in einem Satz');const t=document.getElementById('meldText');if(t)t.focus();return false;
}
function meldSenden(){
  if(!meldPruefen())return;
  if(navigator.onLine===false){toast('Kein Internet. Dein Text bleibt stehen, bis du die App schließt');return}
  const link=meldLink();
  meldKopieren(); // Reserve, falls das Formular bei GitHub leer erscheint
  window.open(link,'_blank','noopener');
  toast('GitHub geöffnet. Der Text ist auch kopiert');
}
const meldKnopf=(id,t)=>`<button type="button" class="b s" data-a="meldAuf" data-i="${id||''}">${t}</button>`;
