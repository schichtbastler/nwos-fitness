import {test,expect,starten,beispieldaten,zuBreit} from './hilfen.mjs';

const lesen=u=>{const x=new URL(u);return {ort:x.origin+x.pathname,titel:x.searchParams.get('title'),text:x.searchParams.get('body')}};
const vorbereiten=async page=>{
  await starten(page);await beispieldaten(page);
  await page.evaluate(()=>{window.offen=[];window.open=u=>{window.offen.push(u);return null}});
};

test('Fehler zu einer Übung melden: GitHub wird ausgefüllt geöffnet, ohne eigene Daten',async({page})=>{
  await vorbereiten(page);
  const fremd=[];page.on('request',r=>{if(!r.url().startsWith(new URL(page.url()).origin)&&!/^(data|blob):/.test(r.url()))fremd.push(r.url())});
  await page.evaluate(()=>{S.notes={bank:'Geheime Notiz'};act('exo','bank')});
  await page.locator('[data-a=meldAuf]').click();
  await page.locator('[data-a=meldSenden]').click();
  expect(await page.evaluate(()=>window.offen.length)).toBe(0); // leer wird nicht abgeschickt
  await page.locator('#meldText').fill('Die Hände & Füße sind <b>schief</b> #1');
  expect(await zuBreit(page)).toBeLessThanOrEqual(0);
  await page.locator('[data-a=meldSenden]').click();
  const m=lesen(await page.evaluate(()=>window.offen[0]));
  expect(m.ort).toBe('https://github.com/schichtbastler/nwos-fitness/issues/new');
  expect(m.titel).toBe('Fehler: Bankdrücken – Die Hände & Füße sind <b>schief</b> #1');
  expect(m.text).toContain('Die Hände & Füße sind <b>schief</b> #1');
  expect(m.text).toContain('App-Version: ');
  expect(m.text).not.toMatch(/Geheime|80 kg|Oberkörper A/);
  expect(fremd).toEqual([]); // die App selbst sendet nichts
});

test('Wunsch über Mehr: Angaben abwählbar, Text bleibt beim Umschalten und Schließen',async({page})=>{
  await vorbereiten(page);
  await page.evaluate(()=>{moreSub='settings';act('navTab','more')});
  await page.locator('[data-a=meldAuf]').click();
  await page.locator('#meldText').fill('Bitte eine Sortierung nach Gerät');
  await page.locator('[data-a=meldArt][data-i=wunsch]').click();
  await expect(page.locator('#meldText')).toHaveValue('Bitte eine Sortierung nach Gerät');
  await page.locator('#meldTech').uncheck();
  await page.locator('.meld [data-a=dlgCancel]').click();
  await expect(page.locator('.meld')).toHaveCount(0);
  await page.locator('[data-a=meldAuf]').click();
  await page.locator('[data-a=meldSenden]').click();
  const m=lesen(await page.evaluate(()=>window.offen[0]));
  expect(m.titel).toBe('Wunsch: Bitte eine Sortierung nach Gerät');
  expect(m.text).toBe('Bitte eine Sortierung nach Gerät');
  // Sehr lange Texte sprengen den Link nicht
  const lang=await page.evaluate(()=>{meld.text='ä'.repeat(1500);return meldLink().length});
  expect(lang).toBeLessThan(7500);
});
