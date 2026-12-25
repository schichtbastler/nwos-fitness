import {test,expect,starten,zuBreit} from './hilfen.mjs';
import {readFileSync} from 'node:fs';
import {einlesen,wert} from '../werkzeuge/lebensmittel.mjs';
// Die Nachbau-Datei hat denselben Aufbau wie die echte BLS-Datei, aber erfundene Werte
const db=einlesen(readFileSync(new URL('./daten/bls-nachbau.xlsx',import.meta.url)));

async function oeffnen(page){
  await page.route('**/lebensmittel.json',r=>r.fulfill({json:db}));
  await starten(page);
  await page.evaluate(()=>{S.nw.healthConsent=true;Object.assign(S.nutr,{sex:'m',age:30,h:180,kg:80});save();render()});
  await page.locator('[data-a=fd][data-i=open]').click();
}
const eintragen=async(page,m,wort,treffer,menge)=>{
  await page.locator(`[data-i="add:${m}"]`).click();
  await page.locator('[data-fd=q]').fill(wort);
  await page.locator('#fdRes .t-row',{hasText:treffer}).click();
  await page.locator('[data-fd=g]').fill(menge);
  await page.locator('[data-i=save]').click();
};
const log=page=>page.evaluate(()=>JSON.parse(JSON.stringify(S.food.log)));

test('BLS-Datei wird richtig eingelesen',()=>{
  expect(db.d).toEqual([
    ['T100000','Testhafer, ganzes Korn & Schale, roh',358,13.3,55.5,7,10.1,0,.01],
    ['T200000','Testmilch 3,5 % Fett',65,3.4,4.7,3.5,0,4.7,.11],
    ['T300000','Hähnchenbrustfilet Test, gebraten',150,30,0,3,0,0,null],
    ['T500000','Testapfel, roh',52,.3,11.4,.2,2,10.3,0]]);
  expect(wert('-',1)).toBeNull();expect(wert('',1)).toBeNull();expect(wert('TR',1)).toBe(0);expect(wert('<LOD',1)).toBe(0);expect(wert('<LOD or <LOQ',1)).toBe(0);expect(db.aus).toBe(1);
});

test('Suchen, eintragen, ändern, löschen',async({page})=>{
  await oeffnen(page);
  await eintragen(page,0,'haehnchen','Hähnchenbrustfilet','62,5');
  let l=await log(page);
  expect(l).toHaveLength(1);expect(l[0].g).toBe(62.5);expect(l[0].v[0]).toBe(93.8);expect(l[0].v[1]).toBe(18.75);expect(l[0].v[6]).toBeNull();
  await eintragen(page,1,'testm','Testmilch','200');
  await expect(page.locator('.fd-big')).toContainText('224');
  await page.locator('[data-i^="edit:"]').first().click();
  await page.locator('[data-fd=g]').fill('125');await page.locator('[data-i=save]').click();
  l=await log(page);expect(l[0].v[0]).toBeCloseTo(187.6,0);expect(l).toHaveLength(2);
  await page.locator('[data-i^="edit:"]').first().click();await page.locator('[data-i=del]').click();
  expect(await log(page)).toHaveLength(1);
  await page.locator('[data-a=toastUndo]').click();
  expect(await log(page)).toHaveLength(2);
  await page.reload();expect(await log(page)).toHaveLength(2);
  await expect(page.locator('.t-row[data-i=open]')).toContainText('von');
});

test('Ungültige Mengen werden abgelehnt, zuletzt Gegessenes erscheint',async({page})=>{
  await oeffnen(page);
  await page.locator('[data-i="add:3"]').click();await page.locator('[data-fd=q]').fill('apfel');await page.locator('#fdRes .t-row').first().click();
  for(const x of ['0','abc','-5','9999']){await page.locator('[data-fd=g]').fill(x);await page.locator('[data-i=save]').click()}
  expect(await log(page)).toHaveLength(0);
  await page.locator('[data-fd=g]').fill('150');await page.locator('[data-i=fav]').click();
  await expect(page.locator('[data-fd=g]')).toHaveValue('150');
  await page.locator('[data-i=save]').click();
  await page.locator('[data-i="add:3"]').click();
  await expect(page.locator('#fdRes')).toContainText('Favoriten');await expect(page.locator('#fdRes')).toContainText('Testapfel');
});

test('Eigenes Lebensmittel mit Prüfung',async({page})=>{
  await oeffnen(page);
  await page.locator('[data-i="add:0"]').click();await page.locator('[data-fd=q]').fill('Mein Riegel <b>');
  await page.locator('[data-i="own:new"]').click();
  await expect(page.locator('[data-fd=n]')).toHaveValue('Mein Riegel <b>');
  const f=(k,v)=>page.locator(`[data-fd=f${k}]`).fill(v),ok=()=>page.locator('[data-i=ownsave]').click();
  await ok();await expect(page.locator('#fdErr')).toContainText('gebraucht');
  await f(0,'400');await f(1,'60');await f(2,'60');await f(3,'10');await ok();await expect(page.locator('#fdErr')).toContainText('100 g');
  await f(1,'30,5');await f(2,'40');await f(3,'12');await f(7,'45');await ok();
  await expect(page.locator('[data-fd=g]')).toHaveValue('45');
  await page.locator('[data-i=save]').click();
  const l=await log(page);expect(l[0].v[0]).toBe(180);expect(l[0].v[1]).toBeCloseTo(13.7,1);expect(l[0].v[4]).toBeNull();
  await expect(page.locator('main')).toContainText('Mein Riegel <b>');
});

test('Eigenes Gericht: anlegen, portionsweise eintragen, unabhängig von späteren Änderungen',async({page})=>{
  await oeffnen(page);
  await page.locator('[data-i=mine]').click();await page.locator('[data-i="dish:new"]').click();
  await page.locator('[data-fd=n]').fill('Test-Porridge');await page.locator('[data-fd=por]').fill('2');
  for(const [w,g] of [['hafer','100'],['milch','400']]){
    await page.locator('[data-i=zadd]').click();await page.locator('[data-fd=q]').fill(w);await page.locator('#fdRes .t-row').first().click();
    await page.locator('[data-fd=g]').fill(g);await page.locator('[data-i=save]').click();
  }
  await expect(page.locator('[data-fd=n]')).toHaveValue('Test-Porridge');
  await expect(page.locator('#fdDishOut')).toContainText('309 kcal pro Portion');
  await page.locator('[data-i=dishsave]').click();await page.locator('[data-i=back]').click();
  await eintragen(page,0,'porridge','Test-Porridge','1,5');
  let l=await log(page);expect(l[0]).toMatchObject({g:1.5,po:1});expect(l[0].v[0]).toBe(463.5);
  await page.evaluate(()=>{S.food.dish=[];save();render()});
  await page.locator('[data-i^="edit:"]').click();await expect(page.locator('#fdOut')).toContainText('464 kcal');
  await page.locator('[data-i=save]').click();l=await log(page);expect(l[0].v[0]).toBe(463.5);
});

test('Wie gestern, Mahlzeit als Gericht, Woche und Zurück-Geste',async({page})=>{
  await oeffnen(page);
  await page.evaluate(()=>{const g=fdShift(today(),-1);S.food.log=[{id:'t1',d:g,m:0,f:'T500000',n:'Testapfel, roh',g:100,v:[52,.3,11.4,.2,2,10.3,0]},{id:'t2',d:g,m:0,f:'T200000',n:'Testmilch',g:200,v:[130,6.8,9.4,7,0,9.4,.2]}];save();render()});
  await page.locator('[data-i="copy:0"]').click();
  const l=await log(page);expect(l).toHaveLength(4);expect(new Set(l.map(x=>x.id)).size).toBe(4);
  await page.locator('[data-i="meal2dish:0"]').click();await expect(page.locator('#fdDishOut')).toContainText('182 kcal');
  await page.goBack();await expect(page.locator('.fd-big')).toBeVisible();
  await page.locator('[data-i=week]').click();
  await expect(page.locator('main')).toContainText('Wochenübersicht');
  expect(await page.evaluate(()=>fdWeekData(0).concat(fdWeekData(-1)).filter(x=>x.s).length)).toBe(2);
  await page.goBack();await page.goBack();await expect(page.locator('.t-hero .t-go')).toBeVisible();
});

test('Ohne Einwilligung wird nichts gespeichert, Widerruf löscht',async({page})=>{
  await oeffnen(page);
  await page.evaluate(()=>{S.nw.healthConsent=false;save()});
  await eintragen(page,0,'apfel','Testapfel','100');
  expect(await log(page)).toHaveLength(0);
  await page.locator('[data-a=dlgOk]').click();
  expect(await log(page)).toHaveLength(1);
  await page.evaluate(()=>{act('navTab','more');moreSub='settings';render()});
  await page.locator('[data-f=nw_consent]').first().click();await page.locator('[data-a=dlgOk]').click();
  expect(await log(page)).toHaveLength(0);
});

test('Sicherung enthält das Tagebuch, alte Einträge werden zu Tagessummen',async({page})=>{
  await oeffnen(page);
  const r=await page.evaluate(()=>{
    const alt=fdShift(today(),-500);
    S.food.log=[{id:'t1',d:alt,m:0,f:'T1',n:'A',g:100,v:[100,1,2,3,4,5,6]},{id:'t2',d:alt,m:1,f:'T1',n:'A',g:100,v:[50,1,2,3,null,5,6]},{id:'t3',d:today(),m:1,f:'T1',n:'B',g:1,v:[1,1,1,1,1,1,1]}];
    S.food.own=[{id:'e1',n:'Eigen',v:[100,1,2,3,null,null,null],po:30}];S.food.dish=[{id:'g1',n:'Gericht',por:2,it:[{f:'e1',n:'Eigen',g:50,v:[50,.5,1,1.5,null,null,null]}]}];S.food.fav=['e1'];
    fdCompact();const vor=JSON.stringify(S.food);
    return {gleich:JSON.stringify(clean(JSON.parse(JSON.stringify(S))).food)===vor,hist:S.food.hist[alt],n:S.food.log.length,
      kaputt:JSON.stringify(cleanFood({log:[{id:'x"><',d:'2026-01-01',f:'a',g:1},{id:'a',d:'nix',f:'a',g:1},null],own:'x',dish:[{id:'g1',n:'x',it:[]}],hist:{a:1}}))};
  });
  expect(r.gleich).toBe(true);expect(r.hist).toEqual([150,2,4,6,4]);expect(r.n).toBe(1);
  expect(r.kaputt).toBe('{"log":[],"own":[],"dish":[],"fav":[],"hist":{}}');
});

for(const [b,modus] of [[320,'nwos'],[390,'classic']])test(`Alle Ansichten passen auf ${b} Pixel (${modus})`,async({page})=>{
  await page.setViewportSize({width:b,height:700});await oeffnen(page);
  await page.evaluate(m=>{act('mode',m);act('fd','open');S.food.log=[0,1,2,3,4].flatMap(n=>[0,1,2].map(m=>({id:'t'+n+m,d:fdShift(today(),-n),m,f:'T100000',n:'Donaudampfschifffahrtsgesellschaftsfrühstück, ungewöhnlich lange Bezeichnung',g:1234.5,v:[1234,100,200,60,20,30,5]})));save();render()},modus);
  const ok=async w=>{expect(await zuBreit(page),w).toBeLessThanOrEqual(0);expect(await page.locator('main').innerText()).not.toMatch(/undefined|NaN|null/)};
  await ok('Tag');
  for(const c of ['week','mine','add:0','own:new','dish:new']){await page.evaluate(c=>act('fd',c),c);await ok(c);await page.evaluate(()=>act('fd','back'))}
  await page.evaluate(()=>act('fd','meal2dish:0'));await ok('Gericht');
  await page.evaluate(()=>{act('fd','open');act('fd','edit:t00')});await ok('Menge');
});
