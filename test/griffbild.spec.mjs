import {test,expect,starten} from './hilfen.mjs';

test('Bilder zu Griff und Stand passen zum Text',async({page})=>{
  await starten(page);
  const f=await page.evaluate(()=>{
    const f=[],d=document.createElement('div');
    for(const id in ANI){
      const G=gripOf(id),h=setupBild(G,id);d.innerHTML=h;
      if(/NaN|undefined|null/.test(h))f.push(id+': ungültig');
      if(!!G.sw!==h.includes('Stand: '))f.push(id+': Stand');
      if(G.gw&&!h.includes('Griff: '))f.push(id+': Griff');
    }
    const x=id=>{d.innerHTML=gsGriff(gripOf(id),id);return Math.max(...[...d.querySelectorAll('g[transform*="translate"]')].map(g=>+g.getAttribute('transform').match(/translate\(([\d.]+)/)[1]))-80};
    if(!(x('knie')>24*GS_M))f.push('Kniebeuge: Hände innerhalb der Schultern');
    if(!(x('latzug')>x('bank')&&x('bank')>x('curl')&&x('curl')>x('trizeps')&&x('trizeps')>x('diamant')))f.push('Reihenfolge der Griffweiten');
    if(!setupBild(gripOf('lhlunge'),'lhlunge').includes('Ein Fuß vorn'))f.push('Ausfallschritt');
    return f;
  });
  expect(f).toEqual([]);
});

test('Hochgezogene Schultern bleiben am Körper',async({page})=>{
  test.setTimeout(120000);
  await starten(page);
  const r=await page.evaluate(async()=>{
    await loadThree();const aus=[],alt=THREE.Scene.prototype.add;
    for(const [id,k] of [['seit','ohren'],['rudern','ohren'],['lhshrug','']])for(const mu of [true,false]){
      const netz=[];THREE.Scene.prototype.add=function(...m){netz.push(...m);return alt.apply(this,m)};
      fehlerBild=k?{id,k}:{};aniMUon=mu;aniMU=ex(id);const P=patOf(id),G=gripOf(id);aniWT=G.wt;aniCAB=cabOf(id);
      const h=document.createElement('div');h.style.width='300px';document.body.append(h);const R=make3D(h,P,'3ds',G,id);R.set(1,0,0,0);
      const J=j3(P,1,G,id,0,0),p=netz.find(m=>m.isMesh&&m.frustumCulled===false).geometry.attributes.position;
      for(const s of ['sl','sr']){let d=99;for(let i=0;i<p.count;i++)d=Math.min(d,Math.hypot(p.getX(i)-J[s][0],p.getY(i)-J[s][1],p.getZ(i)-J[s][2]));if(d>5.5)aus.push(`${id} ${s} ${mu}: Lücke ${d.toFixed(1)}`)}
      R.dispose();h.remove();
    }
    THREE.Scene.prototype.add=alt;fehlerBild={};aniMUon=true;return aus;
  });
  expect(r).toEqual([]);
});
