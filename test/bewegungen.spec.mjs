import {test,expect,starten} from './hilfen.mjs';

test('Jede Aufwärmübung hat eine Bewegung',async({page})=>{
  await starten(page);
  const fehlt=await page.evaluate(()=>{
    const f=new Set();
    for(const g of [{},{knee:true},{shoulder:true}]){S.nw.guard=g;
      for(const p of [...NW_PLANS,...P])for(const d of p.days)for(const it of buildOptimalWarmup(d,p).items)if(!ANI[it.id])f.add(it.id)}
    return [...f];
  });
  expect(fehlt).toEqual([]);
});

test('Gelenke bleiben in allen Bewegungen plausibel',async({page})=>{
  await starten(page);
  const fehler=await page.evaluate(()=>{
    const f=new Set();
    for(const id in ANI){
      const M=patOf(id);if(!M){f.add(id+': Muster fehlt');continue}
      const G=gripOf(id);aniWT=G.wt;if(!aniBox(id).includes('id="ani"'))f.add(id+': keine Anzeige');
      for(const e of [0,.25,.5,.75,1])for(const rep of [0,1])for(const ph of [0,2]){
        const J=j3(M,e,G,id,rep,ph);
        for(const k in J)if(Array.isArray(J[k])&&J[k].some(v=>!Number.isFinite(v)))f.add(id+': ungültig '+k);
        if(!M.mob&&!['wang','bird'].includes(M.k))continue;
        const L=(a,b)=>Math.hypot(...J[a].map((v,i)=>v-J[b][i]));
        for(const s of 'lr'){
          for(const [a,b,soll] of [['s','e',23],['e','w',21],['h','k',31],['k','z',31]])if(Math.abs(L(a+s,b+s)-soll)>1.6)f.add(`${id}: ${a}${b}${s} ${L(a+s,b+s).toFixed(1)} statt ${soll}`);
          if(J['w'+s][1]<1||J['z'+s][1]<1.5)f.add(id+': im Boden');
        }
      }
    }
    const R=j3(PAT.rfly,1,gripOf('revfly'),'revfly',0,0);
    if(Math.abs(R.wr[1]-R.sr[1])>4||R.wr[2]-R.sr[2]<38)f.add('revfly: Arme enden nicht seitlich auf Schulterhöhe');
    return [...f];
  });
  expect(fehler).toEqual([]);
});

test('Aufwärmübungen zeichnen in 3D und 2D',async({page})=>{
  await starten(page);
  const r=await page.evaluate(async()=>{
    await loadThree();const aus=[];const h=document.createElement('div');h.style.width='340px';document.body.append(h);
    for(const id of ['hampelmann','katzekuh','ausfallrot','thoraxrot','armkreisen','schulterkreisen','beinpendel','wandengel','birddog']){
      const M=patOf(id),G=gripOf(id);aniWT=G.wt;aniCAB=cabOf(id);aniMU=ex(id);
      if(!(M.v?drawF:draw)(M,.5,G).includes('<svg')||/NaN/.test((M.v?drawF:draw)(M,.5,G)))aus.push(id+' 2D');
      const R=make3D(h,M,'3ds',G,id);const bild=e=>{R.set(e,0,0,0);return h.querySelector('canvas').toDataURL()};
      if(bild(0)===bild(.5))aus.push(id+' bewegt sich nicht');R.dispose();
    }
    return aus;
  });
  expect(r).toEqual([]);
});

test('Eigene Haltungen: Gliedmaßen, Boden, Gewichte und 2D stimmen',async({page})=>{
  await starten(page);
  const fehler=await page.evaluate(()=>{
    const f=new Set(),L=(J,a,b)=>Math.hypot(...J[a].map((v,i)=>v-J[b][i]));
    for(const id in V3){
      if(!ANI[id]){f.add(id+': kein Muster');continue}
      const M=patOf(id),G=gripOf(id);aniWT=G.wt;
      for(const e of [0,.1,.25,.4,.5,.6,.75,.9,1])for(const rep of [0,1,2])for(const ph of [0,2]){
        const J=j3(M,e,G,id,rep,ph);
        for(const s of 'lr'){
          for(const [a,b,soll] of [['s','e',23],['e','w',21],['h','k',31],['k','z',31]])if(!(Math.abs(L(J,a+s,b+s)-soll)<1.3))f.add(`${id}: ${a}${b}${s} ${L(J,a+s,b+s).toFixed(1)} statt ${soll}`);
          if(J['w'+s][1]<1.4||J['z'+s][1]<1.4||J['k'+s][1]<1.8)f.add(id+': im Boden bei '+e);
        }
        if(/NaN/.test(drawV3(id,e,M,G)))f.add(id+': 2D');
      }
    }
    // Stichproben gegen die Beschreibung
    const j=(id,e)=>j3(patOf(id),e,gripOf(id),id,0,0),muss=(t,w)=>{if(!w)f.add(t)};
    muss('Brustpresse drückt nicht sitzend nach vorn',j('brustpresse',0).wr[0]-j('brustpresse',1).wr[0]>20&&j('brustpresse',0).nk[1]>70);
    muss('Kreuzheben beginnt nicht am Boden',j('kreuz',1).wr[1]<16);
    muss('Bulgarische Kniebeuge: hinterer Fuß nicht erhöht',j('bulgar',1).zl[1]>38);
    muss('Hip Thrust hebt die Hüfte nicht',j('hipthrust',1).pel[1]-j('hipthrust',0).pel[1]>18);
    muss('Seitstütz ist nicht seitlich',j('seitplank',0).sl[1]-j('seitplank',0).sr[1]>18);
    muss('Beinabspreizer öffnet nicht',j('abduktor',1).kr[2]-j('abduktor',0).kr[2]>12);
    return [...f];
  });
  expect(fehler).toEqual([]);
});

test('Jede Übung zeichnet in 3D ohne Fehler',async({page})=>{
  test.setTimeout(240000);
  await starten(page);
  const r=await page.evaluate(async()=>{
    await loadThree();const aus=[],h=document.createElement('div');h.style.width='120px';document.body.append(h);
    for(const id of new Set([...Object.keys(V3),...Object.keys(V3G),...Object.keys(V3Z)])){
      if(!ANI[id]){aus.push(id+' unbekannt');continue}
      const M=patOf(id),G=gripOf(id);aniWT=G.wt;aniCAB=cabOf(id);aniMU=ex(id);
      try{const R=make3D(h,M,'3ds',G,id);R.set(.5,0,0,0);R.dispose()}catch(x){aus.push(id+': '+x.message)}
    }
    return aus;
  });
  expect(r).toEqual([]);
});
