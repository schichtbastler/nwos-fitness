import {test,expect,starten,zuBreit} from './hilfen.mjs';
const ed=(page,i,j)=>page.locator(['nimm','gruppe'].includes(i)?`[data-a=ed][data-i="${i}:${j}"]`:`[data-a=ed][data-i=${i}]${j===undefined?'':`[data-j="${j}"]`}`).first();

test('Eigenen Plan erstellen: Tage wählen, Übungen zuweisen, speichern und starten',async({page})=>{
  await starten(page);
  await page.evaluate(()=>act('navTab','plan'));
  await page.locator('[data-a=new]').first().click();
  await page.locator('[data-f=n]').fill('Mein Test <b>');
  await ed(page,'tage',4).click();
  await expect(page.locator('[data-f=n]')).toHaveValue('Mein Test <b>');
  await ed(page,'los').click();
  await expect(page.locator('.ed-tage [data-i=tag]')).toHaveCount(4);
  // Tag 1: zwei Übungen suchen und wählen
  await ed(page,'wahl').click();
  await page.locator('#edSuche').pressSequentially('bankdr');
  await ed(page,'nimm','bank').click();
  await page.locator('#edSuche').fill('latzug');
  await ed(page,'nimm','latzug').click();
  await expect(page.locator('#edFertig')).toContainText('2 Übungen');
  expect(await zuBreit(page)).toBeLessThanOrEqual(0);
  await ed(page,'fertig').click();
  await page.locator('[data-f=t]').fill('Oberkörper');
  await expect(page.locator('.ed-tage .on')).toContainText('Oberkörper 2');
  const s=await page.evaluate(()=>+D.days[0].ex[0][1]);
  await ed(page,'plus',0).click();
  await page.locator('[data-f=x2][data-j="0"]').fill('6-8');
  await ed(page,'runter',0).click();
  expect(await page.evaluate(()=>D.days[0].ex.map(r=>r.slice(0,3)))).toEqual([['latzug',expect.any(Number),expect.any(String)],['bank',s+1,'6-8']]);
  // Tag 2: Übung wählen und tauschen
  await ed(page,'tag',1).click();
  await ed(page,'wahl').click();await ed(page,'gruppe','Beine').click();await ed(page,'nimm','knie').click();await ed(page,'fertig').click();
  await ed(page,'tausch',0).click();await page.locator('#edSuche').fill('beinpresse');await ed(page,'nimm','presse').click();
  await expect(page.locator('.ed-k')).toContainText('Beinpresse');
  expect(await zuBreit(page)).toBeLessThanOrEqual(0);
  // Speichern: leere Tage 3 und 4 werden nach Rückfrage weggelassen
  await page.locator('[data-a=sv]').click();
  await expect(page.locator('.dlg-box')).toContainText('Tag 3, Tag 4');
  await page.locator('[data-a=dlgOk]').click();
  await expect(page.locator('.dlg-box')).toContainText('Plan gleich benutzen');
  await page.locator('[data-a=dlgOk]').click();
  const r=await page.evaluate(()=>{const p=S.cus[0],g=JSON.parse(localStorage.getItem('fp2')).cus[0];return {n:p.n,tage:p.days.map(d=>[d.t,d.ex.map(x=>x[0]).join()]),aktiv:S.nw.activePlanId===p.id,gleich:JSON.stringify(clean({cus:[g]}).cus[0].days.map(d=>d.ex))===JSON.stringify(p.days.map(d=>d.ex)),rest:localStorage.getItem('fp2_entwurf')}});
  expect(r).toEqual({n:'Mein Test <b>',tage:[['Oberkörper','latzug,bank'],['Tag 2','presse']],aktiv:true,gleich:true,rest:null});
  await expect(page.locator('main')).toContainText('Mein Test <b>');
  await page.evaluate(()=>act('navTab','today'));
  await expect(page.locator('main')).toContainText('Oberkörper');
  // Starten übernimmt Übungen und Sätze
  await page.evaluate(()=>act('nwStartPlan',S.cus[0].id,0));
  await expect.poll(()=>page.evaluate(()=>S2&&S2.ex.map(e=>e.id).join())).toContain('latzug,bank');
});

test('Angefangener Plan übersteht einen Neustart, Verwerfen löscht ihn',async({page})=>{
  await starten(page);
  await page.evaluate(()=>{act('navTab','plan');act('new');edAktion('tage',2);edAktion('los');edAktion('wahl');edAktion('nimm','seit');edWahlZu()});
  await page.reload();
  await page.evaluate(()=>{act('navTab','plan');act('new')});
  expect(await page.evaluate(()=>[D.days.length,D.days[0].ex[0][0],ed.start])).toEqual([2,'seit',false]);
  await page.locator('.ed-fuss [data-a=back]').click();
  await page.locator('[data-a=dlgOk]').click();
  expect(await page.evaluate(()=>[D,localStorage.getItem('fp2_entwurf')])).toEqual([null,null]);
});

test('Bearbeiten: Zurück schließt erst die Auswahl, Tage kopieren und löschen, kaputter Entwurf stört nicht',async({page})=>{
  await starten(page);
  await page.evaluate(()=>{S.cus.push({id:'ctest',n:'Alt',goal:'',lv:1,days:[{t:'A',ex:[['bank',3,'10','','A1'],['rudern',3,'10','','A2'],['curl',2,'12']]}]});save();nwPlanTab='all';act('navTab','plan')});
  await page.locator('[data-a=edit][data-i=ctest]').click();
  await ed(page,'wahl').click();
  await page.goBack();
  await expect(page.locator('#edSuche')).toHaveCount(0);
  await expect(page.locator('.ed-u')).toHaveCount(3);
  await ed(page,'tagKopie').click();
  await ed(page,'weg',0).click();
  // Bearbeitetes Paar wird aufgelöst, das Original bleibt
  expect(await page.evaluate(()=>[D.days.length,D.days[1].ex.map(r=>r[4]||''),D.days[0].ex[0][4]])).toEqual([2,['',''],'A1']);
  await ed(page,'tagWeg').click();await page.locator('[data-a=dlgOk]').click();
  await page.locator('[data-a=sv]').click();
  expect(await page.evaluate(()=>[S.cus.length,S.cus[0].days.length])).toEqual([1,1]);
  for(const x of ['{','null','{"days":5}','{"days":[{"ex":[["gibtsnicht",3,"1"]]}]}']){
    await page.evaluate(x=>{D=null;localStorage.setItem('fp2_entwurf',x);act('new')},x);
    expect(await page.evaluate(()=>ed.start)).toBe(true);
  }
});

test('Jeder Satz kann eine eigene Wiederholungszahl haben und kommt so im Training an',async({page})=>{
  await starten(page);
  await page.evaluate(()=>{act('navTab','plan');act('new');edAktion('tage',1);edAktion('los');edAktion('wahl');edAktion('nimm','bank');edWahlZu();D.days[0].ex[0]=['bank',3,'8-12'];render()});
  await ed(page,'je',0).click();
  const f=s=>page.locator(`[data-f=edje][data-s="${s}"]`);
  await f(1).fill('10');await f(2).fill('8');
  await ed(page,'plus',0).click();await f(3).fill('');
  await expect(f(1)).toHaveValue('10');
  await f(3).fill('6');
  expect(await zuBreit(page)).toBeLessThanOrEqual(0);
  expect(await page.evaluate(()=>D.days[0].ex[0].slice(0,3))).toEqual(['bank',4,'12/10/8/6']);
  await page.evaluate(()=>{edSpeichern();if(dlgState)closeDlg()});
  const r=await page.evaluate(()=>{act('nwStartPlan',S.cus[0].id,0);const a=S2.ex[0].s.map(s=>+s.r);S2=null;act('navTab','plan');act('edit',S.cus[0].id);edAktion('je',0);return [a,D.days[0].ex[0][2],repTargets('8-12'),repTargets('12/8'),repTargets('12-10-8')]});
  expect(r).toEqual([[12,10,8,6],'6-12',null,[12,8],[12,10,8]]);
  await expect(page.locator('[data-f=x2]')).toHaveValue('6-12');
});
