import {test,expect,starten,beispieldaten} from './hilfen.mjs';
import {readFileSync} from 'node:fs';
const alt=JSON.parse(readFileSync(new URL('./daten/speicher-v30.json',import.meta.url),'utf8'));

test('Daten aus Version 30 bleiben erhalten',async({page})=>{
  await page.addInitScript(a=>{if(!sessionStorage.getItem('da')){sessionStorage.setItem('da','1');for(const k in a)localStorage.setItem(k,a[k])}},alt);
  await page.goto('/');
  const neu=await page.evaluate(()=>JSON.parse(JSON.stringify({log:S.log,body:S.body,cus:S.cus,exp:S.nw.exp,goal:S.nw.goal,lauf:S2&&S2.ex.map(e=>e.id)})));
  const vor=JSON.parse(alt.fp2),lauf=JSON.parse(alt.fp2_act).s;
  expect(vor.log.length).toBeGreaterThan(0);
  expect(neu.log).toEqual(vor.log);expect(neu.body).toEqual(vor.body);expect(neu.cus).toEqual(vor.cus);
  expect(neu.exp).toBe(vor.nw.exp);expect(neu.goal).toBe(vor.nw.goal);
  expect(neu.lauf).toEqual(lauf.ex.map(e=>e.id));
});

test('Backup sichern und wieder einspielen',async({page})=>{
  await starten(page);await beispieldaten(page);
  const warten=page.waitForEvent('download');
  await page.evaluate(()=>exp());
  const datei=await (await warten).path();
  const vorher=await page.evaluate(()=>JSON.parse(JSON.stringify(S.log)));
  await page.evaluate(()=>{S.log=[];save();act('navTab','more');moreSub='settings';render()});
  await page.locator('input[data-f=imp]').setInputFiles({name:'backup.json',mimeType:'application/json',buffer:readFileSync(datei)});
  const ok=page.locator('[data-a=dlgOk]');
  await ok.waitFor({state:'visible',timeout:3000}).then(()=>ok.click(),()=>{});
  await expect.poll(()=>page.evaluate(()=>S.log.length)).toBe(4);
  expect(await page.evaluate(()=>JSON.parse(JSON.stringify(S.log)))).toEqual(vorher);
});

test('Unlesbare Daten werden nicht überschrieben',async({page})=>{
  await page.addInitScript(()=>localStorage.setItem('fp2','{kaputt'));
  await page.goto('/');
  const alles=await page.evaluate(()=>Object.values(localStorage).join('\n'));
  expect(alles).toContain('{kaputt');
});
