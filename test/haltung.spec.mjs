import {test,expect,starten,zuBreit} from './hilfen.mjs';
test('Karte zur Haltung, Plan und Dehnzeiten',async({page})=>{
  await page.setViewportSize({width:320,height:700});
  await starten(page);
  await page.evaluate(()=>{act('navTab','more');act('moreSub','train')});
  await expect(page.locator('#haltungKarte li')).toHaveCount(4);
  expect(await zuBreit(page)).toBeLessThanOrEqual(0);
  await page.locator('#haltungKarte [data-a=open]').click();
  await expect(page.locator('main')).toContainText('belastbarer');
  for(const n of ['Seitlicher Unterarmstütz','Hüftheben','Rumänisches Kreuzheben mit Kurzhanteln'])await expect(page.locator('main')).toContainText(n);
  expect(await zuBreit(page)).toBeLessThanOrEqual(0);
  // Haltende Dehnungen nennen eine Dauer. Bewegte Übungen und Foam Roller nicht.
  const bewegt=['drotation','katzekuh','thoraxrot','schulterkreisen','armkreisen','ausfallrot','beinpendel','handgelenkkreisen'];
  expect(await page.evaluate(b=>E.filter(e=>e.g==='Dehnen'&&e.eq!=='Foam Roller'&&!b.includes(e.id)&&!/Sekunden/.test(e.how)).map(e=>e.id),bewegt)).toEqual([]);
});
