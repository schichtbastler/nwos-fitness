// Bilder zu Griffweite und Stand, von oben gesehen. Die gestrichelten Linien zeigen die Schulterbreite.
const GS_RUECKEN=new Set('knie multipresse lhlunge goodmorning lhwade'.split(' ')); // Stange liegt hinten auf den Schultern
const GS_M=1.25; // Maßstab: G.gw und G.sw rechnen mit 24 für die halbe Schulterbreite
function gsKoerper(y,blass){
  return `<g class="${blass?'gs-b':''}"><ellipse class="gs-k" cx="80" cy="${y}" rx="39" ry="12.5"/><ellipse class="gs-h" cx="80" cy="${y-2}" rx="10" ry="12"/></g>`;
}
const gsLinien=(a,b)=>[-1,1].map(d=>`<path class="gs-l" d="M${80+d*24*GS_M},${a}V${b}"/>`).join('');
// Eine Hand, gezeichnet als rechte Hand (Daumen links). d=-1 spiegelt zur linken
function gsHand(art,x,y,d,dreh=0){
  const f=(n,g)=>[...Array(n)].map((_,i)=>g(i)).join('');
  const b={
    // Handrücken: Knöchel vorn, Daumen unter der Stange nach innen
    O:`<path class="gs-d" d="M-7,3C-12,3 -13,-2 -10,-4"/><path class="gs-f" d="M-8,-5C-8,-9 8,-9 8,-5L7,9C6,14 -6,14 -7,9Z"/>${f(3,i=>`<path class="gs-s" d="M${-4+i*4},-8V-1"/>`)}`,
    // Handfläche: Finger kommen von hinten über die Stange, Daumen außen
    U:`<path class="gs-d" d="M7,4C13,3 13,-3 9,-5"/><path class="gs-i" d="M-8,-2L-7,9C-6,14 6,14 7,9L8,-2Z"/>${f(4,i=>`<rect class="gs-f" x="${-8+i*4.05}" y="-7" width="3.7" height="11" rx="1.8"/>`)}`,
    // Faust von oben: Griff zeigt nach vorn, Daumen oben
    N:`<path class="gs-f" d="M-5,-9C-6,-13 7,-13 8,-8L8,8C7,13 -5,13 -5,8Z"/><path class="gs-i" d="M-7,5C-9,-3 -5,-9 0,-9C4,-9 4,-5 1,-4C-2,-3 -2,2 -2,6Z"/>`,
    // flache Hand, Finger nach vorn
    H:`<rect class="gs-f" x="-7.5" y="-3" width="15" height="14" rx="5"/>${f(4,i=>`<rect class="gs-f" x="${-7.4+i*3.9}" y="${[-13,-16,-15,-11][i]}" width="3.4" height="16" rx="1.7"/>`)}<path class="gs-d" d="M-6,7L-12,0"/>`
  }[art];
  return `<g transform="translate(${x} ${y}) rotate(${dreh}) scale(${d} 1)">${b}</g>`;
}
function gsGriff(G,id){
  const hinten=GS_RUECKEN.has(id),vorn=id==='frontknie',art=G.k==='K'?'O':G.k||(vorn?'O':'H'),
    w=(/außerhalb/.test(G.w||'')?31:G.gw||24)*GS_M,ky=hinten?74:98,y=hinten?84:vorn?80:34,stange=['bb','sz'].includes(G.wt),kurz=['db','kb'].includes(G.wt),eng=G.gw&&G.gw<12;
  let g=gsKoerper(ky)+(G.gw?gsLinien(12,hinten?108:96):'');
  if(!hinten&&!vorn)g+=[-1,1].map(d=>`<path class="gs-a" d="M${80+d*33},${ky-1}Q${80+d*(Math.max(w,33)+7)},${(ky+y)/2+8} ${80+d*w},${y+10}"/>`).join('');
  if(art==='H')g+='';
  else if(kurz)g+=[-1,1].map(d=>{const q=art==='N';return `<g transform="translate(${80+d*w} ${y})${q?' rotate(90)':''}"><path class="gs-e" d="M-15,0H15"/><rect class="gs-g" x="-20" y="-7" width="7" height="14" rx="2"/><rect class="gs-g" x="13" y="-7" width="7" height="14" rx="2"/></g>`}).join('');
  else if(art==='N')g+=[-1,1].map(d=>`<path class="gs-e" d="M${80+d*w},${y-15}V${y+15}"/>`).join('')+`<path class="gs-e d" d="M${80-w},${y-15}L80,${y-24}L${80+w},${y-15}"/>`;
  else g+=`<path class="gs-e" d="M${stange?6:80-w-16},${y}H${stange?154:80+w+16}"/>`+(stange?[8,143].map(x=>`<rect class="gs-g" x="${x}" y="${y-15}" width="9" height="30" rx="2"/>`).join(''):'');
  g+=[-1,1].map(d=>gsHand(art,80+d*w,y,d,eng?-d*32:0)).join('');
  const was=hinten?'Stange auf dem oberen Rücken':vorn?'Stange vorn auf den Schultern':{O:'Du siehst deine Handrücken',U:'Du siehst deine Handflächen',N:'Handflächen zueinander',H:'Handflächen liegen auf'}[art];
  return gsKarte('Griff',G.w||String(G.g).split(/[,(]/)[0].trim(),was,g,stange||w>50?'0 2 160 120':'14 9 132 104');
}
function gsStand(G){
  const schritt=/Schrittlänge/.test(G.s||''),x=G.sw*GS_M,aus=G.sw>=38?26:9;
  const schuh=(cx,cy,d,r)=>`<g transform="translate(${cx} ${cy}) rotate(${d*r}) scale(${d} 1)"><path class="gs-f" d="M-2,-19C5,-19 8,-12 7.5,-4C7,1 5.5,4 6,10C6.3,16 4,19 0,19C-4.5,19 -6.3,16 -6,10C-5.7,4 -7,0 -7.5,-6C-8,-13 -7,-19 -2,-19Z"/><path class="gs-s" d="M-4,-6H4.5M-4,-2H4.2M-3.8,2H4"/><path class="gs-i" d="M-3.8,6H4C5,13 3,16.5 0,16.5C-3.2,16.5 -4.600,13 -3.8,6Z"/></g>`;
  const g=gsKoerper(60,1)+gsLinien(10,110)+(schritt?schuh(80-x,30,-1,3)+schuh(80+x,92,1,3):schuh(80-x,60,-1,aus)+schuh(80+x,60,1,aus));
  return gsKarte('Stand',G.s,schritt?'Ein Fuß vorn, einer hinten':G.sw>=38?'Zehen deutlich nach außen':'Zehen leicht nach außen',g,schritt?'14 5 132 110':G.sw>=38?'8 9 144 108':'28 21 104 78');
}
const gsKarte=(t,wert,was,g,aus)=>`<figure class="gs"><svg viewBox="${aus}" role="img" aria-label="${t}: ${X(wert)}. ${was}">${g}</svg><figcaption><b>${t}: ${X(wert)}</b><span>${was}</span></figcaption></figure>`;
function setupBild(G,id){
  const griff=G.gw||(G.wt==='db'&&G.k),stand=G.sw;
  if(!griff&&!stand)return '';
  return `<div class="gs-w${griff&&stand?' zwei':''}">${griff?gsGriff(G,id):''}${stand?gsStand(G):''}</div>${G.gw||stand?'<p class="m gs-n">Von oben gesehen. Gestrichelt: deine Schulterbreite.</p>':''}`;
}
// Kniebeuge von vorn: Die Knie bewegen sich in Richtung der Fußspitzen
function axis(P,e,G){
  const d=P.gx===2?1-e:e,sw=(G&&G.sw)||24;
  const bein=s=>{
    const hx=80+s*13,fx=80+s*sw*1.1,kx=fx+s*(1+6*d)-s*4*(1-d),hy=14+20*d,ky=50+6*d;
    return `<path class="gs-l" d="M${fx+s*8},100L${fx+s*4},${ky-30}"/><path class="gs-a b" d="M${hx},${hy}L${kx},${ky}"/><path class="gs-a u" d="M${kx},${ky}L${fx},90"/><circle class="gs-f" cx="${kx}" cy="${ky}" r="6.5"/><path class="gs-f" d="M${fx-6},90C${fx-6},84 ${fx+6},84 ${fx+6},90L${fx+s*4+8},101C${fx+s*4+9},106 ${fx+s*4-9},106 ${fx+s*4-8},101Z"/>`;
  };
  return `<svg viewBox="14 4 132 106" role="img" aria-label="Knie von vorn: Sie zeigen in Richtung der Fußspitzen"><path class="gs-k" d="M60,${8+20*d}H100L97,${22+20*d}H63Z"/>${bein(-1)}${bein(1)}</svg>`;
}
