
function make3D(host,P,view,G,id){
  const T=THREE,w=Math.min(host.clientWidth||340,460),h=356;host.innerHTML='';
  const dark=curTheme==='dark',mu=!!(aniMU&&aniMUon),isAnat=aniStyle==='anat'||mu; // mu: Muskelfigur ohne Kleidung
  const bgHex=dark?0x111927:0xe5ecf4;
  const rd=new T.WebGLRenderer({antialias:true,alpha:false});
  rd.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  rd.setSize(w,h);
  rd.shadowMap.enabled=true;
  rd.shadowMap.type=T.PCFSoftShadowMap;
  rd.toneMapping=T.ACESFilmicToneMapping;
  rd.toneMappingExposure=dark?1.18:1.08;
  rd.outputEncoding=T.sRGBEncoding;
  rd.domElement.style.cssText='width:100%;height:auto;display:block;touch-action:none;border-radius:10px;cursor:grab';
  host.appendChild(rd.domElement);

  const sc=new T.Scene();
  sc.background=new T.Color(bgHex);
  sc.fog=new T.Fog(bgHex,440,880);
  const cam=new T.PerspectiveCamera(31,w/h,1,2000);

  const envRT=mkStudioEnv(rd);
  if(envRT)sc.environment=envRT.texture;

  sc.add(new T.HemisphereLight(dark?0xe0eeff:0xffffff,dark?0x1e293b:0x8a9cb3,dark?.68:.74));
  const dl=new T.DirectionalLight(0xfff5e8,dark?1.35:1.22);
  dl.position.set(118,258,158);dl.castShadow=true;
  dl.shadow.mapSize.set(1024,1024);dl.shadow.bias=-0.0004;dl.shadow.normalBias=0.62;
  Object.assign(dl.shadow.camera,{left:-165,right:165,top:175,bottom:-165,near:20,far:720});
  sc.add(dl);
  const fill=new T.DirectionalLight(0xcbe2ff,0.54);fill.position.set(-148,118,-75);sc.add(fill);
  const rim=new T.DirectionalLight(0x70b2ff,dark?.94:.64);rim.position.set(-92,185,-188);sc.add(rim);

  const floorTex=mkStudioFloorTex(dark);
  const skinTex=mkSkinTex(isAnat);
  const hairTex=mkHairTex();
  const fabricBump=mkFabricTex('#eef2f6');
  const shortsTex=mkFabricTex(isAnat?'#64748b':'#242f40');
  const shirtCapTex=mkFabricTex(isAnat?'#cbd5e1':'#224472');
  const shadowTex=mkContactShadowTex();

  const fl=new T.Mesh(new T.CircleGeometry(360,56),new T.MeshStandardMaterial({map:floorTex,roughness:.84,metalness:.05,envMapIntensity:.42}));
  fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;sc.add(fl);

  // Calibrated unified skin & athletic fabric materials (zero seam color jump!)
  const skinColorHex=isAnat?0xd4dde8:0xe0ab8b;
  const skinMat=mu?new T.MeshStandardMaterial({color:new T.Color(MF_FARBE.haut).convertSRGBToLinear(),roughness:.56,metalness:.02,envMapIntensity:.5}):new T.MeshPhysicalMaterial({color:0xffffff,map:skinTex,roughness:isAnat?.46:.50,metalness:.0,clearcoat:.10,clearcoatRoughness:.58,envMapIntensity:.52});
  const limbSkinMat=new T.MeshPhysicalMaterial({vertexColors:true,roughness:isAnat?.48:.52,metalness:.01,clearcoat:.08,clearcoatRoughness:.62,envMapIntensity:.50});
  const torsoMat=new T.MeshPhysicalMaterial({vertexColors:true,map:isAnat?skinTex:fabricBump,bumpMap:isAnat?null:fabricBump,bumpScale:.18,roughness:isAnat?.48:.70,metalness:.02,clearcoat:isAnat?.08:.03,envMapIntensity:.48});
  const mfTex=[],mfAktiv=[],mfGeo=[];
  const mfTeil={},mfBild=mu?muskelBild(aniMU):null;
  const mfMat=teil=>{ // Material und Höhen eines Körperteils, einmal je Teil
    if(mfTeil[teil])return mfTeil[teil];
    const Z=mfZeichnen(teil,mfBild.p,mfBild.s),tx=(c,farbe)=>{const x=new T.CanvasTexture(c);x.wrapS=T.RepeatWrapping;if(farbe)x.encoding=T.sRGBEncoding;x.anisotropy=4;mfTex.push(x);return x};
    const m=new T.MeshStandardMaterial({map:tx(Z.F,1),bumpMap:tx(Z.B),bumpScale:.35,roughness:.56,metalness:.02,envMapIntensity:.5});
    if(Z.aktiv){m.emissive=new T.Color(0xffffff);m.emissiveMap=tx(Z.L,1);m.emissiveIntensity=.2;mfAktiv.push(m)}
    Z.F=Z.L=Z.B=null;
    return mfTeil[teil]={m,Z};
  };
  // Modelliert die Muskeln auf ein fertiges Glied. seite -1 spiegelt, damit außen außen bleibt
  const mfGlied=(g,teil,seite)=>{
    const {Z}=mfMat(teil),q=g.attributes.position,uv=g.attributes.uv,n=q.count,rund=teil==='schulter'?()=>1:u=>{const o=teil==='oberarm'||teil==='hals',d=Math.min(1,Math.min(u,o?1:1-u)/(teil==='hals'?.2:.09));return .74+.26*Math.sin(d*Math.PI/2)},ruhe=q.array.slice(),h=new Float32Array(n),w=new Uint8Array(n);let lebt=false;
    for(let i=0;i<n;i++){if(seite<0)uv.setX(i,1-uv.getX(i));const k=rund(uv.getY(i));ruhe[i*3]*=k;ruhe[i*3+2]*=k;h[i]=mfLesen(Z,'hoehe',uv.getX(i),uv.getY(i))*Math.max(0,(k-.74)/.26);w[i]=mfLesen(Z,'wirkt',uv.getX(i),uv.getY(i))>0?1:0;if(w[i])lebt=true}
    const setzen=e=>{for(let i=0;i<n;i++){const x=ruhe[i*3],z=ruhe[i*3+2],r=Math.hypot(x,z)||1,d=mfWoelbung(h[i],w[i],e)/r;q.array[i*3]=x*(1+d);q.array[i*3+2]=z*(1+d)}q.needsUpdate=true;g.computeVertexNormals();
      mfNaht(g,mfSeg)};
    setzen(.3);if(lebt)mfGeo.push(setzen);return g;
  };
  const mfSeg=44,mfRing=34;
  const trimMat=new T.MeshStandardMaterial({color:isAnat?0x94a3b8:0x1b3459,roughness:.66,metalness:.04});
  const bandMat=new T.MeshStandardMaterial({color:isAnat?0x64748b:0x18212f,roughness:.68,metalness:.05});
  const accentTrim=new T.MeshStandardMaterial({color:0x0ea5a4,roughness:.36,metalness:.18});
  const hairM=new T.MeshStandardMaterial({color:isAnat?0x94a3b8:0xffffff,map:isAnat?null:hairTex,bumpMap:isAnat?null:hairTex,bumpScale:.32,roughness:.72,metalness:.06,envMapIntensity:.48});
  const browM=new T.MeshStandardMaterial({color:isAnat?0x64748b:0x231a15,roughness:.82});
  const eyeWhiteM=new T.MeshStandardMaterial({color:0xf8fafc,roughness:.25,metalness:.0});
  const eyeIrisM=new T.MeshStandardMaterial({color:isAnat?0x475569:0x1e293b,roughness:.12,metalness:.1,envMapIntensity:1.1});
  const lipM=new T.MeshStandardMaterial({color:isAnat?0xc0cbd8:0xc8846c,roughness:.58});
  const shoeUp=new T.MeshStandardMaterial({color:0xffffff,map:shortsTex,bumpMap:shortsTex,bumpScale:.18,roughness:.62,metalness:.05});
  const shoeHeelM=new T.MeshStandardMaterial({color:isAnat?0x475569:0x1b2432,roughness:.52,metalness:.12});
  const shoeSole=new T.MeshStandardMaterial({color:0xf4f7fb,roughness:.74,metalness:.02});
  const shoeOut=new T.MeshStandardMaterial({color:0x121821,roughness:.88,metalness:.04});
  const accent=new T.MeshStandardMaterial({color:0x1e78ff,roughness:.34,metalness:.20});
  const steel=new T.MeshStandardMaterial({color:0xd2dbe6,roughness:.18,metalness:.92,envMapIntensity:1.15});
  const darkSteel=new T.MeshStandardMaterial({color:0x364152,roughness:.36,metalness:.68,envMapIntensity:.9});
  const iron=new T.MeshStandardMaterial({color:0x1b2029,roughness:.52,metalness:.42,envMapIntensity:.75});
  const padM=new T.MeshStandardMaterial({color:0x222c3d,roughness:.62,metalness:.06,envMapIntensity:.45});
  const matM=new T.MeshStandardMaterial({color:dark?0x1d3659:0x274770,roughness:.88,metalness:.02});

  const V=a=>new T.Vector3(a[0],a[1],a[2]);
  const Y=new T.Vector3(0,1,0);

  let Jn=j3(P,0,G,id,0,0),Eact=0,breath=0,curPh=0;
  const dyn=[];
  const sh=m=>{m.castShadow=true;m.receiveShadow=true;return m};
  const add=m=>{sh(m);sc.add(m);return m};

  const orientLimb=(m,a,b,refF,sx=1,sz=1,roll=0)=>{
    const A=V(a),B=V(b),d=B.clone().sub(A),L=d.length()||.001;
    const up=d.clone().divideScalar(L);
    let f=refF.clone().addScaledVector(up,-refF.dot(up));
    if(f.lengthSq()<1e-4)f.set(1,0,0).addScaledVector(up,-up.x);
    if(f.lengthSq()<1e-4)f.set(0,0,1).addScaledVector(up,-up.z);
    f.normalize();
    const sd=new T.Vector3().crossVectors(f,up).normalize();
    const q=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(f,up,sd));
    if(roll)q.multiply(new T.Quaternion().setFromAxisAngle(Y,roll));
    m.position.copy(A).add(B).multiplyScalar(.5);
    m.quaternion.copy(q);
    m.scale.set(sx,L,sz);
  };
  // Muskelfigur: Vorderseite eines Glieds aus dem Gelenk ableiten. Das Knie beugt nach hinten, der Ellbogen nach vorn
  const vorn=(oben,unten,knick,o,achse)=>{
    const A=V(oben),B=V(unten),up=A.clone().sub(B).normalize(),q=new T.Vector3().crossVectors(up,achse);
    q.addScaledVector(o.f,.3).multiplyScalar(.25);
    if(knick){knick.addScaledVector(up,-knick.dot(up));q.addScaledVector(knick,knick.length()*1.2)}
    q.addScaledVector(up,-q.dot(up));
    return q.lengthSq()<1e-4?o.f:q.normalize();
  };
  const richtung=(a,b)=>V(b).sub(V(a)).normalize();
  const linkCyl=(m,a,b)=>{
    const A=V(a),B=V(b),d=B.clone().sub(A),L=d.length()||.001;
    m.position.copy(A).add(B).multiplyScalar(.5);
    m.scale.y=L;
    m.quaternion.setFromUnitVectors(Y,d.divideScalar(L));
  };

  const tf=()=>{
    const pel=V(Jn.pel),nk=V(Jn.nk),L=nk.clone().sub(pel),len=L.length()||1,up=L.clone().normalize();
    const sd=V(Jn.sr).sub(V(Jn.sl));
    if(sd.lengthSq()<1e-4)sd.set(0,0,1);else sd.normalize();
    let f=new T.Vector3().crossVectors(up,sd);
    if(f.lengthSq()<1e-4)f.set(1,0,0);else f.normalize();
    return {pel,nk,sp:V(Jn.sp),up,f,sd,len};
  };

  // =========================================================================
  // 1) HIGH-RESOLUTION DEFORMABLE ATHLETIC TORSO + CRISP CLOTHING SEAMS
  // =========================================================================
  const tUs=mu?mkSeamUs(60,[]):mkSeamUs(24,[0.21,0.26,0.925,0.955]);
  const T_RINGS=tUs.length-1,T_SEGS=mu?64:32;
  const torsoPos=new Float32Array((T_RINGS+1)*(T_SEGS+1)*3);
  const torsoUv=new Float32Array((T_RINGS+1)*(T_SEGS+1)*2);
  const torsoCol=new Float32Array((T_RINGS+1)*(T_SEGS+1)*3);
  const torsoIdx=[];
  const cShorts=new T.Color(isAnat?0x64748b:0x232d3e);
  const cBand=new T.Color(isAnat?0x475569:0x17202e);
  const cStripe=new T.Color(0x0ea5a4);
  const cShirt=new T.Color(isAnat?0xd4dde8:0x224472);
  const cPanel=new T.Color(isAnat?0xcbd5e1:0x193356);
  const cCollar=new T.Color(isAnat?0xd4dde8:0x2e64ad);
  const cSkin=new T.Color(skinColorHex);
  // Eckenfarben brauchen linearen Farbraum, sonst sind Arme und Beine heller als Kopf und Hände
  [cShorts,cBand,cStripe,cShirt,cPanel,cCollar,cSkin].forEach(c=>c.convertSRGBToLinear());
  {
    const tc=new T.Color();
    let k=0,ku=0;
    for(let i=0;i<=T_RINGS;i++){
      const u=tUs[i];
      for(let j=0;j<=T_SEGS;j++){
        const th=(j/T_SEGS)*Math.PI*2;
        torsoUv[ku++]=j/T_SEGS;torsoUv[ku++]=u;
        const cs=Math.cos(th),sn=Math.sin(th);
        if(u<=0.21){
          tc.copy(cShorts);
        }else if(u<=0.26){
          tc.copy(u>0.246&&!isAnat?cStripe:cBand);
        }else if(u<=0.925){
          if(isAnat){
            tc.copy(cSkin);
          }else{
            const sidePanel=Math.abs(sn)>0.76?1:0;
            const chestV=u>0.83&&cs>0.55&&Math.abs(sn)<0.36;
            tc.copy(chestV?cCollar:(sidePanel?cPanel:cShirt));
          }
        }else if(u<=0.955){
          tc.copy(isAnat?cSkin:cCollar);
        }else{
          tc.copy(cSkin);
        }
        torsoCol[k++]=tc.r;torsoCol[k++]=tc.g;torsoCol[k++]=tc.b;
      }
    }
    const st=T_SEGS+1;
    for(let i=0;i<T_RINGS;i++){
      for(let j=0;j<T_SEGS;j++){
        const a=i*st+j,b=a+1,c=a+st,d=c+1;
        torsoIdx.push(a,d,b,a,c,d);
      }
    }
  }
  const torsoGeo=new T.BufferGeometry();
  torsoGeo.setAttribute('position',new T.BufferAttribute(torsoPos,3));
  torsoGeo.setAttribute('uv',new T.BufferAttribute(torsoUv,2));
  torsoGeo.setAttribute('color',new T.BufferAttribute(torsoCol,3));
  torsoGeo.setIndex(torsoIdx);
  const mTorso=add(new T.Mesh(torsoGeo,mu?mfMat('rumpf').m:torsoMat));
  const rumpfH=mu?new Float32Array((T_RINGS+1)*(T_SEGS+1)):null,rumpfW=mu?new Uint8Array(rumpfH.length):null;
  if(mu)for(let i=0,n=0;i<=T_RINGS;i++)for(let j=0;j<=T_SEGS;j++,n++){const Z=mfTeil.rumpf.Z;rumpfH[n]=mfLesen(Z,'hoehe',j/T_SEGS,tUs[i]);rumpfW[n]=mfLesen(Z,'wirkt',j/T_SEGS,tUs[i])>0?1:0}
  mTorso.frustumCulled=false;

  // Crisp 3D collar ring & athletic waistband trim on torso
  const mCollarRing=isAnat?null:add(new T.Mesh(new T.TorusGeometry(4.35,0.52,12,28),trimMat));
  const mWaistRing=mu?null:add(new T.Mesh(new T.TorusGeometry(8.5,0.42,10,32),bandMat));
  const mDrawCordL=isAnat?null:add(new T.Mesh(new T.CylinderGeometry(0.18,0.18,3.2,8),accentTrim));
  const mDrawCordR=isAnat?null:add(new T.Mesh(new T.CylinderGeometry(0.18,0.18,3.2,8),accentTrim));

  const gauss=(x,m,s)=>Math.exp(-((x-m)*(x-m))/(2*s*s));
  const torsoProfile=(u,th,br,pump)=>{
    const c=Math.cos(th),s=Math.sin(th),as=Math.abs(s);
    let rx=6.5,rz=8.7;
    if(u<0.18){
      const t=u/0.18;
      rx=3.9+3.0*Math.sin(t*Math.PI*.5);
      rz=6.4+3.2*Math.sin(t*Math.PI*.5);
    }else if(u<0.45){
      const t=(u-0.18)/0.27;
      rx=6.9-0.85*Math.sin(t*Math.PI);
      rz=9.6-1.55*Math.sin(t*Math.PI);
    }else if(u<0.85){
      const t=(u-0.45)/0.40;
      rx=(6.7+2.05*Math.sin(t*Math.PI*.66))*br;
      rz=8.4+4.55*Math.pow(t,.70);
    }else{
      const t=(u-0.85)/0.15;
      rx=7.75*(1-t)+3.15*t;
      rz=12.85*(1-t*t)+3.15*t*t;
    }
    if(mu){[rx,rz]=mfRumpf(u);if(u>.4&&u<.9){rx*=br}}
    const glute=gauss(u,0.12,0.085)*Math.max(0,-c)*(0.95+1.25*gauss(as,0.48,0.27));
    const gluteCleft=-gauss(u,0.11,0.09)*Math.max(0,-c)*gauss(s,0,0.12)*0.75;
    const pec=gauss(u,0.74,0.095)*Math.max(0,c)*(1.85+0.42*pump)*gauss(as,0.45,0.32);
    const sternum=-gauss(u,0.73,0.13)*Math.max(0,c)*gauss(s,0,0.15)*0.95;
    const clav=gauss(u,0.88,0.032)*Math.max(0,c)*gauss(as,0.48,0.30)*0.48;
    const abs=gauss(u,0.43,0.15)*Math.max(0,c)*0.72*gauss(as,0.24,0.22);
    const lineaAlba=-gauss(u,0.44,0.16)*Math.max(0,c)*gauss(s,0,0.09)*0.32;
    const oblique=gauss(u,0.34,0.12)*Math.pow(as,2)*0.62;
    const lat=gauss(u,0.68,0.15)*Math.pow(as,1.55)*Math.max(0,0.42-c)*(1.58+0.34*pump);
    const spineGroove=-gauss(u,0.52,0.28)*Math.max(0,-c)*gauss(s,0,0.13)*0.92;
    const traps=gauss(u,0.90,0.062)*Math.max(0,-c+0.38)*1.25;
    const x=(rx+pec+sternum+clav+abs+lineaAlba+glute+gluteCleft+spineGroove+traps*.42)*c;
    const z=(rz+oblique+lat+traps*.78)*s;
    return [x,z];
  };

  dyn.push(()=>{
    const o=tf(),br=1+0.022*breath,pump=Eact;
    const P0=o.pel.clone().addScaledVector(o.up,-5.8);
    const P1=o.sp.clone();
    const P2=o.nk.clone().addScaledVector(o.up,2.8);
    const pos=torsoGeo.attributes.position.array;
    const ctr=new T.Vector3(),tan=new T.Vector3(),locF=new T.Vector3(),locS=new T.Vector3();
    const twMax=Jn.twist||0;
    const hebL=V(Jn.sl).sub(o.nk).dot(o.up),hebR=V(Jn.sr).sub(o.nk).dot(o.up); // hochgezogene Schultern nehmen den oberen Rumpf mit
    let idx=0;
    for(let i=0;i<=T_RINGS;i++){
      const u=tUs[i],om=1-u;
      ctr.set(
        om*om*P0.x+2*om*u*P1.x+u*u*P2.x,
        om*om*P0.y+2*om*u*P1.y+u*u*P2.y,
        om*om*P0.z+2*om*u*P1.z+u*u*P2.z
      );
      tan.set(
        2*om*(P1.x-P0.x)+2*u*(P2.x-P1.x),
        2*om*(P1.y-P0.y)+2*u*(P2.y-P1.y),
        2*om*(P1.z-P0.z)+2*u*(P2.z-P1.z)
      ).normalize();
      const tw=twMax*Math.max(0,(u-0.18)/0.82);
      const ctw=Math.cos(tw),stw=Math.sin(tw);
      locS.copy(o.sd).multiplyScalar(ctw).addScaledVector(o.f,-stw);
      locS.addScaledVector(tan,-locS.dot(tan)).normalize();
      locF.crossVectors(tan,locS).normalize();
      const hq=Math.max(0,Math.min(1,(u-.64)/.24)),hw=hq*hq*(3-2*hq)*(u>.95?Math.max(0,(1-u)/.05):1);
      for(let j=0;j<=T_SEGS;j++){
        const th=(j/T_SEGS)*Math.PI*2,sn=Math.sin(th),hub=((hebL+hebR)/2+(hebR-hebL)/2*Math.max(-1,Math.min(1,sn*3)))*hw*(.5+.5*Math.pow(Math.abs(sn),.8));
        let [lx,lz]=torsoProfile(u,th,br,mu?.3:pump);
        if(mu){const n=idx/3,d=mfWoelbung(rumpfH[n],rumpfW[n],pump);lx+=d*Math.cos(th);lz+=d*Math.sin(th)}
        pos[idx++]=ctr.x+locF.x*lx+locS.x*lz+o.up.x*hub;
        pos[idx++]=ctr.y+locF.y*lx+locS.y*lz+o.up.y*hub;
        pos[idx++]=ctr.z+locF.z*lx+locS.z*lz+o.up.z*hub;
      }
    }
    torsoGeo.attributes.position.needsUpdate=true;
    torsoGeo.computeVertexNormals();if(mu)mfNaht(torsoGeo,T_SEGS);

    // Update collar & waistband 3D trims smoothly with torso orientation
    const qT=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(o.f,o.up,o.sd));
    if(mCollarRing){
      mCollarRing.position.copy(o.nk).addScaledVector(o.up,1.1).addScaledVector(o.f,0.3);
      mCollarRing.quaternion.copy(qT).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),Math.PI/2));
      mCollarRing.scale.set(0.92,1.12,1);
    }
    const wbPos=o.pel.clone().addScaledVector(o.up,5.5);
    if(mWaistRing)mWaistRing.position.copy(wbPos);
    if(P.k==='cat')[mWaistRing,mDrawCordL,mDrawCordR].forEach(m=>{if(m)m.visible=false}); // passt nicht zum gebogenen Rücken
    if(mWaistRing)mWaistRing.quaternion.copy(qT).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),Math.PI/2));
    if(mWaistRing)mWaistRing.scale.set(0.80,1.06,1);
    if(mDrawCordL&&mDrawCordR){
      mDrawCordL.position.copy(wbPos).addScaledVector(o.f,6.9).addScaledVector(o.up,-1.8).addScaledVector(o.sd,-0.8);
      mDrawCordL.quaternion.copy(qT).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),0.12));
      mDrawCordR.position.copy(wbPos).addScaledVector(o.f,6.9).addScaledVector(o.up,-1.8).addScaledVector(o.sd,0.8);
      mDrawCordR.quaternion.copy(qT).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-0.12));
    }
  });

  // =========================================================================
  // 2) SCULPTED NECK, ATHLETIC HEAD, CLEAN FACIAL DETAILS & MODERN HAIRCUT
  // =========================================================================
  const geoNeck=mkSculptLoft(mu?mfRing:12,mu?mfSeg:22,(u,th)=>{
    const c=Math.cos(th),s=Math.sin(th);
    const r=3.95-0.45*Math.sin(u*Math.PI*.82)+(1-u)*(mu?.35:1.15);
    const scm=gauss(Math.abs(s),0.56,0.26)*Math.max(0,c)*0.36*(1-u*.35);
    const throat=gauss(u,0.50,0.16)*Math.max(0,c)*gauss(s,0,0.20)*0.24;
    const nape=gauss(u,0.25,0.25)*Math.max(0,-c)*0.45;
    return [(r*1.02+scm+throat+nape)*c,u-0.5,(r*0.95+scm*.35)*s];
  });
  const mNeck=add(mu?new T.Mesh(mfGlied(geoNeck,'hals',1),mfMat('hals').m):new T.Mesh(geoNeck,skinMat));

  const headGrp=new T.Group();sc.add(headGrp);
  const geoHead=mu?mfNaht(mkSculptLoft(56,56,(u,th)=>{ // ruhiger, neutraler Kopf ohne aufgesetzte Teile
    const c=Math.cos(th),s=Math.sin(th),as=Math.abs(s),vo=Math.max(0,c),[xf,xb,z]=mfKurve(MF_KOPF,u);
    const nase=gauss(u,.53,.07)*gauss(s,0,.09)*.45+gauss(u,.43,.042)*gauss(s,0,.13)*1.35,
      auge=-gauss(u,.53,.04)*gauss(as,.36,.15)*.75+gauss(u,.525,.022)*gauss(as,.36,.11)*.32,braue=gauss(u,.60,.035)*gauss(as,.26,.3)*.42,
      mund=gauss(u,.295,.022)*gauss(s,0,.24)*.34+gauss(u,.235,.022)*gauss(s,0,.2)*.32-gauss(u,.266,.010)*gauss(s,0,.24)*.22,
      kinn=gauss(u,.10,.05)*gauss(s,0,.3)*.4,wange=gauss(u,.44,.08)*gauss(as,.66,.2)*.25;
    return [(xf-xb)/2+(xf+xb)/2*c+(nase+auge+braue+mund+kinn+wange)*vo,(u-0.44)*14.9,z*s*(1+.05*vo*gauss(u,.24,.09))];
  }),56):mkSculptLoft(26,30,(u,th)=>{
    const c=Math.cos(th),s=Math.sin(th),as=Math.abs(s);
    const y=(u-0.44)*14.6;
    const env=Math.pow(Math.sin(u*Math.PI),0.66);
    let rx=5.85*env,rz=4.95*env;
    if(u<0.36){
      const t=u/0.36;
      rz*=0.76+0.24*Math.pow(t,.78);
      rx*=0.80+0.20*t;
    }
    const jawAngle=gauss(u,0.24,0.085)*gauss(as,0.78,0.22)*Math.max(0,c+0.35)*0.48;
    const chin=gauss(u,0.12,0.068)*Math.max(0,c)*gauss(s,0,0.28)*1.18;
    const occip=gauss(u,0.62,0.20)*Math.max(0,-c)*1.38;
    const brow=gauss(u,0.62,0.048)*Math.max(0,c)*gauss(s,0,0.64)*0.54;
    const eyeSocket=-gauss(u,0.52,0.048)*Math.max(0,c)*gauss(as,0.34,0.14)*0.64;
    const noseBridge=gauss(u,0.52,0.065)*Math.max(0,c)*gauss(s,0,0.11)*0.78;
    const noseTip=gauss(u,0.42,0.052)*Math.max(0,c)*gauss(s,0,0.14)*1.52;
    const cheek=gauss(u,0.44,0.085)*Math.max(0,c)*gauss(as,0.60,0.22)*0.46;
    const upperLip=gauss(u,0.30,0.032)*Math.max(0,c)*gauss(s,0,0.23)*0.42;
    const lowerLip=gauss(u,0.24,0.032)*Math.max(0,c)*gauss(s,0,0.21)*0.36;
    return [(rx+chin+brow+eyeSocket+noseBridge+noseTip+upperLip+lowerLip+occip*.92)*c,y,(rz+cheek+jawAngle)*s];
  });
  headGrp.add(sh(new T.Mesh(geoHead,skinMat)));

  // Sculpted ears + subtle facial features (brows, athletic eyes, subtle mouth line)
  for(const sd of [-1,1]){
    const ear=sh(new T.Mesh(new T.SphereGeometry(1.32,14,12),skinMat));
    ear.scale.set(.48,1.18,.34);ear.position.set(-0.45,0.25,sd*(mu?5:4.82));headGrp.add(ear);if(mu)continue;
    const earIn=new T.Mesh(new T.SphereGeometry(0.68,10,8),lipM);
    earIn.scale.set(.32,.95,.25);earIn.position.set(-0.28,0.22,sd*4.94);headGrp.add(earIn);

    // Eyebrow ridge
    const brw=new T.Mesh(new T.BoxGeometry(0.55,0.42,1.65),browM);
    brw.position.set(5.48,2.45,sd*1.85);brw.rotation.y=-sd*0.26;brw.rotation.x=sd*0.09;headGrp.add(brw);

    // Clean athletic eyes (sclera + dark iris + subtle eyelid)
    const eye=new T.Mesh(new T.SphereGeometry(0.64,12,10),eyeWhiteM);
    eye.scale.set(0.62,0.68,0.92);eye.position.set(5.16,1.42,sd*1.76);headGrp.add(eye);
    const iris=new T.Mesh(new T.SphereGeometry(0.36,10,8),eyeIrisM);
    iris.scale.set(0.58,0.88,0.88);iris.position.set(5.48,1.42,sd*1.79);headGrp.add(iris);
    const lid=new T.Mesh(new T.BoxGeometry(0.45,0.20,1.25),browM);
    lid.position.set(5.38,1.82,sd*1.78);lid.rotation.y=-sd*0.22;headGrp.add(lid);
  }
  // Subtle athletic mouth contour
  const mth=new T.Mesh(new T.SphereGeometry(0.95,12,8),lipM);
  mth.scale.set(0.28,0.18,1.02);mth.position.set(5.32,-2.42,0);if(!mu)headGrp.add(mth);

  // Modern sculpted athletic fade haircut (textured crop on top + clean tapered sides)
  const geoHair=mkSculptLoft(16,28,(u,th)=>{
    const c=Math.cos(th),s=Math.sin(th),as=Math.abs(s);
    const y=0.95+u*7.75;
    const env=Math.pow(Math.sin((0.14+u*0.86)*Math.PI),0.58);
    const backFade=Math.max(0,-c)*2.55*(1-u);
    const sideTaper=as>0.65?(1-0.06*(1-u)):1.0;
    const quiff=gauss(u,0.74,0.22)*Math.max(0,c+0.25)*1.45*gauss(s,0,0.62);
    const crown=gauss(u,0.84,0.18)*0.68;
    const temple=-gauss(u,0.22,0.14)*Math.max(0,c)*gauss(as,0.62,0.22)*0.45;
    const rx=(6.02+quiff+crown+temple)*env;
    const rz=(5.18+crown*.45)*env*sideTaper;
    return [rx*c-0.38,y-backFade,rz*s];
  });
  if(!mu)headGrp.add(sh(new T.Mesh(geoHair,hairM)));

  dyn.push(()=>{
    const o=tf();
    const nkTop=V(Jn.nk).lerp(V(Jn.hd),.66);
    orientLimb(mNeck,Jn.nk,[nkTop.x,nkTop.y,nkTop.z],o.f,1.0,1.0);
    const hUp=V(Jn.hd).sub(V(Jn.nk));if(hUp.lengthSq()<1e-4)hUp.copy(o.up);else hUp.normalize();
    let hf=o.f.clone().addScaledVector(hUp,-o.f.dot(hUp));
    if(hf.lengthSq()<1e-4)hf.set(1,0,0);else hf.normalize();
    const hsd=new T.Vector3().crossVectors(hf,hUp).normalize();
    const q=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(hf,hUp,hsd));
    if(Jn.headNod)q.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),Jn.headNod));
    if(Jn.headTurn)q.multiply(new T.Quaternion().setFromAxisAngle(Y,Jn.headTurn));
    headGrp.position.copy(V(Jn.hd)).addScaledVector(hUp,1.1);
    headGrp.quaternion.copy(q);
  });

  // =========================================================================
  // 3) SCULPTED ANATOMICAL LIMBS, SEAMLESS JOINTS, REALISTIC HANDS & SNEAKERS
  // =========================================================================
  const thUs=mkSeamUs(18,[0.45]);
  const mkThighGeo=(sideSign)=>mkSculptLoft(mu?mfRing:18,mu?mfSeg:24,(u,th)=>{
    const c=Math.cos(th),s=Math.sin(th),lat=s*sideSign;
    const base=3.32+1.82*Math.pow(u,0.70);
    const quad=gauss(u,0.52,0.27)*Math.max(0,c)*1.35+gauss(u,0.22,0.11)*Math.max(0,c)*gauss(lat,-0.45,0.34)*0.62;
    const latSweep=gauss(u,0.56,0.26)*Math.max(0,lat)*0.95;
    const ham=gauss(u,0.60,0.26)*Math.max(0,-c)*1.05;
    const shortsEdge=u>=0.45&&!mu?0.24:0;
    const kneeCap=gauss(u,0.03,0.06)*Math.max(0,c)*0.48;
    return [(base*1.04+quad+ham+kneeCap+shortsEdge)*c,u-0.5,(base*0.92+latSweep+shortsEdge)*s];
  },(u,th,col)=>{
    const s=Math.sin(th)*sideSign;
    if(u>=0.45){
      const isSideStripe=!isAnat&&Math.abs(s)>0.88&&Math.abs(Math.cos(th))<0.25;
      col.copy(isSideStripe?cStripe:cShorts);
    }else col.copy(cSkin);
  },mu?null:thUs);

  const cfUs=mkSeamUs(18,[0.21,0.245]);
  const mkCalfGeo=(sideSign)=>mkSculptLoft(mu?mfRing:18,mu?mfSeg:24,(u,th)=>{
    const c=Math.cos(th),s=Math.sin(th),lat=s*sideSign;
    const base=2.02+1.22*Math.pow(u,0.62);
    const gastroc=gauss(u,0.68,0.17)*Math.max(0,-c)*(1.78+0.38*gauss(Math.abs(s),0.46,0.26));
    const soleus=gauss(u,0.44,0.17)*Math.max(0,-c+0.22)*0.62;
    const achilles=gauss(u,0.18,0.14)*Math.max(0,-c)*gauss(s,0,0.22)*0.32;
    const shin=-gauss(u,0.45,0.32)*Math.max(0,c)*0.30;
    const latCalf=gauss(u,0.65,0.20)*Math.max(0,lat)*0.48;
    const sockStep=u<=0.245&&!mu?0.16:0;
    return [(base*1.02+gastroc+soleus+achilles+shin+sockStep)*c,u-0.5,(base*0.88+latCalf+sockStep)*s];
  },(u,th,col)=>{
    if(u<=0.21)col.setHex(isAnat?0xdbe3ed:0xf0f4f8).convertSRGBToLinear();
    else if(u<=0.245)col.copy(isAnat?cBand:cStripe);
    else col.copy(cSkin);
  },mu?null:cfUs);

  const uaUs=mkSeamUs(18,[0.64,0.67]);
  const mkUpperArmGeo=(sideSign)=>mkSculptLoft(mu?mfRing:18,mu?mfSeg:22,(u,th)=>{
    const c=Math.cos(th),s=Math.sin(th),lat=s*sideSign;
    const base=2.52+1.08*Math.pow(u,0.68);
    const biceps=gauss(u,0.46,0.20)*Math.max(0,c)*1.08;
    const triceps=gauss(u,0.55,0.21)*Math.max(0,-c)*1.12;
    const delt=gauss(u,0.92,0.14)*(1.02+0.62*Math.max(0,lat));
    const sleeveStep=(!isAnat&&u>=0.64)?0.24:0;
    return [(base+biceps+triceps+delt*.68+sleeveStep)*c,u-0.5,(base*0.92+delt*.82+sleeveStep)*s];
  },(u,th,col)=>{
    if(!isAnat&&u>=0.67)col.copy(cShirt);
    else if(!isAnat&&u>=0.64)col.copy(cPanel);
    else col.copy(cSkin);
  },mu?null:uaUs);

  const mkForearmGeo=()=>mkSculptLoft(mu?mfRing:16,mu?mfSeg:22,(u,th)=>{
    const c=Math.cos(th),s=Math.sin(th);
    const rx=1.42+1.48*Math.pow(u,0.54)+gauss(u,0.74,0.17)*Math.max(0,c)*0.56;
    const rz=1.96+0.92*Math.pow(u,0.54)+gauss(u,0.76,0.18)*Math.abs(s)*0.36;
    return [rx*c,u-0.5,rz*s];
  });

  // Sculpted streamlined athletic trainer shoe (multi-layer sole, heel counter, contoured mesh upper, collar, pull-tab & laces)
  const buildShoe=()=>{
    const g=new T.Group();
    const outMid=sh(new T.Mesh(new T.BoxGeometry(11.8,0.75,5.5),shoeOut));outMid.position.set(3.0,0.38,0);g.add(outMid);
    const outToe=sh(new T.Mesh(new T.CylinderGeometry(2.65,2.75,0.75,18),shoeOut));outToe.position.set(8.8,0.42,0);g.add(outToe);
    const outHeel=sh(new T.Mesh(new T.CylinderGeometry(2.65,2.75,0.8,18),shoeOut));outHeel.position.set(-2.7,0.4,0);g.add(outHeel);

    const soleMid=sh(new T.Mesh(new T.BoxGeometry(11.6,1.85,5.4),shoeSole));soleMid.position.set(3.0,1.58,0);g.add(soleMid);
    const toeSole=sh(new T.Mesh(new T.CylinderGeometry(2.58,2.72,1.65,18),shoeSole));toeSole.position.set(8.7,1.58,0);g.add(toeSole);
    const heelSole=sh(new T.Mesh(new T.CylinderGeometry(2.68,2.80,2.25,18),shoeSole));heelSole.position.set(-2.6,1.78,0);g.add(heelSole);
    const heelWedge=sh(new T.Mesh(new T.BoxGeometry(4.4,0.85,5.55),accentTrim));heelWedge.position.set(-1.1,1.75,0);g.add(heelWedge);

    // Contoured athletic upper (no boxy brick!)
    const midUp=sh(new T.Mesh(new T.SphereGeometry(3.2,18,14),shoeUp));
    midUp.scale.set(2.35,0.76,0.79);midUp.position.set(3.4,3.15,0);g.add(midUp);
    const toeBox=sh(new T.Mesh(new T.SphereGeometry(2.55,18,12),shoeUp));
    toeBox.scale.set(1.55,0.64,0.92);toeBox.position.set(7.6,2.85,0);g.add(toeBox);
    const heelCnt=sh(new T.Mesh(new T.CylinderGeometry(2.35,2.62,3.4,18),shoeHeelM));
    heelCnt.position.set(-1.9,3.95,0);g.add(heelCnt);
    const collar=sh(new T.Mesh(new T.TorusGeometry(2.25,0.68,10,20),shoeHeelM));
    collar.rotation.x=Math.PI/2;collar.position.set(-1.3,5.35,0);collar.scale.set(1.18,0.96,1);g.add(collar);
    const pullTab=sh(new T.Mesh(new T.BoxGeometry(0.95,1.25,1.15),accentTrim));
    pullTab.position.set(-3.95,5.55,0);pullTab.rotation.z=0.38;g.add(pullTab);
    const tng=sh(new T.Mesh(new T.SphereGeometry(1.75,14,10),shoeUp));
    tng.scale.set(1.35,0.68,0.88);tng.position.set(2.3,4.85,0);tng.rotation.z=-.55;g.add(tng);
    for(const lx of [3.2,4.4,5.6,6.6]){
      const lc=sh(new T.Mesh(new T.CylinderGeometry(0.20,0.20,2.85,8),shoeSole));
      lc.rotation.x=Math.PI/2;lc.position.set(lx,4.68-(lx-3.2)*.36,0);g.add(lc);
    }
    for(const s of [-1,1]){
      const st=sh(new T.Mesh(new T.BoxGeometry(5.8,.58,.24),accentTrim));
      st.position.set(2.5,3.35,s*2.46);st.rotation.z=-.18;g.add(st);
    }
    sc.add(g);return g;
  };

  // Sculpted organic hand (contoured palm + knuckles + tapered rounded fingers + anatomical thumb)
  // Eine Hand ist etwa so lang wie das Gesicht, rund ein Zehntel der Körpergröße
  const HAND_OFFEN=1.42,HAND_GRIFF=1.24,GRIFF_M=[2.0,3.05]; // GRIFF_M: Mitte der geschlossenen Faust, dort liegt die Stange
  const handAx={l:null,r:null},handRueck={l:null,r:null}; // handRueck: Seite des Handrückens, handAx: Richtung des Griffs in der Faust
  const buildHand=(mode,sideSign)=>{
    const g=new T.Group();
    const palm=sh(new T.Mesh(new T.SphereGeometry(2.15,14,12),skinMat));
    palm.scale.set(0.46,1.06,0.92);palm.position.set(0.05,2.15,0);g.add(palm);
    const thenar=sh(new T.Mesh(new T.SphereGeometry(1.22,12,10),skinMat));
    thenar.scale.set(.78,1.22,.82);thenar.position.set(.42,1.65,-sideSign*1.32);g.add(thenar);
    const flens=[3.15,3.55,3.25,2.55];
    const mkSeg=(r1,r2,L)=>{
      const sg=new T.Group();
      const c=sh(new T.Mesh(new T.CylinderGeometry(r1,r2,L,10),skinMat));
      c.position.y=L*.5;sg.add(c);
      const tip=sh(new T.Mesh(new T.SphereGeometry(r1,10,8),skinMat));
      tip.position.y=L;sg.add(tip);
      return sg;
    };
    flens.forEach((L,fi)=>{
      const z=(fi-1.5)*0.94;
      const kn=sh(new T.Mesh(new T.SphereGeometry(0.46,10,8),skinMat));
      kn.position.set(0.05,3.95,z);g.add(kn);
      if(mode==='open'){
        const f=mkSeg(0.32,0.42,L);f.position.set(0.05,3.95,z);g.add(f);
      }else if(mode==='relax'){
        const f1=mkSeg(0.36,0.43,L*.56);f1.position.set(0.05,3.95,z);f1.rotation.z=-.28;g.add(f1);
        const f2=mkSeg(0.28,0.35,L*.46);f2.position.set(0.05+Math.sin(.28)*L*.56,3.95+Math.cos(.28)*L*.56,z);f2.rotation.z=-.68;g.add(f2);
      }else{
        // Finger liegen im Bogen um die Griffmitte
        const R=1.62+L*.03,w=[2.52,1.42,.32,-.72-.12*(L-2.5)],pt=a=>[GRIFF_M[0]+R*Math.cos(a),GRIFF_M[1]+R*Math.sin(a)];
        for(let q=0;q<3;q++){const a=pt(w[q]),b=pt(w[q+1]),dx=b[0]-a[0],dy=b[1]-a[1],f=mkSeg(.40-.04*q,.44-.04*q,Math.hypot(dx,dy));f.position.set(a[0],a[1],z);f.rotation.z=Math.atan2(-dx,dy);g.add(f)}
      }
    });
    if(mode==='open'){
      const th=mkSeg(0.38,0.48,2.6);th.position.set(0.22,1.95,-sideSign*1.75);th.rotation.x=-sideSign*.58;g.add(th);
    }else if(mode==='relax'){
      const th=mkSeg(0.38,0.48,2.45);th.position.set(0.35,2.0,-sideSign*1.75);th.rotation.z=-.48;th.rotation.x=-sideSign*.32;g.add(th);
    }else{
      const R=1.72,pt=a=>[GRIFF_M[0]+R*Math.cos(a),GRIFF_M[1]+R*Math.sin(a)],w=[3.7,4.6,5.45];
      for(let q=0;q<2;q++){const a=pt(w[q]),b=pt(w[q+1]),dx=b[0]-a[0],dy=b[1]-a[1],t=mkSeg(.42,.5-.05*q,Math.hypot(dx,dy));t.position.set(a[0],a[1],-sideSign*(1.75-.2*q));t.rotation.z=Math.atan2(-dx,dy);g.add(t)}
    }
    g.scale.setScalar(mode==='grip'?HAND_GRIFF:HAND_OFFEN);
    sc.add(g);return g;
  };

  // Handfläche: ohne Drehung wie beim Obergriff an einer Querstange, roll dreht um den Unterarm
  const griffDrehung=(y,roll)=>{
    let z=new T.Vector3(0,0,1).addScaledVector(y,-y.z);
    if(z.lengthSq()<1e-3)z.set(-Math.sign(y.z),0,0);else{z.normalize();if(Math.abs(y.z)>.8&&y.y>0)z.negate()}
    const q=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3().crossVectors(y,z),y,z));
    return roll?q.multiply(new T.Quaternion().setFromAxisAngle(Y,roll)):q;
  };
  const griffAchse=k=>{
    if((aniWT==='db'||aniWT==='db1')&&typeof Jn.gd==='number'&&Jn.gd)return [Math.sin(Jn.gd),0,Math.cos(Jn.gd)];
    if(aniWT==='bb'||aniWT==='sz')return [0,0,1];
    if(aniCAB&&['bar','bar0','lat','sz'].includes(aniCAB.att))return Jn.wr.map((x,i)=>x-Jn.wl[i]);
    if(P.p==='b'&&!V3G[id])return P.k==='dip'?[1,0,0]:/^N/.test((G&&G.k)||'')?null:[0,0,1];
    return null;
  };
  const handMode=V3[id]&&!aniCAB?handArtV3(id,P,G):OPEN_HAND_K.has(P.k)?'open':((!aniWT&&!aniCAB&&P.p!=='b'&&P.k!=='lpress'&&P.k!=='lext'&&P.k!=='lcurl'&&RELAX_HAND_K.has(P.k))?'relax':'grip');
  const sumToeOut=(G&&G.sw>=38)?0.42:0.15;
  const geoFA=mu?null:mkForearmGeo();
  const hipCapMat=mu?skinMat:new T.MeshStandardMaterial({color:0xffffff,map:shortsTex,roughness:.76});
  const shldCapMat=isAnat?skinMat:new T.MeshStandardMaterial({color:0xffffff,map:shirtCapTex,roughness:.72});

  // Sculpted asymmetric deltoid shoulder cap & anatomical kneecap/elbow geometries
  const geoDelt=(sideSign)=>mkSculptLoft(mu?mfRing:12,mu?mfSeg:18,(u,th)=>{
    const c=Math.cos(th),s=Math.sin(th),lat=s*sideSign;
    const env=Math.sin(u*Math.PI);
    const y=(u-0.46)*(mu?7.6:8.4)-(mu?.5:0);
    const r=(mu?3.75:4.15)*Math.pow(env,0.72);
    const cap=gauss(u,0.58,0.26)*(0.38+0.55*Math.max(0,lat));
    return [(r*1.04+cap*.45)*c,y,(r*0.92+cap*.65)*s];
  });

  for(const k of 'lr'){
    const sideSign=k==='r'?1:-1,glied=(g,teil,mat)=>mu?new T.Mesh(mfGlied(g,teil,sideSign),mfMat(teil).m):new T.Mesh(g,mat);
    const mThigh=add(glied(mkThighGeo(sideSign),'oberschenkel',limbSkinMat));
    const mHipCap=add(new T.Mesh(new T.SphereGeometry(4.55,16,14),hipCapMat));
    const mKnee=add(new T.Mesh(new T.SphereGeometry(3.32,16,14),skinMat));
    const mCalf=add(glied(mkCalfGeo(sideSign),'unterschenkel',limbSkinMat));
    const shoe=buildShoe();
    const fsh=new T.Mesh(new T.PlaneGeometry(24,24),new T.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false,opacity:.75}));
    fsh.rotation.x=-Math.PI/2;fsh.position.y=0.18;sc.add(fsh);

    const mShld=add(glied(geoDelt(sideSign),'schulter',shldCapMat));
    const mUA=add(glied(mkUpperArmGeo(sideSign),'oberarm',limbSkinMat));
    const mElb=add(new T.Mesh(new T.SphereGeometry(2.50,14,12),skinMat));
    const mFA=add(glied(mu?mkForearmGeo():geoFA,'unterarm',skinMat));
    const mWrist=add(new T.Mesh(new T.SphereGeometry(1.68,12,10),skinMat));
    const hand=buildHand(handMode,sideSign);hand.userData={hand:k,mitte:GRIFF_M};

    dyn.push(()=>{
      const o=tf();
      const H=Jn['h'+k],K=Jn['k'+k],Z=Jn['z'+k],S=Jn['s'+k],El=Jn['e'+k],W=Jn['w'+k];
      const qPump=mu?1:1+0.038*Eact;
      const hAx=mu?richtung(Jn.hl,Jn.hr):null;orientLimb(mThigh,K,H,mu?vorn(H,K,richtung(Z,K),o,hAx):o.f,qPump,1.0);
      mHipCap.position.copy(V(H));mHipCap.scale.set(1.04,1.02,.96);
      // Orient kneecap naturally along thigh/shin plane
      const qK=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(o.f,o.up,o.sd));
      mKnee.position.copy(V(K)).addScaledVector(o.f,0.22);mKnee.quaternion.copy(qK);mKnee.scale.set(1.06,0.96,0.88);
      orientLimb(mCalf,Z,K,mu?vorn(K,Z,richtung(H,K),o,hAx):o.f,1.0,1.0);

      shoe.position.set(Z[0],Z[1]-2.2,Z[2]);
      const fm=Jn.footMode;
      if(fm==='lpress'){
        if(id==='beinpresseein'&&k==='l'){
          shoe.position.set(Z[0],Math.max(0,Z[1]-2.4),Z[2]);
          shoe.rotation.set(0,0.1,0);
        }else{
          const ra=Jn.railAng||0.698;
          shoe.position.set(Z[0]+Math.cos(ra)*4.2,Z[1]+Math.sin(ra)*4.2,Z[2]);
          shoe.rotation.set(0,0,ra+Math.PI/2+(Jn.kipp||0));
        }
      }else if(fm==='rowfoot'){
        shoe.position.set(Z[0]+Math.cos(-0.32)*4.0,Z[1]+Math.sin(-0.32)*4.0,Z[2]);
        shoe.rotation.set(0,0,-0.32+Math.PI/2);
      }else if(Jn.fu&&Jn.fu[k]){
        const q=Jn.fu[k];
        if(q.t){ // Fuß verlängert den Unterschenkel, Zehen zeigen Richtung t
          const up=V(K).sub(V(Z)).normalize(),t=V(q.t);t.addScaledVector(up,-t.dot(up));if(t.lengthSq()<1e-4)t.set(1,0,0);t.normalize();
          shoe.position.copy(V(Z)).addScaledVector(up,-2.4);
          shoe.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(t,up,new T.Vector3().crossVectors(t,up)));
        }else{
          shoe.position.set(Z[0]+2.4*Math.sin(q.r),Z[1]-2.4*Math.cos(q.r),Z[2]);
          shoe.rotation.set(0,0,0);shoe.quaternion.setFromEuler(new T.Euler(0,-sideSign*q.g,q.r,'YXZ'));
        }
      }else if(fm==='flat'){
        shoe.position.y=Math.max(0,Z[1]-2.4);
        shoe.rotation.set(0,-sideSign*sumToeOut,0);
      }else if(fm==='tiptoe'){
        shoe.position.y=Math.max(0,Z[1]-2.4);
        shoe.rotation.set(0,-sideSign*0.1,-0.34*(Jn.e||0));
      }else if(fm==='lunge'){
        const isBack=Z[0]<(Jn.zl[0]+Jn.zr[0])/2-4;
        shoe.position.y=Math.max(0,Z[1]-2.4);
        shoe.rotation.set(0,-sideSign*0.08,isBack?-0.64*(Jn.e||0):0);
      }else if(fm==='quad'){
        shoe.position.set(Z[0]-1,Math.max(3,Z[1]),Z[2]);
        shoe.rotation.set(0,0,-Math.PI/2-.12+(Z[1]>6?Math.min(.5,(Z[1]-6)*.02):0));
      }else if(fm==='lrot'&&k==='l'){
        shoe.position.set(Z[0]-1,Z[1]-1.2,Z[2]);shoe.rotation.set(0,0,-1.12);
      }else if(fm==='lrot'){
        shoe.position.y=Math.max(0,Z[1]-2.4);shoe.rotation.set(0,-.08,0);
      }else if(fm==='pend'&&k==='l'){
        shoe.position.y=0;shoe.rotation.set(0,.1,0);
      }else if(fm==='plank'){
        shoe.position.y=Math.max(0,Z[1]-2.2);
        shoe.rotation.set(0,0,-1.28);
      }else{
        const shDir=V(Z).sub(V(K));
        if(shDir.lengthSq()<1e-4)shDir.set(0,-1,0);else shDir.normalize();
        const shUp=shDir.clone().negate();
        let fw=new T.Vector3(-shDir.y,shDir.x,0);
        if(fw.lengthSq()<1e-4)fw.set(1,0,0);else fw.normalize();
        const sd=new T.Vector3().crossVectors(fw,shUp).normalize();
        shoe.position.copy(V(Z)).addScaledVector(shUp,-2.6);
        shoe.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(fw,shUp,sd));
      }
      fsh.position.set(shoe.position.x+2.5,0.18,shoe.position.z);
      fsh.material.opacity=Math.max(0,Math.min(0.75,0.75-shoe.position.y*0.03));

      // Align sculpted deltoid cap seamlessly between torso & upper arm
      const uaUp=V(S).sub(V(El));
      if(uaUp.lengthSq()>1e-4)uaUp.normalize();else uaUp.copy(o.up);
      const blendUp=o.up.clone().multiplyScalar(0.55).addScaledVector(uaUp,0.45).normalize();
      let sf=o.f.clone().addScaledVector(blendUp,-o.f.dot(blendUp));
      if(sf.lengthSq()<1e-4)sf.set(1,0,0);else sf.normalize();
      if(mu){ // Schulterkappe dreht mit dem Oberarm, damit die drei Teile ineinander übergehen
        const af=vorn(S,El,richtung(El,W),o,o.sd).clone(),x=Math.max(0,Math.min(1,(af.dot(sf)+.2)/.6)),g=x*x*(3-2*x);
        af.addScaledVector(blendUp,-af.dot(blendUp));if(af.lengthSq()>1e-4)sf.lerp(af.normalize(),g).normalize();
      }
      const ssd=new T.Vector3().crossVectors(sf,blendUp).normalize();
      mShld.position.copy(V(S)).addScaledVector(ssd,sideSign*0.25);
      mShld.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(sf,blendUp,ssd));

      const aPump=mu?1:1+0.048*Eact;
      orientLimb(mUA,El,S,mu?vorn(S,El,richtung(El,W),o,o.sd):o.f,aPump,1.0);
      mElb.position.copy(V(El));mElb.quaternion.copy(qK);mElb.scale.set(0.96,0.98,0.88);
      const wRoll=-(k==='l'?(Jn.wristRollL||0):(Jn.wristRollR||0)); // Neutralgriff: Daumen oben, Handflächen zueinander
      let HG=W;
      const faDir=V(W).sub(V(El));
      if(faDir.lengthSq()>1e-4){
        faDir.normalize();
        const flach=Jn.hf||(k==='l'?Jn.hfl:Jn.hfr);
        if(flach){ // Handfläche liegt auf: hr dreht die Finger (0 = nach oben, sonst nach vorn)
          hand.position.set(W[0],W[1],W[2]);hand.rotation.set(0,0,Jn.hdr==null?-Math.PI/2:Jn.hdr);
        }else if(handMode==='open'&&W[1]<8&&!V3[id]){
          hand.position.set(W[0],2.0,W[2]);
          hand.rotation.set(0,0,-Math.PI/2);
        }else{
          const qH=griffDrehung(faDir,wRoll);
          if(handMode==='grip'){
            const A=griffAchse(k),c=new T.Vector3(0,0,1).applyQuaternion(qH);
            if(A){const Z=V(A).normalize();if(c.dot(Z)<0)Z.negate();if(c.dot(Z)>.55)qH.premultiply(new T.Quaternion().setFromUnitVectors(c,Z))}
            handAx[k]=new T.Vector3(0,0,1).applyQuaternion(qH);handRueck[k]=new T.Vector3(-1,0,0).applyQuaternion(qH);
            let M=V(W);
            if(Jn.gw&&Jn.gw[k]){M=V(Jn.gw[k]);qH.premultiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),Jn.wf*Math.PI/180))}
            hand.position.copy(M).sub(new T.Vector3(GRIFF_M[0],GRIFF_M[1],0).multiplyScalar(HAND_GRIFF).applyQuaternion(qH));
            HG=hand.position.toArray();
          }else hand.position.copy(V(W));
          hand.quaternion.copy(qH);
        }
      }
      orientLimb(mFA,HG,El,o.f,1.0,1.0,wRoll*.45);
      mWrist.position.copy(V(HG));mWrist.quaternion.copy(mFA.quaternion);mWrist.scale.set(0.84,0.92,1.12);
    });
  }

  // =========================================================================
  // 4) FREE WEIGHTS & STUDIO MACHINES (45° Leg Press, Lat Station, Leg Ext/Curl, Benches, Racks)
  // =========================================================================
  const J0=j3(P,0,G,id,0,0);
  const J1=j3(P,1,G,id,0,1);

  if(aniWT&&!J0.sack&&V3_OHNE.has(id)===false&&(!NOH.has(P.k)||V3[id])){
    const eine=J0.g==='r'||V3_RECHTS.has(id),wt=aniWT,mid3=()=>Array.isArray(Jn.g)?Jn.g:eine?Jn.wr:[0,1,2].map(i=>(Jn.wl[i]+Jn.wr[i])/2),G3=()=>{const g=new T.Group();sc.add(g);return g};
    const cz=(r,len,mat,seg=22)=>{const m=sh(new T.Mesh(new T.CylinderGeometry(r,r,len,seg),mat));m.rotation.x=Math.PI/2;return m};
    const zp=(m,z)=>{m.position.z=z;return m};
    if(wt==='db'||wt==='db1'){
      const mk=(at,sideK)=>{
        const g=G3();
        g.add(cz(1.12,14.2,steel,14));
        g.add(cz(1.18,7.5,darkSteel,14));
        for(const s of[-1,1]){
          g.add(zp(cz(4.9,4.8,iron,6),s*7.4));
          g.add(zp(cz(3.1,5.0,darkSteel,14),s*7.4));
          g.add(zp(cz(1.7,1.2,steel,14),s*10.1));
        }
        dyn.push(()=>{
          g.position.copy(V(at()));
          if(J0.gd==='h')g.rotation.set(Math.PI/2,0,0);else if(sideK&&handMode==='grip'&&handAx[sideK])g.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),handAx[sideK]);else if(J0.gd)g.rotation.set(0,J0.gd,0)
        });
      };
      if(wt==='db'){
        const og=s=>()=>Jn.gw?Jn.gw[s]:Jn['w'+s];if(ONE_ARM_EX.has(id)||eine)mk(og('r'),'r');
        else {mk(og('l'),'l');mk(og('r'),'r')}
      }else mk(mid3,null);
    }else if(wt==='bb'||wt==='sz'){
      const L=wt==='bb'?128:78,pr=wt==='bb'?13.6:8.8,pz=wt==='bb'?[43.5,48.4]:[30,34],g=G3();
      g.add(cz(1.15,L,steel,16));
      for(const s of[-1,1])g.add(zp(cz(1.22,16,darkSteel,14),s*18));
      for(const s of[-1,1]){
        pz.forEach((z,pi)=>{
          g.add(zp(cz(pr,3.5,iron,30),s*z));
          const ring=new T.Mesh(new T.TorusGeometry(pr*.68,.44,10,30),pi===0?accent:steel);
          ring.position.z=s*(z+1.8);g.add(ring);
          g.add(zp(cz(3.2,3.7,steel,16),s*z));
        });
        g.add(zp(cz(2.35,3.2,darkSteel,14),s*(pz[1]+3.8)));
        g.add(zp(cz(1.9,11,steel,16),s*(pz[1]+8.0)));
      }
      dyn.push(()=>g.position.copy(V(mid3())));
    }else if(wt==='kb')(V3_ZWEI.has(id)?[()=>Jn.wl,()=>Jn.wr]:[mid3]).forEach((ort,oi)=>{
      const o3=G3(),g=new T.Group(),hk=V3_ZWEI.has(id)?'lr'[oi]:eine||ONE_ARM_EX.has(id)?'r':'';g.position.y=-5.3;o3.add(g);
      const b=sh(new T.Mesh(new T.SphereGeometry(7.0,22,18),iron));b.position.y=-4.6;b.scale.set(1,.94,1);g.add(b);
      const base=sh(new T.Mesh(new T.CylinderGeometry(4.5,4.9,1.2,18),iron));base.position.y=-10.4;g.add(base);
      const h=sh(new T.Mesh(new T.TorusGeometry(4.4,1.15,12,24,Math.PI),iron));h.position.y=.9;g.add(h);
      const ring=new T.Mesh(new T.TorusGeometry(4.65,.38,8,24),accent);ring.rotation.x=Math.PI/2;ring.position.y=-1.2;g.add(ring);
      // Der Bügel liegt in der Faust. Die Kugel hängt nach unten; zeigt der Unterarm nach oben, liegt sie außen am Unterarm
      dyn.push(()=>{o3.position.copy(V(ort()));
        const ab=new T.Vector3(0,-1,0),ax=(hk&&handAx[hk]||new T.Vector3(0,0,1)).clone();
        if(hk&&handRueck[hk]){const f=V(Jn['w'+hk]).sub(V(Jn['e'+hk])).normalize(),t=Math.max(0,Math.min(1,(f.y+.1)/.6));const R=handRueck[hk].clone();R.y=0;if(R.lengthSq()>.02)ab.lerp(R.normalize().multiplyScalar(.82).add(new T.Vector3(0,-.57,0)),t).normalize()}
        const y=ab.negate();ax.addScaledVector(y,-ax.dot(y));if(ax.lengthSq()<1e-3)ax.set(0,0,1);ax.normalize();
        o3.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(ax,y,new T.Vector3().crossVectors(ax,y)))});
    });
    else if(wt==='ball'){
      const g=G3();
      const b=sh(new T.Mesh(new T.SphereGeometry(8.9,22,18),new T.MeshStandardMaterial({color:0x7c4a2d,roughness:.72,metalness:.04})));g.add(b);
      const seam=new T.Mesh(new T.TorusGeometry(8.95,.26,8,30),iron);g.add(seam);
      dyn.push(()=>g.position.copy(V(mid3())));
    }
  }

  // Pull-up Rig / Dip Station
  if(P.p==='b'&&!V3G[id]){
    if(P.k==='dip'){
      const by=J0.wl[1],bx=J0.wl[0];
      for(const s of[-1,1]){
        const z=s*14.5;
        const bar=add(new T.Mesh(new T.CylinderGeometry(1.5,1.5,40,14),darkSteel));bar.rotation.z=Math.PI/2;bar.position.set(bx,by,z);
        const leg=add(new T.Mesh(new T.CylinderGeometry(1.9,2.1,by,14),darkSteel));leg.position.set(bx-14,by/2,z);
        const ft=add(new T.Mesh(new T.BoxGeometry(38,2.2,6.5),iron));ft.position.set(bx,1.1,z);
      }
      const cross=add(new T.Mesh(new T.BoxGeometry(4,4,30),darkSteel));cross.position.set(bx-14,14,0);
    }else{
      const barY=J0.wl[1],barX=J0.wl[0];
      const bar=add(new T.Mesh(new T.CylinderGeometry(1.45,1.45,66,16),steel));bar.rotation.x=Math.PI/2;bar.position.set(barX,barY,0);
      for(const s of[-1,1]){
        const post=add(new T.Mesh(new T.BoxGeometry(4.6,barY+8,4.6),darkSteel));post.position.set(barX,barY/2+4,s*33);
        const foot=add(new T.Mesh(new T.BoxGeometry(30,2.2,10),iron));foot.position.set(barX,1.1,s*33);
      }
    }
  }
  const lineM=new T.LineBasicMaterial({color:0x8e9aab});
  if((P.p==='h'||P.p==='f')&&!aniCAB&&!V3G[id]&&!V3Z[id])for(const k of 'lr'){
    const geo=new T.BufferGeometry().setFromPoints([V([0,0,0]),V([0,1,0])]),ln=new T.Line(geo,lineM);sc.add(ln);
    dyn.push(()=>{const w=Jn['w'+k],t=P.p==='h'?[w[0],175,w[2]]:[w[0]+50,w[1],w[2]];geo.setFromPoints([V(w),V(t)])});
  }

  // Exercise Mat
  const isMatEx=V3G[id]||V3[id]?V3_MATTE.has(id):P.b==='floor'||P.b==='quad'||(P.b==='flat'&&!isBenchEx(P,id))||OPEN_HAND_K.has(P.k)||P.k==='bridge'||P.k==='sbridge'||P.k==='bcurl'||P.k==='nord'||P.k==='tga';
  if(isMatEx){
    const mat=new T.Mesh(new T.BoxGeometry(144,1.2,60),matM);mat.position.set(0,.6,0);mat.receiveShadow=true;sc.add(mat);
  }

  // Wand für Wall Angel und Beinpendeln
  if(P.k==='wang'||P.k==='pend'){
    const wd=new T.Mesh(P.k==='wang'?new T.BoxGeometry(2,152,128):new T.BoxGeometry(110,138,2),new T.MeshStandardMaterial({color:dark?0x2a3a52:0xc3cfdd,roughness:.9}));
    if(P.k==='wang')wd.position.set(-11,76,0);else wd.position.set(4,69,-36);
    wd.receiveShadow=true;sc.add(wd);
  }

  // === REAL 3D MACHINES & BENCHES (Zero Clipping!) ===
  if(V3G[id])V3G[id](V3_BAU({T,sc,add,sh,dyn,V,linkCyl,J:()=>Jn,m:{steel,darkSteel,iron,padM,accent,matM},dark}),J0,J1);
  else if(P.k==='lpress'){
    // Complete 45° Leg Press Machine!
    const pel0=V(J0.pel),nk0=V(J0.nk),hd0=V(J0.hd);
    const tDir=nk0.clone().sub(pel0).normalize();
    const backNorm=new T.Vector3(-tDir.y,tDir.x,0).normalize(); // points down-back behind spine!
    const tAng=Math.atan2(tDir.y,tDir.x);

    // 1) Heavy Base Frame on studio floor
    for(const sz of [-15,15]){
      const railB=add(new T.Mesh(new T.BoxGeometry(118,4.2,4.2),darkSteel));
      railB.position.set(8,2.1,sz);
    }
    for(const bx of [-48,14,62]){
      const cb=add(new T.Mesh(new T.BoxGeometry(4.5,4.2,34),darkSteel));
      cb.position.set(bx,2.1,0);
    }
    // Backrest support struts
    for(const sz of [-12,12]){
      const st=add(new T.Mesh(new T.BoxGeometry(4.2,48,4.2),darkSteel));
      st.position.set(-48,25,sz);st.rotation.z=-0.12;
    }

    // 2) Angled Backrest Pad + Headrest strictly BEHIND the athlete's torso (zero clipping!)
    const backMid=pel0.clone().lerp(nk0,.50).addScaledVector(backNorm,9.4);
    const backPad=add(new T.Mesh(new T.BoxGeometry(48,5.6,25),padM));
    backPad.position.copy(backMid);backPad.rotation.z=tAng;
    const backFrame=add(new T.Mesh(new T.BoxGeometry(52,3.4,18),darkSteel));
    backFrame.position.copy(backMid).addScaledVector(backNorm,4.2);backFrame.rotation.z=tAng;

    const headMid=nk0.clone().lerp(hd0,.85).addScaledVector(backNorm,8.2);
    const headPad=add(new T.Mesh(new T.BoxGeometry(15,6.2,17),padM));
    headPad.position.copy(headMid);headPad.rotation.z=tAng;

    // 3) Seat Pad underneath Pelvis + Side Grab Handles right inside hands!
    const seatPad=add(new T.Mesh(new T.BoxGeometry(24,5.4,26),padM));
    seatPad.position.set(pel0.x+3,pel0.y-9.2,0);seatPad.rotation.z=-0.22;
    const seatPost=add(new T.Mesh(new T.BoxGeometry(6,16,22),darkSteel));
    seatPost.position.set(pel0.x+2,10,0);
    for(const sz of [-14.8,14.8]){
      const hBar=add(new T.Mesh(new T.CylinderGeometry(1.15,1.15,14,12),iron));
      hBar.rotation.z=Math.PI/2;hBar.position.set(pel0.x+1,pel0.y+2,sz);
      const hArm=add(new T.Mesh(new T.BoxGeometry(3.2,11,2.6),darkSteel));
      hArm.position.set(pel0.x-1,pel0.y-4.5,sz);
    }

    // 4) Twin 40° Chrome Guide Rails + Structural Side Frame + Rear Top Pillar
    const rAng=J0.railAng||40*Math.PI/180;
    const rx=Math.cos(rAng),ry=Math.sin(rAng);
    const rStart=new T.Vector3(pel0.x+18,10,0);
    const rEnd=new T.Vector3(rStart.x+rx*96,rStart.y+ry*96,0);
    const rMid=rStart.clone().add(rEnd).multiplyScalar(.5);
    const rLen=rStart.distanceTo(rEnd);
    for(const sz of [-15,15]){
      // Chrome inner guide rod
      const rod=add(new T.Mesh(new T.CylinderGeometry(1.45,1.45,rLen,14),steel));
      rod.position.set(rMid.x,rMid.y+8,sz*0.86);rod.rotation.z=rAng-Math.PI/2;
      // Outer dark steel rail beam
      const beam=add(new T.Mesh(new T.BoxGeometry(rLen+4,4.2,3.4),darkSteel));
      beam.position.set(rMid.x+3,rMid.y+1.5,sz);beam.rotation.z=rAng;
      // Vertical front support column up to rail top
      const colH=rEnd.y+4;
      const col=add(new T.Mesh(new T.BoxGeometry(4.5,colH,4.2),darkSteel));
      col.position.set(rEnd.x-6,colH/2,sz);
    }
    const topCross=add(new T.Mesh(new T.BoxGeometry(5,5,34),darkSteel));
    topCross.position.set(rEnd.x,rEnd.y+5,0);

    // 5) Dynamic Sliding Footplate + Sled Carriage + Side Weight Plates!
    const sledGrp=new T.Group();sc.add(sledGrp);
    const plate=sh(new T.Mesh(new T.BoxGeometry(3.4,34,30),darkSteel));
    plate.rotation.z=rAng;sledGrp.add(plate);
    const plateGrip=sh(new T.Mesh(new T.BoxGeometry(0.7,30,26),iron));
    plateGrip.position.set(-1.85,0,0);plate.add(plateGrip);
    // Angled carriage sleeves behind plate
    for(const sz of [-12.9,12.9]){
      const slv=sh(new T.Mesh(new T.BoxGeometry(18,5.2,4.4),iron));
      slv.position.set(11*rx,11*ry-5,sz);slv.rotation.z=rAng;sledGrp.add(slv);
      // Weight horn + Olympic plates on side of sled!
      const horn=sh(new T.Mesh(new T.CylinderGeometry(1.4,1.4,12,12),steel));
      horn.rotation.x=Math.PI/2;horn.position.set(10*rx,10*ry-3,sz+(sz>0?6:-6));sledGrp.add(horn);
      const disc=sh(new T.Mesh(new T.CylinderGeometry(11.5,11.5,3.2,24),iron));
      disc.rotation.x=Math.PI/2;disc.position.set(10*rx,10*ry-3,sz+(sz>0?7:-7));sledGrp.add(disc);
      const dRing=new T.Mesh(new T.TorusGeometry(8.0,.42,8,24),accent);
      dRing.position.set(10*rx,10*ry-3,sz+(sz>0?8.8:-8.8));sledGrp.add(dRing);
    }
    dyn.push(()=>{
      // Lock sled face 100% flush against the soles of the pressing sneakers!
      const fp=id==='beinpresseein'?Jn.zr:[(Jn.zl[0]+Jn.zr[0])/2,(Jn.zl[1]+Jn.zr[1])/2,0];
      const ra=Jn.railAng||0.698;
      const sl=6+(Jn.schlitten||0);sledGrp.position.set(fp[0]+Math.cos(ra)*sl,fp[1]+Math.sin(ra)*sl,0);
    });
  }else if(P.k==='lat'){
    // Lat-Pulldown Bench (NO chair backrest!) + Front Thigh Hold-Down Rollers
    const sy=J0.pel[1]-6.8;
    const seat=add(new T.Mesh(new T.BoxGeometry(36,5.4,24),padM));seat.position.set(J0.pel[0]+6,sy-2.7,0);
    const leg1=add(new T.Mesh(new T.BoxGeometry(4.4,sy-4,4.4),darkSteel));leg1.position.set(J0.pel[0]-6,(sy-4)/2,0);
    const leg2=add(new T.Mesh(new T.BoxGeometry(4.4,sy-4,4.4),darkSteel));leg2.position.set(J0.pel[0]+20,(sy-4)/2,0);
    const base=add(new T.Mesh(new T.BoxGeometry(42,2.4,24),iron));base.position.set(J0.pel[0]+7,1.2,0);
    // Thigh hold-down post + twin foam rollers cleanly OVER thighs!
    const knPost=add(new T.Mesh(new T.BoxGeometry(4.0,sy+20,4.0),darkSteel));knPost.position.set(J0.pel[0]+22,(sy+20)/2,0);
    const rollerBar=add(new T.Mesh(new T.CylinderGeometry(1.4,1.4,32,12),steel));rollerBar.rotation.x=Math.PI/2;rollerBar.position.set(J0.pel[0]+18,J0.pel[1]+8.5,0);
    for(const sz of [-9.5,9.5]){
      const pad=add(new T.Mesh(new T.CylinderGeometry(3.8,3.8,11,16),padM));
      pad.rotation.x=Math.PI/2;pad.position.set(J0.pel[0]+18,J0.pel[1]+8.5,sz);
    }
  }else if(P.k==='row'){
    const sy=J0.pel[1]-6.8;
    if(id==='ruderm'){
      // Chest-Supported Row Machine (pad in FRONT of chest, no backrest behind!)
      const seat=add(new T.Mesh(new T.BoxGeometry(32,5.2,24),padM));seat.position.set(J0.pel[0]+4,sy-2.6,0);
      const post=add(new T.Mesh(new T.BoxGeometry(4.8,sy-4,4.8),darkSteel));post.position.set(J0.pel[0]+4,(sy-4)/2,0);
      const base=add(new T.Mesh(new T.BoxGeometry(46,2.4,26),iron));base.position.set(J0.pel[0]+14,1.2,0);
      const cPost=add(new T.Mesh(new T.BoxGeometry(4.4,66,4.4),darkSteel));cPost.position.set(J0.pel[0]+20,33,0);
      const cPad=add(new T.Mesh(new T.BoxGeometry(5.2,24,18),padM));cPad.position.set(J0.pel[0]+15,J0.pel[1]+26,0);
    }else{
      // Horizontal Seated Cable Row Bench + Angled Footplate!
      const seat=add(new T.Mesh(new T.BoxGeometry(56,5.4,22),padM));seat.position.set(J0.pel[0]+6,sy-2.7,0);
      const frame=add(new T.Mesh(new T.BoxGeometry(74,4.0,6),darkSteel));frame.position.set(J0.pel[0]+16,sy-7,0);
      for(const dx of [-16,28]){
        const lg=add(new T.Mesh(new T.BoxGeometry(4.2,sy-6,4.2),darkSteel));lg.position.set(J0.pel[0]+dx,(sy-6)/2,0);
        const ft=add(new T.Mesh(new T.BoxGeometry(8,2.2,26),iron));ft.position.set(J0.pel[0]+dx,1.1,0);
      }
      // Angled metal footplates right under the sneakers!
      const fpX=J0.zl[0]+5,fpY=J0.zl[1]+2;
      const fPost=add(new T.Mesh(new T.BoxGeometry(4.6,fpY+10,4.6),darkSteel));fPost.position.set(fpX+4,(fpY+10)/2,0);
      const fPlate=add(new T.Mesh(new T.BoxGeometry(2.6,22,28),darkSteel));fPlate.position.set(fpX,fpY,0);fPlate.rotation.z=-0.32;
    }
  }else if(P.k==='lext'||P.k==='lcurl'){
    // Leg Extension / Leg Curl Machine with Pivoting Lever Arm & Ankle Roller!
    const pel0=V(J0.pel),nk0=V(J0.nk);
    const tDir=nk0.clone().sub(pel0).normalize();
    const backNorm=new T.Vector3(-tDir.y,tDir.x,0).normalize();
    const tAng=Math.atan2(tDir.y,tDir.x);
    const sy=pel0.y-6.6;
    const seat=add(new T.Mesh(new T.BoxGeometry(38,5.6,26),padM));seat.position.set(pel0.x+12,sy-2.8,0);
    const backMid=pel0.clone().lerp(nk0,.50).addScaledVector(backNorm,9.5);
    const back=add(new T.Mesh(new T.BoxGeometry(46,5.4,24),padM));back.position.copy(backMid);back.rotation.z=tAng;
    const post=add(new T.Mesh(new T.BoxGeometry(5.2,sy-4,5.2),darkSteel));post.position.set(pel0.x+4,(sy-4)/2,0);
    const base=add(new T.Mesh(new T.BoxGeometry(44,2.4,30),iron));base.position.set(pel0.x+10,1.2,0);
    for(const sz of [-14.5,14.5]){
      const hBar=add(new T.Mesh(new T.CylinderGeometry(1.1,1.1,14,12),iron));hBar.rotation.z=Math.PI/2;hBar.position.set(pel0.x+8,41.5,sz);
    }
    // Pivot cam + moving lever arm + padded ankle/shin roller!
    const pivX=J0.kr[0],pivY=J0.kr[1];
    const pivCol=add(new T.Mesh(new T.BoxGeometry(4.4,pivY,4.4),darkSteel));pivCol.position.set(pivX,pivY/2,15.5);
    const camWheel=add(new T.Mesh(new T.CylinderGeometry(6.5,6.5,2.4,20),iron));camWheel.rotation.x=Math.PI/2;camWheel.position.set(pivX,pivY,15.5);
    const armGrp=new T.Group();armGrp.position.set(pivX,pivY,0);sc.add(armGrp);
    const armRod=sh(new T.Mesh(new T.BoxGeometry(3.2,29,3.2),steel));armRod.position.set(0,-14.5,15.5);armGrp.add(armRod);
    const roller=sh(new T.Mesh(new T.CylinderGeometry(4.0,4.0,32,16),padM));roller.rotation.x=Math.PI/2;roller.position.set(P.k==='lext'?4.8:-4.8,-27.5,0);armGrp.add(roller);
    dyn.push(()=>{
      const dx=Jn.zr[0]-pivX,dy=Jn.zr[1]-pivY;
      armGrp.rotation.z=Math.atan2(dy,dx)+Math.PI/2;
    });
  }else if(isBenchEx(P,id)){
    const topY=J0.pel[1]-6.2;
    const isInc=id==='schraeg'||id==='khschraeg'||id==='schraegmasch';
    if(isInc){
      const seat=add(new T.Mesh(new T.BoxGeometry(30,5.6,24),padM));seat.position.set(J0.pel[0]+6,topY-2.8,0);
      const back=add(new T.Mesh(new T.BoxGeometry(58,5.6,24),padM));
      back.position.set(J0.pel[0]-26,topY+11,0);back.rotation.z=-28*Math.PI/180;
      const frame=add(new T.Mesh(new T.BoxGeometry(74,3.6,6),darkSteel));frame.position.set(J0.pel[0]-14,topY-7,0);
      const l1=add(new T.Mesh(new T.BoxGeometry(4.2,topY-6,4.2),darkSteel));l1.position.set(J0.pel[0]+14,(topY-6)/2,0);
      const l2=add(new T.Mesh(new T.BoxGeometry(4.2,topY-6,4.2),darkSteel));l2.position.set(J0.pel[0]-42,(topY-6)/2,0);
      const f1=add(new T.Mesh(new T.BoxGeometry(6.5,2.2,28),iron));f1.position.set(J0.pel[0]+14,1.1,0);
      const f2=add(new T.Mesh(new T.BoxGeometry(6.5,2.2,28),iron));f2.position.set(J0.pel[0]-42,1.1,0);
    }else{
      const pad=add(new T.Mesh(new T.BoxGeometry(92,5.8,24),padM));pad.position.set(J0.pel[0]-22,topY-2.9,0);
      const frame=add(new T.Mesh(new T.BoxGeometry(78,3.6,6),darkSteel));frame.position.set(J0.pel[0]-22,topY-7.5,0);
      for(const dx of [-52,8]){
        const leg=add(new T.Mesh(new T.BoxGeometry(4.2,topY-7,4.2),darkSteel));leg.position.set(J0.pel[0]+dx,(topY-7)/2,0);
        const foot=add(new T.Mesh(new T.BoxGeometry(7,2.2,28),iron));foot.position.set(J0.pel[0]+dx,1.1,0);
      }
    }
  }else if(P.b==='seat'){
    // Smart Seated Bench / Chair: Backrest auto-aligns BEHIND torso with safe clearance (zero clipping!)
    const pel0=V(J0.pel),nk0=V(J0.nk);
    const sy=pel0.y-6.8;
    const seat=add(new T.Mesh(new T.BoxGeometry(36,5.4,26),padM));seat.position.set(pel0.x+6,sy-2.7,0);
    const post=add(new T.Mesh(new T.BoxGeometry(5,Math.max(4,sy-4),5),darkSteel));post.position.set(pel0.x+2,(sy-4)/2,0);
    const base=add(new T.Mesh(new T.BoxGeometry(34,2.2,26),iron));base.position.set(pel0.x+2,1.1,0);
    if(P.k==='rfly'){
      // Reverse Butterfly: Chest pad in FRONT
      const cp=add(new T.Mesh(new T.BoxGeometry(5.2,28,20),padM));cp.position.set(pel0.x+11,pel0.y+25,0);
      const cSt=add(new T.Mesh(new T.BoxGeometry(4,sy+26,4),darkSteel));cSt.position.set(pel0.x+16,(sy+26)/2,0);
    }else if(id==='scottcurl'){
      // Scott Preacher Curl Pad in FRONT of elbows
      const spPad=add(new T.Mesh(new T.BoxGeometry(5.2,26,26),padM));spPad.position.set(pel0.x+15,pel0.y+21,0);spPad.rotation.z=0.52;
      const spSt=add(new T.Mesh(new T.BoxGeometry(4,sy+20,4),darkSteel));spSt.position.set(pel0.x+19,(sy+20)/2,0);
    }else if(P.k!=='wc'&&id!=='konzcurl'&&P.k!=='scrunch'){
      // Auto-aligned Backrest strictly behind spine!
      const tDir=nk0.clone().sub(pel0).normalize();
      const backNorm=new T.Vector3(-tDir.y,tDir.x,0).normalize();
      const tAng=Math.atan2(tDir.y,tDir.x);
      const bMid=pel0.clone().lerp(nk0,.52).addScaledVector(backNorm,10.2);
      const back=add(new T.Mesh(new T.BoxGeometry(48,5.2,22),padM));
      back.position.copy(bMid);back.rotation.z=tAng;
    }
  }else if(P.b==='box'){
    const hh=Math.max(10,J0.zl[1]-2.4);
    const box=add(new T.Mesh(new T.BoxGeometry(44,hh,40),new T.MeshStandardMaterial({color:0x8d6e4c,roughness:.78,metalness:.04})));box.position.set(J0.zl[0],hh/2,0);
    const top=add(new T.Mesh(new T.BoxGeometry(44.4,1.8,40.4),padM));top.position.set(J0.zl[0],hh-.9,0);
  }

  // =========================================================================
  if(V3Z[id])V3Z[id](V3_BAU({T,sc,add,sh,dyn,V,linkCyl,J:()=>Jn,m:{steel,darkSteel,iron,padM,accent,matM},dark}),J0,J1);
  // 5) UPGRADED CABLE MACHINE (Cantilevered Overhead Boom for Latzug/Trizeps, Zero Collisions!)
  // =========================================================================
  if(aniCAB){
    const C=aniCAB,m0=[0,1,2].map(i=>(J0.wl[i]+J0.wr[i])/2),py=C.py==='m'?m0[1]:C.py;
    const ropm=new T.MeshStandardMaterial({color:0x9b7b4a,roughness:.82,metalness:.02});
    const pls=C.sides?[[m0[0]+C.dx,py,-C.dz],[m0[0]+C.dx,py,C.dz]]:[[m0[0]+C.dx,py,m0[2]+C.dz]],pm=pls[0];
    const m3=()=>[0,1,2].map(i=>(Jn.wl[i]+Jn.wr[i])/2);
    const rod=(r,mat,fa,fb)=>{const m=add(new T.Mesh(new T.CylinderGeometry(r,r,1,12),mat));dyn.push(()=>linkCyl(m,fa(),fb()))};
    const bl=(r,mat,fa)=>{const m=add(new T.Mesh(new T.SphereGeometry(r,12,10),mat));dyn.push(()=>m.position.copy(V(fa())))};
    const un=(a,b)=>{const d=V(a).sub(V(b));return d.lengthSq()<1e-6?[0,1,0]:(d.normalize(),[d.x,d.y,d.z])};
    const ext=(a,b,k)=>{const u=un(a,b);return [a[0]+u[0]*k,a[1]+u[1]*k,a[2]+u[2]*k]};
    const ad=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],dv=from=>un(pm,from),W=()=>Jn.wl,R=()=>Jn.wr;
    const stacks=[];
    pls.forEach(p=>{
      const dzl=p[2]-m0[2],lat=Math.abs(dzl)>Math.abs(C.dx)&&!C.overhang;
      const cx=C.overhang?(m0[0]+(C.towerDx||64)):(p[0]+(lat?0:(Math.sign(C.dx)||1)*12));
      const cz=p[2]+(lat?Math.sign(dzl)*12:0);
      const tH=Math.max(176,py+14);
      for(const o of [-7,7]){
        const col=add(new T.Mesh(new T.BoxGeometry(3.2,tH,3.2),darkSteel));
        col.position.set(cx+(lat?o:0),tH/2,cz+(lat?0:o));
      }
      const cap=add(new T.Mesh(new T.BoxGeometry(lat?20:10,4,lat?10:20),darkSteel));cap.position.set(cx,tH,cz);
      const bs=add(new T.Mesh(new T.BoxGeometry(34,2.8,34),iron));bs.position.set(cx,1.4,cz);
      for(const o of [-3.5,3.5]){
        const gr=add(new T.Mesh(new T.CylinderGeometry(.6,.6,tH-6,10),steel));
        gr.position.set(cx+(lat?o:0),(tH-6)/2+2,cz+(lat?0:o));
      }
      const stGrp=new T.Group();sc.add(stGrp);
      for(let pi=0;pi<5;pi++){
        const plm=sh(new T.Mesh(new T.BoxGeometry(lat?13:9,4.2,lat?9:13),iron));
        plm.position.set(0,pi*5,0);stGrp.add(plm);
      }
      stGrp.position.set(cx,14,cz);
      stacks.push({g:stGrp,baseY:14});

      if(C.overhang){
        // Realistic Overhead Cantilever Boom Arm from Tower back over Athlete's Hands!
        const bLen=Math.abs(cx-p[0])+12;
        const boom=add(new T.Mesh(new T.BoxGeometry(bLen,4.5,5.5),darkSteel));
        boom.position.set((cx+p[0])/2,p[1]+6.5,cz);
        const gusset=add(new T.Mesh(new T.BoxGeometry(22,3.4,4.0),darkSteel));
        gusset.position.set(cx-10,p[1]-4,cz);gusset.rotation.z=0.72;
        // Front pulley directly over hands + rear pulley over weight stack + horizontal top cable!
        const wh1=add(new T.Mesh(new T.CylinderGeometry(4.8,4.8,2.6,22),steel));
        wh1.rotation.x=Math.PI/2;wh1.position.set(p[0],p[1],cz);
        const wh2=add(new T.Mesh(new T.CylinderGeometry(4.8,4.8,2.6,22),steel));
        wh2.rotation.x=Math.PI/2;wh2.position.set(cx,p[1],cz);
        const topCab=add(new T.Mesh(new T.CylinderGeometry(.48,.48,Math.abs(cx-p[0]),8),darkSteel));
        topCab.rotation.z=Math.PI/2;topCab.position.set((cx+p[0])/2,p[1]+4.2,cz);
        const dropCab=add(new T.Mesh(new T.CylinderGeometry(.48,.48,1,8),darkSteel));
        dyn.push(()=>linkCyl(dropCab,[cx,p[1],cz],[cx,stGrp.position.y+22,cz]));
      }else{
        const cr=add(new T.Mesh(new T.BoxGeometry(10,14,12),darkSteel));
        cr.position.set(lat?p[0]:p[0]+(Math.sign(C.dx)||1)*4,p[1],lat?p[2]+Math.sign(dzl)*4:p[2]);
        const wh=add(new T.Mesh(new T.CylinderGeometry(5.2,5.2,3.0,22),steel));
        if(lat)wh.rotation.z=Math.PI/2;else wh.rotation.x=Math.PI/2;wh.position.set(p[0],p[1],p[2]);
      }
    });
    dyn.push(()=>{const lift=Eact*26;stacks.forEach(s=>s.g.position.y=s.baseY+lift)});
    const cable=(fa,pp)=>rod(.48,darkSteel,fa,()=>pp),apex=k=>()=>ad(m3(),dv(m3()),k);
    if(C.att==='bar'||C.att==='bar0'){const x=C.att==='bar'?14:3;rod(1.35,steel,()=>ext(W(),R(),x),()=>ext(R(),W(),x));if(x>3){bl(1.8,iron,()=>ext(W(),R(),x));bl(1.8,iron,()=>ext(R(),W(),x))}bl(2.2,iron,m3);cable(m3,pm)}
    else if(C.att==='sz'){const fr=[-1,-.62,-.3,.3,.62,1],of=[0,1.8,-1.8,-1.8,1.8,0],pt=i=>()=>{const u=un(R(),W()),h=Math.hypot(R()[0]-W()[0],R()[1]-W()[1],R()[2]-W()[2])/2+14,m=m3();return [m[0]+u[0]*fr[i]*h,m[1]+u[1]*fr[i]*h+of[i],m[2]+u[2]*fr[i]*h]};for(let i=0;i<5;i++)rod(1.35,steel,pt(i),pt(i+1));bl(2.2,iron,m3);cable(m3,pm)}
    else if(C.att==='lat'){rod(1.35,steel,()=>ext(W(),R(),8),()=>ext(R(),W(),8));for(const s of[0,1]){const A=()=>s?ext(R(),W(),8):ext(W(),R(),8);rod(1.35,steel,A,()=>{const d=dv(m3()),u=un(s?R():W(),s?W():R());return ad(ad(A(),d,-11),u,5)})}bl(2.2,iron,m3);cable(m3,pm)}
    else if(C.att==='v'){const ap=apex(16);rod(1.1,steel,W,ap);rod(1.1,steel,R,ap);for(const [f,s] of[[W,'l'],[R,'r']]){const ax=()=>handAx[s]?handAx[s].toArray():[1,0,0];rod(1.6,iron,()=>ad(f(),ax(),-5),()=>ad(f(),ax(),5))}bl(2.4,iron,ap);cable(ap,pm)}
    else if(C.att==='par'){const ap=apex(13);rod(1.35,steel,()=>ad(W(),dv(m3()),8),()=>ad(R(),dv(m3()),8));for(const f of[W,R]){rod(1.5,iron,()=>ad(f(),[0,1,0],-5),()=>ad(f(),[0,1,0],5));for(const y of[-5,5])rod(.9,steel,()=>ad(f(),[0,1,0],y),()=>ad(f(),dv(m3()),8))}bl(2.2,iron,()=>ad(m3(),dv(m3()),8));rod(1,steel,()=>ad(m3(),dv(m3()),8),ap);cable(ap,pm)}
    else if(C.att==='rope'){const ap=apex(10);rod(1.2,ropm,ap,()=>ext(W(),R(),3));rod(1.2,ropm,ap,()=>ext(R(),W(),3));bl(2.6,iron,()=>ext(W(),R(),3));bl(2.6,iron,()=>ext(R(),W(),3));bl(2.1,iron,ap);cable(ap,pm)}
    else if(C.att==='cuff'){const ring=sh(new T.Mesh(new T.TorusGeometry(4.4,1.2,10,22),iron));sc.add(ring);dyn.push(()=>{ring.position.copy(V(Jn.zr));ring.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),V(Jn.zr).sub(V(Jn.kr)).normalize())});bl(2.0,steel,()=>Jn.zr);cable(()=>Jn.zr,pm)}
    else{const lat=Math.abs(pm[2]-m0[2])>Math.abs(C.dx);(C.one?[R]:[W,R]).forEach((f,i)=>{const pp=C.sides&&!C.one?pls[i]:pm,ax0=lat?[1,0,0]:[0,0,1],s=f===R?'r':'l',ax=()=>handAx[s]?handAx[s].toArray():ax0,ap=()=>ad(f(),dv(f()),5);rod(1.4,iron,()=>ad(f(),ax(),-5),()=>ad(f(),ax(),5));rod(.95,steel,f,ap);bl(2.1,steel,ap);cable(ap,pp)})}
  }

  // =========================================================================
  // 7) KLARE GLÜHENDE 3D-BEWEGUNGSLINIEN (Live Toggle via "Bewegungslinien"!)
  // =========================================================================
  const linesGrp=new T.Group();
  linesGrp.visible=aniLines;
  sc.add(linesGrp);

  if(!ZERO(P)){
    const mkArrowMat=(hex,op=0.95)=>new T.MeshBasicMaterial({color:hex,transparent:true,opacity:op,depthTest:false,depthWrite:false});
    const mKon=mkArrowMat(0x2b8cff,0.95); // Blau = Konzentrisch
    const mExz=mkArrowMat(0x6f2bff,0.95); // Violett, damit es sich von den Muskelfarben abhebt = Exzentrisch
    const mDot=mkArrowMat(0x7a3cff,0.96);
    const mBone=new T.LineBasicMaterial({color:0x8a5bff,transparent:true,opacity:.68,depthTest:false,depthWrite:false});
    const mDash=new T.LineDashedMaterial({color:0x5ca8ff,dashSize:4,gapSize:3,transparent:true,opacity:.62,depthTest:false,depthWrite:false});

    const mk3DArrow=(mat,rShaft=0.95,rCone=2.6,hCone=6.2)=>{
      const g=new T.Group();g.renderOrder=6;
      const shaft=new T.Mesh(new T.CylinderGeometry(rShaft,rShaft,1,10),mat);
      shaft.renderOrder=6;g.add(shaft);
      const head=new T.Mesh(new T.ConeGeometry(rCone,hCone,12),mat);
      head.renderOrder=6;g.add(head);
      linesGrp.add(g);
      return {
        g,shaft,head,
        set(a,b){
          const A=a.clone(),B=b.clone(),d=B.clone().sub(A),L=d.length();
          if(L<hCone+1){g.visible=false;return}
          g.visible=true;
          const dir=d.divideScalar(L),sL=Math.max(1,L-hCone);
          shaft.position.copy(A).addScaledVector(dir,sL/2);
          shaft.scale.set(1,sL,1);
          shaft.quaternion.setFromUnitVectors(Y,dir);
          head.position.copy(B).addScaledVector(dir,-hCone/2);
          head.quaternion.setFromUnitVectors(Y,dir);
        }
      };
    };

    // Determine primary motion path points (sample 16 points along movement)
    const pk=P.k||'';
    const isLegTrack=new Set(['lpress','lext','lcurl','lkick','sleg','hab','hadd','calf']).has(pk);
    const isHipTrack=new Set(['pu','cobra','sq','sqb','lg','jsq','step','ps','bridge','sbridge','crunch','sit','vup','bext','scrunch']).has(pk);
    const trackPt=j=>{
      if(pk==='lpress')return new T.Vector3(j.zr[0]+10,j.zr[1]-8,19.5); // cleanly along the 45° sled rail!
      if(isLegTrack)return new T.Vector3(j.zr[0],j.zr[1],j.zr[2]+8);
      if(isHipTrack){
        if(pk==='sq'||pk==='sqb'||pk==='lg'||pk==='jsq'||pk==='step'||pk==='ps')return new T.Vector3(j.hr[0],j.hr[1],j.hr[2]+11);
        if(pk==='bridge'||pk==='sbridge')return new T.Vector3(j.pel[0],j.pel[1],14);
        return new T.Vector3(j.sr[0],j.sr[1],j.sr[2]+9);
      }
      if(ONE_ARM_EX.has(id)||pk==='sr'||pk==='fly'||pk==='pa')return new T.Vector3(j.wr[0],j.wr[1],j.wr[2]+7);
      if(pk==='lat'||pk==='pull'||pk==='row'||pk==='bp'||pk==='ohp'||pk==='ohps'||pk==='hg'||pk==='curl'||pk==='curls'||pk==='tri'||pk==='brow'||pk==='dip'||pk==='pu'){
        return new T.Vector3(j.wr[0]+(pk==='lat'?6:0),j.wr[1],j.wr[2]+8);
      }
      return new T.Vector3((j.wl[0]+j.wr[0])/2,(j.wl[1]+j.wr[1])/2,Math.max(j.wr[2]+7,14));
    };

    const samp=[...Array(17)].map((_,i)=>trackPt(j3(P,i/16,G,id,0,0)));
    const pStart=samp[0],pEnd=samp[samp.length-1];
    const spanLen=pStart.distanceTo(pEnd);

    if(spanLen>4){
      // 1) Dashed full path line
      const dashLn=new T.Line(new T.BufferGeometry().setFromPoints(samp),mDash);
      dashLn.computeLineDistances();dashLn.renderOrder=5;linesGrp.add(dashLn);

      // 2) Parallel Concentric (Blue) & Eccentric (Orange) 3D Arrows!
      // P.c === 1 means 0->1 is eccentric (orange) & 1->0 is concentric (blue); otherwise 0->1 is concentric (blue)
      const dir=pEnd.clone().sub(pStart).normalize();
      let off=new T.Vector3(-dir.y,dir.x,0);
      if(off.lengthSq()<0.05)off.set(0,1,0);else off.normalize();
      off.multiplyScalar(3.4);

      const konStart=(P.c===1?pEnd:pStart).clone().add(off);
      const konEnd=(P.c===1?pStart:pEnd).clone().add(off);
      const exzStart=(P.c===1?pStart:pEnd).clone().sub(off);
      const exzEnd=(P.c===1?pEnd:pStart).clone().sub(off);

      const arrKon=mk3DArrow(mKon,0.85,2.3,5.8);
      const arrExz=mk3DArrow(mExz,0.85,2.3,5.8);
      arrKon.set(konStart,konEnd);
      arrExz.set(exzStart,exzEnd);
    }

    // 3) Working Joint Lever + Glowing Joint Markers + Curved Joint-Angle Arc Arrow!
    const jointTriple=()=>{
      if(new Set(['lpress','sq','sqb','lg','lext','lcurl','step','jsq','ps']).has(pk))return ['hr','kr','zr'];
      if(new Set(['hg','srdl','bridge','sbridge','swing','bext','lkick','donk','clean','snatch']).has(pk))return ['nk','hr','kr'];
      if(new Set(['curl','curls','tri','skull','otri','kick','dip']).has(pk))return ['sr','er','wr'];
      if(new Set(['crunch','sit','scrunch','vup','tt','rcrunch','lraise','hlr']).has(pk))return ['nk','pel','kr'];
      return ['sr','er','wr'];
    };
    const [jA,jB,jC]=jointTriple();
    const dotA=new T.Mesh(new T.SphereGeometry(2.1,12,10),mDot);dotA.renderOrder=6;linesGrp.add(dotA);
    const dotB=new T.Mesh(new T.SphereGeometry(2.7,14,12),mDot);dotB.renderOrder=6;linesGrp.add(dotB);
    const dotC=new T.Mesh(new T.SphereGeometry(2.1,12,10),mDot);dotC.renderOrder=6;linesGrp.add(dotC);
    const boneGeo=new T.BufferGeometry().setFromPoints([V([0,0,0]),V([0,1,0]),V([1,1,0])]);
    const boneLn=new T.Line(boneGeo,mBone);boneLn.renderOrder=5;linesGrp.add(boneLn);

    // Dynamic Curved Angle Arc + Arrowhead beside the working joint!
    const ARC_N=16;
    const arcPts=new Float32Array((ARC_N+1)*3);
    const arcGeo=new T.BufferGeometry();
    arcGeo.setAttribute('position',new T.BufferAttribute(arcPts,3));
    const arcLineMat=new T.LineBasicMaterial({color:0x6f2bff,transparent:true,opacity:.95,depthTest:false,depthWrite:false});
    const arcLn=new T.Line(arcGeo,arcLineMat);arcLn.renderOrder=6;linesGrp.add(arcLn);
    const arcCone=new T.Mesh(new T.ConeGeometry(2.1,5.0,12),mDot);arcCone.renderOrder=6;linesGrp.add(arcCone);

    dyn.push(()=>{
      if(!linesGrp.visible)return;
      // Highlight currently active phase (blue for concentric, orange for eccentric)
      const isKon=P.c===1?(curPh===2):(curPh===0);
      const isExz=P.c===1?(curPh===0):(curPh===2);
      mKon.opacity=isKon?0.96:(isExz?0.34:0.72);
      mExz.opacity=isExz?0.96:(isKon?0.34:0.72);
      const activeCol=isKon?0x3b9eff:0x6f2bff;
      mDot.color.setHex(activeCol);
      arcLineMat.color.setHex(activeCol);
      mBone.color.setHex(activeCol);

      const zOff=3.2;
      const A=V(Jn[jA]);A.z+=zOff;
      const B=V(Jn[jB]);B.z+=zOff;
      const C=V(Jn[jC]);C.z+=zOff;
      dotA.position.copy(A);dotB.position.copy(B);dotC.position.copy(C);
      boneGeo.setFromPoints([A,B,C]);

      // Build smooth curved arc outside the bending joint B between directions BA and BC!
      const u1=A.clone().sub(B),u2=C.clone().sub(B);
      if(u1.lengthSq()>1&&u2.lengthSq()>1){
        u1.normalize();u2.normalize();
        const mid=u1.clone().add(u2);
        let bis=mid.lengthSq()>1e-4?mid.normalize().negate():new T.Vector3(0,1,0); // outside of the bend!
        const nrm=new T.Vector3().crossVectors(u1,u2);
        if(nrm.lengthSq()<1e-4)nrm.set(0,0,1);else nrm.normalize();
        const tanB=new T.Vector3().crossVectors(nrm,bis).normalize();
        const rad=12.5,spread=0.78;
        const arr=arcGeo.attributes.position.array;
        const pPrev=new T.Vector3(),pCur=new T.Vector3();
        for(let i=0;i<=ARC_N;i++){
          const ang=(-spread+2*spread*(i/ARC_N));
          pCur.copy(B).addScaledVector(bis,Math.cos(ang)*rad).addScaledVector(tanB,Math.sin(ang)*rad);
          arr[i*3]=pCur.x;arr[i*3+1]=pCur.y;arr[i*3+2]=pCur.z;
          if(i===ARC_N-1)pPrev.copy(pCur);
        }
        arcGeo.attributes.position.needsUpdate=true;
        // Orient arrowhead along active direction of arc
        if(isKon){
          const a0=new T.Vector3(arr[0],arr[1],arr[2]),a1=new T.Vector3(arr[3],arr[4],arr[5]);
          const td=a0.clone().sub(a1).normalize();
          arcCone.position.copy(a0);arcCone.quaternion.setFromUnitVectors(Y,td);
        }else{
          const td=pCur.clone().sub(pPrev).normalize();
          arcCone.position.copy(pCur);arcCone.quaternion.setFromUnitVectors(Y,td);
        }
        arcLn.visible=true;arcCone.visible=true;
      }else{
        arcLn.visible=false;arcCone.visible=false;
      }
    });
  }

  // 8) Optional Ghost Poses ("Geisterposen")
  if(aniGuides){
    const pairs=[['hl','kl'],['kl','zl'],['hr','kr'],['kr','zr'],['pel','nk'],['sl','el'],['el','wl'],['sr','er'],['er','wr'],['sl','sr'],['hl','hr'],['nk','hd']];
    if(!ZERO(P)){
      [[J0,0x5f6b7a],[J1,0x1e78ff]].forEach(([j,c])=>{
        const pts=[];pairs.forEach(([a,b])=>pts.push(V(j[a]),V(j[b])));
        sc.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color:c,transparent:true,opacity:.38})));
      });
    }
    const fm=new T.MeshBasicMaterial({color:0xf5a400,transparent:true,opacity:.42});
    for(const c of(P.fx||''))if('ESHKZ'.includes(c))for(const k of 'lr'){
      const jn={E:'e',S:'s',H:'h',K:'k',Z:'z'}[c]+k,m=new T.Mesh(new T.SphereGeometry(5.2,12,10),fm);
      sc.add(m);dyn.push(()=>m.position.copy(V(Jn[jn])));
    }
  }

  // 9) Interactive Orbit + Pinch/Wheel Zoom + 360° Turntable Camera
  const bb=[J0,J1].flatMap(j=>[j.hl,j.hr,j.kl,j.kr,j.zl,j.zr,j.pel,j.nk,j.hd,j.sl,j.sr,j.el,j.er,j.wl,j.wr]);
  const xs=bb.map(a=>a[0]),ys=bb.map(a=>a[1]);
  const tx=(Math.min(...xs)+Math.max(...xs))/2+(P.k==='lpress'?12:(P.k==='lat'?14:0));
  const hochArm=P.k==='jack'||P.k==='wang'; // Hände über dem Kopf brauchen mehr Platz im Bild
  const ty=hochArm?80:Math.max(42,Math.min(92,(Math.min(...ys)+Math.max(...ys))/2+(P.k==='lat'?8:0)));
  let az=view==='3dl'?0:view==='3df'?90:(fehlerAktiv(id)||{}).az?fehlerAktiv(id).az:V3_BLICK[id]?V3_BLICK[id]:(P.v==='f'?64:P.k==='pend'?22:P.k==='trot'||P.k==='lrot'?28:(P.k==='lpress'?18:34));
  let el=view==='3ds'?(P.k==='lpress'?12:16):9;
  let dist=P.k==='lpress'?325:(P.k==='lat'?335:hochArm?352:P.k==='bird'?300:P.b==='quad'?270:308);
  let tAz=az,tEl=el,tDist=dist,lastT=0;
  const ptsMap=new Map();let prevPinch=0;
  const cp=(dt)=>{
    if(aniSpin&&ptsMap.size===0)tAz+=dt*26;
    az+=(tAz-az)*.22;el+=(tEl-el)*.22;dist+=(tDist-dist)*.22;
    const a=az*Math.PI/180,l=el*Math.PI/180;
    cam.position.set(tx+dist*Math.sin(a)*Math.cos(l),ty+dist*Math.sin(l),dist*Math.cos(a)*Math.cos(l));
    cam.lookAt(tx,ty,0);
  };
  // Abstand so wählen, dass Kopf, Hände und Füße im Bild bleiben
  {
    const pts=(V3_RAHMEN[id]||[]).map(V).concat([0,.25,.5,.75,1].flatMap(q=>[0,1].flatMap(rp=>{const j=j3(P,q,G,id,rp,0);const frei=aniWT&&!J0.sack&&!V3_OHNE.has(id)?13:11,m=Array.isArray(j.g)?j.g:j.wl.map((v,i)=>(v+j.wr[i])/2);if(aniWT==='bb'&&(!NOH.has(P.k)||V3[id])&&!V3_OHNE.has(id))for(const z of[-50,50])j['s'+z]=[m[0],m[1],z];return [['hd',10],['wl',frei],['wr',frei],...(j.s50?[['s50',12],['s-50',12]]:[]),['zl',8],['zr',8],['pel',9]].flatMap(([n,r])=>[-1,1].flatMap(a=>[new T.Vector3(j[n][0]+a*r,j[n][1],j[n][2]),new T.Vector3(j[n][0],Math.max(0,j[n][1]+a*r),j[n][2])]))})));
    const weg=()=>{const p=new T.Vector3();cam.updateMatrixWorld();cam.updateProjectionMatrix();return Math.max(...pts.map(v=>{p.copy(v).project(cam);return Math.max(Math.abs(p.x),Math.abs(p.y))}))};
    cp(0);for(let i=0;i<14&&weg()>.96;i++){dist=tDist=dist*1.035;cp(0)}
  }

  const d=rd.domElement;
  d.addEventListener('pointerdown',ev=>{
    ptsMap.set(ev.pointerId,[ev.clientX,ev.clientY]);
    d.setPointerCapture&&d.setPointerCapture(ev.pointerId);
    d.style.cursor='grabbing';
    if(ptsMap.size===2){const [a,b]=[...ptsMap.values()];prevPinch=Math.hypot(a[0]-b[0],a[1]-b[1])}
  });
  d.addEventListener('pointermove',ev=>{
    if(!ptsMap.has(ev.pointerId))return;
    const prev=ptsMap.get(ev.pointerId);
    ptsMap.set(ev.pointerId,[ev.clientX,ev.clientY]);
    if(ptsMap.size===1){
      tAz-=(ev.clientX-prev[0])*.62;
      tEl=Math.max(2,Math.min(80,tEl+(ev.clientY-prev[1])*.42));
    }else if(ptsMap.size===2){
      const [a,b]=[...ptsMap.values()],cur=Math.hypot(a[0]-b[0],a[1]-b[1]);
      if(prevPinch>0)tDist=Math.max(185,Math.min(500,tDist-(cur-prevPinch)*1.1));
      prevPinch=cur;
    }
  });
  const up=ev=>{ptsMap.delete(ev.pointerId);if(ptsMap.size<2)prevPinch=0;if(ptsMap.size===0)d.style.cursor='grab'};
  d.addEventListener('pointerup',up);d.addEventListener('pointercancel',up);
  d.addEventListener('wheel',ev=>{ev.preventDefault();tDist=Math.max(185,Math.min(500,tDist+ev.deltaY*.25))},{passive:false});

  return {
    // Dreht die Figur so, dass der Hauptmuskel zu sehen ist
    zeigMuskel(k){
      const J=Jn,o=tf(),h=richtung(J.hl,J.hr),glied=(a,b,c,x)=>vorn(J[a+'r'],J[b+'r'],richtung(J[c[0]+'r'],J[c[1]+'r']),o,x);
      const f=o.f.clone(),r={brust:()=>f,bauch:()=>f,hueftbeuger:()=>f,schulter:()=>o.sd.clone().addScaledVector(f,.5),'schulter.v':()=>f,'schulter.s':()=>o.sd.clone().addScaledVector(f,.5),'schulter.h':()=>f.negate(),bizeps:()=>glied('s','e','ew',o.sd),trizeps:()=>glied('s','e','ew',o.sd).negate(),unterarm:()=>f,
        quad:()=>glied('h','k','zk',h),adduktor:()=>glied('h','k','zk',h),beuger:()=>glied('h','k','zk',h).negate(),waden:()=>glied('k','z','kh',h).negate()}[k];
      const d=(r?r():f.negate()).clone();
      if(!['schulter','schulter.s'].includes(k))d.addScaledVector(o.sd,.45);
      if(Math.hypot(d.x,d.z)<.5)d.z+=.6; // zeigt nach oben oder unten: schräg von der Seite
      d.normalize();
      const w=Math.atan2(d.x,d.z)*180/Math.PI;tAz=az+((w-az)%360+540)%360-180;
      tEl=Math.max(4,Math.min(36,Math.asin(Math.max(-1,Math.min(1,d.y)))*180/Math.PI+8));
    },
    setLines(on){linesGrp.visible=!!on},
    set(e,tSec=0,rep=0,ph=0){
      const dt=lastT?Math.min(.05,Math.max(0,tSec-lastT)):0;lastT=tSec;
      curPh=ph;
      Jn=j3(P,e,G,id,rep,ph);
      breath=Math.sin(tSec*2.1);
      Eact=.28+.72*(P.c===1?1-e:e);
mfAktiv.forEach(m=>m.emissiveIntensity=.06+.50*Eact);mfGeo.forEach(f=>f(Eact));
      dyn.forEach(f=>f());
      cp(dt);
      rd.render(sc,cam);
    },
    dispose(){
      sc.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.dispose())}});
      [floorTex,skinTex,hairTex,fabricBump,shirtCapTex,shortsTex,shadowTex,...mfTex].forEach(t=>t&&t.dispose());
      if(envRT)envRT.dispose();
      rd.dispose();
      rd.forceContextLoss&&rd.forceContextLoss();
      d.remove();
    }
  };
}
let aniCAB=null,aniMU=null,aniMUon=true;
function cabOf(id){const e=ex(id);if(e.eq!=='Kabelzug')return null;const n=e.n.toLowerCase(),a=eqOf(id).n.join(' '),h=(...x)=>x.some(y=>n.includes(y));
let att='handle';if(/Seilaufsatz/.test(a))att='rope';else if(/V-Griff/.test(a))att='v';else if(/Latzugstange/.test(a))att='lat';else if(/Knöchelmanschette/.test(a))att='cuff';else if(/Gerade oder SZ/.test(a))att=h('curl')?'sz':'bar';
let c={att,py:'m',dx:62,dz:0,sides:false,one:h('einarm'),overhang:false,towerDx:0};
if(h('latzug'))c={...c,py:156,dx:2,towerDx:66,overhang:true};
else if(h('pullover'))c={...c,py:172,dx:58};
else if(h('trizepsdrücken','pushdown'))c={...c,py:168,dx:8,towerDx:56,overhang:true};
else if(h('crunch'))c={...c,py:172,dx:52};
else if(h('curl'))c={...c,py:12,dx:54};
else if(h('kickback','abduktion','adduktion'))c={...c,py:12,dx:h('abduktion','adduktion')?8:54,dz:h('adduktion')?62:h('abduktion')?-62:0};
else if(h('von unten'))c={...c,py:12,dx:0,dz:66,sides:true};
else if(h('schulterheben'))c={...c,py:12,dx:0,dz:52,sides:true};
else if(h('seitheben'))c={...c,py:12,dx:0,dz:-62,one:true};
else if(h('frontheben'))c={...c,py:12,dx:-50,one:true};
else if(h('fliegende'))c={...c,py:158,dx:0,dz:68,sides:true};
else if(h('brustpresse'))c={...c,dx:-56};
else if(h('pallof'))c={...c,dz:66,dx:0,att:'bar0'};
else if(h('rumpfdrehung'))c={...c,dz:-66,dx:0,att:'bar0'};
else if(h('außenrotation'))c={...c,py:96,dx:0,dz:-60,one:true};
else if(h('face pull'))c={...c,py:128,dx:74};
else if(h('rudern'))c={...c,py:48,dx:78};
const gv=griffVon(id);if(gv&&gv.att)c.att=gv.att;
if(c.one&&['lat','bar','sz','rope'].includes(c.att))c.att='handle';return c}
const MACH=new Set(['Maschine','Kabelzug','Multipresse','Laufband','Ergometer','Crosstrainer','Stepper','Liegeergometer','Indoorbike','Rudergerät']);
function artOf(p){const q=p.days.flatMap(d=>d.ex.map(r=>ex(r[0])).filter(Boolean).map(e=>e.eq)),k=q.filter(e=>MACH.has(e)).length;return !q.length?'':k===q.length?'Maschinen':k===0?'Frei':'Gemischt'}
