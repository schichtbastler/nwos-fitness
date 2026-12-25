import {test,expect,starten} from './hilfen.mjs';
test('Anleitung passt zur Haltung, zum Griff und zum Gerät',async({page})=>{
  await starten(page);
  const r=await page.evaluate(()=>{
    const f=[],teile=id=>{const d=document.createElement('div');d.innerHTML=execBox(id);return [...d.querySelectorAll('li')].map(x=>x.textContent)};
    const sitz='brustpresse schraegmasch butterfly khsitz schulterpresse khseit konzcurl inclinecurl scottcurl khcurlsitz trizepsmasch latzug latzugeng latuntergriff einarmkabel rudern ruderm seilrudern sitzwaden wadenpresse beinpresseein handcurl fingerextens'.split(' ');
    const liegt='aussenrotkh floorpress lhfloor kbfloorpress khbank khschraeg khfliege fliegende engbank khbankeng hipthrust ballbruecke frogpump khhueft khpullover schraegcrunch schraegbeinheben slingbeinheben'.split(' ');
    const steht='bandrudern khrudern kbrudern pendlay tbar skater seitausfall kabelabduktion kabeladd holzfaeller kabelholz schulter lhschulter kabelfly'.split(' ');
    for(const e of E){
      const L=teile(e.id),t=L.join(' ');
      if(/undefined|NaN|\[object/.test(t))f.push(e.id+' Lücke');
      if(new Set(L).size!==L.length)f.push(e.id+' doppelt');
      if((t.match(/\d+ Sekunden/g)||[]).length>1&&e.g==='Dehnen')f.push(e.id+' zwei Dauern');
      if(e.eq==='Kurzhanteln'&&/unter der Stange/.test(t))f.push(e.id+' Stange');
    }
    for(const i of [...sitz,...liegt])if(/(^| )(Stehe|Steh) aufrecht|Stand: hüft/.test(teile(i).filter(x=>!(i==='wadenpresse'||/bruecke|hipthrust|frogpump|khhueft/.test(i))||!/^Griff|^Stand/.test(x)).join(' ')))f.push(i+' steht');
    for(const i of steht)if(/bleibt auf dem Sitz|auf der Bank\.|bleibt am Boden/.test(teile(i).join(' ')))f.push(i+' sitzt');
    for(const id in XTI)if(!ex(id))f.push('XTI '+id);
    for(const id in XT1){if(!ex(id))f.push('XT1 '+id);else if(XTI[id]||OHNE_MUSTERTEXT.has(id))f.push('XT1 ohne Wirkung '+id)}
    for(const id in GOV)if(!ex(id))f.push('GOV '+id);
    return f;
  });
  expect(r).toEqual([]);
});
test('Beschädigtes laufendes Training verhindert den Start nicht',async({page})=>{
  await starten(page);
  const satz={id:'bank',s:[{w:'62.5',r:8,d:1}]};
  for(const s of [{ex:[satz]},{ex:[{id:'bank',s:[null]}]},{ex:[satz],wu:5},{ex:[satz],wu:{items:[null]}},{ex:[{id:'bank',t:'<img src=x onerror=window.__x=1>',s:[{w:'<b>',r:{},rir:[]}]}],pn:'<img src=x onerror=window.__x=1>'},{ex:'x'},null])for(const mode of ['nwos','classic']){
    const r=await page.evaluate(([s,mode])=>{
      S2=cleanAct(s&&{...s,mode});appMode=mode;mainTab='tr';sub=null;render();
      return {t:document.querySelector('main').innerText,x:!!window.__x};
    },[s,mode]);
    expect(r.t.length).toBeGreaterThan(20);expect(r.t).not.toMatch(/undefined|NaN|\[object/);expect(r.x).toBe(false);
  }
  // Gültige Angaben bleiben, auch die von Hand gewählte Pause
  expect(await page.evaluate(()=>{const o=cleanAct({ex:[{id:'bank',t:'8',s:[{w:'62,5',r:'8',rir:'2',d:1,tp:'D'}]}],rest:120,mode:'nwos',pn:'A'});return [o.ex[0].s[0].w,o.ex[0].s[0].tp,o.rest,o.pn]})).toEqual(['62,5','D',120,'A']);
});
test('Riesige Zahlen, ungültige Tage und Komma bei Kilo',async({page})=>{
  await starten(page);
  expect(await page.evaluate(()=>calcPlates(1e12,20,[25,20]).perSide.length)).toBeLessThan(50);
  expect(await page.evaluate(()=>['2026-02-31','2026-02-29','2028-02-29','2026-12-31'].map(isDate))).toEqual([false,false,true,true]);
  expect(await page.evaluate(()=>clean({cus:[{id:'c1',n:{a:1},days:[{t:['x'],ex:[['bank',3,'8']]}]}]}).cus[0].n)).toBe('Eigener Plan');
  expect(await page.evaluate(()=>['62.5 kg × 8','1.200 kg','v31.10.0','0.5 bis 1.25 kg'].map(kommaKg))).toEqual(['62,5 kg × 8','1.200 kg','v31.10.0','0,5 bis 1,25 kg']);
});
