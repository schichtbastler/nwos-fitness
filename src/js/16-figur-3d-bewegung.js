const GL3=(()=>{try{const c=document.createElement('canvas');return !!(c.getContext('webgl2')||c.getContext('webgl'))}catch(x){return false}})();
let threeP=null;
function loadThree(){
  if(typeof THREE!=='undefined')return Promise.resolve(true);
  if(threeP)return threeP;
  const urls=['./three.min.js','https://cdn.jsdelivr.net/npm/three@0.137.5/build/three.min.js','https://unpkg.com/three@0.137.5/build/three.min.js'];
  const tryIdx=i=>new Promise(res=>{
    if(i>=urls.length){res(false);return}
    const s=document.createElement('script');
    s.src=urls[i];
    s.onload=()=>res(typeof THREE!=='undefined'?true:tryIdx(i+1));
    s.onerror=()=>{s.remove();tryIdx(i+1).then(res)};
    document.head.appendChild(s);
  });
  threeP=tryIdx(0).then(ok=>{if(!ok)threeP=null;return ok});
  return threeP;
}
let r3=null,aniV=GL3?'3ds':'2d',aniCur=null;
const FLOOR_EX=new Set('floorpress lhfloor kbfloorpress'.split(' '));
const ALT_EX=new Set('khalt frontheben tap khrenegade'.split(' '));
const ONE_ARM_EX=new Set('khdrueckenein kbrudern kbswing1 einarmkabel seithebenkabel frontkabel kabelbrust aussenrot aussenrotkh konzcurl'.split(' '));
const OPEN_HAND_K=new Set('pu hold upd iw tap splus mc bird donk cobra sup roll cat trot lrot'.split(' '));
const STAND_STANCE_K=new Set('sq sqb dsq hg jsq wsit thr ohp curl raise shrug swing clean snatch hpull urow calf lpress'.split(' '));
const RELAX_HAND_K=new Set('jack armk schk pend wang sq dsq jsq wsit lg step calf ps hab hadd sleg lkick bridge sbridge crunch sit vup hollow rcrunch bicycle flut tt vs tuck'.split(' '));
function isBenchEx(P,id){return P.b==='flat'&&P.hy==null&&!FLOOR_EX.has(id)}
function fl3(P,J,id){
  if(isBenchEx(P,id))return J.H[1]+29;
  return P.fy!=null?P.fy:P.nf?152:P.fl?J.w[1]+5:P.a==='wrist'?160:P.a==='ankle'?152:P.b==='flat'?J.H[1]+10:P.b==='seat'?J.H[1]+42:P.b==='floor'?J.H[1]+8:P.b==='quad'?J.H[1]+34:152;
}

// Analytical 2-Bone Inverse Kinematics Solver
function solveIK2(a,t,L1,L2,pole){
  const dx=t[0]-a[0],dy=t[1]-a[1],dz=t[2]-a[2];
  let d=Math.hypot(dx,dy,dz);
  const maxD=L1+L2-0.08,minD=Math.abs(L1-L2)+0.15;
  if(d<1e-4)return [a[0]+pole[0]*L1,a[1]+pole[1]*L1,a[2]+pole[2]*L1];
  const ux=dx/d,uy=dy/d,uz=dz/d;
  const cd=Math.max(minD,Math.min(maxD,d));
  const cosA=Math.max(-1,Math.min(1,(L1*L1+cd*cd-L2*L2)/(2*L1*cd)));
  const sinA=Math.sqrt(Math.max(0,1-cosA*cosA));
  let px=pole[0]-a[0],py=pole[1]-a[1],pz=pole[2]-a[2];
  const pd=px*ux+py*uy+pz*uz;
  px-=pd*ux;py-=pd*uy;pz-=pd*uz;
  let pl=Math.hypot(px,py,pz);
  if(pl<1e-4){px=0;py=1;pz=0;const qd=px*ux+py*uy+pz*uz;px-=qd*ux;py-=qd*uy;pz-=qd*uz;pl=Math.hypot(px,py,pz)||1}
  px/=pl;py/=pl;pz/=pl;
  return [a[0]+ux*(L1*cosA)+px*(L1*sinA),a[1]+uy*(L1*cosA)+py*(L1*sinA),a[2]+uz*(L1*cosA)+pz*(L1*sinA)];
}

// Aufwärm- und Mobilitätsbewegungen. e läuft von 0 nach 1 und zurück, ph sagt, auf welchem Weg
const LUNGE_BACK_Z=-9;
function j3Mob(P,e,rep,ph){
  const SW=11.8,HW=6.9,UA=23,FA=21,TH=31,SH=31,k=P.k,mix=(a,b)=>a+(b-a)*e;
  const kreis=ph>=2?2*Math.PI-Math.PI*e:Math.PI*e; // voller Umlauf für Kreisbewegungen
  const o={e,stZ:HW,twist:0,spineFlex:0,scapRet:0,wristRollL:0,wristRollR:0,headNod:0,headTurn:0,footMode:'flat'};
  const beide=f=>['l','r'].forEach((s,i)=>f(s,i?1:-1));
  const rumpf=(pel,nk,phi=0)=>{ // phi: Drehung des Schultergürtels um die Wirbelsäule
    o.pel=pel;o.nk=nk;
    const dx=nk[0]-pel[0],dy=nk[1]-pel[1],L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L;
    beide((s,d)=>{o['h'+s]=[pel[0],pel[1],d*HW];o['s'+s]=[nk[0]-uy*Math.sin(phi)*d*SW,nk[1]+ux*Math.sin(phi)*d*SW,nk[2]+d*SW*Math.cos(phi)]});
    o.sp=[(pel[0]+nk[0])/2+uy*1.6,(pel[1]+nk[1])/2-ux*1.6,(pel[2]+nk[2])/2];
    o.hd=[nk[0]+ux*11,nk[1]+uy*11,nk[2]];
  };
  const arm=(s,W,pol)=>{o['w'+s]=W;o['e'+s]=solveIK2(o['s'+s],W,UA,FA,pol)};
  const bein=(s,Z,pol)=>{o['z'+s]=Z;o['k'+s]=solveIK2(o['h'+s],Z,TH,SH,pol)};

  if(k==='jack'){
    // Hampelmann: Beine springen auseinander, Arme seitlich über den Kopf
    const hop=4.2*Math.sin(Math.PI*e),sp=mix(7.4,27),hy=2.4+Math.sqrt(61.4*61.4-(sp-HW)*(sp-HW))+hop-.5;
    rumpf([0,hy,0],[0,hy+41,0]);
    beide((s,d)=>{
      bein(s,[0,2.4+hop,d*sp],[20,hy/2,d*(sp+2)]);
      const a=mix(8,166)*Math.PI/180,S=o['s'+s];
      arm(s,[3,S[1]-43.7*Math.cos(a),S[2]+d*43.7*Math.sin(a)],[S[0]+6,S[1]-10,S[2]+d*30]);
    });
    o.footMode=hop>1?'tiptoe':'flat';o.stZ=sp;return o;
  }
  if(k==='armk'||k==='schk'){
    rumpf([0,64,0],[0,105,0]);
    beide((s,d)=>bein(s,[0,2.4,d*8.4],[20,32,d*8.4]));
    if(k==='armk'){
      // Armkreisen: gestreckte Arme zur Seite, Hände beschreiben Kreise
      beide((s,d)=>{const S=o['s'+s];arm(s,[S[0]+11*Math.sin(kreis),S[1]+11*Math.cos(kreis),S[2]+d*42.2],[S[0]-8,S[1]-14,S[2]+d*22])});
    }else{
      // Schulterkreisen: vorn, oben, hinten, unten
      const x=3.6*Math.cos(kreis),y=4.4*Math.sin(kreis)+1.2;
      beide((s,d)=>{const S=o['s'+s]=[x,105+y,d*SW];arm(s,[x*.6+1.5,S[1]-43,d*(SW+3.4)],[S[0]-10,S[1]-22,d*(SW+7)])});
    }
    return o;
  }
  if(k==='pend'){
    // Beinpendeln: Standbein bleibt, eine Hand stützt sich an der Wand ab
    rumpf([0,64,0],[mix(1.5,-2.5),105,0]);
    bein('l',[0,2.4,-HW],[20,32,-HW]);
    const a=mix(-30,58)*Math.PI/180,kn=mix(24,8)*Math.PI/180,H=o.hr;
    o.kr=[H[0]+TH*Math.sin(a),H[1]-TH*Math.cos(a),HW+.6];
    o.zr=[o.kr[0]+SH*Math.sin(a-kn),o.kr[1]-SH*Math.cos(a-kn),HW+.8];
    arm('l',[14,92,-33],[o.sl[0]+4,70,-34]);
    arm('r',[2,71,19],[-8,82,40]);
    o.footMode='pend';return o;
  }
  if(k==='wang'){
    // Wall Angel: Rücken an der Wand, Arme gleiten seitlich nach oben
    rumpf([0,64,0],[0,105,0]);
    beide((s,d)=>{
      bein(s,[3,2.4,d*8.4],[22,32,d*8.4]);
      const S=o['s'+s],a=mix(76,158)*Math.PI/180,f=mix(172,176)*Math.PI/180;
      const E=o['e'+s]=[-2.5,S[1]-UA*Math.cos(a),S[2]+d*UA*Math.sin(a)];
      o['w'+s]=[-3.5,E[1]-FA*Math.cos(f),E[2]+d*FA*Math.sin(f)];
    });
    o.scapRet=.6;return o;
  }
  if(k==='lrot'){
    // Tiefer Ausfallschritt: Ellbogen zum vorderen Fuß, dann Arm zur Decke drehen
    const phi=mix(-.38,1.12);
    rumpf([0,mix(23,26),0],[mix(37,32),mix(41,51),0],phi);
    bein('r',[31,2.4,9.5],[34,70,12]);
    bein('l',[-57,7.6,LUNGE_BACK_Z],[-22,-14,LUNGE_BACK_Z]);
    arm('l',[42,3,-13],[30,12,-34]);
    const S=o.sr,t=Math.min(1,e*1.15);
    const tief=[43,5,-2],hoch=[S[0]-2,S[1]+43,S[2]+3],bogen=Math.sin(Math.PI*t);
    arm('r',[0,1,2].map(i=>tief[i]+(hoch[i]-tief[i])*t+(i===2?bogen*20:0)),[S[0]-16,S[1]-16,S[2]+14]);
    o.headTurn=-mix(0,.75);o.footMode='lrot';return o;
  }
  // Ab hier Vierfüßlerstand: Hände unter den Schultern, Knie unter der Hüfte
  const hy=35.5,ny=45.5,nx=39.5;
  rumpf([0,hy,0],[nx,ny,0],k==='trot'?mix(-.12,.95):0);
  beide((s,d)=>{o['k'+s]=[1.5,4.6,d*8.2];o['z'+s]=[-29,4.4,d*8.2]});
  o.footMode='quad';
  beide((s,d)=>arm(s,[nx+2,3,d*(SW+1)],[nx-20,20,d*(SW+8)]));
  if(k==='cat'){
    // e=0: Rücken hängt durch, Blick nach vorn. e=1: Rücken rund, Kopf hängt
    o.sp=[nx*.5,mix(hy-6,hy+20),0];
    const n=mix(.62,-.55);
    o.hd=[nx+11*Math.cos(n),ny+11*Math.sin(n),0];
    o.spineFlex=mix(-.6,1);
  }else if(k==='trot'){
    // Hand am Hinterkopf, der Ellbogen dreht zur Decke
    const S=o.sr;arm('r',[o.hd[0]-1,o.hd[1]+5.5,o.hd[2]+4],[S[0]+4,S[1]+mix(-22,34),S[2]+mix(14,20)]);
    o.headTurn=-mix(-.15,.3);
  }else if(k==='bird'){
    // Arm und gegenüberliegendes Bein strecken, danach Seitenwechsel
    const a=rep%2?'l':'r',b=rep%2?'r':'l',da=a==='r'?1:-1,S=o['s'+a],H=o['h'+b];
    const w0=[nx+2,3,da*(SW+1)],w1=[S[0]+42.5,S[1]+5,S[2]];
    const lift=[0,1,2].map(i=>w0[i]+(w1[i]-w0[i])*e);
    arm(a,lift,[S[0]+mix(-20,10),S[1]-26,S[2]+da*10]);
    const z0=o['z'+b],z1=[H[0]-61.9,H[1]+1,-da*HW];
    bein(b,[0,1,2].map(i=>z0[i]+(z1[i]-z0[i])*e),[H[0]+8,H[1]-60,-da*8.2]);
  }
  return o;
}

// Biomechanical 3D Skeleton & Kinematics Solver (v7: Real Machine & Cable Alignment)
// Richtige Bewegung. Aufgerufen wird j3 aus 16b, das bei Bedarf einen typischen Fehler einbaut.
function j3Richtig(P,e,G,id,rep=0,ph=0){
  if(V3[id]){ // eigene Haltung für diese Übung, siehe 16a
    const o=V3[id](e,rep,ph,G),g=(G&&G.k)||'';
    if(o.wristRollL==null)o.wristRollL=g==='U'?Math.PI:g==='N'?Math.PI/2:0;
    if(o.wristRollR==null)o.wristRollR=g==='U'||g==='K'?Math.PI:g==='N'?-Math.PI/2:0;
    return o;
  }
  if(P.mob||P.k==='wang'||P.k==='bird')return j3Mob(P,e,rep,ph);
  const SW=11.8,HW=6.9,UA=23,FA=21,TH=31,SH=31;
  const k=P.k||'';
  const gw=(G&&G.gw)||24,sw=(G&&G.sw)||14;
  let twist=0,spineFlex=0,scapRet=0,wristRollL=0,wristRollR=0,headNod=0,headTurn=0;

  const gk=(G&&G.k)||'';
  if(gk==='U'){wristRollL=Math.PI;wristRollR=Math.PI}
  else if(gk==='N'){wristRollL=Math.PI/2;wristRollR=-Math.PI/2}
  else if(gk==='K'){wristRollL=0;wristRollR=Math.PI}
  if(id==='zottman'){
    const flip=ph===0?Math.PI:(ph===1?Math.PI*(1-e):0);
    wristRollL=flip;wristRollR=flip;
  }

  // === DEDICATED HIGH-REALISM MACHINE KINEMATICS ===

  // A) 45° BEINPRESSE (presse, beinpresseein) — Exact match to real 45° sled machine!
  if(k==='lpress'){
    const pel=[-22,25,0];
    const tRad=46*Math.PI/180; // 46° reclined backrest
    const nk=[pel[0]-41*Math.sin(tRad),pel[1]+41*Math.cos(tRad),0];
    const hd=[nk[0]-11.5*Math.sin(tRad),nk[1]+11.5*Math.cos(tRad),0];
    const sl=[nk[0],nk[1],-SW],sr=[nk[0],nk[1],SW];
    // Hands grip the two side handles beside the hips
    const wl=[pel[0]+1,pel[1]+2,-14.8],wr=[pel[0]+1,pel[1]+2,14.8];
    const el=solveIK2(sl,wl,UA,FA,[sl[0]+6,sl[1]-18,-18]);
    const er=solveIK2(sr,wr,UA,FA,[sr[0]+6,sr[1]-18,18]);
    const hl=[pel[0],pel[1],-HW],hr=[pel[0],pel[1],HW];
    // True 40° sled rail travel: e=0 (deep ~84° bend) -> e=1 (soft ~158° extension, zero hyperextension!)
    const rAng=40*Math.PI/180,rx=Math.cos(rAng),ry=Math.sin(rAng);
    const s=39.2+19.4*e; // exact hip-to-ankle distance: 39.2 -> 58.6 (< 62.0!)
    const fz=id==='beinpresseein'?4.5:9.2;
    const zr=[pel[0]+rx*s,pel[1]+2+ry*s,fz];
    const kr=solveIK2(hr,zr,TH,SH,[pel[0]+4,pel[1]+68,fz+2.5]);
    let zl,kl;
    if(id==='beinpresseein'){
      // Left resting leg placed down comfortably on base footrest
      zl=[pel[0]+22,6.5,-11.5];
      kl=solveIK2(hl,zl,TH,SH,[pel[0]+26,pel[1]+14,-12.5]);
    }else{
      zl=[pel[0]+rx*s,pel[1]+2+ry*s,-fz];
      kl=solveIK2(hl,zl,TH,SH,[pel[0]+4,pel[1]+68,-fz-2.5]);
    }
    const dx=nk[0]-pel[0],dy=nk[1]-pel[1],len=Math.hypot(dx,dy)||1;
    const sp=[(pel[0]+nk[0])/2+(dy/len)*1.2,(pel[1]+nk[1])/2-(dx/len)*1.2,0];
    return {hl,hr,kl,kr,zl,zr,pel,sp,nk,hd,sl,sr,el,er,wl,wr,footMode:'lpress',e,stZ:fz,twist:0,spineFlex:0,scapRet:0.3,wristRollL:Math.PI/2,wristRollR:-Math.PI/2,headNod:0.14,headTurn:0,railAng:rAng};
  }

  // B) LATZUG (latzug, latuntergriff, latzugeng, einarmkabel) — Real seated lat-pulldown mechanics!
  if(k==='lat'){
    const pel=[-4,35,0];
    const lean=(5+9*e)*Math.PI/180; // natural subtle 5° -> 14° lean back as bar pulls to upper chest
    const nk=[pel[0]-41*Math.sin(lean),pel[1]+41*Math.cos(lean),0];
    const hd=[nk[0]-11*Math.sin(lean*.6),nk[1]+11*Math.cos(lean*.6),0];
    const sl=[nk[0],nk[1],-SW],sr=[nk[0],nk[1],SW];
    const hl=[pel[0],pel[1],-HW],hr=[pel[0],pel[1],HW];
    // Thighs horizontal under thigh roller pads, shins vertical, feet planted flat on floor!
    const kl=[pel[0]+30.5,35.5,-8.6],kr=[pel[0]+30.5,35.5,8.6];
    const zl=[pel[0]+31.5,2.4,-8.6],zr=[pel[0]+31.5,2.4,8.6];
    const wide=gw>=30||id==='latzug';
    const narrow=gw<=16||id==='latzugeng';
    const wz=wide?22.5:narrow?9.2:14.5;
    const isOne=ONE_ARM_EX.has(id);
    // Smooth vertical pull from overhead stretch (y=118) down to upper chest (y=80)
    const wx=4.5+3.5*e,wy=118.0-37.5*e;
    const wr=[wx,wy,isOne?11.5:wz];
    const er=solveIK2(sr,wr,UA,FA,[sr[0]+10,sr[1]-26,wz+10]);
    let wl,el;
    if(isOne){
      wl=[pel[0]+8,pel[1]+2,-SW-2.5];
      el=solveIK2(sl,wl,UA,FA,[sl[0]-8,sl[1]-20,-SW-6]);
      twist=0.14*e;
    }else{
      wl=[wx,wy,-wz];
      el=solveIK2(sl,wl,UA,FA,[sl[0]+10,sl[1]-26,-wz-10]);
    }
    const dx=nk[0]-pel[0],dy=nk[1]-pel[1],len=Math.hypot(dx,dy)||1;
    const sp=[(pel[0]+nk[0])/2+(dy/len)*1.6,(pel[1]+nk[1])/2-(dx/len)*1.6,0];
    return {hl,hr,kl,kr,zl,zr,pel,sp,nk,hd,sl,sr,el,er,wl,wr,footMode:'flat',e,stZ:8.6,twist,spineFlex:-0.18*e,scapRet:e*.9,wristRollL,wristRollR,headNod:0.08*e,headTurn:0};
  }

  // C) SITZENDES RUDERN (rudern, seilrudern, bandrudern, ruderm) — Clean rowing bench / chest-pad row!
  if(k==='row'){
    const isMach=id==='ruderm';
    const pel=[-14,32,0];
    const lean=(isMach?6:(8-12*e))*Math.PI/180; // reach slightly forward at e=0, proud upright chest at e=1
    const nk=[pel[0]+41*Math.sin(lean),pel[1]+41*Math.cos(lean),0];
    const hd=[nk[0]+11*Math.sin(lean*.6),nk[1]+11*Math.cos(lean*.6),0];
    const sl=[nk[0],nk[1],-SW],sr=[nk[0],nk[1],SW];
    const hl=[pel[0],pel[1],-HW],hr=[pel[0],pel[1],HW];
    let kl,kr,zl,zr,fm='flat';
    if(isMach){
      kl=[pel[0]+30.5,32.5,-8.5];kr=[pel[0]+30.5,32.5,8.5];
      zl=[pel[0]+31.5,2.4,-8.5];zr=[pel[0]+31.5,2.4,8.5];
    }else{
      // Seated cable row: legs extended slightly bent toward front footplate
      kl=[pel[0]+27.5,28.5,-8.5];kr=[pel[0]+27.5,28.5,8.5];
      zl=[pel[0]+54.0,16.0,-9.0];zr=[pel[0]+54.0,16.0,9.0];
      fm='rowfoot';
    }
    const gk=(G&&G.gk)||'',breit=gk==='breit',unter=gk==='unter',seil=id==='seilrudern';
    const wz=seil?7.5+5.5*e:breit?27:unter?13:gk==='mittel'||isMach?14.5:8.2;
    const wy=seil?nk[1]-6:pel[1]+(breit?24:unter?14:17);
    const wx=nk[0]+Math.min(41.5,Math.sqrt(43.4*43.4-(wz-SW)**2-(nk[1]-wy)**2))*(1-e)+(breit?14:11)*e;
    const wl=[wx,wy,-wz],wr=[wx,wy,wz];
    const po=breit?[-14,-2,34]:[-20,-14,10],roll=G&&G.k==='U'?Math.PI:G&&G.k==='O'?0:Math.PI/2;
    const el=solveIK2(sl,wl,UA,FA,[sl[0]+po[0],sl[1]+po[1],-wz-po[2]]);
    const er=solveIK2(sr,wr,UA,FA,[sr[0]+po[0],sr[1]+po[1],wz+po[2]]);
    const dx=nk[0]-pel[0],dy=nk[1]-pel[1],len=Math.hypot(dx,dy)||1;
    const sp=[(pel[0]+nk[0])/2+(dy/len)*1.4,(pel[1]+nk[1])/2-(dx/len)*1.4,0];
    return {hl,hr,kl,kr,zl,zr,pel,sp,nk,hd,sl,sr,el,er,wl,wr,footMode:fm,e,stZ:8.8,twist:0,spineFlex:-0.14*e,scapRet:e*.95,wristRollL:roll,wristRollR:roll===Math.PI/2?-roll:roll,headNod:0,headTurn:0};
  }

  // D) BEINSTRECKER (lext) & BEINBEUGER (lcurl) — Exact knee-pivot machine kinematics!
  if(k==='lext'||k==='lcurl'){
    const pel=[-10,44,0];
    const lean=12*Math.PI/180; // comfortable 12° reclined seat backrest
    const nk=[pel[0]-41*Math.sin(lean),pel[1]+41*Math.cos(lean),0];
    const hd=[nk[0]-11*Math.sin(lean*.8),nk[1]+11*Math.cos(lean*.8),0];
    const sl=[nk[0],nk[1],-SW],sr=[nk[0],nk[1],SW];
    const hl=[pel[0],pel[1],-HW],hr=[pel[0],pel[1],HW];
    // Thighs rest flat on the seat pad
    const kl=[pel[0]+30.5,44.0,-8.5],kr=[pel[0]+30.5,44.0,8.5];
    // Hands hold side seat handles
    const wl=[pel[0]+8,41.5,-14.5],wr=[pel[0]+8,41.5,14.5];
    const el=solveIK2(sl,wl,UA,FA,[sl[0]-8,sl[1]-20,-16]);
    const er=solveIK2(sr,wr,UA,FA,[sr[0]-8,sr[1]-20,16]);
    // Lower leg swings cleanly around knee joint:
    // lext: -88° (down) -> -6° (horizontal extended); lcurl: -10° (extended) -> -95° (curled under seat)
    const shAng=(k==='lext'?(-88+82*e):(-10-86*e))*Math.PI/180;
    const zl=[kl[0]+SH*Math.cos(shAng),kl[1]+SH*Math.sin(shAng),-8.5];
    const zr=[kr[0]+SH*Math.cos(shAng),kr[1]+SH*Math.sin(shAng),8.5];
    const dx=nk[0]-pel[0],dy=nk[1]-pel[1],len=Math.hypot(dx,dy)||1;
    const sp=[(pel[0]+nk[0])/2+(dy/len)*1.3,(pel[1]+nk[1])/2-(dx/len)*1.3,0];
    return {hl,hr,kl,kr,zl,zr,pel,sp,nk,hd,sl,sr,el,er,wl,wr,footMode:'aligned',e,stZ:8.5,twist:0,spineFlex:0,scapRet:0.2,wristRollL:Math.PI/2,wristRollR:-Math.PI/2,headNod:0,headTurn:0};
  }

  // === FRONT-PLANE EXERCISES ===
  if(P.v==='f'){
    const R=Math.PI/180,A=P.A,B=P.B,v=(key,d=0)=>{const a=A[key]??d,b=B[key]??d;return a+(b-a)*e};
    const ua=v('ua'),fa=v('fa'),lg=v('lg'),l1=v('lg1'),L=v('ln'),tw=A.tw!=null?v('tw'):null;
    const sn=x=>Math.sin(x*R),cs=x=>Math.cos(x*R),hy=64,o={},lgs=[A.lg1!=null?3:lg,A.lg1!=null?l1:lg];
    const ty=hy+41*cs(L),tz=41*sn(L);
    const isOne=ONE_ARM_EX.has(id);
    if(tw!=null){twist=tw*0.024;headTurn=twist*0.65};
    [0,1].forEach(i=>{
      const d=i?1:-1,a=lgs[i],side='lr'[i];
      const st=k==='hab'||k==='hadd'||k==='sleg'?HW:Math.max(HW,sw*.34);
      o['h'+side]=[0,hy,d*HW];
      o['k'+side]=[0,hy-31*cs(a),d*(st+31*sn(a))];
      o['z'+side]=[0,Math.max(2.4,hy-62*cs(a)),d*(st+62*sn(a))];
      const S=[Math.sin(twist)*d*SW*.45,ty,tz+d*SW*Math.cos(twist)];o['s'+side]=S;
      if(isOne&&i===0){
        o['e'+side]=[1.2,S[1]-22.5,S[2]-1.6];
        o['w'+side]=[3.6,S[1]-42,S[2]-1.2];
        return;
      }
      if(tw!=null){
        const W=[18,ty-15,tw*.62];
        o['e'+side]=solveIK2(S,W,UA,FA,[S[0]+6,S[1]-14,S[2]+d*12]);
        o['w'+side]=W;
      }else if(k==='fly'){
        const ang=(1-e)*1.12+.22,arcR=37;
        const W=[Math.cos(ang)*arcR-4,S[1]-4,d*(2.8+Math.sin(ang)*29)];
        o['e'+side]=solveIK2(S,W,UA,FA,[S[0]-4,S[1]-12,S[2]+d*26]);
        o['w'+side]=W;
        scapRet=(1-e)*.8;
      }else if(k==='pa'){
        const ang=e*1.12+.2,arcR=36;
        const W=[Math.cos(ang)*arcR-3,S[1]-3,d*(3.5+Math.sin(ang)*28)];
        o['e'+side]=solveIK2(S,W,UA,FA,[S[0]-6,S[1]-10,S[2]+d*26]);
        o['w'+side]=W;
        scapRet=e*.9;
      }else if(k==='sr'){
        const scapX=7.5*Math.sin(ua*R);
        const W=[scapX+2.5,S[1]-39*cs(ua),S[2]+d*(3.2+39*sn(ua))];
        o['e'+side]=solveIK2(S,W,UA,FA,[S[0]-6,S[1]+10,S[2]+d*20]);
        o['w'+side]=W;
      }else if(k==='er'||k==='ir'){
        const rotAng=fa*R;
        const E=[S[0]+1,S[1]-22.5,S[2]+d*1.5];
        o['e'+side]=E;
        o['w'+side]=[E[0]+20*Math.cos(rotAng*.75),E[1]-1,E[2]+d*18*Math.sin(rotAng*.75)];
      }else{
        const E=[2.5,S[1]-23*cs(ua),S[2]+d*23*sn(ua)];
        o['e'+side]=E;
        o['w'+side]=[4.5,E[1]-21*cs(fa),E[2]+d*21*sn(fa)];
      }
    });
    o.pel=[0,hy,0];o.nk=[0,ty,tz];
    o.sp=[1.6,(hy+ty)/2,tz*.5];
    o.hd=[1.4,ty+12*cs(L),tz+12*sn(L)];
    o.footMode='flat';
    o.twist=twist;o.spineFlex=0;o.scapRet=scapRet;o.wristRollL=wristRollL;o.wristRollR=wristRollR;
    o.headNod=0;o.headTurn=headTurn;o.e=e;o.stZ=HW;
    return o;
  }

  // === SIDE-PLANE EXERCISES WITH 3D BIOMECHANICAL IK ===
  const J=jt(P,e),f=fl3(P,J,id);
  const c=(p,z=0)=>[p[0]-100,f-p[1],z];
  let stZ=HW;
  if(STAND_STANCE_K.has(k)){
    stZ=sw>=38?13.6:sw>=30?11.4:sw>=22?9.4:7.6;
  }
  const sqFlare=(k==='sq'||k==='sqb'||k==='dsq'||k==='thr'||k==='jsq'||k==='wsit')?2.4*e:0;
  const kZ=HW+(stZ-HW)*.85+sqFlare;

  let ez=SW,wz=SW;
  if(k==='bp'){
    const narrow=gw<=16||id==='engbank'||id==='khbankeng';
    wz=narrow?9.5:17.8;ez=narrow?11.0+1.8*e:13.8+5.2*e;
    scapRet=0.45+0.45*e;
  }else if(k==='pu'){
    const diam=id==='diamant',arch=id==='archer';
    wz=diam?4.2:arch?21.5:15.4;ez=diam?12.2+3.5*e:arch?15.8+4.2*e:12.6+4.8*e;
  }else if(k==='pull'||k==='hlr'||k==='hang'||k==='scap'||k==='arow'){
    const wide=gw>=30||id==='klimmbreit',sehr=id==='klimmbreit';
    const narrow=gw<=16||id==='klimmeng';
    wz=sehr?28:wide?19.6:narrow?9.4:14.6;ez=sehr?20+4.6*e:wide?14.8+4.6*e:narrow?10.6+1.6*e:12.8+2.8*e;
    scapRet=e*.9;
  }else if(k==='sqb'){
    wz=20.6;ez=17.8;scapRet=0.7;
  }else if(k==='ohp'||k==='ohps'||k==='thr'){
    wz=15.0;ez=14.4-1.6*e;
  }else if(k==='brow'||k==='rr'){
    const br=G&&G.gk==='breit';wz=br?25:13.6;ez=br?25+9*e:12.4+2.6*e;scapRet=e*.9;
  }else if(k==='fp'){
    wz=5.2+11.4*e;ez=9.5+11.0*e;scapRet=e*1.0;
  }else if(k==='skull'||k==='otri'){
    wz=7.2;ez=9.4;
  }else if(k==='dip'){
    wz=14.0;ez=14.0+1.8*e;
  }else if(k==='hold'||k==='upd'){
    wz=8.8;ez=12.0;
  }else if(k==='crunch'||k==='sit'||k==='bicycle'){
    wz=9.4;ez=16.8;
    spineFlex=k==='sit'?e*1.15:e*0.85;
    if(k==='bicycle'){twist=(e-.5)*1.1;headTurn=twist*.6}
  }else if(k==='hg'||k==='srdl'||k==='clean'||k==='snatch'||k==='hpull'||k==='urow'){
    const isKb=aniWT==='kb';
    wz=isKb?4.2:14.2;ez=isKb?9.4:13.8;
    scapRet=0.45;
  }else if(k==='swing'){
    wz=4.2;ez=9.4;
  }else if(k==='curl'||k==='curls'){
    wz=12.2;ez=11.5;
  }else if(k==='tri'){
    wz=8.2;ez=10.8;
  }

  let hl=c(J.H,-HW),hr=c(J.H,HW),kl=c(J.k1,-kZ),kr=c(J.k2,kZ),zl=c(J.z1,-stZ),zr=c(J.z2,stZ);
  let pel=c(J.H,0),nk=c(J.s,0),hd=c(J.h,0);
  let sl=c(J.s,-SW),sr=c(J.s,SW),el=c(J.el,-ez),er=c(J.el,ez),wl=c(J.w,-wz),wr=c(J.w,wz);

  // 1) Deadlift / RDL / Sumo
  if(k==='hg'){
    const J0=jt(P,0),z0=c(J0.z1,0);
    const barX=z0[0]+8.5;
    const barY=Math.max(13.5,sl[1]-41.5+1.5*e);
    wl=[barX,barY,-wz];wr=[barX,barY,wz];
    el=solveIK2(sl,wl,UA,FA,[sl[0]-10,sl[1]-10,-wz-3]);
    er=solveIK2(sr,wr,UA,FA,[sr[0]-10,sr[1]-10,wz+3]);
    headNod=-0.22*e;
  }

  // 2) Bench Press / Incline / Floor Press
  if(k==='bp'){
    const isInc=id==='schraeg'||id==='khschraeg'||id==='schraegmasch';
    if(isInc){
      const rad=28*Math.PI/180,ca=Math.cos(rad),sa=Math.sin(rad);
      const rotP=pt=>{const dx=pt[0]-pel[0],dy=pt[1]-pel[1];return [pel[0]+dx*ca+dy*sa,pel[1]-dx*sa+dy*ca,pt[2]]};
      nk=rotP(nk);hd=rotP(hd);sl=rotP(sl);sr=rotP(sr);
      const topX=sl[0]+8,topY=sl[1]+41;
      const botX=sl[0]+15,botY=sl[1]+16;
      const bx=topX+(botX-topX)*e,by=topY+(botY-topY)*e;
      wl=[bx,by,-wz];wr=[bx,by,wz];
    }else{
      const topX=sl[0]+3.5,topY=sl[1]+41.5;
      const botX=sl[0]+11.5,botY=sl[1]+(FLOOR_EX.has(id)?16:12.5);
      const bx=topX+(botX-topX)*Math.pow(e,.85),by=topY+(botY-topY)*e;
      wl=[bx,by,-wz];wr=[bx,by,wz];
    }
    el=solveIK2(sl,wl,UA,FA,[sl[0]+22,sl[1]-16,-wz-12]);
    er=solveIK2(sr,wr,UA,FA,[sr[0]+22,sr[1]-16,wz+12]);
  }

  // 3) Pull-ups / Chin-ups / Hang / Scap Pull
  if(k==='pull'||k==='hang'||k==='scap'){
    const J0=jt(P,0),w0=c(J0.w,0);
    wl=[w0[0],w0[1],-wz];wr=[w0[0],w0[1],wz];
    el=solveIK2(sl,wl,UA,FA,[sl[0]+14,sl[1]-18,-wz-4]);
    er=solveIK2(sr,wr,UA,FA,[sr[0]+14,sr[1]-18,wz+4]);
    spineFlex=-0.28*e;
    const kb=0.58+0.12*e;
    kl=[hl[0]+6,hl[1]-29,-HW-0.5];kr=[hr[0]+6,hr[1]-29,HW+0.5];
    zl=[kl[0]-SH*Math.sin(kb),kl[1]-SH*Math.cos(kb),-HW*0.6];
    zr=[kr[0]-SH*Math.sin(kb),kr[1]-SH*Math.cos(kb),HW*0.6];
    headNod=0.18*e;
  }

  // 4) Dips
  if(k==='dip'){
    const J0=jt(P,0),w0=c(J0.w,0);
    wl=[w0[0],w0[1],-wz];wr=[w0[0],w0[1],wz];
    el=solveIK2(sl,wl,UA,FA,[sl[0]-24,sl[1]+6,-wz-4]);
    er=solveIK2(sr,wr,UA,FA,[sr[0]-24,sr[1]+6,wz+4]);
  }

  // 5) Push-ups
  if(k==='pu'){
    const J0=jt(P,0),w0=c(J0.w,0);
    wl=[w0[0],2.0,-wz];wr=[w0[0],2.0,wz];
    el=solveIK2(sl,wl,UA,FA,[sl[0]-22,sl[1]+14,-wz-10]);
    er=solveIK2(sr,wr,UA,FA,[sr[0]-22,sr[1]+14,wz+10]);
  }

  // 6) Arnold Press
  if(id==='arnold'){
    const rot=Math.min(1,e*1.45);
    wristRollL=Math.PI*(1-rot);wristRollR=-Math.PI*(1-rot);
    const baseZ=8.5+7.0*rot,baseX=11.5*(1-rot)+2.0*rot;
    const wy=sl[1]+8+33*e;
    wl=[sl[0]+baseX,wy,-baseZ];wr=[sr[0]+baseX,wy,baseZ];
    el=solveIK2(sl,wl,UA,FA,[sl[0]+16*(1-rot)-4*rot,sl[1]-14,-baseZ-10*rot]);
    er=solveIK2(sr,wr,UA,FA,[sr[0]+16*(1-rot)-4*rot,sr[1]-14,baseZ+10*rot]);
  }

  // 7) Overhead Press
  if((k==='ohp'||k==='ohps')&&id!=='arnold'){
    const headShift=-3.2*Math.sin(Math.PI*e)+1.6*e;
    hd=[hd[0]+headShift,hd[1],hd[2]];
    el=solveIK2(sl,wl,UA,FA,[sl[0]+16,sl[1]-16,-wz-3]);
    er=solveIK2(sr,wr,UA,FA,[sr[0]+16,sr[1]-16,wz+3]);
  }

  // 8) Barbell Squat
  if(k==='sqb'){
    const bx=nk[0]-3.5,by=nk[1]-1.5;
    wl=[bx,by,-wz];wr=[bx,by,wz];
    el=solveIK2(sl,wl,UA,FA,[sl[0]-18,sl[1]-22,-wz-4]);
    er=solveIK2(sr,wr,UA,FA,[sr[0]-18,sr[1]-22,wz+4]);
    headNod=-0.12*e;
  }

  // 9) Incline Curl reclined back
  if(id==='inclinecurl'){
    const rad=30*Math.PI/180;
    nk=[pel[0]-41*Math.sin(rad),pel[1]+41*Math.cos(rad),0];
    hd=[nk[0]-11*Math.sin(rad*.8),nk[1]+11*Math.cos(rad*.8),0];
    sl=[nk[0],nk[1],-SW];sr=[nk[0],nk[1],SW];
    el=[sl[0]+1,sl[1]-22.8,-SW-1];er=[sr[0]+1,sr[1]-22.8,SW+1];
    const ca=(15+125*e)*Math.PI/180;
    wl=[el[0]+FA*Math.sin(ca),el[1]-FA*Math.cos(ca),-SW-1];
    wr=[er[0]+FA*Math.sin(ca),er[1]-FA*Math.cos(ca),SW+1];
  }

  // 10) Ground feet for elevated bench press & seated exercises
  if(isBenchEx(P,id)){
    const fx=pel[0]+34;
    kl=[pel[0]+26,pel[1]+4,-stZ-1.5];kr=[pel[0]+26,pel[1]+4,stZ+1.5];
    zl=[fx,2.4,-stZ-2.5];zr=[fx,2.4,stZ+2.5];
  }else if(P.b==='seat'){
    zl[1]=2.4;zr[1]=2.4;
  }

  // 11) Alternating & unilateral exercises
  if(ALT_EX.has(id)||k==='tap'||k==='rr'){
    const Jr=jt(P,0.02);
    if(rep%2===0){el=c(Jr.el,-ez);wl=c(Jr.w,-wz);twist=0.14*e}
    else{er=c(Jr.el,ez);wr=c(Jr.w,wz);twist=-0.14*e}
  }else if(ONE_ARM_EX.has(id)){
    el=[sl[0]-1,sl[1]-22,-SW-1.5];
    wl=[sl[0]+2,sl[1]-41,-SW-1.2];
    twist=0.12*e;
  }

  const dx=nk[0]-pel[0],dy=nk[1]-pel[1],len=Math.hypot(dx,dy)||1;
  const fx=dy/len,fy=-dx/len;
  const curveAmt=1.6-spineFlex*5.2;
  const sp=[(pel[0]+nk[0])/2+fx*curveAmt,(pel[1]+nk[1])/2+fy*curveAmt,0];

  if(P.a==='ankle'&&k!=='calf'&&k!=='jsq'&&k!=='step'){
    const minY=Math.min(zl[1],zr[1]);
    if(Math.abs(minY-2.4)>0.1&&minY<14){
      const sh=2.4-minY;
      [hl,hr,kl,kr,zl,zr,pel,sp,nk,hd,sl,sr,el,er,wl,wr].forEach(p=>p[1]+=sh);
    }
  }

  const footMode=k==='calf'?'tiptoe':(k==='pu'||k==='hold'||k==='upd'||k==='mc'||k==='tap'||k==='splus'||k==='rr'||k==='iw')?'plank':(k==='lg'?'lunge':(P.b==='flat'&&!isBenchEx(P,id)||P.b==='floor'||P.b==='quad'||k==='pull'||k==='hlr'||k==='dip'||k==='hang'||k==='scap'?'aligned':'flat'));
  if(k==='rfly'){
    // Reverse Butterfly: Arme öffnen sich auf Schulterhöhe zur Seite, Ende auf einer Linie mit den Schultern
    const w=(6+82*e)*Math.PI/180;
    [[sl,el,wl,-1],[sr,er,wr,1]].forEach(([S,El,W,d])=>{
      W[0]=S[0]+43*Math.cos(w);W[1]=S[1]-1;W[2]=S[2]+d*43*Math.sin(w);
      const m=solveIK2(S,W,UA,FA,[S[0]+20*Math.cos(w)-14*Math.sin(w),S[1]-3,S[2]+d*(20*Math.sin(w)+14*Math.cos(w))]);
      for(let q=0;q<3;q++)El[q]=m[q];
    });
  }
  if(id==='klimmbreit'){
    // Sehr breiter Griff: Der Körper hängt höher, weil die Arme schräg nach außen gehen
    const l=Math.hypot(wr[0]-sr[0],wr[2]-sr[2]),d=wr[1]-sr[1]-Math.sqrt(43.7*43.7-l*l);
    if(d>0)new Set([pel,sp,nk,hd,sl,sr,hl,hr,kl,kr,zl,zr]).forEach(p=>{p[1]+=d});
    [[sl,el,wl,-1],[sr,er,wr,1]].forEach(([S,E,W,q])=>solveIK2(S,W,UA,FA,[S[0]-4,S[1]-6-34*e,S[2]+q*(40-10*e)]).forEach((v,i)=>{E[i]=v}));
  }
  if(k==='brow'&&G&&G.gk==='breit')[[sl,el,wl,-1],[sr,er,wr,1]].forEach(([S,E,W,d])=>{
    // Breiter Griff: Ellbogen wandern nach außen oben, die Stange zum unteren Brustkorb
    W[0]+=13*e;W[1]+=6*e;const D=W.map((v,i)=>v-S[i]),l=Math.hypot(...D);if(l>43.6)D.forEach((v,i)=>{W[i]=S[i]+v*43.6/l});
    solveIK2(S,W,UA,FA,[S[0]-8,S[1]+20*e-4,S[2]+d*(26+20*e)]).forEach((v,i)=>{E[i]=v});
  });
  return {hl,hr,kl,kr,zl,zr,pel,sp,nk,hd,sl,sr,el,er,wl,wr,footMode,e,stZ,twist,spineFlex,scapRet,wristRollL,wristRollR,headNod,headTurn};
}
