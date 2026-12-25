import {test,expect,starten,zuBreit} from './hilfen.mjs';
test('Jede Übung hat einen vollständigen „Darauf achten“-Text',async({page})=>{
  await starten(page);
  const f=await page.evaluate(()=>{
    const f=[],ids=new Set(E.map(e=>e.id)),benutzt=new Set();
    for(const e of E){const t=focusOf(e.id);if(!t)f.push('fehlt: '+e.id);else benutzt.add(t)}
    for(const id in FO_ID){if(!ids.has(id))f.push('unbekannte Übung '+id);if(!FO[FO_ID[id]])f.push('unbekannter Text '+FO_ID[id])}
    for(const k in FO){const t=FO[k];
      if(!benutzt.has(t))f.push('unbenutzt: '+k);
      if(!t.z||!t.x||t.p.length!==4)f.push('unvollständig: '+k);
      if(t.p.filter(s=>s[0]==='!').length!==1)f.push('Hauptfehler: '+k);
      for(const s of t.p)if(s.split('|').length!==4||s.split('|').some(x=>!x.trim()))f.push('Punkt: '+k+' '+s.slice(0,30))}
    return f;
  });
  expect(f).toEqual([]);
});
test('Umschalten wirkt überall und bleibt gespeichert',async({page})=>{
  await page.setViewportSize({width:320,height:700});
  await starten(page);
  await page.evaluate(()=>act('exo','revfly'));
  await expect(page.locator('main')).toContainText('Häufige Fehler');
  await page.locator('[data-a=descMode][data-i=focus]').click();
  await expect(page.locator('.fo li')).toHaveCount(4);
  await expect(page.locator('.fo-top')).toHaveCount(1);
  expect(await zuBreit(page)).toBeLessThanOrEqual(0);
  await page.reload();
  await page.evaluate(()=>{startNw(NW_PLANS[0],0,S.nw.goal);act('trWuGo')});
  await page.locator('[data-a=ani]').first().click();
  await expect(page.locator('.tr-desc .fo li')).toHaveCount(4);
  await page.locator('[data-a=descMode][data-i=steps]').click();
  await expect(page.locator('.tr-desc')).toContainText('Ausführung');
  expect(await page.evaluate(()=>S2.ani)).not.toBeNull();
});
