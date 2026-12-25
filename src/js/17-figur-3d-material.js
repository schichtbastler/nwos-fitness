
// === PROCEDURAL STUDIO PBR TEXTURES & SAFE IBL ===
function mkStudioEnv(rd){
  try{
    if(!rd.capabilities||!rd.capabilities.isWebGL2)return null;
    const pm=new THREE.PMREMGenerator(rd);
    const es=new THREE.Scene();
    es.background=new THREE.Color(curTheme==='dark'?0x131c2b:0xdce5f0);
    const box=(c,x,y,z,sx,sy,sz)=>{
      const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),new THREE.MeshBasicMaterial({color:c}));
      m.position.set(x,y,z);es.add(m);
    };
    box(0xffffff,0,20,0,26,1,26);
    box(0xfff4e6,18,12,16,12,14,2);
    box(0xcde2ff,-18,9,-6,12,12,2);
    box(0x7fb4ff,-8,14,-20,18,7,2);
    box(curTheme==='dark'?0x1b2434:0xc2cddb,0,-12,0,42,1,42);
    const rt=pm.fromScene(es,0.04);
    es.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()});
    pm.dispose();
    return rt;
  }catch(x){return null}
}

function mkSkinTex(anat){
  const cv=document.createElement('canvas');cv.width=256;cv.height=256;
  const ctx=cv.getContext('2d');
  const g=ctx.createLinearGradient(0,0,0,256);
  if(anat){
    g.addColorStop(0,'#e2e8f0');g.addColorStop(.5,'#d4dde8');g.addColorStop(1,'#c5d0de');
  }else{
    g.addColorStop(0,'#e7b99a');g.addColorStop(.5,'#dfa988');g.addColorStop(1,'#d49b7a');
  }
  ctx.fillStyle=g;ctx.fillRect(0,0,256,256);
  for(let i=0;i<1600;i++){
    const x=Math.random()*256,y=Math.random()*256,r=0.8+Math.random()*2.0;
    ctx.fillStyle=anat
      ?(i%2?'rgba(255,255,255,0.05)':'rgba(30,41,59,0.03)')
      :(i%2?'rgba(255,228,208,0.045)':'rgba(165,92,62,0.03)');
    ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
  }
  const tx=new THREE.CanvasTexture(cv);tx.encoding=THREE.sRGBEncoding;return tx;
}

function mkHairTex(){
  const cv=document.createElement('canvas');cv.width=256;cv.height=256;
  const ctx=cv.getContext('2d');
  ctx.fillStyle='#241c17';ctx.fillRect(0,0,256,256);
  for(let i=0;i<520;i++){
    const x=Math.random()*256,y=Math.random()*256,len=16+Math.random()*36;
    ctx.strokeStyle=i%3===0?'rgba(95,72,58,0.28)':'rgba(15,10,8,0.42)';
    ctx.lineWidth=1.2;
    ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+4,y+len*.5,x-2,y+len);ctx.stroke();
  }
  const tx=new THREE.CanvasTexture(cv);
  tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(2,2);tx.encoding=THREE.sRGBEncoding;
  return tx;
}

function mkFabricTex(baseHex){
  const cv=document.createElement('canvas');cv.width=256;cv.height=256;
  const ctx=cv.getContext('2d');
  ctx.fillStyle=baseHex;ctx.fillRect(0,0,256,256);
  ctx.fillStyle='rgba(255,255,255,0.055)';
  for(let y=0;y<256;y+=4){
    for(let x=(y%8?0:2);x<256;x+=4)ctx.fillRect(x,y,1.4,1.4);
  }
  ctx.strokeStyle='rgba(0,0,0,0.07)';ctx.lineWidth=0.9;
  for(let y=0;y<256;y+=8){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(256,y);ctx.stroke()}
  const tx=new THREE.CanvasTexture(cv);
  tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(4,4);tx.encoding=THREE.sRGBEncoding;
  return tx;
}

function mkMuscleColorTex(){
  const cv=document.createElement('canvas');cv.width=256;cv.height=256;
  const ctx=cv.getContext('2d');
  ctx.fillStyle='#ffffff';ctx.fillRect(0,0,256,256);
  for(let x=0;x<256;x+=4){
    ctx.strokeStyle=(x%8===0)?'rgba(255,238,226,0.72)':'rgba(128,24,10,0.38)';
    ctx.lineWidth=1.6;
    ctx.beginPath();
    ctx.moveTo(x,0);
    ctx.quadraticCurveTo(x+(x-128)*0.18,128,x,256);
    ctx.stroke();
  }
  const tx=new THREE.CanvasTexture(cv);tx.encoding=THREE.sRGBEncoding;return tx;
}

function mkMuscleAlphaTex(){
  const cv=document.createElement('canvas');cv.width=256;cv.height=256;
  const ctx=cv.getContext('2d');
  ctx.fillStyle='#000000';ctx.fillRect(0,0,256,256);
  const rg=ctx.createRadialGradient(128,128,20,128,128,124);
  rg.addColorStop(0,'#ffffff');
  rg.addColorStop(0.58,'#e6e6e6');
  rg.addColorStop(0.84,'#5a5a5a');
  rg.addColorStop(1,'#000000');
  ctx.fillStyle=rg;ctx.fillRect(0,0,256,256);
  return new THREE.CanvasTexture(cv);
}

function mkContactShadowTex(){
  const cv=document.createElement('canvas');cv.width=128;cv.height=128;
  const ctx=cv.getContext('2d');
  const rg=ctx.createRadialGradient(64,64,6,64,64,62);
  rg.addColorStop(0,'rgba(8,14,26,0.44)');
  rg.addColorStop(0.55,'rgba(8,14,26,0.18)');
  rg.addColorStop(1,'rgba(8,14,26,0)');
  ctx.fillStyle=rg;ctx.fillRect(0,0,128,128);
  return new THREE.CanvasTexture(cv);
}

function mkStudioFloorTex(dark){
  const cv=document.createElement('canvas');cv.width=512;cv.height=512;
  const ctx=cv.getContext('2d');
  ctx.fillStyle=dark?'#141d2c':'#dfe7f1';
  ctx.fillRect(0,0,512,512);
  for(let i=0;i<2200;i++){
    ctx.fillStyle=dark?(i%3?'rgba(255,255,255,0.025)':'rgba(0,0,0,0.07)'):(i%3?'rgba(255,255,255,0.13)':'rgba(15,27,45,0.03)');
    ctx.fillRect(Math.random()*512,Math.random()*512,2,2);
  }
  ctx.strokeStyle=dark?'rgba(255,255,255,0.045)':'rgba(15,27,45,0.055)';
  ctx.lineWidth=1.4;
  for(let i=0;i<=512;i+=64){
    ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,512);ctx.stroke();
    ctx.beginPath();ctx.moveTo(0,i);ctx.lineTo(512,i);ctx.stroke();
  }
  ctx.strokeStyle=dark?'rgba(45,212,191,0.22)':'rgba(14,165,164,0.20)';
  ctx.lineWidth=2.8;
  ctx.beginPath();ctx.arc(256,256,118,0,Math.PI*2);ctx.stroke();
  ctx.strokeStyle=dark?'rgba(76,148,255,0.14)':'rgba(30,120,255,0.12)';
  ctx.lineWidth=1.5;
  ctx.beginPath();ctx.arc(256,256,134,0,Math.PI*2);ctx.stroke();
  const rg=ctx.createRadialGradient(256,256,24,256,256,260);
  rg.addColorStop(0,dark?'rgba(148,197,255,0.11)':'rgba(255,255,255,0.46)');
  rg.addColorStop(1,dark?'rgba(8,13,22,0.44)':'rgba(130,148,170,0.24)');
  ctx.fillStyle=rg;ctx.fillRect(0,0,512,512);
  const tx=new THREE.CanvasTexture(cv);
  tx.anisotropy=4;tx.encoding=THREE.sRGBEncoding;
  return tx;
}

function mkSculptLoft(rings,segs,radFn,colFn,uList){
  const pos=[],uvs=[],cols=[],idx=[];
  const tmpC=new THREE.Color();
  const us=uList||Array.from({length:rings+1},(_,i)=>i/rings);
  const R=us.length-1;
  for(let i=0;i<=R;i++){
    const u=us[i],y=u-0.5;
    for(let j=0;j<=segs;j++){
      const th=(j/segs)*Math.PI*2;
      const p=radFn(u,th);
      pos.push(p[0],p[1]!=null?p[1]:y,p[2]);
      uvs.push(j/segs,u);
      if(colFn){
        colFn(u,th,tmpC);
        cols.push(tmpC.r,tmpC.g,tmpC.b);
      }
    }
  }
  const stride=segs+1;
  for(let i=0;i<R;i++){
    for(let j=0;j<segs;j++){
      const a=i*stride+j,b=a+1,c=a+stride,d=c+1;
      idx.push(a,d,b,a,c,d);
    }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
  if(colFn)g.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// Helper: evenly spaced rings + tight seam pairs for razor-sharp clothing edges!
function mkSeamUs(n,seams){
  const set=[0,1];
  for(let i=1;i<n;i++)set.push(i/n);
  for(const s of seams){set.push(Math.max(0.002,s-0.004),s,Math.min(0.998,s+0.004))}
  set.sort((a,b)=>a-b);
  const out=[set[0]];
  for(let i=1;i<set.length;i++)if(set[i]-out[out.length-1]>0.0015)out.push(set[i]);
  return out;
}
