import {test,expect,starten} from './hilfen.mjs';
// Prüft jede animierte Übung über den ganzen Weg, nicht nur Anfang und Ende
test('Ganzer Bewegungsweg: nichts im Boden, keine Hand im Kopf, Stange vor den Beinen',async({page})=>{
  await starten(page);
  const f=await page.evaluate(()=>{
    const F=new Set(),len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
    const abst=(p,a,b)=>{let m=99;for(let i=0;i<=12;i++)m=Math.min(m,len(p,mix(a,b,i/12)));return m};
    for(const e of E){const id=e.id;if(!ANI[id])continue;const P=patOf(id),G=gripOf(id);aniWT=G.wt;aniCAB=cabOf(id);
      const stange=['bb','sz'].includes(G.wt)||aniCAB&&['bar','sz','lat'].includes(aniCAB.att);
      for(let i=0;i<=20;i++)for(const rep of [0,1]){const q=i/20,J=j3(P,q,G,id,rep,0);
        for(const s of 'lr'){
          if(J['w'+s][1]<.8)F.add(id+' Hand im Boden');if(J['z'+s][1]<1.2)F.add(id+' Fuß im Boden');if(J['e'+s][1]<.6)F.add(id+' Ellbogen im Boden');
          if(len(J['w'+s],J.hd)<6.5)F.add(id+' Hand im Kopf');
          for(const u of 'lr')if(abst(J['w'+s],J['h'+u],J['k'+u])<3.9)F.add(id+' Hand im Bein');
        }
        if(J.hd[1]<6)F.add(id+' Kopf im Boden');
        if(stange&&J.pel[1]>50)for(let t=0;t<=8;t++)for(const u of 'lr')if(abst(mix(J.wl,J.wr,t/8),J['h'+u],J['k'+u])<5.5)F.add(id+' Stange im Bein');
      }
    }
    const j=(id,e)=>j3(patOf(id),e,gripOf(id),id,0,0),muss=(t,w)=>{if(!w)F.add(t)};
    for(const e of [0,.5,1])muss('Kobra: Becken liegt nicht auf',j('kobra',e).pel[1]<10);
    muss('Kobra: Brust hebt sich nicht',j('kobra',1).nk[1]-j('kobra',0).nk[1]>12);
    {const J=j('facepull',1);muss('Face Pull: Hände hinter dem Gesicht',J.wr[0]>J.hd[0]+4);muss('Face Pull: Ellbogen zu tief',J.er[1]>J.sr[1]-8);const M=j('facepull',.5);muss('Face Pull: Ellbogen sinken unterwegs',M.er[1]>M.sr[1]-12)}
    for(const id of ['schulter','lhschulter','lhmilitary','khsitz','kbdoppel','thruster','khthruster'])for(const e of [.4,.5,.6,.7,.8]){const J=j(id,e);muss(id+': Gewicht schwingt nach vorn',J.wr[0]-J.sr[0]<14)}
    return [...F];
  });
  expect(f).toEqual([]);
});
test('Stange und Griff liegen in der Faust, nicht am Handgelenk',async({page})=>{
  test.setTimeout(240000);
  await starten(page);
  const f=await page.evaluate(async()=>{
    await loadThree();const F=[],h=document.createElement('div');h.style.width='120px';document.body.append(h);
    const add=THREE.Scene.prototype.add;let S3=null;THREE.Scene.prototype.add=function(...a){S3=this;return add.apply(this,a)};
    for(const id of ['bank','rudern','latzug','klimm','langrudern','facepull','hammer','kbpress']){
      const P=patOf(id),G=gripOf(id);aniWT=G.wt;aniCAB=cabOf(id);aniMU=ex(id);const R=make3D(h,P,'3ds',G,id);
      const hand=S3.children.filter(o=>o.userData&&o.userData.hand);if(hand.length!==2)F.push(id+' Hände '+hand.length);
      for(const e of [0,.5,1]){R.set(e,0,0,0);const J=j3(P,e,G,id,0,0);hand.forEach(o=>{const d=o.localToWorld(new THREE.Vector3(...o.userData.mitte,0)).distanceTo(new THREE.Vector3(...J['w'+o.userData.hand]));if(d>1)F.push(id+' '+e+' '+d.toFixed(1))})}
      R.dispose();
    }
    THREE.Scene.prototype.add=add;return F;
  });
  expect(f).toEqual([]);
});
