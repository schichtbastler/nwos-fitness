// Eigene Haltungen für einzelne Übungen. Steht eine Übung in V3, ersetzt sie das allgemeine Muster aus 16.
// e: 0 = Anfang, 1 = Ende der ersten Phase. rep: Wiederholung (für Seitenwechsel).
// Maße: x nach vorn, y nach oben, z zur rechten Seite. Rumpf 41, Oberschenkel 31, Unterschenkel 31, Oberarm 23, Unterarm 21.
const {V3,V3_WT,V3_BLICK,V3_RAHMEN,patOf,drawV3,v3a,v3m,v3n}=(()=>{
const V3={},V3_SW=11.8,V3_HW=6.9,V3_R=Math.PI/180;
const v3n=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)},v3x=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
  v3a=(a,b,k=1)=>a.map((x,i)=>x+b[i]*k),v3m=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t),v3w=t=>t*t*(3-2*t);
// Zwischenbilder: [[Zeit, Wert oder Liste], …]
const v3k=(t,L)=>{let i=0;while(i<L.length-2&&t>L[i+1][0])i++;const [a,A]=L[i],[b,B]=L[i+1],u=v3w(Math.max(0,Math.min(1,(t-a)/(b-a))));return Array.isArray(A)?v3m(A,B,u):A+(B-A)*u};
const zehHoehe=a=>2.4*Math.cos(a)+9*Math.sin(a); // Knöchelhöhe, wenn die Zehen am Boden bleiben
function K3(e){
  const o={e,stZ:V3_HW,twist:0,spineFlex:0,scapRet:0,headNod:0,headTurn:0,footMode:'flat',fu:{}};
  const K={o,e,
    mix:(a,b)=>a+(b-a)*e,
    beide:f=>['l','r'].forEach((s,i)=>f(s,i?1:-1)),
    rumpf(pel,q={}){
      const v=(q.v||0)*V3_R,s=(q.s||0)*V3_R,up=v3n(q.up||[Math.sin(v)*Math.cos(s),Math.cos(v)*Math.cos(s),Math.sin(s)]);
      let sd=q.side||[0,0,1];const p=sd[0]*up[0]+sd[1]*up[1]+sd[2]*up[2];sd=v3n(v3a(sd,up,-p));
      const f=v3x(up,sd),tw=(q.tw||0)*V3_R,ss=v3a(sd.map(x=>x*Math.cos(tw)),f,-Math.sin(tw)),ff=v3x(up,ss),nk=v3a(pel,up,41);
      K.up=up;K.sd=ss;K.f=ff;o.pel=pel;o.nk=nk;o.sp=v3a(v3m(pel,nk,.5),f,1.6-(q.rund||0)*5);
      const hs=q.hs?v3n(q.hs):sd;
      K.beide((k,d)=>{o['s'+k]=v3a(nk,ss,d*V3_SW);o['h'+k]=v3a(pel,hs,d*V3_HW)});
      const a=(q.kopf||0)*V3_R;o.hd=v3a(nk,v3a(up.map(x=>x*Math.cos(a)),ff,Math.sin(a)),11.5);
      o.spineFlex=q.rund||0;return K},
    glied(A,Z,l1,l2,pol){const D=Z.map((x,i)=>x-A[i]),d=Math.hypot(...D),m=l1+l2-.15;if(d>m)Z=v3a(A,D,m/d);return [solveIK2(A,Z,l1,l2,v3a(v3m(A,Z,.5),pol,40)),Z]},
    arm(s,W,pol){const [E,Z]=K.glied(o['s'+s],W,23,21,pol);o['e'+s]=E;o['w'+s]=Z;return K},
    bein(s,Z,pol){const [E,W]=K.glied(o['h'+s],Z,31,31,pol);o['k'+s]=E;o['z'+s]=W;return K},
    armD(s,a,b){o['e'+s]=v3a(o['s'+s],v3n(a),23);o['w'+s]=v3a(o['e'+s],v3n(b),21);return K},
    beinD(s,a,b){o['k'+s]=v3a(o['h'+s],v3n(a),31);o['z'+s]=v3a(o['k'+s],v3n(b),31);return K},
    fuss(s,r,g){o.fu[s]={r:r||0,g:g==null?.15:g};return K},
    huefte(){K.beide((s,d)=>K.arm(s,v3a(o['h'+s],[2,5,d*6.5]),[-.5,0,d]));return K},
    schlaefe(){K.beide((s,d)=>K.arm(s,v3a(v3a(o.hd,K.sd,d*8.5),K.f,1),v3a(K.sd.map(x=>x*d),K.f,-.15)));return K},
    brust(){K.beide((s,d)=>K.arm(s,v3a(v3a(v3a(o.nk,K.f,8.5),K.up,-9),K.sd,-d*5),v3a(K.sd.map(x=>x*d),K.up,-1)));return K} // gekreuzt vor der Brust
  };
  return K;
}
const sr=(s)=>s==='r'?1:-1,andere=s=>s==='r'?'l':'r',seite=rep=>rep%2?'l':'r';
// ---------- Grundhaltungen ----------
function stehen(K,q={}){const w=q.w||8.4,x=q.x||0,hy=2.4+Math.sqrt(61.8*61.8-(w-V3_HW)**2)-(q.tief||.3)+(q.h||0);
  K.rumpf([x+(q.px||0),hy,q.pz||0],q);K.beide((s,d)=>{K.bein(s,[x,2.4+(q.h||0),d*w],[1,0,d*.1]);K.fuss(s,0,q.zeh)});return K}
function hocke(K,t,q={}){
  const w=q.w||9,x=q.x||0,R=V3_R,a=(q.th||95)*t*R,b=(q.si==null?28:q.si)*t*R;
  let px=31*Math.sin(b)-31*Math.sin(a),py=2.4+(q.h||0)+31*Math.cos(b)+31*Math.cos(a);
  const g=2.4+(q.h||0)+Math.sqrt(Math.max(0,61.75*61.75-px*px-(w-V3_HW)**2));if(py>g)py=g;
  K.rumpf([x+px,py,0],{...q,v:(q.v0||0)+(q.v==null?31:q.v)*t});
  K.beide((s,d)=>{K.bein(s,[x,2.4+(q.h||0),d*w],[1,.1,d*(q.kn==null?.35:q.kn)]);K.fuss(s,0,q.zeh==null?.2:q.zeh)});K.o.stZ=w;return K}
function sitz(K,q={}){const y=q.y||38,x=q.x==null?-10:q.x,w=q.w||9;K.rumpf([x,y,0],q);
  K.beide((s,d)=>{K.bein(s,[x+(q.fx||31),2.4,d*w],[1,1,d*.1]);K.fuss(s)});return K}
const hantelnHaengen=K=>{K.beide((s,d)=>K.arm(s,v3a(K.o['s'+s],[1,-43.4,d*2.6]),[-1,0,d*.3]));K.o.gd=Math.PI/2;return K};
function ausfall(K,t,q={}){ // vorderes Bein s, hinteres Bein auf den Zehen
  const s=q.s||'r',h=andere(s),vx=q.vx==null?26:q.vx,hx=q.hx==null?-37:q.hx,ha=q.ha==null?1.0:q.ha,hy=q.hy==null?zehHoehe(ha):q.hy;
  K.rumpf([(q.px==null?-4:q.px),K.mix(0,0)+(q.oben||55)+((q.unten||34.8)-(q.oben||55))*t,0],{v:q.v==null?6:q.v,...q.r});
  K.bein(s,[vx,2.4,sr(s)*8],[1,.4,0]);K.bein(h,[hx,hy,sr(h)*(q.hz==null?8:q.hz)],q.hp||[.55,-1,0]);K.fuss(s);K.fuss(h,-ha,0);if(q.hf)K.o.fu[h]=q.hf;return K}
function ruecken(K,q={}){K.rumpf([q.x||0,q.y||8.2,0],{up:[-1,Math.tan((q.a||0)*V3_R),0],...q});return K} // Rückenlage, Kopf bei −x
const flachArme=K=>K.beide((s,d)=>K.arm(s,[K.o['s'+s][0]+40,3.2,d*19],[0,-.2,d]));
function bruecke(K,t,q={}){ // Schultern bleiben am Boden
  const S=[-41,q.sy||8,0],w=(q.w0||0)+(q.w||27)*t;
  K.rumpf([S[0]+41*Math.cos(w*V3_R),S[1]+41*Math.sin(w*V3_R),0],{up:[-Math.cos(w*V3_R),-Math.sin(w*V3_R),0],kopf:w*.8});return K}
const fussFlach=(K,x,w=9,s0)=>K.beide((s,d)=>{if(s0&&s!==s0)return;K.bein(s,[x,2.4,d*w],[0,1,d*.1]);K.fuss(s,0,.1)});
function brett(K,F,ny,q={}){ // gerade Linie von den Zehen bis zum Nacken, Bauch nach unten
  const L=102.8,a=Math.asin(Math.max(-1,Math.min(1,(ny-F[1])/L))),up=[Math.cos(a),Math.sin(a),0];
  K.rumpf([F[0]+61.8*up[0],F[1]+61.8*up[1],0],{up,kopf:-8,...q});
  K.beide((s,d)=>{K.bein(s,[F[0],F[1],d*(q.w||V3_HW)],[0,-1,0]);K.fuss(s,-1.3,0)});return K}
const unterarme=(K,y=3,x=0)=>K.beide((s,d)=>{const S=K.o['s'+s],E=[S[0]+x,y,d*V3_SW];const dy=S[1]-y;if(dy<23)E[0]=S[0]+(x<0?-1:1)*Math.sqrt(23*23-dy*dy);K.o['e'+s]=E;K.o['w'+s]=[E[0]+20.6,y,d*8]});
function seitlage(K,F,ny,q={}){ // Körper seitlich, rechte Seite unten, Brust zur Kamera
  const a=Math.asin((ny-F[1])/102.8),up=[-Math.cos(a),Math.sin(a),0];K.rumpf([F[0]-61.8*Math.cos(a),F[1]+61.8*Math.sin(a),0],{up,side:[-Math.sin(a),-Math.cos(a),0],...q});return K}
const zehVorn={t:[0,0,1]};
function vierfuss(K,q={}){K.rumpf([0,35.5,0],{up:[39.5,10,0],kopf:-12,...q});K.beide((s,d)=>{K.o['k'+s]=[1.5,4.6,d*8.2];K.o['z'+s]=[-29,4.4,d*8.2];K.fuss(s,Math.PI,0);K.arm(s,[41.5,2.6,d*12.5],[-1,0,d*.4])});K.o.hf=1;return K}
function schlinge(K,s,an,zug,ziel){ // Arm zeigt zur Aufhängung, ziel = gebeugte Handposition
  const S=K.o['s'+s],u=v3n(an.map((x,i)=>x-S[i]));return v3m(v3a(S,u,43.6),ziel,zug)}

// ---------- Brust ----------
V3.brustpresse=e=>{const K=sitz(K3(e),{v:-6,kopf:4});K.beide((s,d)=>{const S=K.o['s'+s];K.arm(s,[S[0]+K.mix(41,15),S[1]-8,d*K.mix(14,19)],[-.6,-.5,d])});K.o.scapRet=.5;return K.o};
V3.schraegmasch=e=>{const K=sitz(K3(e),{v:-24,kopf:14});K.beide((s,d)=>{const S=K.o['s'+s],w=48*V3_R,r=K.mix(42,15);K.arm(s,[S[0]+r*Math.cos(w)+K.mix(0,4),S[1]+r*Math.sin(w)-4,d*K.mix(14,19)],[-.5,-.9,d])});K.o.scapRet=.5;return K.o};
V3.butterfly=e=>{const K=sitz(K3(e),{v:-4});K.beide((s,d)=>{const S=K.o['s'+s],w=K.mix(86,14)*V3_R,r=41.5;K.arm(s,[S[0]+r*Math.cos(w),S[1]-2,Math.max(4,V3_SW*K.mix(1,.35)+r*Math.sin(w)*K.mix(1,.4))*d],[-.4,-.35,d])});K.o.scapRet=.4;return K.o};
const fliegend=(e,a)=>{const K=K3(e);K.rumpf([10,45,0],{up:[-Math.cos(a*V3_R),Math.sin(a*V3_R),0],kopf:4});K.beide((s,d)=>{K.bein(s,[42,2.4,d*13],[0,1,d*.2]);K.fuss(s);
  const S=K.o['s'+s],w=K.mix(82,9)*V3_R,r=42;K.arm(s,[S[0]+2,S[1]+r*Math.cos(w)+K.mix(1,0),S[2]+d*(r*Math.sin(w)-K.mix(0,9))],[.2,-1,d*.5])});K.o.gd=Math.PI/2;K.o.scapRet=.5;return K.o};
V3.fliegende=e=>fliegend(e,0);V3.khfliege=e=>fliegend(e,30);
V3.lhdecline=e=>{const K=K3(e),a=16*V3_R;K.rumpf([10,47,0],{up:[-Math.cos(a),-Math.sin(a),0],kopf:4});K.beide((s,d)=>{K.o['k'+s]=v3a(K.o['h'+s],[Math.cos(.32),Math.sin(.32),0],31);K.o['z'+s]=v3a(K.o['k'+s],[.42,-.907,0],31);K.fuss(s,-.45,.05);
  const S=K.o['s'+s];K.arm(s,[S[0]+K.mix(5,14),S[1]+K.mix(42.5,15),d*18],[.5,-1,d])});K.o.scapRet=.6;return K.o};
V3.ballbank=e=>{const K=K3(e);K.rumpf([6,41.5,0],{up:[-1,.02,0],kopf:-4});fussFlach(K,38,11);K.beide((s,d)=>{const S=K.o['s'+s];K.arm(s,[S[0]+K.mix(3,10),S[1]+K.mix(42.5,13),d*K.mix(13,20)],[.4,-1,d])});return K.o};
V3.kbfloorpress=(e,rep)=>{const K=ruecken(K3(e));fussFlach(K,27);const S=K.o.sr;K.arm('r',[S[0]+K.mix(2,8),S[1]+K.mix(43,17),16],[.6,-1,.9]);K.arm('l',[S[0]+14,3.2,-46],[0,-.3,-1]);K.o.g='r';return K.o};
const liegestuetz=(e,q)=>{const K=K3(e),F=q.F||[-58,9.3],hy=q.hy==null?2.2:q.hy,hz=q.hz||17;brett(K,F,hy+K.mix(q.o||42.2,q.u||19),q.r);
  const K0=K3(0);brett(K0,F,hy+(q.o||42.2),q.r);const hx=K0.o.nk[0]+(q.hx||2);K.beide((s,d)=>K.arm(s,[hx,hy,d*hz],q.pol?q.pol(d):[-1,.3,d*1.1]));K.o.hf=1;return K};
V3.liege=e=>liegestuetz(e,{}).o;V3.diamant=e=>liegestuetz(e,{hz:4,hx:-2,u:20,pol:d=>[-1,.2,d*.75]}).o;
V3.inclinepush=e=>liegestuetz(e,{hy:42}).o;
V3.declinepush=e=>liegestuetz(e,{F:[-58,44]}).o;
V3.ballliege=e=>liegestuetz(e,{hy:35,hz:10}).o;
V3.slingliege=e=>{const K=liegestuetz(e,{hy:34,hz:17});K.o.hf=0;K.o.hand='grip';return K.o};
V3.wandliege=e=>{const K=K3(e),h=q=>{const a=q*V3_R,F=[-34,2.4],up=[Math.cos(a),Math.sin(a),0];return [F,up]},[F,up]=h(K.mix(76,63)),W=[27,101,0];
  K.rumpf([F[0]+61.8*up[0],F[1]+61.8*up[1],0],{up});K.beide((s,d)=>{K.bein(s,[F[0],F[1]+1.5*e,d*7.5],[1,0,0]);K.fuss(s,-.15*e);K.arm(s,[W[0],W[1],d*16],[-.6,-1,d*.8])});K.o.hf=1;K.o.hdr=0;return K.o};
V3.knieliege=e=>{const K=K3(e),kn=[-29,5],ny=2.2+K.mix(42,19),a=Math.asin((ny-kn[1])/72),up=[Math.cos(a),Math.sin(a),0];K.rumpf([kn[0]+31*up[0],kn[1]+31*up[1],0],{up,kopf:-8});
  const hx=kn[0]+72*Math.cos(Math.asin((44.2-5)/72))+2;K.beide((s,d)=>{K.o['k'+s]=[kn[0],kn[1],d*7];K.o['z'+s]=[kn[0]-28.5,kn[1]+12,d*5];K.fuss(s,Math.PI+.5,0);K.arm(s,[hx,2.2,d*17],[-1,.3,d*1.1])});K.o.hf=1;return K.o};
V3.pike=e=>{const K=K3(e),pel=v3k(e,[[0,[2,64.5,0]],[1,[7,62.5,0]]]),nk=v3k(e,[[0,[31.5,36,0]],[1,[27,27,0]]]);K.rumpf(pel,{up:nk.map((x,i)=>x-pel[i]),kopf:K.mix(4,-10)});
  K.beide((s,d)=>{K.bein(s,[-23,9.3,d*7.5],[1,0,0]);K.fuss(s,-1.05,0);K.arm(s,[51,2.2,d*15],[-.3,.7,d])});K.o.hf=1;return K.o};
V3.archer=(e,rep)=>{const K=K3(e),s=seite(rep),d=sr(s),F=[-58,9.3],ny=K.mix(39.5,23),z=d*K.mix(0,15),up=v3n([98,ny-F[1],z]);
  K.rumpf(v3a([F[0],F[1],0],up,61.8),{up,kopf:-8});K.beide((k,q)=>{K.bein(k,[F[0],F[1],q*9],[0,-1,0]);K.fuss(k,-1.3,0);K.arm(k,[41,2.2,q*34],[-1,.5,q*.5])});K.o.hf=1;return K.o};
V3.spiderman=(e,rep)=>{const K=liegestuetz(e,{}),s=seite(rep),d=sr(s),H=K.o['h'+s],k1=v3a(H,v3n([.55,-.12,d*.85]),31),k0=v3a(H,v3n(v3a(K.up.map(x=>-x),[0,0,0])),31);
  const kn=v3a(H,v3n(v3m(v3a(k0,H,-1),v3a(k1,H,-1),e)),31),z0=[-58,9.3,d*6.9];const z1=v3a(kn,v3n([-.92,-.05,d*.05]),31);K.o['k'+s]=kn;K.o['z'+s]=v3a(kn,v3n(v3a(v3m(z0,z1,e),kn,-1)),31);if(e>.1)K.o.fu[s]={r:-1.5,g:0};return K.o};
V3.kabelunten=e=>{const K=stehen(K3(e),{v:4,w:9});K.beide((s,d)=>{const S=K.o['s'+s],a=K.mix(8,88)*V3_R,o=K.mix(26,4)*V3_R;K.arm(s,[S[0]+42*Math.sin(a)*Math.cos(o),S[1]-42*Math.cos(a),d*Math.max(4,V3_SW+42*Math.sin(o)-K.mix(0,9))],[-.4,-1,d*.8])});return K.o};
V3.slingdips=e=>{const K=K3(e),W=[2,66],ny=W[1]+K.mix(43.2,20);K.rumpf([W[0]-K.mix(1,9),ny-41,0],{v:K.mix(2,14),kopf:-4});K.beide((s,d)=>{K.arm(s,[W[0],W[1],d*17],[-1,.2,d*.15]);K.beinD(s,[.25,-1,0],[-.95,-.35,0]);K.fuss(s,-1.9,0)});K.o.gd=Math.PI/2;return K.o};
V3.bankdip=e=>{const K=K3(e),hx=-9,ny=40+K.mix(43.3,21);const v=K.mix(2,8);K.rumpf([hx+K.mix(8,12),ny-41*Math.cos(v*V3_R),0],{v:-v+6});K.beide((s,d)=>{K.arm(s,[hx,41.2,d*14.5],[-1,.25,d*.1]);K.bein(s,[56,3.5,d*8],[0,1,0]);K.fuss(s,.45,.1)});K.o.hf=1;return K.o};

// ---------- Rücken ----------
V3.khrudern=e=>{const K=K3(e);K.rumpf([-4,63,0],{up:[40,6,0],kopf:-6,tw:K.mix(-3,6)});K.o.kl=[-5,34.6,-8.5];K.o.zl=[-35.8,33.4,-8.5];K.o.hl=[-4,63,-6.9];{const D=v3a(K.o.kl,K.o.hl,-1),l=Math.hypot(...D);K.o.kl=v3a(K.o.hl,D,31/l);K.o.zl=v3a(K.o.kl,[-1,-.02,0],31)}
  K.fuss('l',Math.PI,0);K.bein('r',[-8,2.4,17],[1,0,.4]);K.fuss('r');K.arm('l',[38,31.4,-10],[-.6,0,-.6]);const S=K.o.sr;K.arm('r',v3k(e,[[0,[S[0]+1,S[1]-43,15.5]],[1,[4,58,15.5]]]),[-1,.9,.15]);K.o.g='r';K.o.gd=Math.PI/2;K.o.hfl=1;return K.o};
V3.khrudernst=e=>{const K=K3(e),a=38*V3_R;K.rumpf([-14,48,0],{up:[Math.cos(a),Math.sin(a),0],kopf:-10});K.beide((s,d)=>{K.bein(s,[-40,zehHoehe(.7),d*11],[1,-.5,d*.2]);K.fuss(s,-.7);const S=K.o['s'+s];K.arm(s,[S[0]+K.mix(0,-24),S[1]-K.mix(43,21),d*K.mix(14,19)],[-1,.8,d*.5])});K.o.gd=Math.PI/2;K.o.scapRet=e;return K.o};
V3.pendlay=e=>{const K=hocke(K3(e),.62,{v:122,w:9,th:78,si:22});const y0=K.o.nk[1]-43.3;K.rumpf(K.o.pel,{v:80,kopf:-16});K.beide((s,d)=>{const S=K.o['s'+s];K.arm(s,[K.mix(S[0]-3,S[0]-9),K.mix(Math.max(14.5,S[1]-42),S[1]-10),d*18],[-1,.8,d*.7])});K.o.scapRet=e;return K.o};
V3.rstrecker=e=>{const K=K3(e),l=[-.72,-.69,0];K.rumpf([0,59,0],{up:v3k(e,[[0,[.62,-.78,0]],[1,[.72,.69,0]]]),kopf:-4});K.beide((s,d)=>{K.beinD(s,l,l);K.o.fu[s]={r:-.76,g:.1}});K.brust();return K.o};
V3.rueckenmasch=e=>{const K=K3(e);sitz(K,{v:K.mix(42,-14),y:42,fx:32});K.brust();return K.o};
V3.ballstrecker=e=>{const K=K3(e);K.rumpf([0,37,0],{up:[Math.cos(K.mix(-28,24)*V3_R),Math.sin(K.mix(-28,24)*V3_R),0]});K.beide((s,d)=>{K.bein(s,[-54,9.3,d*13],[0,-1,0]);K.fuss(s,-1.3,0)});K.schlaefe();return K.o};
V3.ballheben=e=>{const K=K3(e);K.rumpf([-2,37,0],{up:[Math.cos(.2),Math.sin(.2),0],kopf:-6});K.beide((s,d)=>{K.bein(s,[-56,9.3,d*13],[0,-1,0]);K.fuss(s,-1.3,0);const S=K.o['s'+s];
  const a=K.mix(0,1);K.armD(s,[.1*a,-Math.cos(1.45*a),d*Math.sin(1.45*a)+.0001],[.3+.75*a,-1+1.05*a,d*.15])});K.o.scapRet=e;return K.o};
const bauch=(K,a,h=8)=>K.rumpf([0,h,0],{up:[1,a,0],kopf:-10});
const bauchbein=(K,s,h)=>{const d=sr(s),H=K.o['h'+s],D=v3n([-1,h,d*.06]);K.beinD(s,D,D);K.fuss(s,Math.PI-h,0)};
// Kobra: Becken und Beine bleiben liegen, die Fußrücken zeigen zum Boden, die Hände stehen neben den Schultern fest
V3.kobra=e=>{const K=K3(e),a=K.mix(4,33)*V3_R;K.rumpf([-8,8.2,0],{up:[Math.cos(a),Math.sin(a),0],rund:-K.mix(.05,.75),kopf:-K.mix(4,16)});K.beide((s,d)=>{K.o['k'+s]=v3a(K.o['h'+s],v3n([-1,-.09,d*.03]),31);K.o['z'+s]=v3a(K.o['k'+s],v3n([-1,-.05,d*.02]),31);K.o.fu[s]={t:[-1,-.12,0]};K.arm(s,[27,2.6,d*15.5],[-1,.5,d*.25])});K.o.hf=1;K.o.scapRet=.4*e;return K.o};
// Face Pull: Ellbogen auf Schulterhöhe, die Seilenden kommen neben das Gesicht, nicht dahinter
V3.facepull=e=>{const K=stehen(K3(e),{v:-3});K.beide((s,d)=>{const S=K.o['s'+s];K.arm(s,[S[0]+K.mix(42.6,13.5),S[1]+K.mix(4,11),d*K.mix(6,17.5)],[-.25*e,-.12-.25*(1-e),d])});K.o.scapRet=e;return K.o};
V3.supermandiag=(e,rep)=>{const K=bauch(K3(e),.03+.1*e),s=seite(rep);K.beide((k,d)=>{const h=k===s;K.armD(k,[1,h?K.mix(-.1,.28):-.12-.1*e,d*.12],[1,h?K.mix(-.02,.3):-.12*e-.03,-d*.05]);bauchbein(K,k,h?-.04:K.mix(-.04,.3))});return K.o};
V3.schwimmer=e=>{const K=bauch(K3(e),.17);K.beide((k,d)=>{const t=k==='r'?e:1-e;K.armD(k,[1,.02+.32*t,d*.2],[1,.02+.32*t,-d*.02]);bauchbein(K,k,k==='r'?.26-.2*e:.06+.2*e)});return K.o};
V3.bauchlagearme=(e,rep)=>{const K=bauch(K3(e),.08);const f=[38,88,130][rep%3]*V3_R;K.beide((k,d)=>{const y=K.mix(-.1,.28);if(rep%3===2)K.armD(k,[-.45,y,d],[.75,y+.05,d*.7]);else{const D=[Math.cos(f),y,d*Math.sin(f)];K.armD(k,D,D)}bauchbein(K,k,-.04)});K.o.scapRet=e;return K.o};
const haenge=(e,q)=>{const K=K3(e),a=K.mix(q.a0,q.a1)*V3_R,up=[-Math.cos(a),Math.sin(a),0],F=[q.fx,3.4];K.rumpf([F[0]+61.8*up[0],F[1]+61.8*up[1],0],{up,kopf:q.kopf||4});
  K.beide((s,d)=>{K.bein(s,[F[0],F[1],d*8],[1,.3,0]);K.fuss(s,(90-q.a0)*V3_R*.75,.1)});return K};
const SA=[26,186],zumSeil=(K,s,d,t,ziel,pol)=>K.arm(s,schlinge(K,s,[SA[0],SA[1],d*7],t,ziel),pol);
V3.ruderschlinge=e=>{const K=haenge(e,{fx:46,a0:36,a1:52});K.beide((s,d)=>{const S=K.o['s'+s];zumSeil(K,s,d,e,v3a(v3a(S,K.f,14),K.up,-9),v3a(v3a([0,0,d*.5],K.f,-1),K.up,-.6))});K.o.gd=Math.PI/2;K.o.scapRet=e;return K.o};
V3.bandrudern=(e,rep,ph,G)=>{const gk=(G&&G.gk)||'eng',K=hocke(K3(e),.24,{w:12,v:14}),b=gk==='breit',u=gk==='unter';K.beide((s,d)=>{const S=K.o['s'+s],z=b?26:u?14:11,y=b?-19:u?-29:-25;K.arm(s,[S[0]+(Math.sqrt(43.2*43.2-(z-V3_SW)**2-y*y))*(1-e)+(b?13:7)*e,S[1]+y,d*z],b?[-.3,.1,d*1.6]:[-1,-.4,d*.35])});K.o.scapRet=e;return K.o};
// Rücken nach unten unter einer tiefen Stange, die Brust geht zur Stange
V3.australian=e=>{const K=haenge(e,{fx:62,a0:14.5,a1:31.5});K.beide((s,d)=>K.arm(s,[-31,72.5,d*17],v3a(v3a([0,0,d*.8],K.f,-1),K.up,-.5)));K.o.scapRet=e;return K.o};
V3.slingfacepull=e=>{const K=haenge(e,{fx:46,a0:44,a1:60});K.beide((s,d)=>{const S=K.o['s'+s];zumSeil(K,s,d,e,v3a(v3a(v3a(S,K.f,13),K.up,11),[0,0,d],2),[0,.1,d])});K.o.scapRet=e;return K.o};
V3.slingcurlarm=e=>{const K=haenge(e,{fx:46,a0:42,a1:58});K.beide((s,d)=>{const S=K.o['s'+s],u=v3n([SA[0]-S[0],SA[1]-S[1],0]);const w=K.mix(2,128)*V3_R,E=v3a(S,v3n(v3m(u,K.f,.35*e)),23),f=v3a(u.map(x=>x*Math.cos(w)),v3x(u,[0,0,1]).map(x=>-x),Math.sin(w));K.o['e'+s]=E;K.o['w'+s]=v3a(E,v3n(f),21)});K.o.wristRollL=K.o.wristRollR=Math.PI;return K.o};
V3.slingtrizeps=e=>{const K=K3(e),a=K.mix(47,62)*V3_R,up=[Math.cos(a),Math.sin(a),0],F=[-46,zehHoehe(.6)];K.rumpf([F[0]+61.8*up[0],F[1]+61.8*up[1],0],{up});K.beide((s,d)=>{K.bein(s,[F[0],F[1],d*8],[1,0,0]);K.fuss(s,-.6,.05);
  const S=K.o['s'+s],E=v3a(S,v3n(v3a(v3a([0,0,d*.05],K.f,1),K.up,K.mix(.42,.05))),23);K.o['e'+s]=E;K.o['w'+s]=v3a(E,v3n(v3a(v3a([0,0,-d*.1],K.f,K.mix(-.15,1)),K.up,K.mix(1,.05))),21)});return K.o};
V3.schulterblattzug=e=>{const K=K3(e),y=150;K.rumpf([K.mix(0,-2),K.mix(70,74.5),0],{v:K.mix(0,-5),kopf:K.mix(0,-8)});K.beide((s,d)=>{const S=K.o['s'+s]=[K.mix(0,-3.6),K.mix(116.5,114.5),d*V3_SW];K.arm(s,[0,y+8,d*16],[-1,0,d*.4]);K.o['w'+s][1]=K.o['w'+s][1];K.beinD(s,[.12,-1,0],[-.5,-.86,0]);K.fuss(s,-1.2,0)});K.o.scapRet=e;return K.o};
V3.aufrechtrudern=e=>{const K=stehen(K3(e),{});K.beide((s,d)=>{K.arm(s,[K.mix(9,10.5),K.mix(62.5,91),d*11],[.1,.7*e,d])});return K.o};

// Rudergerät: Beine, Oberkörper und Arme laufen nacheinander. gk zeigt auf Wunsch typische Fehler.
V3.rudergeraet=(e,rep,ph,G)=>{const m=(G&&G.gk)||'richtig',K=K3(e),zurueck=ph>=2;
  let B=v3k(e,[[0,0],[.6,1],[1,1]]),L=v3k(e,[[0,0],[.35,0],[.85,1],[1,1]]),A=v3k(e,[[0,0],[.62,0],[1,1]]),v0=27,v1=-17,rund=.15;
  if(m==='arme'){A=v3k(e,[[0,0],[.4,1],[1,1]]);B=v3k(e,[[0,0],[.25,0],[.9,1],[1,1]]);L=v3k(e,[[0,0],[.1,0],[.6,1],[1,1]])}
  if(m==='sitz'){B=v3k(e,[[0,0],[.42,1],[1,1]]);L=v3k(e,[[0,0],[.4,-.5],[.85,1],[1,1]]);A=v3k(e,[[0,0],[.7,0],[1,1]]);rund=.9*(1-L)}
  if(m==='lehne'){v1=-48;L=v3k(e,[[0,0],[.3,0],[.95,1],[1,1]]);rund=.6*L}
  if(m==='knie'&&zurueck){B=v3k(e,[[0,0],[.35,0],[1,1]]);A=v3k(e,[[0,0],[.3,1],[1,1]]);L=v3k(e,[[0,0],[.5,1],[1,1]])}
  K.rumpf([15.5-34.5*B,27,0],{v:v0+(v1-v0)*L,kopf:-(v0+(v1-v0)*L)*.45,rund});
  K.beide((s,d)=>{K.bein(s,[40,15,d*8],[.3,1,d*.12]);K.fuss(s,.78-.28*(1-B),.05);
    const S=K.o['s'+s],y=50,ueber=m==='knie'&&zurueck?11*Math.sin(Math.PI*Math.min(1,Math.max(0,(1-B)*1.1)))*A:0,g=[S[0]+Math.sqrt(43.3*43.3-(S[1]-y)**2-4),y,d*10],z=m==='lehne'?[K.o.nk[0]+15,K.o.nk[1]-6,d*10]:v3a(v3a(K.o.nk,K.f,14.5),K.up,-18).map((x,i)=>i===2?d*10:x);
    K.arm(s,v3a(v3m(g,z,A),[0,ueber,0]),[-.7,-.75,d*.5])});
  K.o.scapRet=A;return K.o};

// ---------- Schultern und Arme ----------
const kurzArm=(K,s)=>{const d=sr(s),S=K.o['s'+s];K.arm(s,[S[0]+2,S[1]-42.5,S[2]+d*3],[-1,0,d*.3])};
V3.khseit=e=>{const K=sitz(K3(e),{v:-2});K.beide((s,d)=>{const S=K.o['s'+s],a=K.mix(6,86)*V3_R;K.arm(s,[S[0]+4,S[1]-42*Math.cos(a),S[2]+d*42*Math.sin(a)],[-.6,.4,d*.2])});K.o.gd=Math.PI/2;return K.o};
V3.vorgebeugtheben=e=>{const K=hocke(K3(e),.34,{v:0,w:9});K.rumpf(v3a(K.o.pel,[-9,-1,0]),{v:72,kopf:-14});K.beide((s,d)=>{K.bein(s,[0,2.4,d*9],[1,0,0]);const S=K.o['s'+s],a=K.mix(4,84)*V3_R;K.arm(s,[S[0]+2,S[1]-41.5*Math.cos(a),S[2]+d*(41.5*Math.sin(a)-K.mix(6,0))],[-.4,.6,d*.3])});K.o.gd=Math.PI/2;K.o.scapRet=e;return K.o};
V3.khdrueckenein=V3.kbpress=e=>{const K=stehen(K3(e),{w:9});const S=K.o.sr;K.arm('r',v3k(e,[[0,[S[0]+7,S[1]+4,17]],[.5,[S[0]+5,S[1]+24,17]],[1,[S[0]+1,S[1]+43.5,13]]]),[.5,-1,.6]);K.arm('l',v3a(K.o.hl,[2,5,-6.5]),[-.5,0,-1]);K.o.g='r';return K.o};
V3.kbwindmill=e=>{const K=K3(e);K.rumpf([K.mix(0,-3),K.mix(60.6,58.5),K.mix(0,9)],{s:K.mix(0,-66),v:K.mix(0,10),tw:K.mix(0,-14)});K.beide((s,d)=>{K.bein(s,[0,2.4,d*17],[1,0,d*.4]);K.fuss(s,0,s==='l'?.5:.1)});
  const S=K.o.sr;K.arm('r',[S[0],S[1]+43.6,S[2]+1],[0,0,1]);const L=K.o.sl;K.arm('l',[L[0]+K.mix(2,7),L[1]-43,L[2]-K.mix(3,-1)],[-1,0,-.4]);K.o.headTurn=.6*e;K.o.g='r';return K.o};
V3.konzcurl=e=>{const K=K3(e);K.rumpf([-14,38,0],{v:38,kopf:-4});K.bein('r',[18,2.4,19],[1,1,.7]);K.bein('l',[18,2.4,-19],[1,1,-.7]);K.fuss('r',0,.35);K.fuss('l',0,.35);
  const E=[14.5,43,11];const S=K.o.sr;K.o.er=v3a(S,v3n(v3a(E,S,-1)),23);const w=K.mix(8,138)*V3_R;K.o.wr=v3a(K.o.er,[Math.sin(w)*.75,-Math.cos(w),-Math.sin(w)*.5],21/Math.hypot(Math.sin(w)*.9014,Math.cos(w)));K.arm('l',v3a(K.o.kl,[-4,5,3]),[-.6,.4,-1]);K.o.g='r';return K.o};
V3.scottcurl=e=>{const K=sitz(K3(e),{v:12,x:-14});K.beide((s,d)=>{const S=K.o['s'+s],E=v3a(S,v3n([.76,-.65,-d*.12]),23),w=(s==='r'?K.mix(42,150):52)*V3_R;K.o['e'+s]=E;K.o['w'+s]=v3a(E,v3n([Math.sin(w),-Math.cos(w),-d*.08]),21)});K.o.g='r';K.o.wristRollR=Math.PI;return K.o};
V3.trizepsmasch=e=>{const K=sitz(K3(e),{v:-2,x:-12});K.beide((s,d)=>{const S=K.o['s'+s];K.arm(s,[S[0]+K.mix(14,9),S[1]-K.mix(16,41),d*15.5],[-1,.1,d*.1])});K.o.gd=Math.PI/2;K.o.scapRet=.4;return K.o};

// ---------- Kniebeugen und Heben ----------
V3.goblet=e=>{const K=hocke(K3(e),e,{w:11,v:20,th:104,si:32,kn:.55,zeh:.35});K.beide((s,d)=>K.arm(s,v3a(v3a(K.o.nk,K.f,14),K.up,-12).map((x,i)=>i===2?d*4.2:x),[0,-1,d*.25]));K.o.g=v3a(v3a(K.o.nk,K.f,14),K.up,-12);K.o.gd='h';return K.o};
V3.sandbagkniebeuge=e=>{const K=hocke(K3(e),e,{w:11,v:20,th:100,si:32,kn:.5});umarmt(K);return K.o};
const umarmt=K=>{K.beide((s,d)=>K.arm(s,v3a(v3a(v3a(K.o.nk,K.f,20),K.up,-20),[0,0,1],-d*4),v3a([0,0,d*1.4],K.up,-.5)));K.o.sack=v3a(v3a(K.o.nk,K.f,14.5),K.up,-14)};
const gehen=(K,J,v)=>{K.rumpf([J.pel[0],J.pel[1]+1,0],{v});K.beide((s,d)=>{const z=J['z'+s],a=z[0]<J.pel[0]?Math.min(.7,(J.pel[0]-z[0])*.03):0;K.bein(s,[z[0],Math.max(zehHoehe(a),z[1]),d*7.5],[1,.1,0]);K.fuss(s,-a,.05)})};
V3.sandbagtrag=(e,rep,ph)=>{const J=j3(PAT.walk,e,null,'',rep,ph),K=K3(e);Object.assign(K.o,J);gehen(K,J,-3);umarmt(K);return K.o};
V3.frontknie=e=>{const K=hocke(K3(e),e,{w:10,v:18,th:102,si:34,kn:.45});const B=v3a(v3a(K.o.nk,K.f,7.5),K.up,1.5);K.beide((s,d)=>{K.arm(s,[B[0]+.5,B[1],d*17],v3a([0,0,d*.35],v3n([1,-.12,0]),1))});K.o.g=B;return K.o};
V3.zercher=e=>{const K=hocke(K3(e),e,{w:11,v:22,th:98,si:32,kn:.5});K.beide((s,d)=>{K.armD(s,v3a(v3a([0,0,0],K.f,.62),K.up,-.78),v3a(v3a([0,0,-d*.35],K.f,.35),K.up,.9))});K.o.g=v3a(v3m(K.o.el,K.o.er,.5),v3a(K.f,K.up,.5),2.6);K.o.hand='relax';return K.o};
V3.lhoverhead=e=>{const K=hocke(K3(e),e,{w:11,v:24,th:98,si:34,kn:.5});K.beide((s,d)=>K.arm(s,[K.o.nk[0]-K.mix(0,3),K.o.nk[1]+37,d*32],[-1,0,d]));return K.o};
V3.khknie=e=>{const K=hocke(K3(e),e,{w:9,v:34});K.beide((s,d)=>K.arm(s,v3a(K.o['s'+s],[1-6*e,-43.4,d*K.mix(2.6,8.5)]),[-1,0,d*.3]));K.o.gd=Math.PI/2;return K.o};
const stangeRuecken=K=>{const B=v3a(v3a(K.o.nk,K.f,-6),K.up,0);K.beide((s,d)=>K.arm(s,[B[0],B[1],d*21],v3a([0,0,d*.4],K.up,-1)));K.o.g=B;return K};
V3.multipresse=e=>{const K=stangeRuecken(hocke(K3(e),e,{w:10,v:20,si:14,x:6,th:92}));return K.o};
V3.lhlunge=(e,rep)=>stangeRuecken(ausfall(K3(e),e,{v:3})).o;
V3.goodmorning=e=>{const K=K3(e);hueftbeuge(K,e,68);return stangeRuecken(K).o};
V3.sandbaggm=e=>{const K=K3(e);hueftbeuge(K,e,62);umarmt(K);return K.o};
function hueftbeuge(K,t,v){K.rumpf([-15*t,64-3.5*t,0],{v:v*t,kopf:-10*t});K.beide((s,d)=>{K.bein(s,[0,2.4,d*9],[1,0,0]);K.fuss(s)})}
function heben(K,t,q){const S1=[7.5,56.5],v=q.v,pel=[S1[0]-41*Math.sin(v*V3_R),S1[1]+(q.g||0)-41*Math.cos(v*V3_R)],hy=2.4+Math.sqrt(61.7**2-(q.w-V3_HW)**2);
  // erst Knie und Hüfte gemeinsam, die Stange bleibt nah am Körper
  K.rumpf([v3k(t,[[0,0],[.55,-15],[1,pel[0]]]),v3k(t,[[0,hy],[.55,(hy+pel[1])/2+5],[1,pel[1]]]),0],{v:v3k(t,[[0,0],[.55,v*.8],[1,v]]),kopf:-14*t});
  K.beide((s,d)=>{K.bein(s,[0,2.4,d*q.w],[1,.1,d*q.kn]);K.fuss(s,0,q.zeh);const S=K.o['s'+s];K.arm(s,[v3k(t,[[0,11],[.55,14],[1,9]]),S[1]-43.2,d*q.gz],[-1,0,d*.4])});K.o.stZ=q.w;return K}
V3.kreuz=e=>heben(K3(e),e,{v:56,w:8.5,gz:16,kn:.12,zeh:.15}).o;
V3.sumo=e=>heben(K3(e),e,{v:42,w:25,gz:8,kn:1.3,zeh:.65}).o;
V3.hacksquat=e=>{const K=K3(e),a=24*V3_R,t=e,up=[-Math.sin(a),Math.cos(a),0],F=[27,9],h=K.mix(61.3,30);const P0=[F[0]-61.3*Math.sin(a)-2,F[1]+61.3*Math.cos(a)],pel=[P0[0]+(61.3-h)*Math.sin(a)*1,P0[1]-(61.3-h)*Math.cos(a),0];
  K.rumpf(pel,{up,kopf:8});K.beide((s,d)=>{K.bein(s,[F[0],F[1],d*10],[1,.3,d*.2]);K.fuss(s,.18,.2);K.arm(s,v3a(v3a(K.o['s'+s],K.f,9),K.up,3),v3a([0,0,d*.3],K.f,1))});return K.o};
const anWand=(e,q)=>{const K=K3(e),fx=q.fx,y=K.mix(q.o,34);K.rumpf([0,y,0],{});K.beide((s,d)=>{K.bein(s,[fx,2.4,d*9.5],[1,.3,0]);K.fuss(s,0,.12)});return K};
V3.wandsitz=e=>{const K=anWand(e,{fx:30,o:55});K.beide((s,d)=>K.arm(s,[K.mix(2,13),K.o.pel[1]+K.mix(0,5),d*K.mix(15,10)],[-.6,-.2,d]));return K.o};
V3.ballkniebeuge=e=>{const K=anWand(e,{fx:29,o:56});K.beide((s,d)=>K.arm(s,[K.o.nk[0]+K.mix(12,38),K.o.nk[1]-K.mix(40,5),d*11],[0,-1,d*.3]));return K.o};
V3.sumosq=e=>{const K=hocke(K3(e),e,{w:23,v:14,th:86,si:12,kn:1.5,zeh:.7});K.beide((s,d)=>K.arm(s,v3a(v3a(v3a(K.o.nk,K.f,18),K.up,-8),[0,0,d*3]),[0,-1,d]));return K.o};
V3.slingkniebeuge=e=>{const K=hocke(K3(e),e,{w:10,v:12,th:98,si:14});K.beide((s,d)=>K.arm(s,[44,92-K.mix(0,18),d*9],[-.2,-1,d*.6]));return K.o};
const tief=(K,t)=>hocke(K,t,{w:13,v:36,th:119,si:36,kn:.6,zeh:.45});
V3.tiefehocke=e=>{const K=tief(K3(e),1);K.beide((s,d)=>K.arm(s,v3a(v3a(v3a(K.o.nk,K.f,17),K.up,-14),[0,0,d*2]),[0,-1,d]));return K.o};
V3.hockwechsel=e=>{const K=tief(K3(e),e);K.beide((s,d)=>{const S=K.o['s'+s];K.arm(s,v3k(e,[[0,[S[0]+1,S[1]+43.5,S[2]+d*2]],[.5,[S[0]+36,S[1]+14,S[2]]],[1,[S[0]+15,S[1]-12,d*3]]]),[.2,-.6,d])});return K.o};
V3.minibandsq=e=>{const K=hocke(K3(e),e,{w:12,kn:.7,zeh:.3});K.beide((s,d)=>K.arm(s,v3a(K.o['s'+s],[K.mix(10,38),K.mix(-41,-8),-d*2]),[0,-1,d*.3]));return K.o};
const bulg=e=>ausfall(K3(e),e,{vx:18,px:-3,oben:60,unten:36,hx:-45,hy:43,ha:0,hf:{r:Math.PI+.25,g:0},hp:[.2,-1,0],v:10});
V3.bulgar=e=>hantelnHaengen(bulg(e)).o;
V3.slingausfall=e=>{const K=bulg(e);K.o.fu.l={r:-1.75,g:0};K.beide((s,d)=>K.arm(s,v3a(v3a(K.o.nk,K.f,16),[0,-14,d*2.5]),[0,-1,d]));return K.o};
V3.curtsy=(e,rep)=>{const K=K3(e),s=seite(rep),h=andere(s),d=sr(s),a=K.mix(0,1);K.rumpf([K.mix(0,-3),K.mix(63.5,38),d*K.mix(0,4)],{v:K.mix(0,14)});K.bein(s,[K.mix(0,8),2.4,d*8],[1,.2,0]);
  const z=v3k(e,[[0,[0,2.4,-d*8.4]],[.5,[-14,15,-d*2]],[1,[-30,9.3,d*23]]]);K.bein(h,z,[1,-1.3,-d*.2]);K.fuss(s);K.fuss(h,-1.0*a,0);K.beide((k,q)=>K.arm(k,v3a(v3a(K.o.nk,K.f,17),[0,-14,q*2.5]),[0,-1,q]));return K.o};
V3.jumplunge=(e,rep)=>{const K=K3(e),h=Math.sin(Math.PI*e),t=(e<.5?(1-2*e):(2*e-1));const x=26-52*v3w(e);K.rumpf([-4+h*3,36+h*34,0],{v:8-4*h});
  const f=(s,x)=>{const vor=x>-5;K.bein(s,[x>0?x:x*1.42,2.4+h*20+(x<0?6.5*Math.min(1,-x/15):0),sr(s)*8],x>0?[1,.4,0]:[.55+h,-1+h,0]);K.fuss(s,x<0?-1.0*Math.min(1,-x/26):-.5*h,0)};f('r',x);f('l',-x);
  K.beide((s,d)=>{const S=K.o['s'+s],a=(s==='r'?-x:x)*.03;K.armD(s,[a,-1,d*.15],[1,a>0?.7:-.1,-d*.1])});return K.o};
V3.khstepseit=e=>{const K=K3(e),y=v3k(e,[[0,55.5],[1,88.2]]),z=v3k(e,[[0,-2],[.45,9],[1,14]]);K.rumpf([0,y,z],{v:v3k(e,[[0,8],[.5,12],[1,0]])});K.bein('r',[0,27.4,20],[1,.2,.1]);K.fuss('r');K.bein('l',v3k(e,[[0,[0,2.4,-12]],[.35,[-1,7,-10]],[1,[0,27.4,8]]]),[1,.1,-.1]);K.fuss('l');return hantelnHaengen(K).o};

// ---------- Beinmaschinen ----------
const beineOffen=(K,w,y)=>K.beide((s,d)=>{const H=K.o['h'+s];K.o['k'+s]=v3a(H,[Math.cos(w),0,d*Math.sin(w)],31);K.o['z'+s]=v3a(K.o['k'+s],v3n([.12,-1,0]),31);K.fuss(s,0,w*.8)});
const spreizen=(e,a,b)=>{const K=K3(e);K.rumpf([-14,44,0],{v:-10});beineOffen(K,K.mix(a,b)*V3_R);K.beide((s,d)=>K.arm(s,[-21,41,d*17.5],[-1,0,d*.5]));K.o.gd=Math.PI/2;return K.o};
V3.abduktor=e=>spreizen(e,3,40);V3.adduktormasch=e=>spreizen(e,40,3);
V3.beinbeugerstehend=e=>{const K=K3(e);K.rumpf([-2,64,0],{v:14});K.bein('l',[0,2.4,-7],[1,0,0]);K.fuss('l');K.beinD('r',[.02,-1,0],[-Math.sin(K.mix(6,102)*V3_R),-Math.cos(K.mix(6,102)*V3_R),0]);K.fuss('r',-K.mix(6,102)*V3_R,0);K.beide((s,d)=>K.arm(s,[36,84,d*13],[-.3,-1,d*.4]));return K.o};
V3.kabeladd=e=>{const K=K3(e);K.rumpf([0,64,0],{});K.bein('l',[0,2.4,-7],[1,0,0]);K.fuss('l');const a=K.mix(26,-13)*V3_R,D=[K.mix(.16,.3),-Math.cos(a),Math.sin(a)];K.beinD('r',D,D);K.fuss('r',.12,0);K.arm('l',v3a(K.o.hl,[2,5,-6.5]),[-.5,0,-1]);K.arm('r',[20,84,24],[-.4,-1,.5]);return K.o};
const waden=(e,q={})=>{const K=K3(e),h=q.h==null?9:q.h,a=K.mix(q.a0==null?-.36:q.a0,.72),y=h+2.4*Math.cos(a)+9*Math.sin(a),x=-9*Math.cos(a)+9;K.rumpf([x*.7,y+61.6,0],{v:q.v||0});const ein=q.ein;
  K.beide((s,d)=>{if(ein&&s==='l'){K.bein('l',[-20,y+16,-7.5],[1,.2,0]);K.fuss('l',-.9,0)}else{K.bein(s,[x,y,d*(q.w||8)],[1,0,0]);K.fuss(s,-a,.08)}});return K};
V3.waden=e=>waden(e).huefte().o;
V3.khwade=e=>hantelnHaengen(waden(e)).o;
V3.wadenstehend=e=>{const K=waden(e);K.beide((s,d)=>{const S=K.o['s'+s];K.arm(s,[S[0]+15,S[1]+1,d*16],[.5,-1,d*.5])});return K.o};
V3.wadenein=e=>{const K=waden(e,{ein:1});K.arm('r',[32,96,14],[-.2,-1,.5]);K.arm('l',v3a(K.o.hl,[2,5,-6.5]),[-.5,0,-1]);K.o.hfr=1;K.o.hdr=0;return K.o};
V3.sitzwaden=e=>{const K=K3(e),h=7,a=K.mix(-.3,.62),y=h+2.4*Math.cos(a)+9*Math.sin(a),x=19-9*Math.cos(a)+9;K.rumpf([-11,40,0],{});K.beide((s,d)=>{K.bein(s,[x,y,d*8.5],[1,1,0]);K.fuss(s,-a,.05);K.arm(s,v3a(K.o['k'+s],[2,13,d*2]),[-.6,-1,d*.8])});K.o.gd=Math.PI/2;return K.o};
V3.wadenhuepf=e=>{const K=K3(e),h=5*Math.sin(Math.PI*Math.min(1,e*.5))*1,a=K.mix(.42,.8),y=zehHoehe(a)+h;K.rumpf([0,y+K.mix(60.6,61.6),0],{});K.beide((s,d)=>{K.bein(s,[0,y,d*7.5],[1,0,0]);K.fuss(s,-a,.05);K.armD(s,[-.25,-1,d*.15],[1,-.15,d*.1])});return K.o};
V3.wadenpresse=(e,rep,ph)=>{const J=j3(PAT.lpress,.93,{gw:24,sw:14},'presse',0,0),t=(e-.3)*4.2,r=J.railAng;['l','r'].forEach(s=>{const H=J['h'+s],D=v3n(v3a(J['z'+s],H,-1));J['z'+s]=v3a(J['z'+s],D,t*.7);J['k'+s]=solveIK2(H,J['z'+s],31,31,[H[0]+4,H[1]+68,J['z'+s][2]])});J.kipp=-.42*(e-.3)*1.3;J.schlitten=t*.9;return J};

// ---------- Hüfte ----------
V3.hipthrust=e=>{const K=K3(e),S=[-40,42.5],w=K.mix(-36,1);K.rumpf([S[0]+41*Math.cos(w*V3_R),S[1]+41*Math.sin(w*V3_R),0],{up:[-Math.cos(w*V3_R),-Math.sin(w*V3_R),0],kopf:K.mix(8,22)});K.beide((s,d)=>{K.bein(s,[32,2.4,d*10],[0,1,d*.15]);K.fuss(s)});
  const g=v3a(v3a(K.o.pel,K.f,9.5),K.up,-2);K.beide((s,d)=>K.arm(s,[g[0],g[1],d*20],v3a([0,-.4,d],K.up,.2)));K.o.g=g;return K.o};
const hebenHantel=(e,q)=>{const K=bruecke(K3(e),e);fussFlach(K,25);const g=v3a(v3a(K.o.pel,K.f,9.8),K.up,-1);K.beide((s,d)=>K.arm(s,[g[0]-(q?0:3),g[1]+1,d*(q?21:9)],[0,-.5,d]));K.o.g=g;return K.o};
V3.khhueft=e=>hebenHantel(e,0);V3.lhhipbridge=e=>hebenHantel(e,1);
V3.glutemarsch=(e,rep)=>{const K=bruecke(K3(e),1),s=seite(rep);fussFlach(K,25);const H=K.o['h'+s],z0=[25,2.4,sr(s)*9],z1=[H[0]+17,H[1]+27,sr(s)*8];K.bein(s,v3m(z0,z1,e),[-.4,1,0]);K.fuss(s,.4*e,0);flachArme(K);return K.o};
V3.frogpump=e=>{const K=bruecke(K3(e),e,{w:22});K.beide((s,d)=>{K.bein(s,[22,5,d*2.6],[.1,.35,d]);K.o.fu[s]={t:[.25,.95,d*.12]}});flachArme(K);return K.o};
V3.minibruecke=e=>{const K=bruecke(K3(e),e);K.beide((s,d)=>{K.bein(s,[25,2.4,d*11],[0,1,d*.35]);K.fuss(s)});flachArme(K);return K.o};
V3.ballbruecke=e=>{const K=bruecke(K3(e),e,{w:22});K.beide((s,d)=>{K.bein(s,[K.mix(59,55),38,d*6],[0,1,0]);K.fuss(s,Math.PI/2-.3,0)});flachArme(K);return K.o};
const beincurl=(e,h)=>{const K=bruecke(K3(e),1,{w:K3(e).mix(20,30)});K.beide((s,d)=>{K.bein(s,[K.mix(58,26),h,d*7],[0,1,0]);K.fuss(s,K.mix(1.3,.75),0)});flachArme(K);return K.o};
V3.ballbeincurl=e=>beincurl(e,38);V3.slingcurl=e=>beincurl(e,33);
V3.krebsgang=e=>{const K=K3(e);K.rumpf([0,31,0],{up:[-.9,.43,0],kopf:26});const N=K.o.nk;K.beide((s,d)=>{const t=(s==='r')?e:1-e,h=5*Math.sin(Math.PI*e)*(s==='r'?1:1);K.arm(s,[N[0]-6-8*(1-t)+4,2.4,d*15],[-1,0,d*.4]);const u=1-t;K.bein(s,[27+u*9,2.4,d*9],[.2,1,0]);K.fuss(s)});K.o.hf=1;K.o.hdr=Math.PI/2;return K.o};
V3.reverseplank=e=>{const K=K3(e),F=[66,4],N=[-34.5,K.mix(43,44.5)],t=e;const pel=v3k(e,[[0,[-14,9,0]],[1,[4.9,25.5,0]]]);K.rumpf(pel,{up:v3k(e,[[0,[-.42,.9,0]],[1,[-.9,.44,0]]]),kopf:K.mix(4,8)});K.beide((s,d)=>{K.bein(s,[48+6*e,4.4,d*7],[0,1,0]);K.fuss(s,K.mix(1.2,.35),.1);K.arm(s,[-38,2.4,d*15],[-1,0,d*.4])});K.o.hf=1;K.o.hdr=Math.PI/2;return K.o};
V3.donkey=(e,rep)=>{const K=vierfuss(K3(e)),s=seite(rep),a=K.mix(2,100)*V3_R,D=[-Math.sin(a),-Math.cos(a),0];const w=a+K.mix(88,82)*V3_R;K.beinD(s,D,[-Math.sin(w),-Math.cos(w),0]);K.fuss(s,Math.PI-e*.12,0);return K.o};
V3.fire=(e,rep)=>{const K=vierfuss(K3(e)),s=seite(rep),d=sr(s),a=K.mix(3,78)*V3_R;K.beinD(s,[.04,-Math.cos(a),d*Math.sin(a)],[-1,.0+.1*e,d*.02]);K.fuss(s,Math.PI,0);return K.o};
const seiteLiegen=(K)=>{K.rumpf([0,14,0],{up:[-1,.12,0],side:[-.12,-1,0]});K.arm('r',[-62,5,9],[-.2,-.1,1]);K.arm('l',[-22,2.6,17],[-.5,.6,1]);return K};
V3.clamshell=e=>{const K=seiteLiegen(K3(e));K.beinD('r',[.62,-.09,.78],[.74,-.06,-.67]);const a=K.mix(0,52)*V3_R;K.bein('l',v3a(K.o.zr,[0,5,0]),[.4,Math.sin(a)*1.5+.01,Math.cos(a)]);K.o.fu.r=K.o.fu.l={t:[.6,0,.8]};return K.o};
// Seitlage links, der rechte Arm liegt oben. Nur der Unterarm dreht nach oben.
V3.aussenrotkh=e=>{const K=K3(e);K.rumpf([0,14,0],{up:[1,.12,0],side:[-.12,1,0]});K.arm('l',[62,5,9],[.2,-.1,1]);const a=K.mix(-38,62)*V3_R;K.armD('r',[-1,-.05,.12],[0,Math.sin(a),Math.cos(a)]);
  K.beinD('l',[-.62,-.09,.78],[-.74,-.06,-.67]);K.bein('r',v3a(K.o.zl,[0,5,0]),[-.4,.01,1]);K.o.fu.r=K.o.fu.l={t:[-.6,0,.8]};K.o.gd=0;return K.o};
// Handgelenk: Der Unterarm liegt auf dem Oberschenkel, nur die Hand bewegt sich (wf = Beugung in Grad, gw = Ort des Gewichts)
const handgelenk=(e,a,b,eine)=>{const K=sitz(K3(e),{v:54,kopf:-22}),w=K.mix(a,b);K.o.gw={};K.beide((s,d)=>{K.arm(s,[29.5,42.5,d*9.5],[-.6,-.5,d*.12]);const W=K.o['w'+s],D=v3n(v3a(W,K.o['e'+s],-1)),r=w*V3_R,P=v3a(W,D,-5);
  K.o.gw[s]=v3a(P,[D[0]*Math.cos(r)-D[1]*Math.sin(r),D[0]*Math.sin(r)+D[1]*Math.cos(r),D[2]],7)});K.o.wf=w;K.o.g=v3m(K.o.gw.l,K.o.gw.r,.5);if(eine){K.o.g=K.o.gw.r;K.arm('l',[23,47,-9],[-.6,-.5,-.12]);K.o.gw.l=null}K.o.gd=0;return K.o};
V3.handcurl=e=>handgelenk(e,-42,38);V3.handgelenkbeug=e=>handgelenk(e,-42,38,1);V3.fingerextens=e=>handgelenk(e,-42,34,1);
V3.schulterpresse=e=>{const K=sitz(K3(e),{v:-6,kopf:4});K.beide((s,d)=>{const S=K.o['s'+s];K.arm(s,[S[0]+K.mix(7,3),S[1]+K.mix(3,42.5),d*K.mix(21,16)],[.35,-1,d*.8])});return K.o};
// Türkischer Aufstand: gezeigt wird der erste Teil bis zum Sitz auf der Hand
V3.tga=e=>{const K=K3(e),a=K.mix(2,62)*V3_R;K.rumpf([0,8.4,0],{up:[-Math.cos(a),Math.sin(a),0],tw:-K.mix(4,16),kopf:K.mix(4,-6)});const S=K.o.sr;K.arm('r',[S[0]+1,S[1]+43.6,S[2]+1],[-1,0,.4]);
  K.arm('l',v3k(e,[[0,[-34,3,-44]],[.5,[-40,2.6,-34]],[1,[-34,2.6,-24]]]),[-.4,.2,-1]);K.bein('r',[33,2.4,13],[0,1,.1]);K.fuss('r',0,.1);K.bein('l',[58,4.6,-20],[0,1,0]);K.o.fu.l={t:[.25,1,-.1]};return K.o};
V3.seitbeinheben=e=>{const K=seiteLiegen(K3(e));const a=K.mix(0,24)*V3_R;K.beide((s,d)=>{const w=s==='l'?a:0,D=[Math.cos(w),Math.sin(w)-(s==='r'?.06:0),0];K.beinD(s,D,D);K.o.fu[s]=zehVorn});return K.o};
const seitbeuge=(e,rep,q)=>{const K=K3(e),s=q.s||seite(rep),d=sr(s),h=andere(s),t=e;const zb=d*q.z1,zs=-d*q.z2,y=q.y0+(q.y1-q.y0)*t,z=d*(q.p0+(q.p1-q.p0)*t);K.rumpf([-13*t,y,z],{v:34*t});
  K.bein(s,[0,2.4+(q.hop?q.hop*Math.sin(Math.PI*t):0),q.gleit?d*(8+(q.z1-8)*t):zb],[1,.2,d*.5]);K.bein(h,[0,2.4,zs],[1,0,-d*.1]);K.fuss(s,0,.3);K.fuss(h,0,.1);K.beide((k,n)=>K.arm(k,v3a(v3a(K.o.nk,K.f,18),[0,-13,n*2.5]),[0,-1,n]));return K.o};
V3.seitausfall=(e,rep)=>seitbeuge(e,rep,{z1:44,z2:8,y0:64,y1:37,p0:0,p1:28,gleit:1,hop:9});
V3.kosaken=(e,rep)=>seitbeuge(e,rep,{z1:33,z2:33,y0:55.5,y1:31,p0:0,p1:20});
V3.skater=(e,rep)=>{const K=K3(e),h=Math.sin(Math.PI*e),z=K.mix(-24,24),q=v3w(e);K.rumpf([-9,49+h*13,z],{v:30-10*h,s:0});const L=1-q,R=q;
  K.bein('r',v3m([-26,14,-30],[0,2.4,26],q).map((x,i)=>i===1?x+h*9:x),[1,0,.1]);K.bein('l',v3m([0,2.4,-26],[-26,14,30],q).map((x,i)=>i===1?x+h*9:x),[1,0,-.1]);K.fuss('r',-1.0*L-.4*h*R,0);K.fuss('l',-1.0*R-.4*h*L,0);
  K.beide((s,d)=>{const vor=s==='r'?L:R;K.armD(s,[-.9+1.7*vor,-1,d*.3],[.5+.5*vor,-.5+.5*vor,-d*.3])});return K.o};
V3.seitschritt=(e,rep)=>{const K=K3(e),p=Math.max(0,Math.sin(Math.PI*e)),z=K.mix(-14,14);K.rumpf([-13,45+p*2.5,z],{v:30});K.bein('r',[0,2.4+4*Math.sin(Math.PI*Math.min(1,e*2)),v3k(e,[[0,-3],[.5,28],[1,28]])],[1,0,.25]);K.bein('l',[0,2.4+4*Math.sin(Math.PI*Math.max(0,e*2-1)),v3k(e,[[0,-28],[.5,-28],[1,3]])],[1,0,-.25]);K.fuss('r');K.fuss('l');K.beide((s,d)=>K.arm(s,v3a(K.o.nk,[17,-13,d*4]),[0,-1,d]));return K.o};
V3.bandwalk=(e,rep)=>{const K=K3(e);K.rumpf([-11,49,K.mix(-6,6)],{v:26});K.bein('l',[0,2.4,-13],[1,0,-.3]);K.bein('r',[0,2.4+5*Math.sin(Math.PI*e),K.mix(10,27)],[1,0,.3]);K.fuss('l');K.fuss('r');return K.huefte().o};

// ---------- Bauch und Rumpf ----------
const crunch=(e,q={})=>{const K=K3(e),a=K.mix(q.a0||3,q.a1||20);K.rumpf([0,8.2,0],{up:[-Math.cos(a*V3_R),Math.sin(a*V3_R),0],kopf:K.mix(4,22),rund:e*.9});return K};
V3.crunch=e=>{const K=crunch(e);fussFlach(K,27);return K.schlaefe().o};
V3.seitcrunch=(e,rep)=>{const K=K3(e),d=sr(seite(rep)),a=K.mix(3,24)*V3_R;K.rumpf([0,8.4,0],{up:[-Math.cos(a),Math.sin(a),d*.28*e],hs:[0,-d*.55,1],kopf:16*e,rund:.6*e});K.beide((s,q)=>{K.beinD(s,v3n([.72,.3+(q===d?-.28:.1),d*.75]),v3n([.5,-.24+(q===d?.2:.0),-d*.55]));K.o.fu[s]={t:[.7,.1,d*.6]}});K.schlaefe();return K.o};
V3.negcrunch=e=>{const K=K3(e),a=K.mix(16,76);K.rumpf([0,8.2,0],{up:[-Math.cos(a*V3_R),Math.sin(a*V3_R),0],kopf:16,rund:.7});fussFlach(K,29);K.beide((s,d)=>{const S=K.o['s'+s];K.arm(s,v3a(S,v3n([.95,K.mix(.18,-.15),-d*.05]),41),[0,-1,d*.3])});return K.o};
V3.schraegcrunch=e=>{const K=K3(e),n=18,a=K.mix(0,42);const up=w=>[-Math.cos(w*V3_R),Math.sin(w*V3_R),0];K.rumpf([10,45,0],{up:up(-n+a),kopf:14*e,rund:.8*e});K.beide((s,d)=>{K.beinD(s,[.88,.47,0],[.35,-.94,0]);K.fuss(s,-.3,.05)});return K.schlaefe().o};
V3.schraegbeinheben=e=>{const K=K3(e),n=24*V3_R;K.rumpf([4,31,0],{up:[-Math.cos(n),Math.sin(n),0]});K.beide((s,d)=>{const w=K.mix(-16,78)*V3_R,D=[Math.cos(w),Math.sin(w),0],g=w-.12;K.beinD(s,D,[Math.cos(g),Math.sin(g),0]);K.fuss(s,Math.PI/2+w-.35,0);K.arm(s,v3a(v3a(K.o.hd,K.up,7),[0,2,d*9]),v3a([0,0,d],K.f,.6))});return K.o};
V3.ballcrunch=e=>{const K=K3(e),a=K.mix(-14,26);K.rumpf([2,40,0],{up:[-Math.cos(a*V3_R),Math.sin(a*V3_R),0],kopf:14*e,rund:.8*e-.3});fussFlach(K,40,11);return K.schlaefe().o};
V3.butterflysit=e=>{const K=K3(e),a=K.mix(2,82);K.rumpf([0,8.2,0],{up:[-Math.cos(a*V3_R),Math.sin(a*V3_R),0],kopf:12*Math.sin(Math.PI*e)});K.beide((s,d)=>{K.bein(s,[32,5,d*2.6],[.1,.22,d]);K.o.fu[s]={t:[.35,.9,d*.15]};const S=K.o['s'+s];K.arm(s,v3k(e,[[0,[S[0]-41,S[1],d*9]],[.5,[S[0]+10,S[1]+38,d*12]],[1,[S[0]+30,14,d*8]]]),[0,.3,d])});return K.o};
V3.kabelcrunch=e=>{const K=K3(e);K.rumpf([K.mix(-3,-9),K.mix(35.4,33.5),0],{v:K.mix(16,82),kopf:K.mix(6,26),rund:e});K.beide((s,d)=>{K.bein(s,[-31+K.mix(0,0),4.4,d*8],[1,-.4,0]);const kn=[0,4.6,d*8];K.o['k'+s]=v3a(K.o['h'+s],v3n(v3a(kn,K.o['h'+s],-1)),31);K.o['z'+s]=v3a(K.o['k'+s],[-1,0,0],31);K.fuss(s,Math.PI,0);K.arm(s,v3a(v3a(v3a(K.o.hd,K.up,4),K.f,5),[0,0,d*7.5]),v3a([0,0,d*.8],K.f,1))});return K.o};
V3.bauchpresse=e=>{const K=sitz(K3(e),{x:-12,v:K3(e).mix(-4,44),kopf:K3(e).mix(0,18),rund:e*.9});K.beide((s,d)=>{const S=K.o['s'+s];K.arm(s,v3a(v3a(S,K.f,13),K.up,5),v3a([0,0,d*.3],v3a(K.f,K.up,-.4),1))});return K.o};
V3.russian=(e,rep)=>{const K=K3(e),t=K.mix(-1,1);K.rumpf([-8,8.2,0],{v:-34,tw:t*42,kopf:10});K.beide((s,d)=>{K.bein(s,[31,3.2,d*6.5],[0,1,0]);K.fuss(s,.15,.05)});const C=v3a(K.o.nk,v3a(K.f.map(x=>x*30),K.up,-19));K.beide((s,d)=>K.arm(s,v3a(C,K.sd,d*2.6),v3a(K.sd.map(x=>x*d),K.up,-.8)));K.o.headTurn=0;return K.o};
V3.holzfaeller=(e,rep)=>{const K=K3(e),t=K.mix(-1,1);hocke(K,K.mix(.42,.03),{w:13,v:26});K.rumpf(K.o.pel,{v:K.mix(30,0),tw:t*40});K.beide((s,d)=>K.bein(s,[0,2.4,d*13],[1,0,d*.2]));const C=v3k(e,[[0,[16,38,-31]],[.5,[41,84,0]],[1,[12,126,30]]]);K.beide((s,d)=>K.arm(s,v3a(C,[0,0,d*3]),[-.3,-1,d*.6]));K.o.headTurn=0;return K.o};
V3.pallof=e=>{const K=hocke(K3(e),.16,{w:12});K.beide((s,d)=>K.arm(s,[K.o.nk[0]+K.mix(12,41),K.o.nk[1]-11,d*2.6],[-.2,-.5,d]));return K.o};
V3.windshield=(e,rep)=>{const K=K3(e),a=K.mix(-52,52)*V3_R;K.rumpf([0,8.2,0],{up:[-1,0,0],hs:[0,-Math.sin(a)*.6,1]});K.beide((s,d)=>{const D=v3n([.06,Math.cos(a),Math.sin(a)]);K.beinD(s,D,D);K.o.fu[s]={t:[-1,.2,0]};K.arm(s,[-41,3,d*55],[0,-.2,d*.1])});K.o.hand='relax';return K.o};
V3.beinkreisen=(e,rep,ph)=>{const K=ruecken(K3(e)),w=(ph>=2?2-e:e)*Math.PI;const D=v3n([.12+.2*Math.cos(w),1,.2*Math.sin(w)]);K.beinD('r',D,D);K.fuss('r',Math.PI/2+1.2,0);K.beinD('l',[1,-.05,0],[1,-.05,0]);K.fuss('l',Math.PI/2-.25,0);flachArme(K);return K.o};
const seitpl=(e,q)=>{const K=K3(e),F=q.F||[62,6.5];seitlage(K,F,q.ny||36.5,{});const S=K.o.sr;K.o.er=v3a(S,v3n([.02,-1,.05]),23);K.o.wr=v3a(K.o.er,v3n([-.12,(q.hw||2.6)>K.o.er[1]?.0:-.02,1]),21);
  K.beide((s,d)=>{const H=K.o['h'+s],Z=[F[0],F[1]+(s==='l'?5.5:-1.6),0];K.bein(s,Z,[0,0,1]);K.o.fu[s]=zehVorn});K.arm('l',v3a(K.o.hl,[-4,5,4]),[-.4,1,.4]);return K};
V3.seitplank=e=>seitpl(e,{}).o;
V3.seitstuetzhub=(e,rep)=>{const K=seitpl(e,{}),a=K.mix(2,34)*V3_R,F=v3n(v3a(K.o.zl,K.o.hl,-1)),D=[F[0]*Math.cos(a)-F[1]*Math.sin(a),F[0]*Math.sin(a)+F[1]*Math.cos(a),0];K.beinD('l',D,D);return K.o};
V3.ballseitstuetz=e=>{const K=K3(e);seitlage(K,[64,7],58,{});K.beide((s,d)=>{K.bein(s,[64,s==='l'?12:5,s==='l'?-8:8],[0,0,1]);K.o.fu[s]=zehVorn});K.o.er=v3a(K.o.sr,v3n([-.55,-.62,.45]),23);K.o.wr=v3a(K.o.er,v3n([.75,-.25,.8]),21);K.arm('l',v3a(K.o.hl,[-4,5,4]),[-.4,1,.4]);return K.o};
V3.copenhagen=e=>{const K=K3(e);const F=[60,42],y=36.5;const t=K.mix(-13,0);const pel=[2,33.5+t+(0),0],nk=[-38.6,37.5,0];K.rumpf(pel,{up:v3a(nk,pel,-1),side:[-.1,-1,0]});K.o.er=v3a(K.o.sr,v3n([.02,-1,.05]),23);K.o.wr=v3a(K.o.er,[-.1,-.02,.99],21);
  K.bein('l',[F[0],F[1],0],[0,0,1]);K.bein('r',[55,K.mix(8,24),3],[0,0,1]);K.o.fu.l=K.o.fu.r=zehVorn;K.arm('l',v3a(K.o.hl,[-4,5,4]),[-.4,1,.4]);return K.o};
V3.stuetzhueft=(e,rep)=>{const K=K3(e),t=K.mix(-1,1),F=[-62,9.3];brett(K,F,26,{hs:[0,-t*.62,1]});const p=v3a(K.o.pel,[0,-4.5*Math.abs(t),t*7]);const n=K.o.nk;K.rumpf(p,{up:v3a(n,p,-1),hs:[0,-t*.62,1],kopf:-6});K.beide((s,d)=>{K.bein(s,[F[0],F[1],d*7],[0,-1,0])});unterarme(K,3);K.o.hf=1;return K.o};
V3.bodysaw=e=>{const K=K3(e),x=K.mix(5,-9);brett(K,[-62+x,8],26.5);const E=[41.3,3];K.beide((s,d)=>{const S=K.o['s'+s];K.arm(s,[60,3,d*8],[-1.4,-1,d*.1]);const dx=S[0]-E[0],y=S[1]-3,g=Math.hypot(dx,y);K.o['e'+s]=v3a(S,v3n([E[0]-S[0]+0,3-S[1],0]),23);const el=K.o['e'+s];K.o['w'+s]=v3a(el,v3n([1,(3-el[1])/21,-d*.15]),21)});K.o.hf=1;return K.o};
V3.ballplank=e=>{const K=K3(e),r=2.5;brett(K,[-58,9.3],57);K.beide((s,d)=>{const S=K.o['s'+s];K.o['e'+s]=v3a(S,v3n([.02+.1*Math.sin(Math.PI*2*e),-1,-d*.12]),23);K.o['w'+s]=v3a(K.o['e'+s],v3n([.92,.1,-d*.35]),21)});return K.o};
const hoherStuetz=(K,q={})=>{brett(K,q.F||[-58,9.3],44,q);const hx=K.o.nk[0]+2;K.beide((s,d)=>K.arm(s,[hx,2.2,d*14],[-1,0,d*.4]));K.o.hf=1;return K};
V3.plankjack=e=>{const K=K3(e),h=4*Math.sin(Math.PI*e);hoherStuetz(K,{F:[-57,9.3+h],w:K.mix(6,25)});return K.o};
V3.kneeup=(e,rep)=>{const K=hoherStuetz(K3(e)),s=seite(rep),h=andere(s),d=sr(s),n=K.o.nk,q=v3a(K.o.pel,[0,8*Math.min(1,e*1.6),0]);K.rumpf(v3a(n,v3n(v3a(q,n,-1)),41),{up:v3a(n,q,-1),kopf:-8});
  const w=K.mix(-1.36,1.05),b=v3k(e,[[0,0],[.42,1.75],[1,1.95]]);K.beinD(s,[Math.sin(w),-Math.cos(w),d*.04],[Math.sin(w-b),-Math.cos(w-b),0]);K.fuss(s,-1.3+.4*e,0);K.bein(h,[-58,9.3,-d*6.9],[0,1,0]);K.beide((k,g)=>K.arm(k,[n[0]+2,2.2,g*14],[-1,0,g*.4]));return K.o};
V3.slingknie=e=>{const K=K3(e),pel0=[K.mix(4,-2),K.mix(39,45),0];hoherStuetz(K,{F:[-57,35]});const n=K.o.nk;K.rumpf(v3a(n,v3n([-41,K.mix(-1.5,11),0]),41),{up:v3n([41,K.mix(1.5,-11),0]),kopf:-8});const hx=n[0]+1;K.beide((s,d)=>{K.bein(s,[K.mix(-57.5,-15),K.mix(35,31),d*7],[1,-1,0]);K.fuss(s,-1.7,0);K.arm(s,[hx,2.2,d*14],[-1,0,d*.4])});return K.o};
V3.ballpike=e=>{const K=K3(e);const n=[K.mix(43,49),K.mix(44.5,42),0],w=K.mix(1,58)*V3_R;K.rumpf(v3a(n,[-Math.cos(w),Math.sin(w),0],41),{up:[Math.cos(w),-Math.sin(w),0],kopf:K.mix(-8,6)});K.beide((s,d)=>{K.bein(s,[K.mix(-59,-12),K.mix(40,41),d*6.5],[1,-.4,0]);K.fuss(s,-1.75+.25*e,0);K.arm(s,[46,2.2,d*14],[-1,0,d*.4])});K.o.hf=1;return K.o};
V3.bear=(e,rep)=>{const K=K3(e),t=e;K.rumpf([0,37,0],{up:[40,8,0],kopf:-10});const N=K.o.nk;K.beide((s,d)=>{const q=s==='r'?t:1-t,b=s==='r'?1-t:t,l=Math.sin(Math.PI*t);K.arm(s,[N[0]-4+12*q,2.2+(s==='r'?4*l:0),d*13.5],[-1,0,d*.4]);K.bein(s,[-23+13*b,9.3+(s==='l'?3*l:0),d*8],[1,-.8,0]);K.fuss(s,-1.05,0)});K.o.hf=1;return K.o};
V3.sprawl=e=>{const K=K3(e);const pel=v3k(e,[[0,[0,63.8,0]],[.5,[-16,34,0]],[.75,[-8,34,0]],[1,[4,17,0]]]),up=v3k(e,[[0,[0,1,0]],[.5,[.88,.47,0]],[1,[.86,.5,0]]]),z=v3k(e,[[0,[0,2.4,0]],[.5,[-6,9,0]],[.75,[-46,24,0]],[1,[-57,9.3,0]]]);K.rumpf(pel,{up,kopf:-18*e});
  K.beide((s,d)=>{K.bein(s,v3a(z,[0,0,d*9]),[1,.1,d*.15]);K.fuss(s,v3k(e,[[0,0],[.5,-.7],[1,-1.35]]),0);const S=K.o['s'+s];K.arm(s,v3k(e,[[0,[3,63,d*16]],[.5,[34,3,d*15]],[1,[43,2.4,d*15]]]),[-1,0,d*.4])});K.o.hf=e>.45?1:0;K.o.hand='relax';return K.o};
V3.inchworm=e=>{const K=K3(e);const pel=v3k(e,[[0,[-8,61.5,0]],[.5,[-2,52,0]],[1,[4,32,0]]]),n=v3k(e,[[0,[17,29,0]],[.5,[35,35,0]],[1,[43,44,0]]]),x0=[-4,-22,-57];K.rumpf(pel,{up:v3a(n,pel,-1),kopf:K.mix(12,-8)});K.beide((s,d)=>{const f=v3k(e,[[0,0],[.5,.35],[1,1.3]]);K.bein(s,[-57+0+v3k(e,[[0,45],[.5,25],[1,0]]),zehHoehe(f),d*7.5],[1,0,0]);K.fuss(s,-f,0);K.arm(s,[v3k(e,[[0,20],[.5,40],[1,45]])+(s==='r'?1:-1)*3*Math.sin(Math.PI*2*e),2.4,d*13],[-.6,.2,d*.5])});K.o.hf=1;return K.o};
const rollen=(K,ball)=>{const e=K.e,kn=[-26,5];const pel=v3k(e,[[0,[ball?-20:-28,35.4,0]],[1,[ball?-2:0,ball?26:21,0]]]),h=Math.hypot(pel[0]-kn[0],pel[1]-kn[1]);const D=v3n([pel[0]-kn[0],pel[1]-kn[1],0]);const P=[kn[0]+31*D[0],kn[1]+31*D[1],0];return [P,kn]};
V3.bauchroller=e=>{const K=K3(e),[P,kn]=rollen(K,0);K.rumpf(P,{up:v3k(e,[[0,[.9,.42,0]],[1,[1,.02,0]]]),kopf:K.mix(6,-10),rund:K.mix(.6,.1)});const S=K.o.nk,y=9.4,dy=S[1]-y,r=43.4,x=S[0]+Math.sqrt(Math.max(0,r*r-dy*dy))*K.mix(.35,1);K.beide((s,d)=>{K.o['k'+s]=[kn[0],kn[1],d*7.5];K.o['z'+s]=[kn[0]-31,4.6,d*7.5];K.fuss(s,Math.PI,0);K.arm(s,[x,y,d*9],[-.3,.3,d*.4])});return K.o};
V3.lhabrollen=e=>{const o=V3.bauchroller(e);['l','r'].forEach(s=>{const d=sr(s),S=o['s'+s];const W=[o['w'+s][0],13.6,d*15],D=v3a(W,S,-1),l=Math.hypot(...D),Z=l>43.8?v3a(S,D,43.8/l):W;Z[1]=Math.max(Z[1],13);o['w'+s]=Z;o['e'+s]=solveIK2(S,Z,23,21,v3a(S,[10,20,d*20]))});return o};
V3.ballrollout=e=>{const K=K3(e),[P,kn]=rollen(K,1);K.rumpf(P,{up:v3k(e,[[0,[.72,.69,0]],[1,[.93,.36,0]]]),kopf:-6});K.beide((s,d)=>{K.o['k'+s]=[kn[0],kn[1],d*7.5];K.o['z'+s]=[kn[0]-31,4.6,d*7.5];K.fuss(s,Math.PI,0);const S=K.o['s'+s];const E=v3a(S,v3n([K.mix(.35,1),K.mix(-1,-.42),-d*.12]),23);K.o['e'+s]=E;K.o['w'+s]=v3a(E,v3n([1,K.mix(.12,-.05),-d*.3]),21)});return K.o};
V3.slingbeinheben=e=>{const K=ruecken(K3(e));K.beide((s,d)=>{const w=K.mix(20,74)*V3_R,D=[Math.cos(w),Math.sin(w),0];K.beinD(s,D,D);K.fuss(s,Math.PI/2+w-.2,0)});flachArme(K);return K.o};

// ---------- Sprünge, Ganzkörper, Kettlebell ----------
V3.box=e=>{const K=K3(e),h=30;const p=v3k(e,[[0,0],[.5,.62],[1,1]]),lift=v3k(e,[[0,0],[.5,40],[.8,33],[1,h]]),t=v3k(e,[[0,.72],[.3,.05],[.62,.85],[.82,.6],[1,.05]]);hocke(K,t,{w:9,x:-24+44*p,h:lift,v:34});K.beide((s,d)=>{const S=K.o['s'+s],a=v3k(e,[[0,-.5],[.5,1.6],[1,.2]]);K.armD(s,[Math.sin(a),-Math.cos(a),d*.15],[Math.sin(a+.35),-Math.cos(a+.35),0]);if(e>.05&&e<.45)K.fuss(s,-.5*Math.sin(Math.PI*(e-.05)/.4))});return K.o};
V3.frosch=e=>{const K=K3(e),h=Math.sin(Math.PI*Math.min(1,e*.5)),t=K.mix(1,.02);hocke(K,t,{w:13,x:K.mix(-26,12),h:22*e*e,v:42,th:112,si:36,kn:.6,zeh:.4});K.beide((s,d)=>{const a=K.mix(.5,2.6);K.armD(s,[Math.sin(a),-Math.cos(a),d*.15],[Math.sin(a+.1),-Math.cos(a+.1),0]);if(e>.1)K.fuss(s,-.8*e,.3)});return K.o};
V3.tuckjump=e=>{const K=K3(e),t=v3k(e,[[0,.55],[.4,0],[1,0]]),y=v3k(e,[[0,0],[.35,2],[1,38]]);hocke(K,t,{w:8.5,h:y,v:32});const kn=v3k(e,[[0,0],[.45,0],[1,1]]);if(kn>0){K.rumpf(K.o.pel,{v:12*kn});K.beide((s,d)=>{const a=118*kn*V3_R,b=(118-120)*kn*V3_R;K.beinD(s,[Math.sin(a),-Math.cos(a),d*.12],[Math.sin(b)-.35*kn,-1,0]);K.fuss(s,-.5*kn,.1)})}K.beide((s,d)=>K.arm(s,v3a(K.o.nk,[K.mix(16,27),K.mix(-22,-14),d*K.mix(9,12)]),[-.2,-1,d*.6]));return K.o};
V3.wallball=e=>{const K=hocke(K3(e),1-Math.min(1,e*1.25),{w:12,v:26,th:100,si:30,kn:.5});K.beide((s,d)=>{K.arm(s,v3k(e,[[0,v3a(v3a(K.o.nk,K.f,13),[0,-6,d*7])],[.5,v3a(K.o.nk,[14,2,d*7])],[1,v3a(K.o.nk,[14,38,d*6.5])]]),[.2,-1,d*.5])});const c=v3a(v3m(K.o.wl,K.o.wr,.5),[4,1.5,0]);K.o.g=e>.8?v3a(c,[(e-.8)*30,(e-.8)*45,0]):c;return K.o};
const kbSchwung=(e,ziel)=>{const K=K3(e),t=1-Math.min(1,e*1.5);K.rumpf([-14*t,64-6.5*t,0],{v:60*t,kopf:-14*t});K.beide((s,d)=>{K.bein(s,[0,2.4,d*14],[1,0,d*.15]);K.fuss(s,0,.25)});const S=K.o.sr;K.arm('r',v3k(e,[[0,[S[0]-24,S[1]-35,5]],[.45,[S[0]+29,S[1]-30,11]],...ziel(S)]),v3m([-.4,.3,1],[.2,-1,.8],e));const L=K.o.sl;K.arm('l',[L[0]-7*t+3,L[1]-41,-20],[-1,0,-.5]);K.o.g='r';K.o.gv=v3k(e,[[0,.5],[.45,0],[1,0]]);return K};
V3.kbclean=e=>{const K=kbSchwung(e,S=>[[1,[S[0]+9,S[1]-6,9]]]);return K.o};
V3.kbsnatch=e=>{const K=kbSchwung(e,S=>[[.72,[S[0]+25,S[1]+18,13]],[1,[S[0]+1,S[1]+43.5,13]]]);return K.o};
V3.kbcleanpress=e=>{const K=kbSchwung(Math.min(1,e*1.7),S=>[[1,[S[0]+9,S[1]-4,11]]]);const S=K.o.sr;if(e>.6)K.arm('r',v3m([S[0]+9,S[1]-4,11],[S[0]+1,S[1]+43.5,13],v3w((e-.6)/.4)),[.3,-1,.8]);return K.o};
V3.sandbagclean=e=>{const K=heben(K3(1-Math.min(1,e*1.15)),1-Math.min(1,e*1.15),{v:58,w:12,gz:12,kn:.4,zeh:.25});K.o.e=e;const t=v3w(Math.max(0,Math.min(1,(e-.35)/.6)));const N=K.o.nk;K.beide((s,d)=>K.arm(s,v3m(K.o['w'+s],v3a(v3a(N,[20,-20,0]),[0,0,-d*2]),t),v3m([-1,0,d*.5],[.2,-1,d*1.4],t)));const a=v3m(K.o.wl,K.o.wr,.5);K.o.sack=v3m(v3a(a,[2,-5,0]),v3a(N,[14.5,-14,0]),t);return K.o};
V3.sandbagpress=e=>{const K=stehen(K3(e),{w:10});K.beide((s,d)=>{const S=K.o['s'+s];K.arm(s,v3k(e,[[0,[13,99,d*11]],[.5,[14,122,d*11]],[1,[3,144,d*11]]]),[.4,-1,d*.5])});K.o.sack=v3a(v3m(K.o.wl,K.o.wr,.5),[e<.5?1:0,8.5,0]);return K.o};
V3.kbcarry=(e,rep,ph)=>{const J=j3(PAT.walk,e,null,'',rep,ph);const K=K3(e);Object.assign(K.o,J);gehen(K,J,0);kurzArm(K,'r');K.arm('l',v3a(K.o.sl,[2,-41,-7]),[-1,0,-.5]);K.o.g='r';K.o.gd=Math.PI/2;return K.o};
V3.kbausfall=e=>{const K=ausfall(K3(e),e,{});hantelnHaengen(K);return K.o};
V3.khseitbeuge=e=>{const K=stehen(K3(e),{});const p=K.o.pel;K.rumpf(p,{s:K.mix(0,26),hs:[0,0,1]});K.arm('r',v3a(K.o.sr,[1,-43.4,2.6-K.mix(0,1)]),[-1,0,.3]);K.arm('l',v3a(K.o.hl,[2,5,-6.5]),[-.5,0,-1]);K.o.g='r';K.o.gd=Math.PI/2;return K.o};
V3.schlitten=(e,rep)=>{const K=K3(e),a=33*V3_R;K.rumpf([-18,48,0],{up:[Math.cos(a),Math.sin(a),0],kopf:-12});K.beide((s,d)=>{const t=s==='r'?e:1-e,l=5*Math.sin(Math.PI*e)*(s==='r'?1:0);K.bein(s,[-66+40*t,zehHoehe(.85)+l*(s==='r'?1:0),d*8],[1,-.35,0]);K.fuss(s,-.85,0);K.arm(s,[56,64,d*15],[-.3,-1,d*.3])});return K.o};

// ---------- Bewegungswege, die das allgemeine Muster aus 16 in der Mitte falsch zeigt ----------
// Überkopfdrücken: Das Gewicht steigt fast senkrecht dicht am Gesicht vorbei. art: 'stange' vor dem Gesicht, sonst neben dem Kopf
const druecken=(K,t,art,z=17)=>{K.beide((s,d)=>{const S=K.o['s'+s],W=art==='stange'?[[0,[8.5,3.5,z]],[.5,[10.5,21,z]],[1,[1.5,43,z]]]:[[0,[6,3,z+1]],[.5,[4.5,23,z+3]],[1,[1,43,z-3]]];K.arm(s,v3k(t,W.map(([q,w])=>[q,[S[0]+w[0],S[1]+w[1],d*w[2]]])),[.5,-1,d*.6])});K.o.scapRet=.2;return K.o};
const imStand=(e,k)=>stehen(K3(e),{w:9,v:-2,kopf:k*Math.sin(Math.PI*e)});
V3.lhschulter=V3.lhmilitary=e=>druecken(imStand(e,-14),e,'stange',15.5);
V3.schulter=V3.bandschulter=e=>druecken(imStand(e,0),e,'');V3.kbdoppel=e=>druecken(imStand(e,0),e,'',18);
V3.khsitz=e=>druecken(sitz(K3(e),{v:-5}),e,'');
const thruster=(e,art,z)=>druecken(hocke(K3(e),Math.max(0,1-e/.62),{w:9.5,v:20,kopf:art?-10*Math.sin(Math.PI*e):0}),Math.max(0,(e-.38)/.62),art,z);
V3.thruster=e=>thruster(e,'stange',15.5);V3.khthruster=V3.manmaker=e=>thruster(e,'',17);
// Curl und Trizepsdrücken im Stand: Stange und Seil bleiben vor den Oberschenkeln
const beugen=(e,a0,a1,z,q={})=>{const K=stehen(K3(e),{v:q.v==null?2:q.v});K.beide((s,d)=>{const S=K.o['s'+s],o=(q.vor||5)*V3_R,E=v3a(S,v3n([Math.sin(o),-Math.cos(o),0]),23),w=K.mix(a0,a1)*V3_R,zz=d*(typeof z==='number'?z:K.mix(...z)),dz=(zz-E[2])/21,c=Math.sqrt(1-dz*dz);K.o['e'+s]=E;K.o['w'+s]=v3a(E,[Math.sin(w)*c,-Math.cos(w)*c,dz],21)});return K.o};
V3.langcurl=V3.revcurl=V3.szcurl=V3.kabelcurl=e=>beugen(e,21,142,14);V3.kabelhammer=e=>beugen(e,22,140,[5,7]);
V3.trizeps=V3.pushdownrev=e=>beugen(e,98,20,11,{v:6,vor:7});V3.kabeltrizeps=e=>beugen(e,98,20,[5,11.5],{v:6,vor:7});
const vorheben=(e,wer,z)=>{const K=stehen(K3(e),{v:-1});K.beide((s,d)=>{const t=wer==='b'||wer===s?e:0,w=(15+73*t)*V3_R,S=K.o['s'+s];K.arm(s,[S[0]+43.2*Math.sin(w),S[1]-43.2*Math.cos(w),d*z],[-.4,-1,d*.8])});return K.o};
V3.lhfrontheben=e=>vorheben(e,'b',14);V3.frontheben=(e,rep)=>vorheben(e,seite(rep+1),12.5);
V3.lhshrug=e=>{const K=stehen(K3(e),{});K.beide((s,d)=>{K.o['s'+s]=v3a(K.o['s'+s],[0,4.4*e,0]);const S=K.o['s'+s];K.arm(s,[S[0]+11,S[1]-41.8,d*15],[-1,0,d*.4])});return K.o};
// Umsetzen: vom Boden bis zur Hüfte wie Kreuzheben, dann eng am Körper hoch und auf den Schultern abfangen
V3.cleanpress=e=>{const t=Math.max(0,1-e/.5),K=heben(K3(t),t,{v:56,w:8.5,gz:16,kn:.12,zeh:.15});K.o.e=e;if(e>.5){const u=(e-.5)/.5;K.beide((s,d)=>{const S=K.o['s'+s],A=K.o['w'+s].slice();K.arm(s,v3k(u,[[0,A],[.55,[S[0]+13,S[1]-14,d*17]],[1,[S[0]+9.5,S[1]+1.5,d*16]]]),v3n(v3m([-.35,.25,d],[1,-.3,d*.45],v3w(Math.max(0,(u-.3)/.7)))))})}return K.o};
// Brustdrücken im Stand mit Band oder Kabel
const vorDruecken=(e,eine)=>{const K=K3(e);K.rumpf([-1,62.5,0],{v:7});K.bein('l',[17,2.4,-8.5],[1,.1,0]);K.bein('r',[-20,zehHoehe(.45),8.5],[1,.1,0]);K.fuss('l');K.fuss('r',-.45,.1);
  K.beide((s,d)=>{const S=K.o['s'+s];if(eine&&s==='l')K.arm(s,v3a(K.o.hl,[2,5,-6.5]),[-.5,0,-1]);else K.arm(s,v3k(e,[[0,[S[0]+7,S[1]-7,d*20]],[.5,[S[0]+25,S[1]-6,d*16]],[1,[S[0]+42.4,S[1]-3,d*8.5]]]),[-.7,-.45,d])});K.o.scapRet=1-e;return K.o};
V3.bandpress=V3.kabelcross=e=>vorDruecken(e);V3.kabelbrust=e=>vorDruecken(e,1);
// Ausfallschritte: hinten auf den Zehen
V3.aus=V3.khlunge=V3.khsplit=(e,rep)=>hantelnHaengen(ausfall(K3(e),e,{})).o;V3.ausfallrueck=e=>ausfall(K3(e),e,{}).huefte().o;
V3.bauernwalk=(e,rep,ph)=>{const J=j3(PAT.walk,e,null,'',rep,ph),K=K3(e);Object.assign(K.o,J,{wristRollL:null,wristRollR:null});gehen(K,J,0);return hantelnHaengen(K).o};
// Boden
V3.hueft=e=>{const K=bruecke(K3(e),e);fussFlach(K,25);flachArme(K);return K.o};
V3.einbeinhueft=(e,rep)=>{const K=bruecke(K3(e),e),s=seite(rep),h=andere(s);fussFlach(K,25,9,s);const D=v3n(v3a(K.o['k'+s],K.o['h'+s],-1));K.beinD(h,D,v3n(v3a(D,[.25,.02,0])));K.fuss(h,1.1,0);flachArme(K);return K.o};
V3.situp=e=>{const K=K3(e),a=K.mix(2,78);K.rumpf([0,8.2,0],{up:[-Math.cos(a*V3_R),Math.sin(a*V3_R),0],kopf:16*Math.sin(Math.PI*e),rund:.7*Math.sin(Math.PI*e)});fussFlach(K,29);return K.schlaefe().o};
V3.bicycle=e=>{const K=K3(e),a=20*V3_R;K.rumpf([0,8.2,0],{up:[-Math.cos(a),Math.sin(a),0],kopf:20,rund:.8,tw:K.mix(-24,24)});const l=Math.sin(Math.PI*e);K.beide((s,d)=>{const t=s==='l'?1-e:e,m=(a,b)=>v3n(v3m(a,b,t));K.beinD(s,m([.93,.3+.1*l,0],[-.12,1,0]),m([1,.08+.1*l,0],[.96,-.12+.3*l,0]));K.fuss(s,1.2,0)});return K.schlaefe().o};
V3.deadbug=(e,rep)=>{const K=ruecken(K3(e)),s=seite(rep),h=andere(s);K.beide((k,d)=>{const S=K.o['s'+k],t=k===h?e:0,w=t*86*V3_R;K.arm(k,[S[0]-43*Math.sin(w),S[1]+43*Math.cos(w)-2*t,d*11],[0,0,d]);const u=k===s?e:0;K.beinD(k,v3n(v3m([.03,1,0],[1,.16,0],u)),v3n(v3m([1,.02,0],[1,.05,0],u)));K.fuss(k,1.25,0)});return K.o};
V3.toetouch=e=>{const K=crunch(e,{a1:30});K.beide((s,d)=>{K.beinD(s,[.03,1,0],[.03,1,0]);K.fuss(s,1.4,0);const S=K.o['s'+s],Z=K.o['z'+s];K.arm(s,v3a(S,v3n([Z[0]-S[0]-K.mix(16,3),Z[1]-S[1]-2,d*-3]),43),[0,-1,d*.4])});return K.o};
V3.mountain=e=>{const K=hoherStuetz(K3(e)),n=K.o.nk,l=Math.sin(Math.PI*e),q=v3a(K.o.pel,[0,10*l+1,0]);K.rumpf(v3a(n,v3n(v3a(q,n,-1)),41),{up:v3a(n,q,-1),kopf:-8});K.beide((s,d)=>{const t=s==='r'?1-e:e;K.arm(s,[n[0]+2,2.2,d*14],[-1,0,d*.4]);K.bein(s,[-58+61*t,9.3+K3(t).mix(0,2)+8*l,d*7],v3n(v3m([.35,-1,0],[1,-.05,0],t)));K.fuss(s,-1.25+.35*t,0)});K.o.hf=1;return K.o};
V3.schulterklopf=(e,rep)=>{const K=hoherStuetz(K3(e),{w:12}),s=seite(rep),d=sr(s),A=K.o['w'+s].slice(),O=K.o['s'+andere(s)];K.arm(s,v3k(e,[[0,A],[.45,[A[0]-4,17,d*9]],[1,v3a(v3a(O,K.f,5.5),[1,0,d*4])]]),[-.3,-1,d*.9]);K.o[s==='l'?'hfr':'hfl']=1;K.o.hf=e<.04?1:0;K.o.hand='open';return K.o};
V3.stuetzauf=(e,rep)=>{const K=K3(e);brett(K,[-58,9.3],K.mix(25.6,44));const s1=seite(rep);K.beide((s,d)=>{const t=v3w(Math.max(0,Math.min(1,s===s1?e/.5:(e-.5)/.5))),S=K.o['s'+s],l=Math.sin(Math.PI*t);K.arm(s,[K.mix(S[0],S[0])+20.4-18.4*t,2.6+3.5*l,d*(8+6*t)],v3n(v3m([-.6,-1,d*.2],[-1,.1,d*.4],t)))});K.o.hf=1;return K.o};
V3.khpullover=e=>{const K=K3(e);K.rumpf([10,45,0],{up:[-1,0,0],kopf:4});const w=K.mix(2,84)*V3_R;K.beide((s,d)=>{K.bein(s,[42,2.4,d*13],[0,1,d*.2]);K.fuss(s);const S=K.o['s'+s];K.arm(s,[S[0]-42.6*Math.sin(w),S[1]+42.6*Math.cos(w),d*3.4],[.3,0,d])});K.o.gd='h';K.o.scapRet=.4;return K.o};
// ---------- Beschriftung, Tempo und Ablauf, wo das Grundmuster nicht passt ----------
PAT.ergo={...PAT.row,k:'ergo',sc:0};ANI.rudergeraet='ergo';
const V3_ABLAUF={
  rudergeraet:{t:[.9,.12,1.9,.12],l:['Durchziehen','Vorrollen'],c:null,tx:'Der Zug ist kräftig, der Weg nach vorn dauert etwa doppelt so lange. '},
  brustpresse:{l:['Zurück','Drücken']},schraegmasch:{l:['Zurück','Drücken']},ballseitstuetz:{t:[.5,20,.5,0]},
  copenhagen:{t:[1,15,1,.5],l:['Hüfte heben','Senken'],c:null},seitstuetzhub:{t:[1.2,.4,1.6,.3],l:['Heben','Senken'],c:0},stuetzhueft:{t:[1.2,.1,1.2,.1],l:['Rechts','Links'],c:null},
  bodysaw:{t:[1.5,.3,1.5,.3],l:['Zurück','Vor'],c:1},negklimm:{t:[.8,.6,5,1],l:['Hochspringen','Langsam senken'],c:0},kobra:{t:[3,3,3,1],l:['Aufrichten','Senken'],c:null,tx:'Ruhige Übung: ohne Schwung und nur so hoch, wie es sich gut anfühlt. '},reverseplank:{t:[1,15,1,.5],l:['Hüfte heben','Absenken'],c:null},krebsgang:{t:[.7,.1,.7,.1],l:['Schritt','Schritt'],c:null},
  negcrunch:{t:[1.2,.4,4,.4],l:['Hoch','Langsam ab'],c:0},windshield:{t:[1.6,.2,1.6,.2],l:['Rechts','Links'],c:null},beinkreisen:{t:[1.2,0,1.2,0],l:['Kreisen','Kreisen'],c:null,lin:1},
  plankjack:{t:[.4,.05,.4,.05],l:['Öffnen','Schließen'],c:null},ballpike:{t:[1.4,.4,1.8,.4],l:['Hüfte hoch','Zurück'],c:0},slingknie:{t:[1.2,.3,1.5,.3],l:['Anziehen','Strecken'],c:0},kneeup:{t:[.8,.2,.8,.2],l:['Knie zur Brust','Zurück'],c:null},
  bear:{t:[.7,.05,.7,.05],l:['Schritt','Schritt'],c:null},schwimmer:{t:[.5,0,.5,0],l:['Wechsel','Wechsel'],c:null},sprawl:{t:[.8,.2,.8,.4],l:['Füße zurück','Aufstehen'],c:null},
  box:{t:[.9,.8,1.2,.5],l:['Springen','Absteigen'],c:null},frosch:{l:['Springen','Landen']},skater:{t:[.7,.25,.7,.25],l:['Rechts','Links'],c:null},jumplunge:{t:[.6,.3,.6,.3],l:['Springen, wechseln','Springen, wechseln'],c:null},
  seitausfall:{t:[1.5,.3,1.3,.4],l:['Schritt und beugen','Zurückdrücken'],c:1},kosaken:{t:[1.8,.4,1.5,.3],l:['Beugen','Zur Mitte'],c:1},seitschritt:{t:[.6,.05,.6,.05],l:['Rechts','Links'],c:null},bandwalk:{t:[.8,.2,.8,.2],l:['Schritt','Nachziehen'],c:null},
  curtsy:{l:['Runter','Hoch']},fire:{l:['Heben','Senken']},clamshell:{t:[1.2,.5,1.6,.4],l:['Öffnen','Schließen']},holzfaeller:{t:[1,.2,1.6,.3],l:['Hoch drehen','Zurück'],c:0},russian:{t:[.9,.1,.9,.1]},
  kbwindmill:{t:[2.4,.4,2,.4],l:['Absenken','Aufrichten'],c:1},kabeladd:{l:['Heranziehen','Zurück']},hockwechsel:{l:['In die Hocke','Aufstehen']},wadenhuepf:{t:[.22,0,.22,.02],l:['Hüpfen','Landen'],c:null},
  wadenpresse:{b_:'lpress'},glutemarsch:{t:[1.2,.4,1.4,.3],l:['Knie hoch','Absetzen'],c:null},ballrollout:{l:['Ausrollen','Zurück']},khseitbeuge:{l:['Neigen','Aufrichten'],c:1},donkey:{l:['Heben','Senken']},
  wallball:{l:['Aufstehen und werfen','Fangen und beugen']},rueckenmasch:{l:['Zurückdrücken','Vor']},schulterblattzug:{l:['Schultern tief','Lösen']}};
// Bewegungsmuster einer Übung samt eigenem Tempo und eigener Beschriftung
const V3_PAT={};
Object.keys(V3_ABLAUF).forEach(id=>{const {b_,...q}=V3_ABLAUF[id],alt=PAT[ANI[id]];if(alt)V3_PAT[id]={...alt,...(b_?{k:b_,b:PAT[b_].b,p:PAT[b_].p,v:undefined}:{}),...q}});
const V3_WT={khpullover:'db1',ballbank:'db',multipresse:'bb',multibank:'bb'}; // Gewicht, das nicht im Gerätenamen steckt
const V3_RAHMEN={sandbagpress:[[0,176,0]],wallball:[[34,176,0]],rudergeraet:[[106,30,8],[-34,8,0]]}; // Punkte am Gerät, die im Bild bleiben sollen
const V3_BLICK={rudergeraet:50,aussenrotkh:22,tga:46,clamshell:24,seitbeinheben:20}; // Kamerawinkel
const patOf=id=>V3_PAT[id]||PAT[ANI[id]];
// Einfache 2D-Zeichnung aus denselben Haltungen (Seitenansicht, leicht von vorn)
function drawV3(id,e,P,G){
  const J=j3(P,e,G,id,0,0),q=a=>[100+a[0]*.94+a[2]*.36,150-a[1]*.92+a[2]*.16],m=[J.pel,J.nk,J.hd,J.wl,J.wr,J.zl,J.zr].map(q),xs=m.map(p=>p[0]),ver=100-(Math.min(...xs)+Math.max(...xs))/2,p=k=>{const a=q(J[k]);return [a[0]+ver,a[1]]};
  const hint='#8493A8',vorn='#0F1B2D',bein=(s,c)=>LN(p('h'+s),p('k'+s),c,9)+LN(p('k'+s),p('z'+s),c,8),arm=(s,c)=>LN(p('s'+s),p('e'+s),c,7)+LN(p('e'+s),p('w'+s),c,6);
  return `<svg viewBox="0 -8 200 170" class="mm" role="img" aria-label="Bewegungsanimation">${LN([10,154],[190,154],'#CBD3DD',3)}${arm('l',hint)+bein('l',hint)}${LN(p('pel'),p('nk'),'#1E78FF',15)+LN(p('sl'),p('sr'),'#1E78FF',8)}${CI(p('hd'),9.5,vorn)}${bein('r',vorn)+arm('r',vorn)}</svg>`;
}
return {V3,V3_WT,V3_BLICK,V3_RAHMEN,patOf,drawV3,v3a,v3m,v3n};
})();
