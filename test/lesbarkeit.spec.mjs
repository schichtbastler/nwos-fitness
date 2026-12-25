import {test,expect,starten,beispieldaten} from './hilfen.mjs';
// Misst auf allen Seiten, ob sich Schrift deutlich genug vom Hintergrund abhebt
const messen=page=>page.evaluate(()=>{
  const cv=document.createElement('canvas');cv.width=cv.height=1;const cx=cv.getContext('2d',{willReadFrequently:true});
  const rgba=c=>{cx.clearRect(0,0,1,1);cx.fillStyle=c;cx.fillRect(0,0,1,1);const d=cx.getImageData(0,0,1,1).data;return [d[0],d[1],d[2],d[3]/255]};
  const ueber=(o,u)=>[0,1,2].map(i=>o[i]*o[3]+u[i]*(1-o[3]));
  const hell=c=>{const [r,g,b]=c.map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};
  const schlecht=new Set(),offen=[...document.querySelectorAll('.dlg-ov.open,.gl-ov.open,.ob-ov.open,.grip-ov.open')].pop();
  const wurzeln=offen?[offen]:[...document.querySelectorAll('header,main,nav,#tm')];
  for(const w of wurzeln)for(const e of w.querySelectorAll('*')){
    if(e.closest('svg,canvas,option')||!e.getClientRects().length)continue;
    const text=[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.data.trim()).join(' ').trim();
    if(!text||!/[\p{L}\p{N}]/u.test(text))continue;
    const st=getComputedStyle(e);if(st.visibility==='hidden')continue;
    const kette=[];let bild=false;for(let x=e;x;x=x.parentElement){const s=getComputedStyle(x);if(s.backgroundImage!=='none')bild=true;const c=rgba(s.backgroundColor);kette.push(c);if(c[3]>=.99)break}
    if(bild)continue;
    let bg=[255,255,255];for(const c of kette.reverse())bg=ueber(c,bg);
    let op=1;for(let x=e;x;x=x.parentElement)op*=+getComputedStyle(x).opacity;
    const f=rgba(st.color);f[3]*=op;const a=hell(ueber(f,bg)),b=hell(bg),k=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
    const gesperrt=e.closest(':disabled');
    if(k<(gesperrt?2:4))schlecht.add(`${k.toFixed(1)} „${text.slice(0,40)}“ .${e.className||e.tagName}`);
  }
  return [...schlecht];
});
for(const thema of ['light','dark'])test(`Schrift ist gut lesbar (${thema==='light'?'hell':'dunkel'})`,async({page})=>{
  await starten(page);await beispieldaten(page);
  await page.addStyleTag({content:'*{transition:none!important;animation:none!important}'});
  if(thema==='dark')await page.evaluate(()=>act('theme'));
  expect(await page.evaluate(()=>document.documentElement.dataset.theme||'light')).toBe(thema);
  const alle=[];const pruefe=async wo=>{for(const x of await messen(page))alle.push(wo+': '+x)};
  const tu=(f,a)=>page.evaluate(f,a);
  await pruefe('Heute');
  await tu(()=>{dashSub=true;Object.keys(dashOpen).forEach(k=>dashOpen[k]=true);render()});await pruefe('Planung');
  for(const m of ['steps','focus']){await tu(m=>{act('descMode',m);act('exo','revfly')},m);await pruefe('Übung '+m)}
  await tu(()=>{act('back');act('navTab','today')});
  await tu(()=>{dashSub=false;S.nw.healthConsent=true;Object.assign(S.nutr,{h:180,kg:80});S.food.log=[{id:'t1',d:today(),m:0,f:'e1',n:'Test',g:100,v:[300,20,30,10,3,2,1]},{id:'t2',d:fdShift(today(),-1),m:1,f:'e1',n:'Test',g:100,v:[300,20,30,10,3,2,1]}];S.food.own=[{id:'e1',n:'Test',v:[300,20,30,10,3,2,1]}];act('fd','open')});await pruefe('Ernährung');
  for(const c of ['add:0','edit:t1','own:new','dish:new','mine','week']){await tu(c=>act('fd',c),c);await page.waitForTimeout(80);await pruefe('Ernährung '+c);await tu(()=>act('fd','back'))}
  await tu(()=>{dashSub=false;act('navTab','plan')});await pruefe('Pläne');
  await tu(()=>act('navTab','prog'));await pruefe('Fortschritt');
  for(const m of ['settings','train','safety','nutr','gloss']){await tu(m=>{act('navTab','more');moreSub=m;render()},m);await pruefe('Mehr '+m)}
  await tu(()=>{moreSub='settings';render()});
  await page.locator('[data-a=appReset]').click();await pruefe('Zurücksetzen gesperrt');
  await page.locator('.dlg-chk input').check();await pruefe('Zurücksetzen frei');
  await tu(()=>closeDlg());
  await tu(()=>{act('navTab','more');act('obOpen')});await pruefe('Einleitung');
  await tu(()=>{obOpen=false;renderOnbModal();act('navTab','today');startNw(NW_PLANS[0],0,S.nw.goal)});await pruefe('Aufwärmen');
  await tu(()=>act('trWuGo'));await pruefe('Training');
  await page.locator('.tr-bar .t-go').click();await pruefe('Training mit Pause');
  await tu(()=>{trMore=true;trEdit=true;trMenu=true;render()});await pruefe('Training mit Zusatz');
  await tu(()=>{trMenu=trMore=trEdit=false;sessShowAll=true;render()});await pruefe('Alle Übungen');
  await tu(()=>{sessShowAll=false;trFin=true;render()});await pruefe('Abschluss');
  expect([...new Set(alle)]).toEqual([]);
});
