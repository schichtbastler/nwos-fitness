import {test,expect,starten,zuBreit} from './hilfen.mjs';
for(const modus of ['nwos','classic'])test(`Übungsübersicht zeigt und öffnet jede Übung (${modus})`,async({page})=>{
  await page.setViewportSize({width:360,height:740});
  await starten(page);
  await page.evaluate(m=>{act('mode',m);act('navTab','today')},modus);
  await page.locator('main [data-a=exAll]').click();
  const zahl=await page.evaluate(()=>E.length);
  await expect(page.locator('.ux-r')).toHaveCount(zahl);
  expect(await page.evaluate(()=>[...document.querySelectorAll('.ux-r')].filter(r=>!r.querySelector('.ux-b svg')||/NaN|undefined/.test(r.innerHTML)).map(r=>r.dataset.i))).toEqual([]);
  expect(await page.evaluate(()=>E.filter(e=>!UX_G.includes(e.g)).map(e=>e.id))).toEqual([]);
  expect(await zuBreit(page)).toBeLessThanOrEqual(0);
  // jede Detailseite lässt sich öffnen und hat eine Beschreibung
  expect(await page.evaluate(()=>{const f=[];for(const e of E){const h=vExDet(e.id);if(!h.includes('Übungsausführung')||/undefined|NaN/.test(h.replace(/<svg[\s\S]*?<\/svg>/g,'')))f.push(e.id)}return f})).toEqual([]);
});
test('Suchen, Gruppe wählen, blättern und an dieselbe Stelle zurück',async({page})=>{
  await starten(page);
  await page.evaluate(()=>act('exAll'));
  const feld=page.locator('[data-f=nwx_q]');
  await feld.pressSequentially('kurzhantel bizeps');
  await expect(feld).toBeFocused();
  expect(await page.locator('.ux-r').count()).toBeGreaterThan(1);
  await feld.fill('gesaess');expect(await page.locator('.ux-r').count()).toBeGreaterThan(5);
  await feld.fill('xyzxyz');await expect(page.locator('#uxRes')).toContainText('Keine Übung gefunden');
  await page.locator('#uxRes [data-a=fltReset]').click();
  await page.locator('#uxChips [data-i=Beine]').click();
  const n=await page.locator('.ux-r').count();expect(n).toBe(await page.evaluate(()=>E.filter(e=>e.g==='Beine').length));
  const ziel=page.locator('.ux-r').nth(40);await ziel.scrollIntoViewIfNeeded();const id=await ziel.getAttribute('data-i');await ziel.click();
  await expect(page.locator('.ux-n')).toContainText(`41 von ${n}`);
  expect(await page.evaluate(()=>scrollY)).toBe(0);
  await page.locator('[data-a=uxNav]').last().click();
  await expect(page.locator('.ux-n')).toContainText(`42 von ${n}`);
  await page.goBack();
  const naechste=page.locator('.ux-r').nth(41);
  await expect(naechste).toBeInViewport();await expect(page.locator(`.ux-r[data-i="${id}"]`)).toBeVisible();
  await page.goBack();await expect(page.locator('main .t-h1')).toHaveText('Heute');
});
test('Favorit und Gerätefilter',async({page})=>{
  await starten(page);
  await page.evaluate(()=>{act('exAll');act('exo','bank')});
  await page.locator('[data-a=favE]').click();await page.locator('main [data-a=back]').click();
  await page.locator('#uxChips [data-i=fav]').click();await expect(page.locator('.ux-r')).toHaveCount(1);
  await page.locator('#uxChips [data-i=""]').click();
  await page.locator('[data-a=fltTog]').click();await page.locator('[data-f=nwx_eq]').selectOption({index:3});
  const n=await page.locator('.ux-r').count();expect(n).toBeGreaterThan(0);expect(n).toBeLessThan(341);
  expect(await zuBreit(page)).toBeLessThanOrEqual(0);
});
