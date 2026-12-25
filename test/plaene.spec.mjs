import {test,expect,starten} from './hilfen.mjs';
for(const breite of [320,360])test(`Alle Pläne auf ${breite} Pixeln Breite`,async({page})=>{
  await page.setViewportSize({width:breite,height:640});
  await starten(page);
  const r=await page.evaluate(()=>{
    const fehler=[];let n=0;
    const pruefe=wo=>{n++;const m=document.querySelector('main');
      const t=(m.innerText.match(/.{0,25}(undefined|NaN|\[object).{0,25}/)||[])[0];if(t)fehler.push(wo+': '+t);
      if(document.documentElement.scrollWidth>innerWidth)fehler.push(wo+': zu breit')};
    for(const norm of [0,1]){
      S.nw.exp=norm?'erfahren':'einsteiger';S.nw.langLevel=norm?'normal':'fach';
      for(const p of [...NW_PLANS,...P.filter((_,i)=>i%9===0)])for(let d=0;d<p.days.length;d++){
        if(!p.days[d].ex.length)continue;
        S2=null;mainTab='today';startNw(p,d,S.nw.goal);
        if(!S2){fehler.push('kein Start '+p.id);continue}
        S2.wuGo=1;
        for(let i=0;i<S2.ex.length;i++){sessFocusIdx=i;const s=S2.ex[i].s[0];if(!isTimeT(S2.ex[i].t))s.w='102.5';render();pruefe(p.id+' Tag '+(d+1)+' '+S2.ex[i].id)}
      }
    }
    S2=null;saveAct();return {n,fehler:[...new Set(fehler)]};
  });
  expect(r.fehler).toEqual([]);expect(r.n).toBeGreaterThan(500);
});
