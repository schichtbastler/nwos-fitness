import {test,expect,starten,zuBreit} from './hilfen.mjs';
test('Eiweißarten, Booster-Warnung und Koffein-Abstand',async({page})=>{
  await page.setViewportSize({width:320,height:700});
  await starten(page);
  await page.evaluate(()=>act('goEiweiss'));
  const ew=page.locator('#eiweissKarte');
  await expect(ew.locator('li')).toHaveCount(9);
  for(const [n,g] of [['Whey','25 g'],['Soja','40 g'],['Erbse','38 g'],['Kollagen','zählt nicht']])await expect(ew.locator('li',{has:page.locator('.ew-k b',{hasText:n})}).locator('.ew-k span')).toHaveText(g);
  await expect(ew).toBeInViewport();
  const b=page.locator('#boosterKarte');
  for(const t of ['Synephrin','Yohimbin','DMAA','DMHA','mindestens 4 Stunden','mindestens 12 Stunden','112'])await expect(b).toContainText(t);
  await expect(page.locator('main')).not.toContainText('10–20 % hochintensive');
  expect(await zuBreit(page)).toBeLessThanOrEqual(0);
});
