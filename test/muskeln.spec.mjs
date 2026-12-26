import {test,expect,starten} from './hilfen.mjs';

test('Jeder Muskel ist auf der Körperkarte und an der 3D-Figur gezeichnet',async({page})=>{
  await starten(page);
  const fehlt=await page.evaluate(()=>{
    const f=[];
    for(const k in MN){
      const d=document.createElement('div');d.innerHTML=mapSvg([k],[]);
      if(!d.querySelector('.kk-h'))f.push(k+' fehlt auf der Karte');
      if(d.querySelector('.kk-n'))f.push(k+' färbt Hilfsmuskeln');
      if([...d.querySelectorAll('.kk-h')].some(x=>x.dataset.m.split('.')[0]!==k))f.push(k+' färbt fremde Muskeln');
      d.innerHTML=mapSvg([],[k]);if(!d.querySelector('.kk-n')||d.querySelector('.kk-h'))f.push(k+' als Hilfsmuskel falsch');
      if(!Object.keys(MF_TEILE).some(t=>mfZeichnen(t,[k],[]).aktiv))f.push(k+' fehlt an der 3D-Figur');
    }
    const w=new Set(Object.values(MF_TEILE).flatMap(t=>t.m.map(m=>m[0])).filter(Boolean));
    for(const k of w)if(!MN[k]&&!MN_TEIL[k])f.push('unbekannt: '+k);
    if(!mapSvg(['brust'],['trizeps']).includes('Hauptmuskeln: Brust. Unterstützend: Trizeps'))f.push('Vorlesetext fehlt');
    return f;
  });
  expect(fehlt).toEqual([]);
});

test('Angespannte Muskeln sind dicker als lockere',async({page})=>{
  await starten(page);
  const r=await page.evaluate(()=>[mfWoelbung(1,1,0),mfWoelbung(1,1,1),mfWoelbung(1,0,0),mfWoelbung(1,0,1)]);
  expect(r[1]).toBeGreaterThan(r[0]*1.4);
  expect(r[3]).toBe(r[2]);
});

test('Knie und Ellbogen: Muskeln liegen auf der richtigen Seite, Knopf dreht zum Hauptmuskel',async({page})=>{
  test.setTimeout(120000);
  await starten(page);
  await page.evaluate(()=>{const e=document.createElement('button');e.dataset.a='exo';e.dataset.i='rudern';document.body.append(e);e.click();e.remove()});
  await page.waitForSelector('#ani canvas',{timeout:60000});
  await expect(page.locator('.kk .kk-h').first()).toBeAttached();
  await expect(page.locator('body')).toContainText('Hauptmuskel (rot');
  await expect(page.locator('[data-f="anist"]')).toBeHidden();
  await page.locator('[data-a="anizeig"]').click();
  // Beim Rudern ist der Rücken der Hauptmuskel: Danach muss viel Rot im Bild sein
  const rot=()=>page.evaluate(()=>{const c=document.querySelector('#ani canvas'),z=document.createElement('canvas');z.width=170;z.height=178;const x=z.getContext('2d');r3.set(.8,0,0,0);x.drawImage(c,0,0,170,178);const d=x.getImageData(0,0,170,178).data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i]>150&&d[i+1]<95&&d[i+2]<95)n++;return n});
  await expect.poll(async()=>{let n=0;for(let i=0;i<25;i++)n=await rot();return n},{timeout:60000}).toBeGreaterThan(60);
  await page.locator('[data-f="animu"]').uncheck();
  await expect(page.locator('[data-f="anist"]')).toBeVisible();
  await expect.poll(rot,{timeout:60000}).toBeLessThan(5);
});

test('Schulter ist in vorn, seitlich und hinten aufgeteilt',async({page})=>{
  await starten(page);
  const r=await page.evaluate(()=>{
    const b=id=>{const x=muskelBild(ex(id));return [x.p.filter(k=>k.startsWith('schulter')).join(),x.s.filter(k=>k.startsWith('schulter')).join()]};
    return {seit:b('seit'),druck:b('schulter'),bank:b('bank'),fly:b('revfly'),aussen:b('aussenrot'),
      falsch:[...Object.keys(SCHULTER_TEILE)].filter(id=>!ex(id)||!(ex(id).p.includes('schulter')||ex(id).s.includes('schulter'))),
      text:schulterText(ex('schulter'),'schulter'),daten:ex('seit').p.join(),shrug:['shrugs','lhshrug','kabelshrug'].every(i=>ex(i).p.join()==='ruecken,nacken')};
  });
  expect(r).toEqual({seit:['schulter.s','schulter.v,schulter.h'],druck:['schulter.v,schulter.s',''],bank:['','schulter.v'],fly:['schulter.h','schulter.s'],aussen:['schulter',''],falsch:[],text:': vorn, seitlich',daten:'schulter',shrug:true});
});
