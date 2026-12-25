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
