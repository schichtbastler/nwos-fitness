import {test as basis,expect} from '@playwright/test';
// Jeder Test schlägt fehl, sobald die App einen JavaScript-Fehler meldet
export const test=basis.extend({
  page:async({page},use)=>{
    const fehler=[];page.on('pageerror',e=>fehler.push(String(e)));
    await use(page);
    expect(fehler,'JavaScript-Fehler in der App').toEqual([]);
  }
});
export {expect};
export async function starten(page){
  await page.goto('/');
  await page.locator('[data-a=obSkip]').last().click();
}
// Vier erfundene Trainings, damit Verlauf und Vorschläge etwas anzeigen
export async function beispieldaten(page){
  await page.evaluate(()=>{
    const d=n=>{const x=new Date();x.setDate(x.getDate()-n);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
    S.nw.exp='erfahren';
    S.log=[24,17,10,3].map(a=>({id:Date.now()-a*864e5,date:d(a),pn:'P',dn:'Oberkörper A',mode:'nwos',sRPE:7,durMin:60,
      ss:[{ex:'bank',w:80,r:8,rir:2},{ex:'bank',w:80,r:8,rir:2},{ex:'latzug',w:60,r:10,rir:2}]}));
    save();render();
  });
}
export const zuBreit=page=>page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
export async function dialogOk(page){
  await page.waitForTimeout(300);
  const ok=page.locator('[data-a=dlgOk]');if(await ok.isVisible())await ok.click();
}
