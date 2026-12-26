// Typische Fehler zum Ansehen. Jede Übung zeigt normal die richtige Bewegung.
// FE beschreibt einen Fehler: t = Knopf, h = Text „So nicht … Besser …“, f = Änderung an der richtigen Haltung, az = Blickwinkel
// FE_ID ordnet den Übungen ihre Fehler zu. Gezeigte Fehler werden nie gespeichert.
const fehlerVon=id=>(FE_ID[id]||[]).map(k=>({k,...FE[k]}));
const fehlerAktiv=id=>fehlerBild.id===id&&FE[fehlerBild.k]?FE[fehlerBild.k]:null;
// Werkzeug zum Verändern einer Haltung: Gliedmaßen behalten ihre Länge
function mod3(J){
  for(const k in J)if(Array.isArray(J[k]))J[k]=J[k].slice();
  const M={J},S=['l','r'],R=Math.PI/180;
  const achse=()=>{const up=v3n(v3a(J.nk,J.pel,-1)),sd=v3n(v3a(J.sr,J.sl,-1)),f=v3n([up[1]*sd[2]-up[2]*sd[1],up[2]*sd[0]-up[0]*sd[2],up[0]*sd[1]-up[1]*sd[0]]);return {up,sd,f}};
  const oben=mit=>['sp','nk','sl','sr','hd',...(mit?['el','er','wl','wr']:[]),...(mit&&Array.isArray(J.g)?['g']:[]),...(mit&&J.sack?['sack']:[])];
  const dreh=(p,m,w)=>{const c=Math.cos(w*R),s=Math.sin(w*R),x=p[0]-m[0],y=p[1]-m[1];return [m[0]+x*c+y*s,m[1]-x*s+y*c,p[2]]}; // + = nach vorn
  const ik=(A,Z,alt,l1,l2,pol)=>{const D=v3a(Z,A,-1),l=Math.hypot(...D),m=l1+l2-.15,W=l>m?v3a(A,D,m/l):Z;return [solveIK2(A,W,l1,l2,pol?v3a(v3m(A,W,.5),pol,40):v3a(v3m(A,W,.5),v3n(v3a(alt,v3m(A,Z,.5),-1)),40)),W]};
  M.achse=achse;
  M.arm=(s,W,pol)=>{[J['e'+s],J['w'+s]]=ik(J['s'+s],W||J['w'+s],J['e'+s],23,21,pol);return M};
  M.arme=f=>{S.forEach((s,i)=>f(s,i?1:-1));return M};
  M.bein=(s,Z,pol)=>{[J['k'+s],J['z'+s]]=ik(J['h'+s],Z||J['z'+s],J['k'+s],31,31,pol);return M};
  M.beine=f=>{S.forEach((s,i)=>f(s,i?1:-1));return M};
  // Rundrücken (+) oder Hohlkreuz (−)
  M.rund=(n,kopf=0)=>{const {f}=achse();J.sp=v3a(J.sp,f,-n);if(kopf)M.kopf(kopf);return M};
  M.kopf=w=>{const {up,f}=achse(),D=v3a(J.hd,J.nk,-1),l=Math.hypot(...D),a=Math.atan2(D[0]*f[0]+D[1]*f[1]+D[2]*f[2],D[0]*up[0]+D[1]*up[1]+D[2]*up[2])+w*R;J.hd=v3a(J.nk,v3a(up.map(x=>x*Math.cos(a)),f,Math.sin(a)),l);return M};
  // Becken verschieben, die Füße bleiben stehen
  M.becken=(dx,dy,mit=true)=>{
    const mv=y=>{for(const k of ['pel','hl','hr',...oben(mit)]){J[k][0]+=y?0:dx;J[k][1]+=y||dy}};mv(0);
    for(let i=0;i<40&&S.some(s=>Math.hypot(...v3a(J['z'+s],J['h'+s],-1))>61.8);i++)mv(-.4);
    S.forEach(s=>M.bein(s));if(!mit)S.forEach(s=>M.arm(s));return M};
  // Oberkörper um die Hüfte kippen
  M.kipp=(w,mit=true)=>{for(const k of oben(mit))J[k]=dreh(J[k],J.pel,w);if(!mit)S.forEach(s=>M.arm(s));return M};
  // Hüfte heben oder senken, Schultern, Hände und Füße bleiben
  M.huefte=dy=>{const p0=J.pel.slice(),n=J.nk,p=[p0[0],p0[1]+dy,p0[2]],D=v3a(p,n,-1),l=Math.hypot(...D),q=v3a(n,D,41/l),v=v3a(q,p0,-1);J.pel=q;for(const k of ['hl','hr'])J[k]=v3a(J[k],v);if(Array.isArray(J.g))J.g=v3a(J.g,v);J.sp=v3a(J.sp,v,.62);S.forEach(s=>M.bein(s,null));return M};
  // Schultern Richtung Ohren
  M.ohren=n=>{const {up}=achse();for(const k of ['sl','sr'])J[k]=v3a(J[k],up,n);J.hd=v3a(J.hd,up,-n*.3);S.forEach(s=>M.arm(s));return M};
  // Oberarm um die Schulter drehen (+ = nach vorn oben), der Unterarm behält seine Richtung
  M.oberarm=w=>{S.forEach(s=>{if(w>0&&J['e'+s][1]-J['w'+s][1]>19)return;const E=dreh(J['e'+s],J['s'+s],-w),v=v3a(E,J['e'+s],-1);J['e'+s]=E;J['w'+s]=v3a(J['w'+s],v)});return M};
  // Schultergürtel um die Längsachse drehen, + = rechte Schulter nach hinten. fest: diese Hand bleibt liegen
  M.drehen=(w,fest)=>{const {f}=achse(),c=Math.cos(w*R),n=Math.sin(w*R);S.forEach((s,i)=>{const d=i?1:-1,D=v3a(J['s'+s],J.nk,-1),neu=v3a(J.nk,v3a(D.map(x=>x*c),f,-d*n*11.8)),v=v3a(neu,J['s'+s],-1);J['s'+s]=neu;if(fest===s||fest==='beide')M.arm(s);else{J['e'+s]=v3a(J['e'+s],v);J['w'+s]=v3a(J['w'+s],v)}});return M};
  // Knie nach innen: nur das genannte Bein oder beide
  M.innen=(t,nur)=>{S.forEach((s,i)=>{if(nur&&nur!==s)return;const d=i?1:-1,m=v3m(J['h'+s],J['z'+s],.5),D=v3a(J['k'+s],m,-1),l=Math.hypot(...D);if(l<2)return;for(let q=1.15*t;q>0;q-=.06){const K=solveIK2(J['h'+s],J['z'+s],31,31,v3a(m,v3n(v3a(v3n(D),[0,0,-d],q)),40));if(K[2]*d>=(nur?-3:3.2)||q<.07){J['k'+s]=K;break}}});return M};
  // Alles außer den Händen um die Hände pendeln lassen
  M.pendel=w=>{const m=v3m(J.wl,J.wr,.5);for(const k of ['pel','hl','hr','kl','kr','zl','zr',...oben(false),'el','er'])J[k]=dreh(J[k],m,w);return M};
  M.vorn=()=>J.zl[0]>J.zr[0]+3||J.zl[1]>J.zr[1]+8?'l':'r';
  return M;
}
const feBogen=e=>Math.sin(Math.PI*Math.min(1,Math.max(0,e)));
const FE={
  // Heben und Hüftbeuge
  rund:{t:'Rücken rund',h:'So nicht: Der Rücken macht einen Buckel. Besser: Brust raus, Rücken lang, die Bewegung kommt aus der Hüfte.',f:(M,e)=>M.rund(15*(.2+.8*e),22*e)},
  weg:{t:'Zu weit weg',h:'So nicht: Das Gewicht hängt weit vor dem Körper. Besser: dicht an den Beinen entlangführen, das entlastet den unteren Rücken.',f:(M,e)=>M.arme(s=>{const S=M.J['s'+s],W=M.J['w'+s],x=W[0]+15*Math.min(1,e*1.6),dz=W[2]-S[2];M.arm(s,[x,S[1]-Math.sqrt(Math.max(60,43.6*43.6-(x-S[0])**2-dz*dz)),W[2]])})},
  po:{t:'Po zuerst hoch',h:'So nicht: Beim Anheben schießt der Po hoch und der Rücken macht den Rest. Besser: Hüfte und Schultern heben sich gleichzeitig.',f:(M,e,r,ph)=>{const t=ph>=2?feBogen(Math.min(1,e*1.15)):0;M.becken(-5*t,15*t);M.kipp(30*t);M.arme(s=>{const S=M.J['s'+s];M.arm(s,[Math.max(6,S[0]-2),Math.max(14,S[1]-43),M.J['w'+s][2]])})}},
  knieviel:{t:'Knie statt Hüfte',h:'So nicht: Daraus wird eine Kniebeuge. Besser: Knie nur leicht beugen und die Hüfte weit nach hinten schieben.',f:(M,e)=>{M.becken(9*e,-17*e);M.kipp(-32*e);M.arme(s=>{const S=M.J['s'+s];M.arm(s,[Math.max(S[0]+4,M.J['k'+s][0]+7*e),S[1]-42.5,M.J['w'+s][2]])})}},
  // Kniebeugen und Ausfallschritte
  innen:{t:'Knie nach innen',h:'So nicht: Die Knie kippen zueinander. Besser: Die Knie zeigen in dieselbe Richtung wie die Fußspitzen.',az:66,f:(M,e)=>M.innen(e)},
  innenp:{t:'Knie nach innen',h:'So nicht: Die Knie kippen zueinander. Besser: Die Knie zeigen in dieselbe Richtung wie die Fußspitzen.',f:(M,e,r,ph)=>M.innen(1.2-e)},
  innen1:{t:'Knie nach innen',h:'So nicht: Das vordere Knie kippt nach innen. Besser: Es bleibt über dem Fuß.',az:66,f:(M,e)=>M.innen(e,M.vorn())},
  kippen:{t:'Kippt nach vorn',h:'So nicht: Der Oberkörper klappt nach vorn. Besser: Bauch fest, Brust bleibt oben, das Gewicht liegt auf dem ganzen Fuß.',f:(M,e)=>{M.becken(-5*e,6*e);M.kipp(26*e)}},
  kippen1:{t:'Kippt nach vorn',h:'So nicht: Der Oberkörper fällt nach vorn. Besser: Bauch fest und möglichst aufrecht bleiben.',f:(M,e)=>M.kipp(32*e)},
  ferse:{t:'Fersen hoch',h:'So nicht: Die Fersen heben ab. Besser: Der ganze Fuß bleibt am Boden. Klappt das nicht, geh weniger tief oder stell die Fersen leicht erhöht.',f:(M,e)=>{const a=.55*e;M.J.fu={l:{r:-a,g:.2},r:{r:-a,g:.2}};M.beine(s=>{M.J['z'+s][1]=2.4*Math.cos(a)+9*Math.sin(a);M.J['z'+s][0]+=1.5*e});M.becken(9*e,0)}},
  halb:{t:'Zu wenig tief',h:'So nicht: Nach der halben Strecke ist Schluss. Besser: so tief, wie du es sauber kannst. Unten arbeiten die Muskeln besonders wirksam.',e:e=>e*.45},
  wandhoch:{t:'Zu hoch',h:'So nicht: Du sitzt nur halb. Besser: Rutsch hinunter, bis die Oberschenkel fast waagerecht sind.',e:e=>e*.45},
  gesaess:{t:'Po hebt ab',h:'So nicht: Ganz unten rollt der Po vom Polster und der untere Rücken wird rund. Besser: nur so tief, wie der Po liegen bleibt.',f:(M,e)=>{const {up,f}=M.achse(),t=e*e;for(const k of ['pel','hl','hr'])M.J[k]=v3a(v3a(M.J[k],f,8*t),up,3*t);M.beine(s=>M.bein(s))}},
  hueftknick:{t:'Hüfte knickt',h:'So nicht: Der Po geht nach hinten. Besser: Von den Knien bis zum Kopf bleibt eine gerade Linie.',f:(M,e)=>M.kipp(44*feBogen(e*.85),true)},
  // Drücken
  ell90:{t:'Ellbogen zu weit ab',h:'So nicht: Die Ellbogen stehen rechtwinklig ab. Besser: schräg zum Körper führen, etwa in der Mitte zwischen Rippen und Schulterlinie.',f:(M,e)=>M.arme((s,d)=>{const S=M.J['s'+s],W=M.J['w'+s],{up}=M.achse(),t=e,v=(S[0]-W[0])*up[0]+(S[1]-W[1])*up[1];M.arm(s,v3a(v3a(W,up,v*t),[0,0,d*Math.max(0,25-Math.abs(W[2]))*t]),[up[0]*.15,up[1]*.15-.15,d])})},
  ell90m:{t:'Ellbogen zu hoch',h:'So nicht: Die Ellbogen sind auf Schulterhöhe. Besser: etwas tiefer führen, das ist angenehmer für die Schulter.',f:(M,e)=>M.arme((s,d)=>{const S=M.J['s'+s],W=M.J['w'+s];M.arm(s,[W[0],W[1]+(S[1]+1-W[1])*e,d*(Math.abs(W[2])+4*e)],[-.35,.15+.5*e,d*1.2])})},
  poHoch:{t:'Po hebt ab',h:'So nicht: Der Po drückt sich von der Bank. Besser: Po, Schultern und Kopf bleiben liegen, die Füße stehen fest.',f:(M,e)=>{M.huefte(11*(.3+.7*e));M.rund(-5)}},
  haengt:{t:'Hüfte hängt durch',h:'So nicht: Der Bauch sackt ab. Besser: Bauch und Po fest anspannen, der Körper ist eine gerade Linie.',f:M=>{M.huefte(-9);M.rund(-3)}},
  haengtS:{t:'Hüfte hängt durch',h:'So nicht: Die Hüfte sinkt zum Boden. Besser: hochdrücken, bis der Körper eine gerade Linie ist.',f:M=>M.huefte(-11)},
  haengtA:{t:'Hüfte hängt durch',h:'So nicht: Der Po hängt nach unten. Besser: Po fest anspannen, der Körper bleibt eine gerade Linie.',f:M=>M.huefte(-10)},
  poOben:{t:'Po zu hoch',h:'So nicht: Der Po ragt nach oben. Besser: Hüfte senken, bis Schultern, Hüfte und Füße auf einer Linie liegen.',f:M=>M.huefte(17)},
  ell90p:{t:'Ellbogen zu weit ab',h:'So nicht: Von oben sieht dein Körper aus wie ein T. Besser: Die Ellbogen zeigen schräg nach hinten, wie ein Pfeil.',az:58,f:(M,e)=>M.arme((s,d)=>{const W=M.J['w'+s];M.arm(s,[W[0]-5,W[1],W[2]+d*7],[.05,.25,d*1.5])})},
  hohlkreuz:{t:'Hohlkreuz',h:'So nicht: Du lehnst dich zurück und drückst aus dem Rücken. Besser: Po und Bauch fest, Rippen unten. Geht das nicht, nimm weniger Gewicht.',f:(M,e)=>{const t=.25+.75*e;M.becken(8*t,0);M.kipp(-19*t);M.rund(-9*t)}},
  hohlsitz:{t:'Hohlkreuz',h:'So nicht: Der untere Rücken löst sich weit vom Polster. Besser: Bauch fest und den Rücken an der Lehne lassen.',f:(M,e)=>{M.rund(-13*(.25+.75*e));M.kipp(-6*e)}},
  vorbei:{t:'Bahn nach vorn',h:'So nicht: Das Gewicht wandert vor den Körper. Besser: gerade nach oben, am Ende steht es über Schultern und Füßen.',f:(M,e)=>M.arme(s=>{const S=M.J['s'+s],W=M.J['w'+s],x=W[0]+21*e;if(W[1]<S[1]-20)return;M.arm(s,[x,Math.min(W[1],S[1]+Math.sqrt(Math.max(9,43.6*43.6-(x-S[0])**2-(W[2]-S[2])**2))),W[2]])})},
  // Ziehen
  aufrichten:{t:'Mit Schwung',h:'So nicht: Der Oberkörper reißt das Gewicht hoch. Besser: Der Rücken bleibt ruhig in seiner Neigung, nur die Arme ziehen. Sonst weniger Gewicht.',f:(M,e)=>{M.becken(7*e,3*e);M.kipp(-34*e)}},
  dreht:{t:'Rumpf dreht auf',h:'So nicht: Die Schulter dreht nach oben mit. Besser: Schultern bleiben auf einer Höhe, nur der Arm zieht.',f:(M,e)=>M.drehen(48*e,'l')},
  wippen:{t:'Mit Schwung',h:'So nicht: Der Oberkörper wippt vor und zurück. Besser: aufrecht bleiben, höchstens leicht mitgehen.',f:(M,e)=>M.kipp(22-52*e)},
  rundsitz:{t:'Rücken rund',h:'So nicht: Du sinkst in dich zusammen. Besser: groß machen, Brust raus, dann ziehen.',f:M=>M.rund(12,24)},
  ohren:{t:'Schultern hoch',h:'So nicht: Die Schultern wandern zu den Ohren. Besser: Schultern unten lassen und mit den Ellbogen ziehen.',f:(M,e)=>M.ohren(8.5*(.25+.75*e))},
  zurueck:{t:'Zu weit zurück',h:'So nicht: Du legst dich hinein und ziehst mit Schwung. Besser: nur leicht zurücklehnen und dort bleiben.',f:(M,e)=>M.kipp(-34*e)},
  nacken:{t:'In den Nacken',h:'So nicht: Die Stange geht hinter den Kopf. Besser: vor dem Gesicht zur oberen Brust ziehen, das ist für die Schultern angenehmer.',f:(M,e)=>{M.kipp(6*e);M.kopf(30*e);M.arme((s,d)=>{const S=M.J['s'+s],W=M.J['w'+s];M.arm(s,[S[0]-7-3*e,e>.5?Math.max(S[1]+6,W[1]):W[1],W[2]],[-.3,-1,d*.4])})}},
  halbhoch:{t:'Halber Weg',h:'So nicht: Auf halber Höhe ist Schluss. Besser: weniger Wiederholungen oder leichter, dafür ganz nach oben und wieder ganz nach unten.',e:e=>e*.45},
  pendeln:{t:'Schwung holen',h:'So nicht: Der Körper pendelt. Besser: Bauch anspannen, ruhig hängen und langsam bewegen.',f:(M,e,r,ph)=>M.pendel(16*Math.sin(Math.PI*(ph>=2?2-e:e)+.6))},
  // Schultern
  schwung:{t:'Mit Schwung',h:'So nicht: Hüfte und Rücken schleudern das Gewicht hoch. Besser: Der Körper steht still. Sonst weniger Gewicht nehmen.',f:(M,e)=>{const t=feBogen(e*.9+.05);M.becken(9*t,0);M.kipp(9*(1-e)-20*t);M.rund(-5*t)}},
  zuhoch:{t:'Zu hoch',h:'So nicht: Die Arme gehen weit über die Schultern. Besser: Auf Schulterhöhe ist Schluss, die Schultern bleiben unten.',f:(M,e)=>{M.ohren(5*e);M.arme((s,d)=>{const S=M.J['s'+s],W=M.J['w'+s],w=62*e*Math.PI/180,y=W[1]-S[1],z=(W[2]-S[2])*d;M.arm(s,[W[0],S[1]+y*Math.cos(w)+z*Math.sin(w),S[2]+d*(z*Math.cos(w)-y*Math.sin(w))])})}},
  zuweit:{t:'Zu weit hinten',h:'So nicht: Die Arme werden weit hinter den Körper gerissen. Besser: Stopp, wenn sie auf einer Linie mit den Schultern sind.',f:(M,e)=>M.arme((s,d)=>{const {f}=M.achse();M.arm(s,v3a(M.J['w'+s],f,-17*e))})},
  offen:{t:'Zu weit geöffnet',h:'So nicht: Die Arme gehen tief hinter die Schultern. Besser: nur so weit öffnen, wie du eine angenehme Dehnung in der Brust spürst.',f:(M,e)=>M.arme(s=>{const {f}=M.achse(),W=v3a(M.J['w'+s],f,-19*(1-e)),S=M.J['s'+s],D=v3a(W,S,-1),l=Math.hypot(...D);M.arm(s,v3a(S,D,(l+(43.6-l)*(1-e))/l))})},
  fptief:{t:'Zu tief gezogen',h:'So nicht: Die Hände landen an der Brust. Besser: zum Gesicht ziehen, die Ellbogen bleiben auf Schulterhöhe.',f:(M,e)=>M.arme((s,d)=>{const W=M.J['w'+s];M.arm(s,[W[0]+3*e,W[1]-25*e,W[2]],[-.8,-1,d*.5])})},
  // Arme
  ellvor:{t:'Ellbogen wandern',h:'So nicht: Die Ellbogen gehen nach vorn, dann hilft die Schulter mit. Besser: Sie bleiben neben dem Körper.',f:(M,e)=>M.oberarm(42*e)},
  nichtlang:{t:'Nicht gestreckt',h:'So nicht: Unten fehlt der halbe Weg. Besser: langsam ablassen, bis die Arme fast gestreckt sind.',e:e=>.42+.58*e},
  tdruck:{t:'Körper drückt mit',h:'So nicht: Du legst dich auf den Griff. Besser: aufrecht stehen, nur die Unterarme bewegen sich.',f:(M,e)=>{M.becken(-5*e,0,false);M.kipp(27*e,false);M.arme((s,d)=>M.arm(s,null,[-1,.5,d*.6]))}},
  televor:{t:'Ellbogen wandern',h:'So nicht: Die Ellbogen gehen mit nach oben. Besser: Sie bleiben am Körper, nur die Unterarme bewegen sich.',f:(M,e)=>M.oberarm(38*(1-e))},
  ellaus:{t:'Ellbogen gehen auf',h:'So nicht: Die Ellbogen wandern weit nach außen. Besser: Sie zeigen nach vorn und bleiben schmal.',f:(M,e)=>M.arme((s,d)=>{const S=M.J['s'+s],W=M.J['w'+s],m=v3m(S,W,.5),D=v3n(v3a(M.J['e'+s],m,-1));M.arm(s,null,v3a(D.map(x=>x*.45),[0,0,d],1))})},
  // Rumpf
  kopfzug:{t:'Am Kopf ziehen',h:'So nicht: Die Hände reißen den Kopf nach vorn. Besser: Finger nur anlegen, zwischen Kinn und Brust passt eine Faust.',f:(M,e)=>{const h0=M.J.hd.slice();M.kopf(42*(.2+.8*e));const v=v3a(M.J.hd,h0,-1);M.arme(s=>M.arm(s,v3a(M.J['w'+s],v)))}},
  lwshoch:{t:'Rücken hebt ab',h:'So nicht: Der untere Rücken löst sich vom Boden. Besser: nur so tief gehen, wie er fest liegen bleibt.',f:M=>{const y=Math.min(M.J.zl[1],M.J.zr[1]),t=Math.max(.15,Math.min(1,1-(y-10)/55)),{f}=M.achse();M.J.sp=v3a(M.J.sp,f,17*t)}},
  hohl4:{t:'Hohlkreuz',h:'So nicht: Das Bein geht zu hoch und der Rücken hängt durch. Besser: Bauch fest, das Bein nur so weit heben, wie der Rücken gerade bleibt.',f:(M,e)=>M.rund(-13*(.3+.7*e),-14*e)},
  hohl4s:{t:'Hohlkreuz',h:'So nicht: Der Schwung kommt aus dem Rücken. Besser: aufrecht bleiben, Bauch fest, nur das Bein bewegt sich.',f:(M,e)=>{M.kipp(20*e);M.rund(-10*e)}},
  mitdrehen:{t:'Körper dreht mit',h:'So nicht: Der Oberkörper gibt dem Zug nach. Besser: Bauch fest, Brust und Becken zeigen gerade nach vorn.',f:(M,e)=>M.drehen(-38*e)},
  rollhohl:{t:'Hohlkreuz',h:'So nicht: Der Bauch gibt nach und der Rücken hängt durch. Besser: Po und Bauch fest, nur so weit rollen, wie der Rücken gerade bleibt.',f:(M,e)=>M.rund(-17*e,-12*e)},
  nackenlang:{t:'Kopf im Nacken',h:'So nicht: Der Kopf wird nach oben gerissen. Besser: Blick zum Boden, der Nacken bleibt lang.',f:(M,e)=>M.kopf(-42*(.3+.7*e))},
  // Hüfte
  ueber:{t:'Zu weit hoch',h:'So nicht: Oben entsteht ein Hohlkreuz. Besser: Stopp, wenn Knie, Hüfte und Schultern eine Linie bilden, und den Po fest anspannen.',f:(M,e)=>{M.huefte(6*e);M.rund(-7*e)}},
  fern:{t:'Füße zu weit weg',h:'So nicht: Die Füße stehen weit vorn, dann übernimmt die Rückseite der Oberschenkel. Besser: Oben stehen die Unterschenkel etwa senkrecht.',f:M=>M.beine(s=>{const Z=M.J['z'+s];M.bein(s,[Z[0]+18,Z[1],Z[2]],[0,1,0])})},
  // Kettlebell-Swing
  swhocke:{t:'Kniebeuge',h:'So nicht: Du gehst in die Knie. Besser: Die Hüfte schiebt nach hinten, die Knie beugen sich nur leicht.',f:(M,e)=>{const t=1-Math.min(1,e*1.4);M.becken(7*t,-19*t);M.kipp(-28*t);M.arme(s=>{const W=M.J['w'+s];M.arm(s,[W[0]+9*t,Math.max(16,W[1]),W[2]])})}},
  swarme:{t:'Arme heben',h:'So nicht: Die Schultern ziehen die Kugel hoch. Besser: Der Schwung kommt aus der Hüfte, etwa auf Brusthöhe ist Schluss.',f:(M,e)=>M.arme(s=>{const S=M.J['s'+s],W=M.J['w'+s],w=(W[0]-S[0]>12?48:0)*Math.max(0,e*1.5-.5)*Math.PI/180,x=W[0]-S[0],y=W[1]-S[1];M.arm(s,[S[0]+x*Math.cos(w)-y*Math.sin(w),S[1]+x*Math.sin(w)+y*Math.cos(w),W[2]])})},
  // Dips
  dtief:{t:'Zu tief',h:'So nicht: Die Schultern sinken weit unter die Ellbogen. Besser: Stopp, wenn die Oberarme etwa waagerecht sind.',f:(M,e)=>{const J=M.J;for(const k of ['pel','hl','hr','kl','kr','zl','zr','sp','nk','hd','sl','sr'])J[k][1]-=8*e;M.arme(s=>M.arm(s));M.ohren(4*e)}},
  bweg:{t:'Zu weit weg',h:'So nicht: Der Körper ist weit vor der Bank, das zieht an den Schultern. Besser: dicht an der Kante hinuntergehen.',f:(M,e)=>{const J=M.J;for(const k of ['pel','hl','hr','sp','nk','hd','sl','sr'])J[k][0]+=13;M.beine(s=>M.bein(s));M.arme(s=>M.arm(s))}},
  wadehalb:{t:'Halber Weg',h:'So nicht: Du wippst nur ein bisschen. Besser: unten kurz dehnen, dann ganz hoch auf die Zehen.',e:e=>.42+e*.16},
  // Rudergerät, die Haltungen stehen in 16a
  r_arme:{gk:'arme',t:'Arme zu früh',h:'So nicht: Die Arme ziehen, bevor die Beine gedrückt haben. Besser: Die Arme bleiben lang, bis die Beine fast gestreckt sind.'},
  r_sitz:{gk:'sitz',t:'Sitz rollt weg',h:'So nicht: Der Po rutscht nach hinten, aber der Griff bleibt stehen. Besser: Bauch fest, Sitz und Griff bewegen sich gleichzeitig.'},
  r_lehne:{gk:'lehne',t:'Zu weit zurück',h:'So nicht: Der Oberkörper legt sich fast hin und der Griff geht zum Hals. Besser: nur leicht zurücklehnen, der Griff kommt zum unteren Rand der Brust.'},
  r_knie:{gk:'knie',t:'Knie zu früh',h:'So nicht: Auf dem Weg nach vorn kommen die Knie hoch, bevor die Hände vorbei sind. Besser: erst die Arme strecken, dann vorbeugen, dann die Knie beugen.'}
};
const FE_ID={};
[['rudergeraet','r_arme r_sitz r_lehne r_knie'],
 ['kreuz','rund weg po'],['sumo','rund innen'],['rdl khrdl khkreuz','rund knieviel weg'],['goodmorning sandbaggm','rund knieviel'],
 ['knie frontknie multipresse','innen kippen ferse halb'],['goblet airsquat khknie zercher lhoverhead sandbagkniebeuge','innen kippen ferse'],['minibandsq sumosq thruster khthruster wallball sprungknie frosch','innen'],['wandsitz','wandhoch'],
 ['aus ausfallrueck khlunge khsplit lhlunge bulgar kbausfall slingausfall','innen1 kippen1'],['stepup','innen1 kippen1'],['presse beinpresseein','innenp gesaess'],['nordic','hueftknick'],
 ['bank schraeg khbank khschraeg multibank','ell90 poHoch'],['lhdecline floorpress lhfloor ballbank','ell90'],['brustpresse schraegmasch','ell90m'],
 ['liege inclinepush declinepush knieliege slingliege ballliege wandliege','haengt poOben ell90p'],['diamant spiderman archer','haengt poOben'],
 ['schulter lhschulter lhmilitary khdrueckenein kbpress kbdoppel bandschulter sandbagpress','hohlkreuz vorbei'],['arnold khsitz schulterpresse','hohlsitz'],
 ['seit seithebenkabel ytband','schwung zuhoch ohren'],['khseit','zuhoch ohren'],['frontheben lhfrontheben frontkabel','schwung'],['vorgebeugtheben','aufrichten rund'],['revfly','zuweit ohren'],['facepull slingfacepull','fptief'],
 ['langrudern lhrudernunter khvorg kbrudernbeide tbar','aufrichten rund'],['pendlay kbrudern','rund'],['khrudern','dreht rund'],['rudern seilrudern','wippen rundsitz ohren'],['bandrudern','wippen ohren'],['ruderm','ohren'],
 ['latzug','zurueck nacken ohren'],['latzugeng latuntergriff','zurueck ohren'],['klimm klimmbreit klimmeng','halbhoch pendeln'],['australian ruderschlinge','haengtA'],['beinhebenhang','pendeln'],
 ['curl langcurl szcurl hammer zottman khalt revcurl kabelcurl kabelhammer bandcurl','schwung ellvor nichtlang'],['inclinecurl khcurlsitz','ellvor nichtlang'],['scottcurl konzcurl','nichtlang'],
 ['trizeps kabeltrizeps pushdownrev','televor tdruck'],['stirndruecken khtriz overheadtri lhtrizeps','ellaus'],
 ['dips slingdips','dtief'],['bankdip','bweg'],['fliegende khfliege butterfly','offen'],
 ['plank','haengt poOben'],['ballplank bodysaw schulterklopf','haengt poOben'],['mountain kneeup','poOben'],['seitplank seitstuetzhub','haengtS'],['reverseplank','haengtA'],
 ['crunch situp ballcrunch schraegcrunch','kopfzug'],['beinhebenliegend deadbug schraegbeinheben slingbeinheben flutter','lwshoch'],['birddog donkey','hohl4'],['kabelkick','hohl4s'],['pallof kabelholz','mitdrehen'],['bauchroller lhabrollen ballrollout','rollhohl'],['superman supermandiag','nackenlang'],
 ['hipthrust hueft khhueft lhhipbridge minibruecke','ueber fern'],['kbswing kbswing1','swhocke swarme'],['waden khwade wadenstehend wadenein sitzwaden wadenpresse','wadehalb']
].forEach(([ids,k])=>ids.split(' ').forEach(id=>{FE_ID[id]=k.split(' ')}));
// Haltung mit Fehler: erst die richtige Bewegung rechnen, dann verändern
function j3(P,e,G,id,rep=0,ph=0){
  const F=fehlerAktiv(id);if(!F)return j3Richtig(P,e,G,id,rep,ph);
  const J=j3Richtig(P,F.e?F.e(e):e,F.gk?{...G,gk:F.gk}:G,id,rep,ph);if(F.f)F.f(mod3(J),e,rep,ph);return J;
}
function fehlerBox(id){
  const l=fehlerVon(id);if(!l.length)return griffHinweis(id);const a=fehlerAktiv(id);
  return `<div class="fe-w"><p class="fe-t">Typische Fehler ansehen</p><div class="gw-l" role="group" aria-label="Richtige Bewegung oder Fehler zeigen"><button type="button" class="${a?'':'on'}" data-a="fehlerW" data-i="${id}:" aria-pressed="${!a}">Richtig</button>${l.map(v=>`<button type="button" class="${a===FE[v.k]?'on ':''}f" data-a="fehlerW" data-i="${id}:${v.k}" aria-pressed="${a===FE[v.k]}">${v.t}</button>`).join('')}</div></div>${a?`<p class="gw-h f">${X(a.h)}</p>`:griffHinweis(id)}`;
}
