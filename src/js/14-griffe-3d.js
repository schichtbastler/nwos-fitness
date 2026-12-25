
// =============================================================================
// 3D-GRIFFE & KABELZUG-AUFSÄTZE (12 STUDIO-MODELLE MIT THREE.JS · v26)
// =============================================================================
const GRIP_DB=[
  {id:'sz_cab',cat:'turm',n:'SZ-Stange (Kabelzug)',short:'Kabelzug · Gewellt',grip:'Halb-Obergriff oder Halb-Untergriff',
   desc:'Gewellte kurze Stange mit drehbarem Mittelgelenk für den Karabiner am Kabelturm.',
   ergo:'Durch die leichte Schrägstellung bleiben Handgelenke und Unterarme deutlich entspannter als bei einer geraden Stange.',
   ex:['kabelcurl','kabeltrizeps','pushdownrev','trizeps']},
  {id:'lat',cat:'turm',n:'Latzugstange (breit)',short:'Kabelzug · Breit',grip:'Obergriff (breit bis schulterbreit)',
   desc:'Lange Stange (ca. 120 cm) mit abgewinkelten Außenenden und drehbarem Mittelring für den oberen Kabelzug.',
   ergo:'Die abgewinkelten Enden folgen dem natürlichen Handgelenkswinkel beim breiten Zug von oben.',
   ex:['latzug','latuntergriff','pullover']},
  {id:'v_grip',cat:'turm',n:'Enger V-Griff (Rudergriff)',short:'Kabelzug · Parallel eng',grip:'Neutralgriff (Handflächen zueinander)',
   desc:'Geschlossener dreieckiger Parallelgriff mit zwei gerändelten Griffstücken für Rudern und engen Latzug.',
   ergo:'Erlaubt enges Ziehen direkt neben dem Rumpf und entlastet Schulter und Handgelenk.',
   ex:['rudern','latzugeng']},
  {id:'rope',cat:'turm',n:'Seilaufsatz (Trizepsseil)',short:'Kabelzug · Seil',grip:'Neutralgriff mit variabler Drehung',
   desc:'Geflochtenes Nylonseil mit zentraler Metallöse und großen Gummistoppern an beiden Enden.',
   ergo:'Beide Hände bewegen sich frei — ideal zum Auseinanderziehen am Ende von Face Pulls und Trizepsdrücken.',
   ex:['kabeltrizeps','facepull','kabelcrunch','seilrudern','kabelhammer']},
  {id:'d_handle',cat:'turm',n:'Einzelgriff (D-Griff)',short:'Kabelzug · Einarmig',grip:'Frei drehbar (Neutral / Ober / Unter)',
   desc:'Steigbügel- bzw. D-Griff mit stabilem Gurtband oder Stahlbügel für einarmige und gekreuzte Kabelübungen.',
   ergo:'Jede Seite arbeitet unabhängig — optimal gegen Kraftunterschiede und für gelenkschonende Winkel.',
   ex:['kabelfly','kabelunten','kabelcross','kabelbrust','seithebenkabel','einarmkabel','frontkabel','aussenrot','pallof','kabelholz']},
  {id:'straight',cat:'turm',n:'Gerade Kurzstange (Kabel)',short:'Kabelzug · Gerade',grip:'Obergriff oder Untergriff',
   desc:'Kompakte gerade Stange (ca. 50 cm) mit Drehlager in der Mitte und runden Endstoppern.',
   ergo:'Sorgt für maximal symmetrische Kraftübertragung bei Trizepsdrücken, Pullovers und Curls.',
   ex:['trizeps','pullover','pushdownrev','kabelcurl']},
  {id:'v_bar',cat:'turm',n:'Trizeps-V-Stange (offen)',short:'Kabelzug · V-Winkel',grip:'Leicht gewinkelter Obergriff',
   desc:'Offene V-förmige Drückstange mit großflächigen Endknäufen, an denen sich die Handkanten abstützen.',
   ergo:'Der Winkel nimmt Druck vom Handgelenk und erlaubt hohes Gewicht beim Trizepsdrücken am Turm.',
   ex:['trizeps','kabeltrizeps','pushdownrev']},
  {id:'mag_grip',cat:'turm',n:'Ergonomischer Parallelgriff (MAG)',short:'Kabelzug · Ergonomisch',grip:'Neutralgriff mit Handballen-Stütze',
   desc:'Moderner, ergonomisch geformter Zuggriff mit breiten Handauflagen (oft als mittelbreiter oder breiter Parallelgriff im Studio).',
   ergo:'Entlastet die Griffkraft der Unterarme spürbar, damit der Rücken statt der Hände zuerst ermüdet.',
   ex:['latzug','latzugeng','rudern','seilrudern']},
  {id:'cuff',cat:'turm',n:'Knöchelmanschette',short:'Kabelzug · Fußschlaufe',grip:'Klettverschluss + Doppel-D-Ring',
   desc:'Gepolsterte Neopren-Schlaufe mit Klettverschluss und zwei stabilen Stahl-D-Ringen für den unteren Kabelzug.',
   ergo:'Verbindet das Fußgelenk sicher und druckfrei mit dem Karabiner für Gesäß- und Hüftübungen.',
   ex:['kabelkick','kabelabduktion','kabeladd']},
  {id:'sz_bar',cat:'bar',n:'SZ-Stange (Freihantel · 10 kg)',short:'Freihantel · 50 mm',grip:'Gewellter Griff (eng & mittel)',
   desc:'Ca. 120 cm lange, wellenförmig gebogene Hantelstange mit 50-mm-Scheibenaufnahmen (wiegt meist 10 kg).',
   ergo:'Schont Handgelenke und Ellbogen deutlich besser als eine gerade Langhantel bei Curls und Stirndrücken.',
   ex:['szcurl','lhtrizeps','stirndruecken']},
  {id:'bb_bar',cat:'bar',n:'Olympia-Langhantel (20 kg)',short:'Freihantel · 220 cm',grip:'Gerade Stange mit Rändel-Ringen',
   desc:'Standard-Langhantel (220 cm, 20 kg) mit drehbaren 50-mm-Aufnahmen und Markierungsringen für gleichmäßiges Greifen.',
   ergo:'Die Ringe (81 cm Abstand) helfen, bei Bankdrücken, Kniebeuge und Kreuzheben immer exakt symmetrisch zu greifen.',
   ex:['bank','knie','kreuz','rdl','lhmilitary','langrudern','schraeg','hipthrust']},
  {id:'tbar_v',cat:'bar',n:'T-Bar-Griff (Landmine)',short:'Hantel-Aufsatz · Rudern',grip:'Parallelgriff (eng / neutral)',
   desc:'Schwerer Stahl-Aufsatz, der über eine Langhantel geschoben wird und zwei parallele Rudergriffe bietet.',
   ergo:'Ermöglicht schweres, stabiles Rudern mit engem neutralem Griff und sauberer Zugbahn.',
   ex:['tbar','langrudern']}
];
const GRIP_MAP=Object.fromEntries(GRIP_DB.map(g=>[g.id,g]));
let gripSel='sz_cab',gripCat='all',gripModal='',gripSpin=true,gripR3=null,gripRaf=0,gripResumedAni=null;

function gripIdsForTag(tag){
  const t=String(tag||'');
  if(t==='Gerade oder SZ-Stange')return ['sz_cab','straight'];
  if(t==='Seilaufsatz')return ['rope'];
  if(t==='Latzugstange')return ['lat','mag_grip'];
  if(t==='V-Griff'||t==='Enger V-Griff')return ['v_grip'];
  if(t==='Einzelgriff (D-Griff)')return ['d_handle'];
  if(t==='Knöchelmanschette')return ['cuff'];
  if(t==='SZ-Stange mit Scheiben')return ['sz_bar'];
  if(t==='Langhantel mit Scheiben')return ['bb_bar'];
  if(t==='Ecke oder T-Bar-Halterung')return ['tbar_v'];
  return [];
}
function gripIdForEx(id){
  const e=ex(id);if(!e)return '';
  const n=e.n.toLowerCase();
  if(e.eq==='SZ-Stange')return 'sz_bar';
  if(n.includes('t-bar'))return 'tbar_v';
  if(e.eq==='Kabelzug'){
    const a=eqOf(id).n.join(' ');
    if(/Seilaufsatz/.test(a))return 'rope';
    if(/Knöchelmanschette/.test(a))return 'cuff';
    if(/V-Griff/.test(a))return 'v_grip';
    if(/Latzugstange/.test(a))return 'lat';
    if(/Gerade oder SZ/.test(a))return n.includes('trizeps')&&!n.includes('reverse')?'v_bar':(n.includes('curl')?'sz_cab':'straight');
    return 'd_handle';
  }
  if(e.eq==='Langhantel')return 'bb_bar';
  return '';
}

function stopGrip3D(){
  if(gripRaf&&typeof cancelAnimationFrame==='function')cancelAnimationFrame(gripRaf);
  gripRaf=0;
  if(gripR3){try{gripR3.dispose()}catch(x){}gripR3=null}
}

function gripSvg(id){
  const st='stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"';
  const ac='stroke="var(--accent,var(--blue))" stroke-width="3.5" stroke-linecap="round" fill="none"';
  const fl='fill="currentColor"';
  const map={
    sz_cab:`<path d="M16 32 L34 22 L46 30 L60 22 L74 30 L86 22 L104 32" ${st}/><circle cx="60" cy="14" r="5" ${ac}/><line x1="60" y1="19" x2="60" y2="22" ${ac}/>`,
    lat:`<path d="M10 34 L26 22 L94 22 L110 34" ${st}/><circle cx="60" cy="13" r="5" ${ac}/><line x1="60" y1="18" x2="60" y2="22" ${ac}/>`,
    v_grip:`<path d="M40 36 L40 20 L60 12 L80 20 L80 36" ${st}/><line x1="34" y1="36" x2="46" y2="36" ${ac}/><line x1="74" y1="36" x2="86" y2="36" ${ac}/><circle cx="60" cy="9" r="4" ${ac}/>`,
    v_bar:`<path d="M22 36 L60 16 L98 36" ${st}/><circle cx="22" cy="36" r="4.5" ${fl}/><circle cx="98" cy="36" r="4.5" ${fl}/><circle cx="60" cy="10" r="4" ${ac}/>`,
    rope:`<path d="M32 36 Q42 16 60 15 Q78 16 88 36" stroke="currentColor" stroke-width="4.5" stroke-dasharray="4 2" fill="none"/><rect x="26" y="34" width="12" height="7" rx="2.5" ${fl}/><rect x="82" y="34" width="12" height="7" rx="2.5" ${fl}/><circle cx="60" cy="10" r="4.5" ${ac}/>`,
    d_handle:`<path d="M38 35 L60 14 L82 35" ${st}/><line x1="38" y1="35" x2="82" y2="35" stroke="var(--accent,var(--blue))" stroke-width="5.5" stroke-linecap="round"/><circle cx="60" cy="10" r="4" ${ac}/>`,
    straight:`<line x1="16" y1="27" x2="104" y2="27" ${st}/><circle cx="16" cy="27" r="4" ${fl}/><circle cx="104" cy="27" r="4" ${fl}/><circle cx="60" cy="16" r="5" ${ac}/><line x1="60" y1="21" x2="60" y2="27" ${ac}/>`,
    mag_grip:`<path d="M18 33 L28 21 L92 21 L102 33" ${st}/><rect x="14" y="29" width="12" height="10" rx="3" ${fl}/><rect x="94" y="29" width="12" height="10" rx="3" ${fl}/><circle cx="60" cy="13" r="4.5" ${ac}/>`,
    cuff:`<rect x="26" y="18" width="68" height="20" rx="9" stroke="currentColor" stroke-width="3" fill="none"/><line x1="42" y1="18" x2="42" y2="38" stroke="var(--accent,var(--blue))" stroke-width="3"/><circle cx="20" cy="28" r="5" ${ac}/><circle cx="100" cy="28" r="5" ${ac}/>`,
    sz_bar:`<line x1="6" y1="26" x2="26" y2="26" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><line x1="94" y1="26" x2="114" y2="26" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M26 26 L38 20 L49 30 L60 22 L71 30 L82 20 L94 26" ${ac}/>`,
    bb_bar:`<line x1="4" y1="26" x2="24" y2="26" stroke="currentColor" stroke-width="5.5" stroke-linecap="round"/><line x1="96" y1="26" x2="116" y2="26" stroke="currentColor" stroke-width="5.5" stroke-linecap="round"/><line x1="24" y1="26" x2="96" y2="26" ${st}/><line x1="42" y1="22" x2="42" y2="30" ${ac}/><line x1="78" y1="22" x2="78" y2="30" ${ac}/>`,
    tbar_v:`<rect x="46" y="24" width="28" height="10" rx="3" ${fl}/><path d="M46 29 L28 16 M74 29 L92 16" ${st}/><line x1="24" y1="13" x2="36" y2="22" ${ac}/><line x1="96" y1="13" x2="84" y2="22" ${ac}/>`
  };
  return `<svg viewBox="0 0 120 48" role="img" aria-label="${X(GRIP_MAP[id]?GRIP_MAP[id].n:'Griff')}">${map[id]||map.sz_cab}</svg>`;
}

function mkKnurlTex(){
  const cv=document.createElement('canvas');cv.width=128;cv.height=128;
  const ctx=cv.getContext('2d');
  ctx.fillStyle='#8c96a4';ctx.fillRect(0,0,128,128);
  ctx.strokeStyle='#2c3340';ctx.lineWidth=1.8;
  for(let i=-128;i<256;i+=8){
    ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i+128,128);ctx.stroke();
    ctx.beginPath();ctx.moveTo(i+128,0);ctx.lineTo(i,128);ctx.stroke();
  }
  ctx.strokeStyle='rgba(255,255,255,0.35)';ctx.lineWidth=1;
  for(let i=-128;i<256;i+=8){
    ctx.beginPath();ctx.moveTo(i+2,0);ctx.lineTo(i+130,128);ctx.stroke();
  }
  const tx=new THREE.CanvasTexture(cv);
  tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(6,2);
  return tx;
}

function mkRopeTex(){
  const cv=document.createElement('canvas');cv.width=128;cv.height=128;
  const ctx=cv.getContext('2d');
  ctx.fillStyle='#1f252f';ctx.fillRect(0,0,128,128);
  for(let y=0;y<128;y+=8){
    for(let x=0;x<128;x+=16){
      ctx.fillStyle='#353f4f';ctx.fillRect((x+(y%16?8:0))%128,y,10,5);
      ctx.fillStyle='#12161d';ctx.fillRect((x+(y%16?2:10))%128,y+4,6,3);
    }
  }
  const tx=new THREE.CanvasTexture(cv);
  tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(16,3);tx.encoding=THREE.sRGBEncoding;
  return tx;
}

function makeGrip3D(host,id){
  const T=THREE,w=Math.min(host.clientWidth||360,510),h=252;
  host.innerHTML='';
  const dark=curTheme==='dark';
  const bgHex=dark?0x111927:0xe7eef6;
  const rd=new T.WebGLRenderer({antialias:true,alpha:false});
  rd.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  rd.setSize(w,h);
  rd.shadowMap.enabled=true;
  rd.shadowMap.type=T.PCFSoftShadowMap;
  rd.toneMapping=T.ACESFilmicToneMapping;
  rd.toneMappingExposure=dark?1.22:1.12;
  rd.outputEncoding=T.sRGBEncoding;
  rd.domElement.style.cssText='width:100%;height:auto;display:block;touch-action:none;cursor:grab';
  host.appendChild(rd.domElement);

  const sc=new T.Scene();
  sc.background=new T.Color(bgHex);
  const cam=new T.PerspectiveCamera(32,w/h,0.5,800);
  const envRT=mkStudioEnv(rd);
  if(envRT)sc.environment=envRT.texture;

  sc.add(new T.HemisphereLight(dark?0xdbeafe:0xffffff,dark?0x1e293b:0x8899b0,dark?.72:.80));
  const key=new T.DirectionalLight(0xfff8ef,dark?1.45:1.3);
  key.position.set(60,95,85);key.castShadow=true;
  key.shadow.mapSize.set(512,512);
  Object.assign(key.shadow.camera,{left:-65,right:65,top:65,bottom:-65,near:10,far:300});
  sc.add(key);
  const fill=new T.DirectionalLight(0xbcd8ff,0.65);fill.position.set(-70,40,40);sc.add(fill);
  const rim=new T.DirectionalLight(0x4ea3ff,dark?.95:.65);rim.position.set(-20,60,-90);sc.add(rim);

  const knurlTex=mkKnurlTex(),ropeTex=mkRopeTex(),shTex=mkContactShadowTex();
  const chrome=new T.MeshStandardMaterial({color:0xdce5f0,roughness:.16,metalness:.94,envMapIntensity:1.35});
  const knurl=new T.MeshStandardMaterial({color:0xb8c3d0,map:knurlTex,bumpMap:knurlTex,bumpScale:.55,roughness:.42,metalness:.85,envMapIntensity:1.05});
  const darkMetal=new T.MeshStandardMaterial({color:0x232a36,roughness:.42,metalness:.62,envMapIntensity:.85});
  const rubber=new T.MeshStandardMaterial({color:0x171b22,roughness:.84,metalness:.06,envMapIntensity:.35});
  const nylon=new T.MeshStandardMaterial({color:0x1e242e,map:ropeTex,bumpMap:ropeTex,bumpScale:.8,roughness:.92,metalness:.02});
  const accentM=new T.MeshStandardMaterial({color:0x0ea5a4,roughness:.35,metalness:.25});
  const brassM=new T.MeshStandardMaterial({color:0xd4a342,roughness:.28,metalness:.88,envMapIntensity:1.1});

  const root=new T.Group();sc.add(root);
  const sh=m=>{m.castShadow=true;m.receiveShadow=true;return m};
  const tube=(pts,r,mat,ts=44,rs=16)=>{
    const c=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(p[0],p[1],p[2])));
    return sh(new T.Mesh(new T.TubeGeometry(c,ts,r,rs,false),mat));
  };
  const cyl=(a,b,r1,r2,mat,seg=20)=>{
    const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),L=d.length()||0.01;
    const m=sh(new T.Mesh(new T.CylinderGeometry(r1,r2,L,seg),mat));
    m.position.copy(A).add(B).multiplyScalar(.5);
    m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());
    return m;
  };
  const addEye=(x,y,z,rotY=0)=>{
    const g=new T.Group();g.position.set(x,y,z);g.rotation.y=rotY;
    g.add(sh(new T.Mesh(new T.CylinderGeometry(2.3,2.7,3.2,18),chrome)));
    const ring=sh(new T.Mesh(new T.TorusGeometry(2.7,.72,12,24),chrome));
    ring.position.y=3.5;g.add(ring);
    const col=sh(new T.Mesh(new T.CylinderGeometry(2.9,2.9,1.2,18),darkMetal));
    col.position.y=-1.4;g.add(col);
    root.add(g);
  };
  const addEndKnob=(pos,dir,rad=2.5,mat=rubber)=>{
    const P=new T.Vector3(...pos),D=new T.Vector3(...dir).normalize();
    const m=sh(new T.Mesh(new T.SphereGeometry(rad,16,12),mat));
    m.position.copy(P).addScaledVector(D,rad*.35);
    root.add(m);
  };

  if(id==='sz_cab'){
    const pts=[[-28,-3.5,0],[-22,-1,0],[-15,3.2,0],[-8,-2.2,0],[0,0,0],[8,-2.2,0],[15,3.2,0],[22,-1,0],[28,-3.5,0]];
    root.add(tube(pts,1.45,chrome,64,18));
    root.add(cyl([-25.2,-2.2,0],[-16.8,2.2,0],1.54,1.54,knurl));
    root.add(cyl([25.2,-2.2,0],[16.8,2.2,0],1.54,1.54,knurl));
    root.add(cyl([-13.2,2.1,0],[-9.2,-1.3,0],1.54,1.54,knurl));
    root.add(cyl([13.2,2.1,0],[9.2,-1.3,0],1.54,1.54,knurl));
    addEye(0,1.4,0);
    addEndKnob([-28,-3.5,0],[-6,-2.5,0],2.3,rubber);
    addEndKnob([28,-3.5,0],[6,-2.5,0],2.3,rubber);
  }else if(id==='lat'){
    const pts=[[-42,-7.5,0],[-34,-3.5,0],[-25,0,0],[0,0,0],[25,0,0],[34,-3.5,0],[42,-7.5,0]];
    root.add(tube(pts,1.35,chrome,64,18));
    root.add(cyl([-40.5,-6.7,0],[-27.5,-0.9,0],1.78,1.78,rubber));
    root.add(cyl([40.5,-6.7,0],[27.5,-0.9,0],1.78,1.78,rubber));
    root.add(cyl([-21,0,0],[-9,0,0],1.42,1.42,knurl));
    root.add(cyl([9,0,0],[21,0,0],1.42,1.42,knurl));
    addEye(0,1.4,0);
    addEndKnob([-42,-7.5,0],[-8,-4,0],2.15,rubber);
    addEndKnob([42,-7.5,0],[8,-4,0],2.15,rubber);
  }else if(id==='v_grip'){
    for(const s of [-1,1]){
      const x=s*9.5;
      root.add(cyl([x,-8,-8.2],[x,-8,8.2],1.55,1.55,knurl));
      for(const zs of [-8.4,8.4]){
        const cap=sh(new T.Mesh(new T.CylinderGeometry(2.3,2.3,0.9,18),rubber));
        cap.rotation.x=Math.PI/2;cap.position.set(x,-8,zs);root.add(cap);
      }
      root.add(cyl([x,-7.8,-7.4],[s*2.2,8.5,-1.5],1.05,1.05,chrome));
      root.add(cyl([x,-7.8,7.4],[s*2.2,8.5,1.5],1.05,1.05,chrome));
    }
    const topBlk=sh(new T.Mesh(new T.BoxGeometry(7.2,3.4,5.4),chrome));
    topBlk.position.set(0,8.8,0);root.add(topBlk);
    addEye(0,11.2,0,Math.PI/2);
  }else if(id==='v_bar'){
    root.add(cyl([-19,-10,0],[0,4.5,0],1.5,1.5,chrome));
    root.add(cyl([19,-10,0],[0,4.5,0],1.5,1.5,chrome));
    root.add(cyl([-17.2,-8.6,0],[-4.5,1.0,0],1.62,1.62,knurl));
    root.add(cyl([17.2,-8.6,0],[4.5,1.0,0],1.62,1.62,knurl));
    const ctr=sh(new T.Mesh(new T.SphereGeometry(2.5,16,14),chrome));
    ctr.position.set(0,4.2,0);root.add(ctr);
    addEye(0,6.2,0);
    for(const s of [-1,1]){
      root.add(cyl([s*18.6,-9.7,0],[s*21.8,-12.1,0],3.2,2.2,rubber));
    }
  }else if(id==='rope'){
    const pts=[[-16,-14,0],[-13,-5,0],[-8,4,0],[-3,9.5,0],[0,10.5,0],[3,9.5,0],[8,4,0],[13,-5,0],[16,-14,0]];
    root.add(tube(pts,2.05,nylon,64,18));
    const col=sh(new T.Mesh(new T.CylinderGeometry(2.7,2.7,5.2,20),chrome));
    col.rotation.z=Math.PI/2;col.position.set(0,10.5,0);root.add(col);
    addEye(0,13.6,0);
    const lPts=[new T.Vector2(0,0),new T.Vector2(3.8,0),new T.Vector2(4.1,1.4),new T.Vector2(3.2,3.6),new T.Vector2(2.3,5.6),new T.Vector2(0,5.6)];
    const lGeo=new T.LatheGeometry(lPts,22);
    for(const s of [-1,1]){
      const stp=sh(new T.Mesh(lGeo,rubber));
      stp.position.set(s*17.2,-17.8,0);
      stp.rotation.z=s*0.28;
      root.add(stp);
      const ring=sh(new T.Mesh(new T.TorusGeometry(2.45,.32,8,20),accentM));
      ring.rotation.x=Math.PI/2;ring.position.set(s*15.7,-12.8,0);
      root.add(ring);
    }
  }else if(id==='d_handle'){
    root.add(cyl([-9.5,-9,0],[9.5,-9,0],1.85,1.85,rubber));
    root.add(cyl([-7.5,-9,0],[7.5,-9,0],1.92,1.92,knurl));
    for(const s of [-1,1]){
      const endC=sh(new T.Mesh(new T.CylinderGeometry(2.1,2.1,1.2,16),chrome));
      endC.rotation.z=Math.PI/2;endC.position.set(s*10.2,-9,0);root.add(endC);
      const st=sh(new T.Mesh(new T.BoxGeometry(1.1,21,3.2),nylon));
      st.position.set(s*5.8,0.2,0);st.rotation.z=s*0.47;root.add(st);
    }
    const dr=sh(new T.Mesh(new T.TorusGeometry(3.2,.7,12,24),chrome));
    dr.position.set(0,11.8,0);root.add(dr);
    const stitch=sh(new T.Mesh(new T.BoxGeometry(4.2,3.0,3.8),darkMetal));
    stitch.position.set(0,9.0,0);root.add(stitch);
  }else if(id==='straight'){
    root.add(cyl([-25,0,0],[25,0,0],1.45,1.45,chrome));
    root.add(cyl([-22,0,0],[-7,0,0],1.54,1.54,knurl));
    root.add(cyl([7,0,0],[22,0,0],1.54,1.54,knurl));
    addEye(0,1.5,0);
    for(const s of [-1,1]){
      const cap=sh(new T.Mesh(new T.CylinderGeometry(2.4,2.0,2.2,18),rubber));
      cap.rotation.z=Math.PI/2;cap.position.set(s*25.5,0,0);root.add(cap);
    }
  }else if(id==='mag_grip'){
    const spinePts=[[-24,-2,0],[-14,3.2,0],[0,4.5,0],[14,3.2,0],[24,-2,0]];
    root.add(tube(spinePts,1.55,darkMetal,48,16));
    addEye(0,6.2,0);
    for(const s of [-1,1]){
      const pad=sh(new T.Mesh(new T.BoxGeometry(3.6,10.5,8.2),rubber));
      pad.position.set(s*24.5,-6.2,0);pad.rotation.z=s*0.22;root.add(pad);
      const lip=sh(new T.Mesh(new T.BoxGeometry(5.6,2.2,8.4),darkMetal));
      lip.position.set(s*23.2,-1.5,0);lip.rotation.z=s*0.22;root.add(lip);
      root.add(cyl([s*24.5,-10.5,-3.6],[s*24.5,-10.5,3.6],1.45,1.45,knurl));
      const stripe=sh(new T.Mesh(new T.BoxGeometry(3.8,1.2,8.4),accentM));
      stripe.position.set(s*24.6,-6.2,0);stripe.rotation.z=s*0.22;root.add(stripe);
    }
  }else if(id==='cuff'){
    const body=sh(new T.Mesh(new T.CylinderGeometry(11.5,11.5,11,36,1,true),nylon));
    body.material.side=T.DoubleSide;root.add(body);
    const padIn=sh(new T.Mesh(new T.CylinderGeometry(10.6,10.6,10.4,36,1,true),rubber));
    padIn.material.side=T.DoubleSide;root.add(padIn);
    for(const y of [-5.4,5.4]){
      const rimT=sh(new T.Mesh(new T.TorusGeometry(11.1,.55,10,36),accentM));
      rimT.rotation.x=Math.PI/2;rimT.position.y=y;root.add(rimT);
    }
    const tab=sh(new T.Mesh(new T.BoxGeometry(8.5,6.8,2.2),darkMetal));
    tab.position.set(0,0,11.8);root.add(tab);
    for(const y of [-2.2,2.2]){
      const dr=sh(new T.Mesh(new T.TorusGeometry(2.7,.62,12,22),chrome));
      dr.position.set(0,y,14.8);dr.rotation.x=Math.PI/2;root.add(dr);
    }
  }else if(id==='sz_bar'){
    const pts=[[-28,0,0],[-20,0,0],[-14,3.4,0],[-7,-2.6,0],[0,0,0],[7,-2.6,0],[14,3.4,0],[20,0,0],[28,0,0]];
    root.add(tube(pts,1.2,chrome,72,18));
    root.add(cyl([-19.2,0.4,0],[-14.6,3.0,0],1.28,1.28,knurl));
    root.add(cyl([19.2,0.4,0],[14.6,3.0,0],1.28,1.28,knurl));
    root.add(cyl([-12.5,2.4,0],[-8.2,-1.6,0],1.28,1.28,knurl));
    root.add(cyl([12.5,2.4,0],[8.2,-1.6,0],1.28,1.28,knurl));
    for(const s of [-1,1]){
      const col=sh(new T.Mesh(new T.CylinderGeometry(3.1,3.1,2.6,22),darkMetal));
      col.rotation.z=Math.PI/2;col.position.set(s*28.5,0,0);root.add(col);
      const bush=sh(new T.Mesh(new T.CylinderGeometry(2.3,2.3,1.0,20),brassM));
      bush.rotation.z=Math.PI/2;bush.position.set(s*26.8,0,0);root.add(bush);
      const slv=sh(new T.Mesh(new T.CylinderGeometry(2.15,2.15,15.5,24),chrome));
      slv.rotation.z=Math.PI/2;slv.position.set(s*37.5,0,0);root.add(slv);
      const cap=sh(new T.Mesh(new T.CylinderGeometry(1.75,1.75,0.6,18),accentM));
      cap.rotation.z=Math.PI/2;cap.position.set(s*45.3,0,0);root.add(cap);
    }
  }else if(id==='bb_bar'){
    root.add(cyl([-32,0,0],[32,0,0],1.05,1.05,chrome));
    root.add(cyl([-4.5,0,0],[4.5,0,0],1.12,1.12,knurl));
    root.add(cyl([-28,0,0],[-11,0,0],1.12,1.12,knurl));
    root.add(cyl([11,0,0],[28,0,0],1.12,1.12,knurl));
    for(const s of [-1,1]){
      const rg=sh(new T.Mesh(new T.CylinderGeometry(1.15,1.15,0.8,18),accentM));
      rg.rotation.z=Math.PI/2;rg.position.set(s*19.5,0,0);root.add(rg);
      const bush=sh(new T.Mesh(new T.CylinderGeometry(2.1,2.1,1.1,20),brassM));
      bush.rotation.z=Math.PI/2;bush.position.set(s*31.8,0,0);root.add(bush);
      const col=sh(new T.Mesh(new T.CylinderGeometry(3.0,3.0,2.5,22),darkMetal));
      col.rotation.z=Math.PI/2;col.position.set(s*33.4,0,0);root.add(col);
      const slv=sh(new T.Mesh(new T.CylinderGeometry(2.05,2.05,17,24),chrome));
      slv.rotation.z=Math.PI/2;slv.position.set(s*43.1,0,0);root.add(slv);
      const cap=sh(new T.Mesh(new T.CylinderGeometry(1.65,1.65,0.6,18),accentM));
      cap.rotation.z=Math.PI/2;cap.position.set(s*51.7,0,0);root.add(cap);
    }
  }else if(id==='tbar_v'){
    const slv=sh(new T.Mesh(new T.CylinderGeometry(3.2,3.2,17,22),darkMetal));
    slv.rotation.x=Math.PI/2;slv.position.set(0,-4,0);root.add(slv);
    const hole=sh(new T.Mesh(new T.CylinderGeometry(2.3,2.3,17.4,20),rubber));
    hole.rotation.x=Math.PI/2;hole.position.set(0,-4,0);root.add(hole);
    root.add(cyl([0,-1,3],[0,3.5,3],0.7,0.7,chrome));
    const knob=sh(new T.Mesh(new T.CylinderGeometry(2.1,2.1,1.5,16),rubber));
    knob.position.set(0,4.2,3);root.add(knob);
    for(const s of [-1,1]){
      root.add(cyl([s*2.5,-4,-3.5],[s*12.5,4.5,-3.5],1.25,1.25,darkMetal));
      root.add(cyl([s*12.5,4.5,-10],[s*12.5,4.5,5],1.65,1.65,knurl));
      for(const zs of [-10.2,5.2]){
        const cap=sh(new T.Mesh(new T.SphereGeometry(1.9,14,10),rubber));
        cap.position.set(s*12.5,4.5,zs);root.add(cap);
      }
    }
  }

  const box=new T.Box3().setFromObject(root);
  const ctr=box.getCenter(new T.Vector3()),sz=box.getSize(new T.Vector3());
  root.position.sub(ctr);
  const maxDim=Math.max(sz.x,sz.y,sz.z,18);
  const floorY=-sz.y/2-5.5;
  const shPlane=new T.Mesh(new T.PlaneGeometry(maxDim*1.25,maxDim*1.25),new T.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false,opacity:dark?.42:.55}));
  shPlane.rotation.x=-Math.PI/2;shPlane.position.y=floorY;sc.add(shPlane);

  let az=26,el=20,dist=maxDim*1.82;
  let tAz=az,tEl=el,tDist=dist,lastT=0;
  const ptsMap=new Map();let prevPinch=0;
  const updateCam=(dt)=>{
    if(gripSpin&&ptsMap.size===0)tAz+=dt*24;
    az+=(tAz-az)*.18;el+=(tEl-el)*.18;dist+=(tDist-dist)*.18;
    const a=az*Math.PI/180,l=el*Math.PI/180;
    cam.position.set(dist*Math.sin(a)*Math.cos(l),dist*Math.sin(l),dist*Math.cos(a)*Math.cos(l));
    cam.lookAt(0,0,0);
  };
  updateCam(0);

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
      tAz-=(ev.clientX-prev[0])*.68;
      tEl=Math.max(-55,Math.min(75,tEl+(ev.clientY-prev[1])*.52));
    }else if(ptsMap.size===2){
      const [a,b]=[...ptsMap.values()],cur=Math.hypot(a[0]-b[0],a[1]-b[1]);
      if(prevPinch>0)tDist=Math.max(maxDim*0.95,Math.min(maxDim*3.2,tDist-(cur-prevPinch)*0.45));
      prevPinch=cur;
    }
  });
  const up=ev=>{ptsMap.delete(ev.pointerId);if(ptsMap.size<2)prevPinch=0;if(ptsMap.size===0)d.style.cursor='grab'};
  d.addEventListener('pointerup',up);d.addEventListener('pointercancel',up);
  d.addEventListener('wheel',ev=>{ev.preventDefault();tDist=Math.max(maxDim*0.95,Math.min(maxDim*3.2,tDist+ev.deltaY*0.12))},{passive:false});

  return {
    resetView(){tAz=26;tEl=20;tDist=maxDim*1.82},
    tick(tSec){
      const dt=lastT?Math.min(.05,Math.max(0,tSec-lastT)):0;lastT=tSec;
      updateCam(dt);
      rd.render(sc,cam);
    },
    dispose(){
      sc.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.dispose())}});
      [knurlTex,ropeTex,shTex].forEach(t=>t&&t.dispose());
      if(envRT)envRT.dispose();
      rd.dispose();rd.forceContextLoss&&rd.forceContextLoss();
      d.remove();
    }
  };
}

function startGrip3D(hostId,gripId){
  stopGrip3D();
  const host=document.getElementById(hostId);if(!host)return;
  if(!GL3){
    host.innerHTML=`<div style="padding:26px 14px;text-align:center">${gripSvg(gripId)}<p class="m" style="margin:8px 0 0;font-size:12px">WebGL nicht verfügbar – 2D-Ansicht aktiv.</p></div>`;
    return;
  }
  if(typeof THREE==='undefined'){
    host.innerHTML='<div class="m" style="padding:95px 12px;text-align:center;color:var(--mut)">3D-Modell wird geladen…</div>';
    loadThree().then(ok=>{
      if(!document.getElementById(hostId))return;
      if(ok)startGrip3D(hostId,gripId);
      else host.innerHTML=`<div style="padding:26px 14px;text-align:center">${gripSvg(gripId)}<p class="m" style="margin:8px 0 0;font-size:12px">3D-Engine (three.min.js) nicht geladen – 2D-Ansicht aktiv.</p></div>`;
    });
    return;
  }
  try{
    gripR3=makeGrip3D(host,gripId);
    const loop=ts=>{
      if(!gripR3||!document.getElementById(hostId)){gripRaf=0;return}
      gripR3.tick(ts/1000);
      if(typeof requestAnimationFrame==='function')gripRaf=requestAnimationFrame(loop);
    };
    gripRaf=requestAnimationFrame(loop);
  }catch(x){
    console.error('Grip 3D Fehler:',x);
    host.innerHTML=`<div style="padding:26px 14px;text-align:center">${gripSvg(gripId)}</div>`;
  }
}

function gripDetailBody(g,stageId){
  const exLinks=(g.ex||[]).filter(id=>ex(id)).map(id=>`<button type="button" class="b s" data-a="gripGoEx" data-i="${id}">${X(ex(id).n)}</button>`).join('');
  return `<div class="grip-stage" id="${stageId}"></div>
  <div class="grip-hud">
    <span class="m" style="font-size:12px">Ziehen zum Drehen · Zoom per Finger/Mausrad</span>
    <div style="display:flex;gap:5px">
      <button type="button" class="b s ${gripSpin?'p':''}" data-a="gripSpinTog">360°</button>
      <button type="button" class="b s" data-a="gripResetCam">Ausrichten</button>
    </div>
  </div>
  <div style="margin-top:8px"><span class="nw-pill">${g.cat==='turm'?'Kabelzug-Turm':'Stange / Hantel'}</span><span class="tag">${X(g.grip)}</span></div>
  <p style="margin:7px 0 0;font-size:14px">${X(g.desc)}</p>
  <div class="nw-safe" style="margin-top:7px"><b>Gelenk- &amp; Praxis-Tipp:</b> ${X(g.ergo)}</div>
  ${exLinks?`<div style="margin-top:9px"><span class="m" style="font-size:12px;display:block;margin-bottom:4px">Typische Übungen mit diesem Griff:</span><div class="r" style="margin-top:0">${exLinks}</div></div>`:''}`;
}

function renderGripModal(){
  const host=document.getElementById('gripModal');if(!host)return;
  if(!gripModal||!GRIP_MAP[gripModal]){
    stopGrip3D();
    host.classList.remove('open');host.innerHTML='';
    if(gripResumedAni&&document.getElementById('ani')){const id=gripResumedAni;gripResumedAni=null;startAni(id)}
    else if(mainTab==='plan'&&planSub==='grips'&&document.getElementById('gripGalStage'))startGrip3D('gripGalStage',gripSel);
    return;
  }
  if(r3&&aniCur){gripResumedAni=aniCur;stopAni()}
  const g=GRIP_MAP[gripModal];
  const swPills=GRIP_DB.map(x=>`<button type="button" class="${x.id===g.id?'on':''}" data-a="gripOpen" data-i="${x.id}">${X(x.n.replace(' (Kabelzug)','').replace(' (Freihantel · 10 kg)',' (10 kg)'))}</button>`).join('');
  host.innerHTML=`<div class="grip-sheet">
    <div class="r sp" style="margin:0"><h3 style="margin:0">${X(g.n)}</h3><button type="button" class="b s" style="min-height:30px;padding:3px 10px" data-a="gripClose">×</button></div>
    ${gripDetailBody(g,'gripModStage')}
    <div class="m" style="font-size:11.5px;margin-top:10px">Weitere Griffe direkt ansehen:</div>
    <div class="grip-sw">${swPills}</div>
  </div>`;
  applyLangDom(host);
  host.classList.add('open');
  startGrip3D('gripModStage',g.id);
}

function vGrips(){
  const g=GRIP_MAP[gripSel]||GRIP_DB[0];
  const list=GRIP_DB.filter(x=>gripCat==='all'||x.cat===gripCat);
  const cTurm=GRIP_DB.filter(x=>x.cat==='turm').length,cBar=GRIP_DB.filter(x=>x.cat==='bar').length;
  return `<div class="c">
    <div class="r sp" style="margin:0"><h3 style="margin:0">${X(g.n)}</h3><span class="nw-pill" style="margin:0">3D-Modell</span></div>
    ${gripDetailBody(g,'gripGalStage')}
  </div>
  <div class="r" style="margin:4px 0 8px">
    <button type="button" class="nw-chip-btn ${gripCat==='all'?'on':''}" data-a="gripCat" data-i="all">Alle (${GRIP_DB.length})</button>
    <button type="button" class="nw-chip-btn ${gripCat==='turm'?'on':''}" data-a="gripCat" data-i="turm">Kabelzug-Turm (${cTurm})</button>
    <button type="button" class="nw-chip-btn ${gripCat==='bar'?'on':''}" data-a="gripCat" data-i="bar">Stangen (${cBar})</button>
  </div>
  <div class="grip-grid">
    ${list.map(x=>`<button type="button" class="grip-card ${x.id===g.id?'on':''}" data-a="gripPick" data-i="${x.id}"><div class="grip-ico">${gripSvg(x.id)}</div><b>${X(x.n)}</b><small>${X(x.short)}</small></button>`).join('')}
  </div>`;
}

const eqChips=r=>{
  if(!r.n.length&&!r.o.length)return '<span class="m">Kein Equipment nötig</span>';
  const mk=t=>{
    const gids=gripIdsForTag(t);
    if(gids.length){
      return gids.map(gid=>`<button type="button" class="grip-chip" data-a="gripOpen" data-i="${gid}" title="3D-Modell ansehen">${X(GRIP_MAP[gid]?GRIP_MAP[gid].n:t)}<span class="g3d">3D</span></button>`).join('');
    }
    return `<span class="tag">${X(t==='Matte'?'Matte (empfohlen)':t)}</span>`;
  };
  return r.n.map(mk).join('')+r.o.map(t=>`<span class="tag" style="opacity:.7">${X(t)} (optional)</span>`).join('');
};
