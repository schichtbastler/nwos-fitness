import {test,expect,starten,beispieldaten,zuBreit,dialogOk} from './hilfen.mjs';

test('Ein ganzes Training vom Start bis zum Speichern',async({page})=>{
  await starten(page);await beispieldaten(page);
  await expect(page.locator('.t-hero')).toHaveCount(1);
  await page.locator('.t-hero .t-go').click();
  await page.locator('.t-chk').first().click();
  await page.locator('[data-a=trWuGo]').click();
  await expect(page.locator('nav')).toBeHidden();

  await page.locator('#tr_sr').fill('9');
  await page.locator('.tr-rir button[data-a=trRir]').nth(2).click();
  await page.locator('.tr-bar .t-go').click();
  const satz=await page.evaluate(()=>S2.ex[0].s[0]);
  expect(satz.r).toBe('9');expect(satz.rir).toBe('2');expect(satz.d).toBeTruthy();
  await expect(page.locator('#tm')).toBeVisible();
  await page.locator('[data-a=skip]').click();

  await page.reload();
  expect(await page.evaluate(()=>!!S2),'Training nach Neuladen noch da').toBe(true);

  for(let k=0;k<60&&await page.locator('.tr-bar [data-a=done]').count();k++){
    await page.locator('.tr-bar [data-a=done]').click();
    if(await page.locator('#tm').isVisible())await page.locator('[data-a=skip]').click();
  }
  await expect(page.locator('main')).toContainText('Alles geschafft');
  await page.locator('[data-a=nwFin]').click();await dialogOk(page);
  await expect.poll(()=>page.evaluate(()=>S.log.length)).toBe(5);
  expect(await page.evaluate(()=>!!S2)).toBe(false);
});

test('Alle Seiten öffnen, hell und dunkel',async({page})=>{
  await starten(page);await beispieldaten(page);
  for(let runde=0;runde<2;runde++){
    for(const t of ['today','plan','prog','more']){
      await page.evaluate(t=>{act('navTab',t);render()},t);
      expect(await zuBreit(page),t+' zu breit').toBeLessThanOrEqual(0);
    }
    await page.evaluate(()=>act('theme'));
  }
});

test('Klassischer Modus hat fünf Reiter',async({page})=>{
  await starten(page);
  await page.evaluate(()=>{act('mode','classic');render()});
  await expect(page.locator('nav button')).toHaveCount(5);
});

test('Zurück-Geste schließt die Unterseite',async({page})=>{
  await starten(page);
  await page.locator('[data-a=dashSub]').click();
  await page.goBack();
  await expect(page.locator('.t-hero')).toHaveCount(1);
});

test('KI-Vermerk und Version stehen in der App',async({page})=>{
  await starten(page);
  await page.evaluate(()=>{act('navTab','more');moreSub='settings';render()});
  const v=page.locator('#kiVermerk');
  await expect(v).toContainText('Gemini (Google) und Claude (Anthropic)');
  await expect(v).toContainText(/Version \d+\.\d+\.\d+/);
});
