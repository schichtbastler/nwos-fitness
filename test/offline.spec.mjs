import {test,expect} from './hilfen.mjs';
test.use({serviceWorkers:'allow'});
test('App startet ohne Internet',async({page,context})=>{
  await page.goto('/');
  await page.evaluate(()=>navigator.serviceWorker.ready);
  await page.reload();
  await expect.poll(()=>page.evaluate(()=>!!navigator.serviceWorker.controller)).toBe(true);
  await context.setOffline(true);
  await page.reload();
  expect(await page.evaluate(()=>typeof render)).toBe('function');
  expect(await page.evaluate(async()=>(await fetch('./three.min.js')).ok),'3D offline verfügbar').toBe(true);
  expect(await page.evaluate(async()=>(await fetch('./lebensmittel.json')).ok),'Lebensmittel offline verfügbar').toBe(true);
});

// Kleiner Server, der wie GitHub Pages 10 Minuten Zwischenspeichern erlaubt und auf Zuruf eine höhere Version ausliefert
async function updateServer(){
  const {createServer}=await import('node:http'),{readFile}=await import('node:fs/promises'),{extname}=await import('node:path');
  const version=JSON.parse(await readFile('package.json','utf8')).version,z={neu:''};
  const art={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.png':'image/png'};
  const s=createServer(async(q,a)=>{
    const weg=new URL(q.url,'http://x').pathname,datei=weg==='/'?'/index.html':weg;
    try{
      let inhalt=await readFile('dist'+datei);
      if(z.neu&&/index\.html|sw\.js/.test(datei))inhalt=inhalt.toString().replaceAll(version,z.neu);
      a.writeHead(200,{'Content-Type':art[extname(datei)],'Cache-Control':'max-age=600'});a.end(inhalt);
    }catch{a.writeHead(404);a.end()}
  });
  await new Promise(r=>s.listen(0,'127.0.0.1',r));
  return {z,url:`http://127.0.0.1:${s.address().port}/`,zu:()=>{s.closeAllConnections();s.close()}};
}
const laufendeVersion=page=>page.evaluate(()=>APP_VERSION);
async function start(page,url){
  await page.goto(url);await page.locator('[data-a=obSkip]').last().click();
  await expect.poll(()=>page.evaluate(()=>!!navigator.serviceWorker.controller)).toBe(true);
}
test('Neue Version wird gemeldet, stört kein Training und lädt ohne Datenverlust',async({page})=>{
  const sv=await updateServer();
  try{
    await start(page,sv.url);
    await page.evaluate(()=>{S.favE=['bank'];save();act('navTab','more');act('moreSub','settings')});
    await page.locator('#kiVermerk [data-a=updCheck]').click();
    await expect(page.locator('#toast')).toContainText('neueste Version');
    await expect(page.locator('.upd-ban')).toHaveCount(0);
    sv.z.neu='99.0.0';
    // Rückkehr aus dem Hintergrund reicht, ein Neustart ist nicht nötig
    await page.evaluate(()=>{act('navTab','today');updLetzt=0;document.dispatchEvent(new Event('visibilitychange'))});
    await expect(page.locator('.upd-ban')).toContainText('99.0.0',{timeout:20000});
    await page.evaluate(()=>document.querySelector('main [data-a=nwStartPlan]').click());
    await expect(page.locator('.upd-ban')).toHaveCount(0);
    await page.evaluate(()=>{S2=null;saveAct();render()});
    await page.locator('[data-a=updSpaeter]').click();await expect(page.locator('.upd-ban')).toHaveCount(0);
    await page.evaluate(()=>act('updCheck'));
    await page.locator('[data-a=updLaden]').click();
    await expect.poll(()=>laufendeVersion(page).catch(()=>'')).toBe('99.0.0');
    expect(await page.evaluate(()=>S.favE)).toEqual(['bank']);
    await page.waitForTimeout(500);await expect(page.locator('.upd-ban')).toHaveCount(0);
  }finally{sv.zu()}
});
test('Im Hintergrund aktualisiert sich die unbenutzte App selbst, im Training nicht',async({page})=>{
  const sv=await updateServer();
  try{
    await start(page,sv.url);const alt=await laufendeVersion(page);sv.z.neu='99.0.0';
    await page.evaluate(()=>updSuchen(true));
    const weglegen=()=>page.evaluate(()=>{Object.defineProperty(document,'visibilityState',{value:'hidden',configurable:true});document.dispatchEvent(new Event('visibilitychange'));delete document.visibilityState});
    await page.evaluate(()=>{act('nwStartPlan',nwGetActivePlan().id,0)});
    await weglegen();await page.waitForTimeout(700);expect(await laufendeVersion(page)).toBe(alt);
    await page.evaluate(()=>{S2=null;tmEnd=0;saveAct();act('navTab','today')});
    await weglegen().catch(()=>{});
    await expect.poll(()=>laufendeVersion(page).catch(()=>'')).toBe('99.0.0');
  }finally{sv.zu()}
});
