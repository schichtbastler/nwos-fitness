// Geräte und Hilfsmittel zu den eigenen Haltungen aus 16a.
// V3G ersetzt die allgemeinen Geräte aus 18, V3Z kommt zusätzlich dazu.
const V3_MATTE=new Set('liege diamant kobra hueft einbeinhueft situp bicycle deadbug toetouch mountain schulterklopf stuetzauf aussenrotkh tga kbfloorpress knieliege ballstrecker ballheben supermandiag schwimmer bauchlagearme spiderman archer pike declinepush slingliege ballliege khhueft lhhipbridge glutemarsch frogpump minibruecke ballbruecke ballbeincurl slingcurl krebsgang reverseplank donkey fire clamshell seitbeinheben crunch seitcrunch negcrunch ballcrunch butterflysit kabelcrunch russian windshield beinkreisen seitplank seitstuetzhub ballseitstuetz copenhagen stuetzhueft bodysaw ballplank plankjack kneeup slingknie ballpike bear sprawl inchworm bauchroller lhabrollen ballrollout slingbeinheben'.split(' '));
const V3_OHNE=new Set(['tbar']); // Gewicht wird als Gerät gezeichnet
const V3_RECHTS=new Set('khdrueckenein kbrudern kbswing1 khkreuzein tga aussenrotkh einbeinrdl handgelenkbeug fingerextens'.split(' ')); // Gewicht nur in der rechten Hand
const V3_ZWEI=new Set('kbdoppel kbrudernbeide kbausfall'.split(' ')); // zwei Kettlebells
const V3_GRIFF=new Set('bandschulter bandpress revfly australian rudergeraet bandrudern brustpresse schulterpresse schraegmasch butterfly slingliege slingdips ruderschlinge slingfacepull slingcurlarm slingtrizeps schulterblattzug trizepsmasch multipresse slingkniebeuge abduktor adduktormasch beinbeugerstehend sitzwaden wadenstehend bauchpresse schlitten bauchroller schraegbeinheben hacksquat wadenpresse'.split(' '));
const handArtV3=(id,P,G)=>{const J=j3(P,0,G,id,0,0),M=j3(P,1,G,id,0,1);return J.hand||(J.hf||M.hf?'open':J.sack?'relax':aniWT||V3_GRIFF.has(id)?'grip':'relax')};
const V3G={},V3Z={};
function V3_BAU(X){
  const {T,sc,add,sh,dyn,V,linkCyl,J,m,dark}=X;
  const holz=new T.MeshStandardMaterial({color:0x8d6e4c,roughness:.78,metalness:.04}),ballM=new T.MeshStandardMaterial({color:0x3f8fb0,roughness:.55,metalness:.03}),
    glasM=new T.MeshStandardMaterial({color:dark?0x8fa3bf:0x7f93ad,roughness:.9,transparent:true,opacity:.22,depthWrite:false}), // Wand vor der Figur bleibt durchsichtig
    wandM=new T.MeshStandardMaterial({color:dark?0x2a3a52:0xc3cfdd,roughness:.9}),gurtM=new T.MeshStandardMaterial({color:0x3a4557,roughness:.85}),bandM=new T.MeshStandardMaterial({color:0xb0143c,roughness:.7}),sackM=new T.MeshStandardMaterial({color:0x5b6650,roughness:.9});
  const f=x=>typeof x==='function'?x:()=>x,B={T,m,J,bewegt:x=>dyn.push(x),holz,gurtM,bandM,
    quader(w,h,d,x,y,z=0,r=0,mat=m.darkSteel){const o=add(new T.Mesh(new T.BoxGeometry(w,h,d),mat));o.position.set(x,y,z);o.rotation.z=r;return o},
    stange(a,b,r=1.3,mat=m.steel){const o=add(new T.Mesh(new T.CylinderGeometry(r,r,1,12),mat));if(typeof a==='function'||typeof b==='function')dyn.push(()=>linkCyl(o,f(a)(J()),f(b)(J())));else linkCyl(o,a,b);return o},
    rolle(p,len=30,r=4,mat=m.padM){const o=add(new T.Mesh(new T.CylinderGeometry(r,r,len,18),mat));o.rotation.x=Math.PI/2;if(typeof p==='function')dyn.push(()=>o.position.copy(V(p(J()))));else o.position.copy(V(p));return o},
    ball(p,r=17){const g=new T.Group();sc.add(g);g.add(sh(new T.Mesh(new T.SphereGeometry(r,30,22),ballM)));for(const a of[0,1.05,2.1]){const t=new T.Mesh(new T.TorusGeometry(r+.05,.3,6,40),gurtM);t.rotation.y=a;g.add(t)}
      if(typeof p==='function'){let x0=null;dyn.push(()=>{const q=p(J());if(x0==null)x0=q[0];g.position.copy(V(q));g.rotation.z=-(q[0]-x0)/r})}else g.position.copy(V(p));return g},
    // Polster: Mitte der Oberseite x,y, Neigung in Grad (Kopfende links hoch = negativ)
    polster(x,y,len,grad=0,w=24,dicke=5.6){const r=grad*Math.PI/180;return B.quader(len,dicke,w,x+Math.sin(r)*dicke/2,y-Math.cos(r)*dicke/2,0,r,m.padM)},
    fuss(x,h,w=28){B.quader(4.2,Math.max(2,h-2),4.2,x,h/2,0);B.quader(7,2.2,w,x,1.1,0,0,m.iron)},
    bank(x0,x1,y){B.polster((x0+x1)/2,y,x1-x0);B.quader(x1-x0-14,3.6,6,(x0+x1)/2,y-7.4);B.fuss(x0+14,y-6);B.fuss(x1-14,y-6)},
    kasten(x,h,w=44,d=40,z=0,mat=holz){B.quader(w,h-1.6,d,x,(h-1.6)/2,z,0,mat);B.quader(w+.4,1.6,d+.4,x,h-.8,z,0,m.padM)},
    stufe(x,h){B.quader(20,h,44,x,h/2,0,0,m.iron);B.quader(20.3,1,44.3,x,h-.4,0,0,m.darkSteel)},
    wand(x,h=170,d=130){const o=B.quader(2,h,d,x,h/2,0,0,x>0?glasM:wandM);o.castShadow=false},
    seil(a,b,mat=gurtM,r=.75){return B.stange(a,b,r,mat)},
    // Schlingentrainer: zwei Gurte vom Aufhängepunkt zu Händen oder Füßen
    schlingen(an,wer=['wl','wr'],griff=true){for(const k of wer){const d=k.endsWith('r')?1:-1;B.seil(j=>j[k],[an[0],an[1],d*(an[2]||5)]);if(griff){const g=add(new T.Mesh(new T.CylinderGeometry(1.5,1.5,11,14),m.iron));g.rotation.x=Math.PI/2;dyn.push(()=>{const j=J();g.position.copy(V(j[k]));g.rotation.set(j.gd?0:Math.PI/2,0,j.gd?Math.PI/2:0)})}
      else{const t=add(new T.Mesh(new T.TorusGeometry(4.6,.8,8,22),gurtM));dyn.push(()=>{const j=J(),z=V(j[k]),kn=V(j[k.replace('z','k')]);t.position.copy(z);t.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),z.clone().sub(kn).normalize())})}}
      B.stange([an[0],an[1],-26],[an[0],an[1],26],1.6,m.darkSteel)},
    sitz(j,lehne=true){const p=j.pel,y=p[1]-6.6;B.quader(34,5.4,26,p[0]+7,y-2.7,0,0,m.padM);B.quader(5,y-4,5,p[0]+2,(y-4)/2);B.quader(38,2.2,28,p[0]+2,1.1,0,0,m.iron);
      if(lehne){const a=V(p),n=V(j.nk),t=n.clone().sub(a).normalize(),b=new T.Vector3(-t.y,t.x,0),c=a.clone().lerp(n,.52).addScaledVector(b,10);const o=B.quader(46,5.2,22,c.x,c.y,0,Math.atan2(t.y,t.x),m.padM);const q=c.clone().addScaledVector(b,5);B.stange([q.x,q.y,0],[p[0]-14,4,0],2.2,m.darkSteel)}},
    saeule(x,h,z=0){B.quader(8,h,12,x,h/2,z);B.quader(30,2.4,34,x,1.2,z,0,m.iron);for(let i=0;i<5;i++)B.quader(9.5,4.2,13,x,12+i*5,z,0,m.iron)},
    // Griff mit Hebel vom Drehpunkt bis zur Hand
    hebel(dreh,quer=false){for(const s of 'lr'){const d=s==='r'?1:-1,P=[dreh[0],dreh[1],d*dreh[2]];B.stange(j=>[j['w'+s][0]+3,j['w'+s][1],d*Math.max(Math.abs(j['w'+s][2])+7,dreh[2])],P,1.6,m.darkSteel);B.stange(j=>v3a(j['w'+s],quer?[0,-6,0]:[0,0,-6*d]),j=>quer?v3a(j['w'+s],[0,6,0]):[j['w'+s][0],j['w'+s][1],d*Math.max(Math.abs(j['w'+s][2])+7,dreh[2])],1.5,m.iron);B.stange(j=>[j['w'+s][0]+3,j['w'+s][1],d*Math.max(Math.abs(j['w'+s][2])+7,dreh[2])],j=>v3a(j['w'+s],[0,0,0]),1,m.darkSteel)}},
    band(a,b){return B.stange(a,b,1.1,bandM)},
    // Gymnastikband vom Griff zu einem festen Punkt, wird beim Dehnen dünner. quer: Griff liegt waagerecht
    griffband(s,ziel,quer=false){const d=s==='r'?1:-1,w=j=>j['w'+s],z=f(ziel),ax=quer?[0,0,1]:[0,1,0];
      const kn=j=>{const p=w(j);return v3a(p,v3n(v3a(z(j),p,-1)),8.5)},o=add(new T.Mesh(new T.CylinderGeometry(1,1,1,12),bandM));let L0=0;
      B.stange(j=>v3a(w(j),ax,-5.4),j=>v3a(w(j),ax,5.4),1.7,m.iron);for(const q of[-5.4,5.4])B.stange(j=>v3a(w(j),ax,q),kn,.8,gurtM);
      dyn.push(()=>{const a=kn(J()),b=z(J()),l=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);linkCyl(o,a,b);L0=L0||l;const r=1.35*Math.sqrt(Math.min(1.15,Math.max(.45,L0/l)));o.scale.x=o.scale.z=r});return d},
    pfosten(x,y,z=0,h=120){B.quader(5,h,5,x,h/2,z);B.quader(30,2.4,30,x,1.2,z,0,m.iron);B.rolle([x,y,z],8,3.6,bandM)},
    // Miniband um beide Beine
    miniband(teil=.86){const p=(s,v)=>j=>{const q=v3m(j['h'+s],j['k'+s],teil),d=s==='r'?1:-1;return [q[0]+v*5.4,q[1]+(v>0?1:-1)*.5,q[2]+d*3.4]};B.band(p('l',1),p('r',1));B.band(p('l',-1),p('r',-1));for(const s of 'lr')B.band(p(s,1),p(s,-1))},
    sack(){const g=add(new T.Mesh(new T.CylinderGeometry(8.6,8.6,34,20),sackM));g.rotation.x=Math.PI/2;for(const z of[-17,17]){const e=add(new T.Mesh(new T.SphereGeometry(8.6,18,12),sackM));e.scale.z=.45;dyn.push(()=>e.position.copy(V(v3a(J().sack,[0,0,z]))))}dyn.push(()=>g.position.copy(V(J().sack)))},
    scheibe(p,r=13.6,z=0){const o=add(new T.Mesh(new T.CylinderGeometry(r,r,3.5,28),m.iron));o.rotation.x=Math.PI/2;dyn.push(()=>{const q=f(p)(J());o.position.set(q[0],q[1],q[2]+z)});return o}};
  return B;
}
{
  const nichts=()=>{},g=(ids,fn)=>ids.split(' ').forEach(i=>V3G[i]=fn),z=(ids,fn)=>ids.split(' ').forEach(i=>V3Z[i]=fn);
  // Brust
  g('brustpresse',(B,a)=>{B.sitz(a);B.saeule(-48,120);B.hebel([-38,112,30])});
  g('handcurl handgelenkbeug fingerextens',(B,a)=>B.bank(-34,2,a.pel[1]-6.6));
  z('revfly',(B,a)=>{const x=a.nk[0]+12;B.saeule(x+40,a.nk[1]+24);B.quader(58,4,8,x+14,a.nk[1]+22);B.quader(6,4,34,x-13,a.nk[1]+22);for(const s of 'lr'){const d=s==='r'?1:-1,P=[a.nk[0],a.nk[1]+20,d*13];B.stange(P,j=>[j['w'+s][0],a.nk[1]+20,j['w'+s][2]],1.7,B.m.darkSteel);B.stange(j=>[j['w'+s][0],a.nk[1]+20,j['w'+s][2]],j=>v3a(j['w'+s],[0,-6,0]),1.5,B.m.darkSteel)}});
  g('schulterpresse',(B,a)=>{B.sitz(a);B.saeule(-50,150);B.hebel([-40,96,30])});
  g('schraegmasch',(B,a)=>{B.sitz(a);B.saeule(-58,120);B.hebel([-48,60,32])});
  g('butterfly',(B,a)=>{B.sitz(a);B.saeule(-44,150);B.quader(40,5,44,-26,140);for(const s of 'lr'){const d=s==='r'?1:-1,P=[-9,138,d*17];B.stange(P,j=>{const w=j['w'+s];return [w[0]+1,138,w[2]+d*2]},1.7,B.m.darkSteel);B.stange(j=>v3a(j['w'+s],[1,0,d*2]).map((x,i)=>i===1?138:x),j=>v3a(j['w'+s],[1,-6,d*2]),1.5,B.m.darkSteel)}});
  g('fliegende khpullover',(B,a)=>B.bank(-50,18,38.6));
  g('khfliege',(B,a)=>{B.polster(16,38.8,24);B.polster(-15,52,56,-30);B.quader(50,3.6,6,-6,30);B.fuss(18,33);B.fuss(-28,30);B.stange([-28,30,0],[-30,54,0],2,B.m.darkSteel)});
  g('lhdecline',(B,a)=>{B.polster(-10,35,70,16);B.fuss(-34,24);B.fuss(18,38);B.quader(56,3.6,6,-8,29,0,16*Math.PI/180);const k=v3m(a.kl,a.kr,.5);B.rolle([k[0]-5,k[1]-6.5,0],34);B.rolle([a.zl[0]+6.5,a.zl[1]+5,0],34);B.stange([k[0]-5,k[1]-7,0],[24,4,0],2,B.m.darkSteel)});
  g('ballbank',(B,a)=>B.ball([a.nk[0]+9,17.2,0],17.2));
  g('kbfloorpress knieliege archer spiderman pike frosch tuckjump skater jumplunge seitausfall kosaken seitschritt curtsy tiefehocke hockwechsel sumosq',nichts);
  g('inclinepush',B=>B.kasten(26,41,34,60));
  g('declinepush',B=>B.kasten(-66,34.5,34,50));
  g('ballliege',(B,a)=>B.ball([a.wl[0],17,0],17));
  g('slingliege',(B,a)=>B.schlingen([a.wl[0]-4,185,14]));
  g('wandliege',(B,a)=>B.wand(a.wl[0]+2.6));
  g('slingdips',(B,a)=>B.schlingen([a.wl[0],190,15]));
  g('bankdip',(B,a)=>B.kasten(a.wl[0]-9,40,24,64));
  // Rücken
  g('khrudern',B=>B.bank(-46,48,30));
  g('khrudernst',(B,a)=>{const w=38*Math.PI/180,p=v3a(v3m(a.pel,a.nk,.6),[Math.sin(w)*9.6,-Math.cos(w)*9.6,0]);B.polster(p[0],p[1],52,38,20);B.stange([p[0]+14,p[1]+2,0],[p[0]+16,4,0],2.2,B.m.darkSteel);B.stange([p[0]-8,p[1]-14,0],[p[0]+16,8,0],2.2,B.m.darkSteel);B.quader(60,2.4,24,p[0]+6,1.2,0,0,B.m.iron)});
  z('tbar',(B,a)=>{const e=j=>{const w=v3m(j.wl,j.wr,.5),P=[-62,4,0],D=v3n(v3a(w,P,-1));return v3a(w,D,17)};B.stange([-62,4,0],j=>v3a(e(j),v3n(v3a(e(j),[-62,4,0],-1)),6),1.5);B.scheibe(e,13.5);B.scheibe(e,13.5,3.6);B.stange(j=>v3a(j.wl,[0,0,-4]),j=>v3a(j.wr,[0,0,4]),1.4,B.m.iron);B.quader(12,5,12,-64,3)});
  g('rstrecker',(B,a)=>{B.polster(5.5,50,16,-45,30,6);B.stange([8,46,0],[2,4,0],2.6,B.m.darkSteel);B.stange([-46,8,0],[6,34,0],2.6,B.m.darkSteel);B.quader(78,2.6,8,-18,1.4);for(const x of[-54,16])B.quader(7,2.4,36,x,1.2,0,0,B.m.iron);B.quader(20,2,32,a.zl[0]+4,a.zl[1]-7,0,-.76,B.m.iron);B.rolle([a.zl[0]-7,a.zl[1]+3,0],34)});
  g('rueckenmasch',(B,a)=>{B.sitz(a,false);B.rolle(j=>v3a(v3a(j.nk,v3a(j.nk,j.pel,-1),-.18),v3n([-(j.nk[1]-j.pel[1]),j.nk[0]-j.pel[0],0]),11),34,4.6);for(const d of[-19,19])B.stange([-12,42,d],j=>v3a(v3a(v3a(j.nk,v3a(j.nk,j.pel,-1),-.18),v3n([-(j.nk[1]-j.pel[1]),j.nk[0]-j.pel[0],0]),11),[0,0,d]),1.8,B.m.darkSteel);B.quader(3,16,30,a.zl[0]+13,9,0,-.3,B.m.iron)});
  g('ballstrecker ballheben',B=>B.ball([6,16.5,0],16.5));
  g('ballcrunch',B=>B.ball([-7,16.6,0],16.6));
  g('liege diamant kobra hueft einbeinhueft situp bicycle deadbug toetouch mountain schulterklopf stuetzauf lhschulter lhmilitary schulter kbdoppel thruster khthruster manmaker langcurl revcurl szcurl lhfrontheben frontheben lhshrug cleanpress aus khlunge khsplit ausfallrueck bauernwalk aussenrotkh tga supermandiag schwimmer bauchlagearme khhueft lhhipbridge glutemarsch frogpump krebsgang reverseplank donkey fire clamshell seitbeinheben crunch seitcrunch negcrunch butterflysit russian windshield beinkreisen seitplank seitstuetzhub stuetzhueft plankjack kneeup bear sprawl inchworm kreuz sumo aufrechtrudern vorgebeugtheben khdrueckenein kbpress kbwindmill goblet frontknie zercher lhoverhead khknie lhlunge goodmorning wadenhuepf holzfaeller pendlay kbclean kbsnatch kbcleanpress kbcarry kbausfall khseitbeuge',nichts);
  g('ruderschlinge slingfacepull slingcurlarm',B=>B.schlingen([26,186,7]));
  g('slingtrizeps',B=>B.schlingen([-22,190,9]));
  g('australian',(B,a)=>{const x=a.wl[0],y=a.wl[1];B.stange([x,y,-36],[x,y,36],1.45);for(const d of[-35,35]){B.quader(4.6,y+4,4.6,x,(y+4)/2,d);B.quader(34,2.2,10,x,1.1,d,0,B.m.iron)}});
  g('schulterblattzug',(B,a)=>{const y=a.wl[1];B.stange([0,y,-34],[0,y,34],1.45);for(const d of[-33,33]){B.quader(4.6,y+6,4.6,0,y/2+3,d);B.quader(30,2.2,10,0,1.1,d,0,B.m.iron)}});
  // Bänder
  g('bandrudern',(B,a)=>{const G=gripOf('bandrudern'),x=a.wl[0]+34,y=a.wl[1]-2;B.pfosten(x,y);for(const s of 'lr')B.griffband(s,[x-3,y,s==='r'?1.5:-1.5],G.k!=='N')});
  z('kabelkick',(B,a)=>{const x=a.wr[0],y=a.wr[1];B.stange([x,y,-22],[x,y,22],1.4);B.stange([x,y,0],[x+26,y,0],1.6,B.m.darkSteel)});
  z('bandpress',(B,a)=>{const x=a.nk[0]-46,y=a.wl[1];B.pfosten(x,y);for(const s of 'lr')B.griffband(s,[x+3,y,s==='r'?1.5:-1.5],true)});
  z('bandpull',B=>{B.band(j=>v3a(j.wl,[0,0,-3]),j=>v3a(j.wr,[0,0,3]))});
  z('bandcurl ytband bandschulter',B=>{for(const s of 'lr')B.griffband(s,j=>[j['z'+s][0]+3,1.2,j['z'+s][2]],true);B.band(j=>[j.zl[0]+3,1,j.zl[2]],j=>[j.zr[0]+3,1,j.zr[2]])});
  z('bandaussen',(B,a)=>{B.pfosten(a.wr[0],a.wr[1],-58);B.griffband('r',[a.wr[0],a.wr[1],-55])});
  z('bandinnen',(B,a)=>{B.pfosten(a.wr[0],a.wr[1],72);B.griffband('r',[a.wr[0],a.wr[1],69])});
  // Rudergerät mit Rollsitz: Schiene, Sitz, Fußplatten, Schwungrad, Kette und Anzeige
  g('rudergeraet',(B,a)=>{
    B.stange([-46,14,0],[70,18,0],2.6,B.m.steel);B.stange([-40,14,0],[-40,1,0],2.2,B.m.darkSteel);B.quader(6,2.2,34,-40,1.1,0,0,B.m.iron);
    B.stange([70,18,0],[100,14,0],2.8,B.m.darkSteel);B.quader(7,2.4,42,104,1.2,0,0,B.m.iron);B.quader(6,12,8,102,8);
    const s=B.quader(20,4,25,0,0,0,0,B.m.padM),w=B.quader(12,4,10,0,0);B.bewegt(()=>{const x=B.J().pel[0];s.position.set(x-1,18.8,0);w.position.set(x-1,16,0)});
    for(const d of[-8,8]){B.quader(25,2,11,45.5,15.5,d,.78,B.m.darkSteel);B.quader(2.4,2.2,12.5,43.5,20.5,d,.78,B.m.accent)}B.stange([50,16,-13],[50,16,13],1.6,B.m.darkSteel);
    const rad=B.rolle([102,31,0],11,20,B.m.darkSteel);B.rolle([102,31,0],12.4,14,B.m.iron);B.rolle([102,31,0],13.4,3.4,B.m.steel);
    B.quader(20,9,9,84,46,0,0,B.m.darkSteel);B.stange([88,49,0],[76,82,0],1.5,B.m.darkSteel);B.quader(2.6,13,16,74,85,0,.25,B.m.iron);
    const m=j=>v3m(j.wl,j.wr,.5);B.stange(j=>v3a(j.wl,[0,0,-6]),j=>v3a(j.wr,[0,0,6]),1.7,B.m.iron);B.stange(m,[76,47,0],.55,B.m.steel)});
  // Rudermaschine: zwei Hebel mit Griffen
  z('ruderm',(B,a)=>{const q=gripOf('ruderm').k!=='N',ax=q?[0,0,1]:[0,1,0];for(const s of 'lr'){const d=s==='r'?1:-1,P=[a.wl[0]+22,8,d*20],kopf=j=>[j['w'+s][0]+9,j['w'+s][1],j['w'+s][2]];B.stange(j=>v3a(j['w'+s],ax,-6),j=>v3a(j['w'+s],ax,6),1.6,B.m.iron);for(const o of[-6,6])B.stange(j=>v3a(j['w'+s],ax,o),kopf,1,B.m.steel);B.stange(kopf,P,1.7,B.m.darkSteel)}B.rolle([a.wl[0]+22,8,0],46,2.2,B.m.steel);B.quader(60,2.4,30,a.wl[0]+4,1.2,0,0,B.m.iron)});
  // Schultern und Arme
  g('khseit',(B,a)=>B.sitz(a));
  g('konzcurl',B=>{B.kasten(-18,31,40,34,0,B.m.darkSteel)});
  g('scottcurl',(B,a)=>{B.sitz(a,false);const e=v3m(a.er,a.sr,.42),D=v3n(v3a(a.er,a.sr,-1)),n=[D[1],-D[0],0];const p=v3a(e,[D[1]*4.4,-D[0]*4.4,0]);const o=B.quader(27,5,34,p[0],p[1],0,Math.atan2(D[1],D[0]),B.m.padM);B.stange([p[0]+4,p[1]-5,0],[p[0]+8,3,0],2.4,B.m.darkSteel);B.quader(26,2.2,26,p[0]+6,1.1,0,0,B.m.iron)});
  g('trizepsmasch',(B,a)=>{B.sitz(a);B.saeule(-50,120);B.hebel([-34,60,24])});
  // Beine
  g('sandbagkniebeuge sandbagtrag sandbaggm sandbagclean sandbagpress',B=>B.sack());
  g('multipresse',(B,a)=>{for(const d of[-46,46]){B.quader(4,168,4,a.g[0],84,d);B.quader(44,2.4,8,a.g[0],1.2,d,0,B.m.iron)}B.quader(4,4,96,a.g[0],168)});
  z('multibank',(B,a)=>{const x=a.wl[0]+2;for(const d of[-54,54]){B.quader(4,150,4,x,75,d);B.quader(44,2.4,8,x,1.2,d,0,B.m.iron)}B.quader(4,4,112,x,150)});
  g('hacksquat',(B,a,b)=>{const w=24*Math.PI/180,n=j=>v3a(v3m(j.pel,j.nk,.55),[-Math.cos(w)*9.6,-Math.sin(w)*9.6,0]);const u=[-Math.sin(w),Math.cos(w),0];
    const q=n(b),top=v3a(q,u,92),bot=v3a(q,u,-44);for(const d of[-13,13])B.stange(v3a(bot,[-6,0,d]),v3a(top,[-6,0,d]),1.8,B.m.steel);B.stange([top[0]-6,top[1],0],[top[0]-18,3,0],2.6,B.m.darkSteel);
    const p=B.quader(56,5,24,0,0,0,w+Math.PI/2,B.m.padM);const o=B.J;B.bewegt(()=>{const c=n(o());p.position.set(c[0],c[1],0)});for(const d of[-11,11])B.stange(j=>v3a(j['s'+(d>0?'r':'l')],[-8,6.5,0]),j=>v3a(j['s'+(d>0?'r':'l')],[10,9.5,0]),3.2,B.m.padM);
    B.quader(34,3,44,a.zl[0]+4,a.zl[1]-3.8,0,.18,B.m.iron);B.quader(96,3,40,-8,1.5)});
  g('wandsitz',B=>B.wand(-10.5));
  g('ballkniebeuge',B=>{B.wand(-41);B.ball(j=>[-24.6,j.pel[1]+13,0],15.4)});
  g('slingkniebeuge',B=>B.schlingen([92,170,9]));
  g('minibandsq bandwalk',B=>B.miniband());g('minibruecke',B=>B.miniband());
  g('bulgar',B=>B.kasten(-54,39.5,30,56));
  g('slingausfall',B=>B.schlingen([-44,186,-5],['zl'],false));
  g('khstepseit',B=>B.kasten(3,25,44,34,22));
  const knieRollen=(B,d0)=>{for(const s of 'lr'){const d=s==='r'?1:-1,o=B.quader(12,10,4,0,0,0,0,B.m.padM);B.bewegt(()=>{const j=B.J(),h=j['h'+s],k=j['k'+s],w=Math.atan2(k[2]-h[2],k[0]-h[0]),p=v3m(h,k,.9);o.position.set(p[0]-Math.abs(Math.sin(w))*d0*7.4,p[1],p[2]+d*d0*7.4*Math.cos(w));o.rotation.y=-w})}};
  g('abduktor',(B,a)=>{B.sitz(a);knieRollen(B,1);B.saeule(-52,110)});g('adduktormasch',(B,a)=>{B.sitz(a);knieRollen(B,-1);B.saeule(-52,110)});
  g('beinbeugerstehend',(B,a)=>{B.saeule(44,104);B.stange([40,84,-20],[40,84,20],1.6);B.quader(5,18,22,10.5,46,0,0,B.m.padM);B.quader(30,4,6,26,46);B.rolle(j=>{const D=v3n(v3a(j.zr,j.kr,-1));return v3a(j.zr,[D[1]*5.6,-D[0]*5.6,0])},14,3.6);B.stange(j=>v3a(j.kr,[0,0,9]),j=>{const D=v3n(v3a(j.zr,j.kr,-1));return v3a(v3a(j.zr,[D[1]*5.6,-D[0]*5.6,0]),[0,0,3])},1.5,B.m.darkSteel);B.stange([40,40,16.5],[2,33.5,16.5],1.8,B.m.darkSteel)});
  g('waden khwade',B=>B.stufe(18,9));
  g('wadenein',B=>{B.stufe(18,9);B.wand(34.6)});
  g('wadenstehend',(B,a)=>{B.stufe(18,9);B.saeule(46,150);for(const s of 'lr'){const d=s==='r'?1:-1;B.stange(j=>v3a(j['s'+s],[-7,7.5,d*1]),j=>v3a(j['s'+s],[11,7.5,d*1]),3.6,B.m.padM);B.stange(j=>v3a(j['s'+s],[8,8,d*1]),j=>[44,j['s'+s][1]+8,d*8],1.8,B.m.darkSteel);B.stange(j=>v3a(j['w'+s],[0,-4,0]),j=>v3a(j['s'+s],[15,9,d*4]),1.2,B.m.iron)}});
  g('sitzwaden',(B,a)=>{B.kasten(-14,33,34,30,0,B.m.darkSteel);B.stufe(37,7);B.rolle(j=>v3a(v3m(j.kl,j.kr,.5),[-4,8,0]),36,4.6);B.stange([48,30,0],j=>v3a(v3m(j.kl,j.kr,.5),[-4,9,0]),2,B.m.darkSteel);B.quader(5,30,5,48,15);for(const d of[-1,1])B.stange(j=>v3a(j[d>0?'wr':'wl'],[5,0,0]),j=>v3a(j[d>0?'wr':'wl'],[-5,-3,0]),1.3,B.m.iron);B.scheibe(j=>v3a(v3m(v3m(j.kl,j.kr,.5),[48,30,0],.45),[0,8,0]),9,8);B.scheibe(j=>v3a(v3m(v3m(j.kl,j.kr,.5),[48,30,0],.45),[0,8,0]),9,-8)});
  g('hipthrust',B=>{B.quader(25,33,62,-41,20,0,0,B.m.padM);B.quader(22,4,60,-41,2,0,0,B.m.iron)});
  g('ballbruecke ballbeincurl',B=>B.ball(j=>[v3m(j.zl,j.zr,.5)[0]+2,17,0],17));
  g('slingcurl',B=>B.schlingen([48,186,6],['zl','zr'],false));g('slingbeinheben',B=>B.schlingen([44,190,6],['zl','zr'],false));
  g('slingknie',B=>B.schlingen([-40,186,6],['zl','zr'],false));
  // Bauch und Rumpf
  g('schraegcrunch',(B,a)=>{B.polster(-10,33,66,18);B.fuss(-32,22);B.fuss(16,36);B.rolle([a.kl[0]-5.5,a.kl[1]-6.5,0],34);B.rolle([a.zl[0]+6.5,a.zl[1]+4,0],34);B.stange([a.kl[0]-5,a.kl[1]-7,0],[22,4,0],2,B.m.darkSteel)});
  g('schraegbeinheben',(B,a)=>{B.polster(-24,36,84,-24);B.fuss(-54,44);B.fuss(8,17);B.rolle(v3a(v3m(a.wl,a.wr,.5),[0,0,0]),30,1.6,B.m.steel)});
  g('bauchpresse',(B,a)=>{B.sitz(a);B.saeule(-46,130);for(const s of 'lr'){const d=s==='r'?1:-1;B.stange([-34,96,d*22],j=>v3a(j['w'+s],[0,0,d*9]),1.7,B.m.darkSteel);B.stange(j=>v3a(j['w'+s],[0,0,d*9]),j=>v3a(j['w'+s],[0,0,-d*5]),1.5,B.m.iron)}});
  g('kabelcrunch pallof kabelunten kabeladd',nichts);
  g('ballseitstuetz',(B,a)=>B.ball([a.sr[0]+4,18,0],18));
  g('copenhagen',(B,a)=>B.kasten(60,34.5,28,40));
  g('bodysaw',B=>{for(const s of 'lr'){const o=B.quader(13,1.6,9,0,1.8,0,0,B.m.accent);B.bewegt(()=>{const p=B.J()['z'+s];o.position.set(p[0]+2,1.9,p[2])})}});
  g('ballplank',(B,a)=>B.ball([a.el[0]+9,16.5,0],16.5));g('ballrollout',B=>B.ball(j=>[j.el[0]+8,Math.min(15.5,Math.max(12,j.el[1]-3)),0],15.5));
  g('ballpike',B=>B.ball(j=>[j.zl[0]+3,16.5,0],16.5));
  g('bauchroller',B=>{B.stange(j=>v3a(j.wl,[0,0,-6]),j=>v3a(j.wr,[0,0,6]),1.3,B.m.iron);const o=B.scheibe(j=>v3m(j.wl,j.wr,.5),9.4);B.scheibe(j=>v3m(j.wl,j.wr,.5),6,0)});
  g('lhabrollen',nichts);
  g('box',B=>B.kasten(23,30));
  g('wallball',B=>B.wand(62));
  g('schlitten',(B,a)=>{for(const s of 'lr'){const d=s==='r'?1:-1;B.stange([a['w'+s][0],6,d*15],[a['w'+s][0],92,d*15],1.7,B.m.steel);B.quader(62,4,5,a.wl[0]+18,2.4,d*15,0,B.m.iron)}B.quader(24,4,34,a.wl[0]+22,6);for(let i=0;i<3;i++)B.quader(24,3.6,24,a.wl[0]+22,10+i*4,0,0,B.m.iron);B.stange([a.wl[0]+22,6,0],[a.wl[0]+22,40,0],1.6)});
  z('battle',B=>{for(const s of 'lr'){const d=s==='r'?1:-1;let v=j=>j['w'+s];for(let i=1;i<=7;i++){const q=i;const n=j=>[j['w'+s][0]+q*13,Math.max(2,(j['w'+s][1]-2)*Math.pow(1-q/8,1.4)+2+7*Math.sin(q*1.7+j.e*Math.PI*(d>0?1:1))*(1-q/8)),j['w'+s][2]+(d*9-j['w'+s][2])*q/7];B.stange(v,n,1.5,B.gurtM);v=n}}});
}
