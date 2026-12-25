import {test,expect,starten,zuBreit} from './hilfen.mjs';
test('Jeder Griff hat eine gültige Haltung und passt zur Beschriftung',async({page})=>{
  await starten(page);
  const f=await page.evaluate(()=>{
    const f=[],L=(J,a,b)=>Math.hypot(...J[a].map((v,i)=>v-J[b][i])),weite={};
    for(const v of GRIFF_FAM.flat()){
      if(!ex(v.ex)){f.push(v.ex+' unbekannt');continue}
      S.grf=v.k?{[v.ex]:v.k}:{};const G=gripOf(v.ex),n=v.ex+':'+(v.k||'');aniWT=G.wt;
      if(v.g&&G.g!==v.g||v.w&&G.w!==v.w)f.push(n+' Beschriftung');
      for(let e=0;e<=1;e+=.25){const J=j3(patOf(v.ex),e,G,v.ex,0,0);for(const s of 'lr')for(const [a,b,l] of [['s','e',23],['e','w',21]])if(!(Math.abs(L(J,a+s,b+s)-l)<1.3))f.push(`${n} ${a}${b}${s} ${L(J,a+s,b+s).toFixed(1)}`);weite[n]=J.wr[2]}
    }
    for(const [a,b] of [['rudern:eng','rudern:mittel'],['rudern:mittel','rudern:breit'],['bandrudern:eng','bandrudern:breit'],['ruderm:eng','ruderm:breit'],['langrudern:normal','langrudern:breit'],['latzugeng:','latuntergriff:'],['latuntergriff:','latzug:'],['klimm:','klimmbreit:']])if(!(weite[a]<weite[b]-2))f.push(`${a} nicht enger als ${b}`);
    return f;
  });
  expect(f).toEqual([]);
});
test('Griff wählen, speichern und zur verwandten Übung wechseln',async({page})=>{
  await page.setViewportSize({width:360,height:740});
  await starten(page);
  await page.evaluate(()=>{act('exAll');act('exo','rudern')});
  await expect(page.locator('.gw button')).toHaveCount(5);
  await page.locator('.gw button',{hasText:'Breit'}).click();
  await expect(page.locator('.gw .on')).toHaveText('Breit');await expect(page.locator('.gw-h')).toContainText('nach außen');
  await expect(page.locator('main')).toContainText('Griffweite: breit');
  expect(await zuBreit(page)).toBeLessThanOrEqual(0);
  await page.reload();
  expect(await page.evaluate(()=>[S.grf.rudern,griffVon('rudern').k])).toEqual(['breit','breit']);
  await page.evaluate(()=>{act('exAll');act('exo','rudern')});
  await page.locator('.gw button',{hasText:'Seil'}).click();
  await expect(page.locator('main h2').first()).toHaveText('Seilrudern am Kabelzug');
  // Ungültige Werte aus einer alten Sicherung werden verworfen
  expect(await page.evaluate(()=>clean({grf:{rudern:'<b>',gibtsnicht:'eng',ruderm:'breit'}}).grf)).toEqual({ruderm:'breit'});
  // Übungen ohne Varianten zeigen keine Auswahl
  await page.evaluate(()=>act('exo','bank'));await expect(page.locator('.gw')).toHaveCount(0);
});
test('Rudergerät: Beine vor Armen, Fehler ansehen ohne sie zu speichern',async({page})=>{
  await page.setViewportSize({width:360,height:740});
  await starten(page);
  const w=await page.evaluate(()=>{
    const id='rudergeraet',P=patOf(id),arm=J=>Math.hypot(...J.wr.map((v,i)=>v-J.sr[i])),z=(k,e,ph)=>{fehlerBild=k?{id,k}:{};return j3(P,e,gripOf(id),id,0,ph)};
    const r={start:arm(z('',0,0)),mitte:arm(z('',.6,0)),ende:arm(z('',1,0)),weg:z('',0,0).pel[0]-z('',.6,0).pel[0],falsch:arm(z('r_arme',.4,0)),schien:Math.abs(z('',0,0).kr[0]-z('',0,0).zr[0]),pat:KG[id].pat};fehlerBild={};return r});
  expect(w.start).toBeGreaterThan(42);expect(w.mitte).toBeGreaterThan(42);expect(w.ende).toBeLessThan(28);
  expect(w.weg,'Sitz rollt zuerst').toBeGreaterThan(30);expect(w.falsch).toBeLessThan(32);expect(w.schien,'Schienbein fast senkrecht').toBeLessThan(6);
  expect(w.pat).toBe('cardio');
  await page.evaluate(()=>{act('exAll');act('exo','rudergeraet')});
  await expect(page.locator('.fe-w .on')).toHaveText('Richtig');
  await page.locator('.fe-w button',{hasText:'Sitz rollt weg'}).click();
  await expect(page.locator('.gw-h')).toContainText('So nicht');
  expect(await zuBreit(page)).toBeLessThanOrEqual(0);
  expect(await page.evaluate(()=>S.grf.rudergeraet)).toBeUndefined();
  await page.evaluate(()=>{act('back');act('exo','rudergeraet')});
  await expect(page.locator('.fe-w .on')).toHaveText('Richtig');
});
test('Typische Fehler: jede Zuordnung gültig, sichtbar anders und ohne Rückstände',async({page})=>{
  await page.setViewportSize({width:360,height:740});
  await starten(page);
  const r=await page.evaluate(()=>{
    const f=[],G4=['hd','sp','pel','el','er','wl','wr','kl','kr','zl','zr'];
    for(const id in FE_ID){
      if(!ex(id)||!ANI[id]){f.push(id+' ohne Animation');continue}
      const P=patOf(id),G=gripOf(id);aniWT=G.wt;fehlerBild={};
      const gut=[0,.3,.6,1].flatMap(e=>[0,2].map(ph=>JSON.parse(JSON.stringify(j3(P,e,G,id,0,ph)))));
      for(const k of FE_ID[id]){
        const F=FE[k];if(!F){f.push(k+' fehlt');continue}
        if(!/^So nicht: .+ Besser: .+/.test(F.h)||F.t.length>20)f.push(k+' Text');
        fehlerBild={id,k};let i=0,max=0;
        for(const e of [0,.3,.6,1])for(const ph of [0,2]){
          const J=j3(P,e,G,id,0,ph),A=gut[i++];
          for(const n of G4){if(J[n].some(v=>!Number.isFinite(v)))f.push(`${id}:${k} ungültig`);max=Math.max(max,Math.hypot(...J[n].map((v,q)=>v-A[n][q])))}
          for(const s of 'lr')for(const [a,b] of [['s','e'],['e','w'],['h','k'],['k','z']]){const L=q=>Math.hypot(...q[a+s].map((v,m)=>v-q[b+s][m]));if(Math.abs(L(J)-L(A))>8.5&&Math.abs(L(J)-({s:23,e:21})[a]||31)>2.5)f.push(`${id}:${k} ${a}${b}${s} ${L(J).toFixed(0)}`)}
        }
        if(max<(k==='wadehalb'?2.4:4))f.push(`${id}:${k} kaum sichtbar (${max.toFixed(1)})`);
      }
      fehlerBild={};const J=j3(P,.6,G,id,0,0);if(JSON.stringify(J.pel)!==JSON.stringify(gut[4].pel))f.push(id+' verändert die richtige Bewegung');
    }
    return [...new Set(f)];
  });
  expect(r).toEqual([]);
  expect(await page.evaluate(()=>{const J=j3(patOf('australian'),.5,gripOf('australian'),'australian',0,0);return J.zl[0]>J.nk[0]&&J.wl[1]>J.sl[1]+20}),'Australischer Klimmzug: Rücken nach unten').toBe(true);
  await page.evaluate(()=>{act('exAll');act('exo','kreuz')});
  await page.locator('.fe-w button',{hasText:'Rücken rund'}).click();
  await expect(page.locator('.ani-f')).toHaveText('So nicht');await expect(page.locator('.gw-h.f')).toContainText('Besser');
  expect(await zuBreit(page)).toBeLessThanOrEqual(0);
  await page.locator('.fe-w button',{hasText:'Richtig'}).click();await expect(page.locator('.ani-f')).toHaveCount(0);
  await page.locator('.fe-w button',{hasText:'Rücken rund'}).click();
  await page.evaluate(()=>act('uxNav','knie'));await page.evaluate(()=>act('exo','kreuz'));await expect(page.locator('.ani-f')).toHaveCount(0);
  expect(await page.evaluate(()=>JSON.stringify(S).includes('fehler'))).toBe(false);
});
