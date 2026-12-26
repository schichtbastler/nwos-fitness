// Muskelfigur: Jeder Körperteil bekommt Muskeln direkt auf die Oberfläche gezeichnet und modelliert.
// Formen als Punkte [Winkel, Höhe]. Winkel 0 = vorn, 180 = hinten, plus = außen, minus = innen.
// Höhe 0 = unteres Ende (Becken, Knie, Knöchel, Ellbogen, Handgelenk), 1 = oberes Ende.
// h = wie weit sich der Muskel vorwölbt. Beim Rumpf gilt jede Form für beide Seiten.
const MF_TEILE={
  rumpf:{b:1024,l:62,beide:1,m:[
    ['brust',1.15,[[3,.85],[25,.868],[48,.866],[66,.835],[72,.785],[62,.715],[42,.675],[20,.664],[3,.685]],'q'],
    ['bauch',.55,[[2,.652],[13,.655],[25,.645],[26,.597],[13,.588],[2,.59]]],
    ['bauch',.6,[[2,.578],[14,.577],[26,.585],[26,.525],[14,.513],[2,.515]]],
    ['bauch',.6,[[2,.503],[14,.501],[26,.512],[26,.45],[14,.437],[2,.438]]],
    ['bauch',.5,[[2,.426],[14,.425],[27,.436],[27,.34],[18,.25],[8,.19],[2,.18]]],
    ['bauch',.5,[[32,.64],[52,.655],[76,.665],[92,.61],[95,.48],[98,.36],[86,.27],[62,.245],[40,.21],[31,.30],[31,.48]],'s'],
    ['hueftbeuger',.6,[[9,.15],[24,.20],[46,.235],[72,.25],[66,.17],[42,.10],[16,.06]],'s'],
    ['nacken',.6,[[178,.995],[128,.995],[104,.965],[86,.925],[92,.895],[125,.885],[155,.872],[178,.862]],'s'],
    ['ruecken',.7,[[178,.85],[156,.86],[132,.872],[118,.868],[136,.80],[156,.70],[178,.565]],'q'],
    ['ruecken',.7,[[112,.858],[126,.80],[143,.735],[126,.705],[106,.715],[95,.765],[98,.825]],'s'],
    ['lat',1.0,[[88,.76],[98,.70],[122,.69],[146,.70],[160,.62],[176,.525],[176,.40],[150,.39],[126,.43],[106,.50],[92,.60],[84,.70]],'s'],
    ['uruecken',.75,[[177,.50],[163,.44],[153,.36],[151,.285],[164,.25],[177,.235]]],
    ['gesaess',1.1,[[177,.225],[152,.262],[122,.262],[98,.215],[92,.13],[102,.04],[135,-.02],[177,-.01]],'q']]},
  oberschenkel:{b:512,l:34,m:[
    ['quad',.8,[[-14,.93],[12,.94],[22,.72],[20,.45],[9,.20],[-7,.20],[-20,.45],[-23,.72]]],
    ['quad',.8,[[20,.94],[54,.95],[84,.82],[92,.55],[76,.26],[48,.09],[20,.13],[14,.24],[26,.46],[28,.72]]],
    ['quad',.9,[[-29,.56],[-54,.50],[-72,.33],[-66,.16],[-40,.05],[-16,.10],[-13,.22],[-24,.42]]],
    ['adduktor',.6,[[-28,.95],[-66,1],[-106,.98],[-106,.64],[-94,.42],[-76,.46],[-56,.56],[-32,.66]],'s'],
    ['beuger',.8,[[177,.90],[140,.92],[108,.86],[101,.60],[104,.30],[114,.06],[132,.05],[148,.24],[177,.42]]],
    ['beuger',.8,[[-177,.90],[-140,.92],[-114,.86],[-112,.58],[-108,.30],[-116,.05],[-134,.04],[-150,.22],[-177,.40]]],
    ['gesaess',.5,[[98,1.06],[104,.95],[140,.935],[180,.915],[222,.935],[250,1.06]],'q']]},
  unterschenkel:{b:512,l:34,m:[
    ['waden',.8,[[177,.95],[140,.97],[108,.88],[96,.70],[110,.54],[142,.47],[177,.53]]],
    ['waden',.9,[[-177,.95],[-140,.97],[-106,.88],[-88,.68],[-104,.49],[-142,.42],[-177,.50]]],
    ['waden',.45,[[180,.47],[138,.44],[104,.50],[92,.42],[118,.24],[160,.12],[200,.12],[242,.24],[262,.42],[250,.46],[216,.40]]],
    ['',.45,[[8,.93],[38,.90],[48,.66],[36,.36],[14,.16],[5,.36],[4,.66]]],
    ['',.4,[[52,.90],[82,.86],[88,.62],[84,.34],[66,.20],[52,.40],[56,.66]]]]},
  oberarm:{b:512,l:23,m:[
    ['schulter.v',.5,[[-72,1.03],[-44,.86],[0,.76],[30,.68],[37,.80],[37,1.03]]],
    ['schulter.s',.5,[[41,1.03],[41,.68],[62,.57],[88,.50],[114,.57],[134,.68],[134,1.03]]],
    ['schulter.h',.5,[[138,1.03],[138,.80],[145,.70],[172,.80],[214,.90],[236,1.03]]],
    ['bizeps',1.0,[[2,.72],[30,.62],[56,.52],[60,.36],[36,.14],[14,.08],[2,.10]]],
    ['bizeps',1.0,[[-2,.72],[-32,.78],[-58,.62],[-62,.38],[-38,.14],[-14,.08],[-2,.10]]],
    ['trizeps',.9,[[172,.76],[136,.64],[108,.50],[94,.36],[112,.20],[142,.16],[164,.34],[174,.52]]],
    ['trizeps',.9,[[178,.74],[212,.84],[248,.80],[268,.52],[254,.24],[218,.13],[190,.30],[179,.50]]],
    ['',.35,[[62,.48],[84,.42],[90,.30],[72,.12],[48,.10],[58,.26]]]]},
  unterarm:{b:512,l:21,m:[
    ['unterarm',.6,[[4,.96],[44,.99],[74,.90],[72,.62],[46,.30],[18,.24],[4,.50]]],
    ['unterarm',.55,[[80,.94],[122,.96],[136,.70],[118,.32],[90,.22],[78,.50]]],
    ['unterarm',.55,[[142,.94],[200,.95],[214,.66],[192,.30],[152,.24],[143,.52]]],
    ['unterarm',.6,[[-4,.92],[-50,.96],[-118,.92],[-134,.62],[-104,.30],[-52,.20],[-8,.34]]]]},
  schulter:{b:512,l:10,m:[
    ['schulter.v',.6,[[36,.98],[4,1.02],[-60,.98],[-84,.60],[-50,.14],[10,.02],[36,.10],[42,.5]]],
    ['schulter.s',.7,[[44,1.02],[90,1.04],[136,1.02],[132,.5],[118,.04],[90,-.04],[62,.04],[48,.5]]],
    ['schulter.h',.6,[[144,1.02],[200,1.02],[256,.96],[262,.56],[228,.12],[176,.02],[142,.10],[139,.5]]]]},
  hals:{b:512,l:12,m:[
    ['nacken',.4,[[180,1.04],[126,1.02],[98,.60],[84,.10],[92,-.04],[180,-.04],[268,-.04],[276,.10],[262,.60],[234,1.02]]],
    ['',.35,[[96,1.02],[66,1.04],[28,.20],[12,.02],[34,-.04],[58,.24]]],
    ['',.35,[[-96,1.02],[-66,1.04],[-28,.20],[-12,.02],[-34,-.04],[-58,.24]]]]}
};
const MF_FARBE={haut:'#8d98a4',grau:'#7d8894',fuge:'#46505b',h:'#c01608',n:'#e07708'};
// Zeichnet Farbe, Leuchten und Höhe eines Körperteils. p = Hauptmuskeln, s = Hilfsmuskeln
function mfZeichnen(teil,p,s){
  const D=MF_TEILE[teil],W=D.b,H=512,cv=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},
    F=cv(),L=cv(),B=cv(),A=cv(),[f,l,b,a]=[F,L,B,A].map(c=>c.getContext('2d',{willReadFrequently:true}));
  f.fillStyle=MF_FARBE.haut;f.fillRect(0,0,W,H);[l,b,a].forEach(c=>{c.fillStyle='#000';c.fillRect(0,0,W,H)});
  const pfad=(c,P,k)=>{ // geschlossene, weiche Kurve durch die Seitenmitten; k schrumpft zur Mitte hin
    const mx=P.reduce((q,x)=>q+x[0],0)/P.length,my=P.reduce((q,x)=>q+x[1],0)/P.length,Q=P.map(q=>[mx+(q[0]-mx)*k,my+(q[1]-my)*k]),n=Q.length,mi=i=>[(Q[i][0]+Q[(i+1)%n][0])/2,(Q[i][1]+Q[(i+1)%n][1])/2],w=(u,v,t)=>[u[0]*(1-t)+v[0]*t,u[1]*(1-t)+v[1]*t];
    c.beginPath();
    for(let i=0;i<n;i++){const e=Q[i],v=w(e,mi((i+n-1)%n),.7),z=w(e,mi(i),.7);if(i)c.lineTo(...v);else c.moveTo(...v);c.quadraticCurveTo(e[0],e[1],z[0],z[1])}
    c.closePath();
  };
  let aktiv=false;
  D.m.forEach(([m,h,punkte,faser])=>{
    const an=m&&mTrifft(p,m)?'h':m&&mTrifft(s,m)?'n':'';if(an)aktiv=true;
    (D.beide?[1,-1]:[1]).forEach(g=>[-1,0,1].forEach(um=>{
      const P=punkte.map(([w,u])=>[(g*w/360+um)*W,(1-u)*H]),x0=Math.min(...P.map(q=>q[0])),x1=Math.max(...P.map(q=>q[0])),y0=Math.min(...P.map(q=>q[1])),y1=Math.max(...P.map(q=>q[1]));
      if(x1<0||x0>W)return;
      pfad(f,P,1);f.fillStyle=an?MF_FARBE[an]:MF_FARBE.grau;f.fill();
      // Fasern: längs, quer (q) oder schräg (s)
      f.save();f.clip();const mx=(x0+x1)/2,my=(y0+y1)/2,r=Math.hypot(x1-x0,y1-y0)/2+4,wi=faser==='q'?Math.PI/2-.28*g:faser==='s'?.55*g:0;
      f.translate(mx,my);f.rotate(wi);
      for(let x=-r,i=0;x<r;x+=3.4,i++){f.strokeStyle=i%2?'rgba(255,255,255,.22)':'rgba(20,12,16,.30)';f.lineWidth=1.3;f.beginPath();f.moveTo(x,-r);f.quadraticCurveTo(x*1.18,0,x,r);f.stroke()}
      f.restore();
      pfad(f,P,1);f.strokeStyle=an?'rgba(70,14,10,.75)':MF_FARBE.fuge;f.lineWidth=3;f.stroke();
      pfad(l,P,an?.985:1);l.fillStyle=an?MF_FARBE[an]:'#000';l.fill();if(!an){pfad(a,P,1);a.fillStyle='#000';a.fill()}
      for(let i=0;i<14;i++){const k=1-i/14,v=Math.round(200*h*Math.sqrt(1-k*k)+(i?8:0));[b,an?a:null].forEach(c=>{if(!c)return;pfad(c,P,k);c.fillStyle=`rgb(${v},${v},${v})`;c.fill()})}
    }));
  });
  return {F,L,B,aktiv,hoehe:b.getImageData(0,0,W,H).data,wirkt:a.getImageData(0,0,W,H).data,W,H};
}
// Höhe an einer Stelle der Oberfläche (x rundum 0..1, u von unten 0..1)
const mfLesen=(Z,q,x,u)=>{const i=Math.min(Z.W-1,Math.floor((x-Math.floor(x))*Z.W)),j=Math.max(0,Math.min(Z.H-1,Math.floor((1-u)*Z.H)));return Z[q][(j*Z.W+i)*4]/200};
// Wölbung: angespannt dicker und kürzer, locker flacher und länger
const mfWoelbung=(h,wirkt,e)=>wirkt>0?h*.72*(1+.95*e)*Math.pow(Math.min(1,h),.55*e):h*.85;
// Rumpf der Muskelfigur: Halbmesser [vorn-hinten, seitlich] je Höhe, dazwischen weich verbunden
const MF_RUMPF=[[0,2.4,4],[.04,4.6,7.4],[.10,6.3,8.9],[.18,6.8,9.3],[.30,6.2,8.4],[.44,6.3,8.2],[.58,7.4,9.9],[.72,8.3,11.6],[.82,8.1,12.1],[.88,7.2,11.4],[.93,5.8,8.6],[.97,4.9,6.3],[1,4.2,4.4]];
const mfRumpf=u=>mfKurve(MF_RUMPF,u);
const mfKurve=(K,u)=>{
  let i=1;while(i<K.length-1&&u>K[i][0])i++;
  const a=K[i-1],b=K[i],v=K[Math.max(0,i-2)],n=K[Math.min(K.length-1,i+1)],h=b[0]-a[0],t=Math.max(0,Math.min(1,(u-a[0])/h));
  return a.slice(1).map((_,i)=>i+1).map(j=>{const m0=(b[j]-v[j])/(b[0]-v[0])*h,m1=(n[j]-a[j])/(n[0]-a[0])*h,t2=t*t,t3=t2*t;return (2*t3-3*t2+1)*a[j]+(t3-2*t2+t)*m0+(-2*t3+3*t2)*b[j]+(t3-t2)*m1});
};
// Kopf der Muskelfigur: je Höhe Abstand nach vorn, nach hinten und zur Seite
const MF_KOPF=[[0,3.4,-2.2,.5],[.03,4.5,-.6,1.7],[.09,5.1,1.2,2.8],[.18,5.2,2.9,3.75],[.28,5.15,4.0,4.4],[.40,5.1,5.1,4.8],[.52,5.15,6.1,5.0],[.64,5.45,6.7,5.15],[.76,5.1,6.6,5.0],[.86,4.1,5.7,4.25],[.93,2.8,4.4,3.2],[.98,1.1,2.6,1.75],[1,-.6,.8,.1]];
// Glättet das Licht an der Naht, an der die Fläche rundum wieder zusammentrifft
function mfNaht(g,seg){
  const na=g.attributes.normal,n=na.count;
  for(let i=0;i+seg<n;i+=seg+1){const b=i+seg,x=na.getX(i)+na.getX(b),y=na.getY(i)+na.getY(b),z=na.getZ(i)+na.getZ(b),l=Math.hypot(x,y,z)||1;na.setXYZ(i,x/l,y/l,z/l);na.setXYZ(b,x/l,y/l,z/l)}
  na.needsUpdate=true;return g;
}
