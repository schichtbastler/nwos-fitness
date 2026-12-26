// Körperkarte „Vorne / Hinten“: gezeichnete Muskeln statt Ovale.
// Jede Form ist die Körperhälfte rechts der Mittellinie (x > 0), die andere Seite wird gespiegelt.
const KK_UMRISS='M0,3C7.2,3 11,8.2 11,16.5C11,18 11,19.3 10.8,20.4C13,19.4 13.2,24.6 10.6,26.6C10.2,30.2 9.2,32.6 7.7,34.4L7.8,43C11,49.5 18,52 25,53.5C33.5,55 38,63 38.5,73C39,83 43,92 45,101C48,113 51.5,128 53,142C56,148 59,153 58,159C57.5,163 55,168 51.5,167.5C47.5,167 46,158 46.5,149C42,138 36,125 34.5,112C32.5,102 29.5,93 27.5,86C26.5,97 21.5,105 21,115C21,122 25,130 26,140C28,156 26,172 22.8,187C22,194 24.5,202 24,212C23.5,226 18,236 17,246C18.5,251 22,255 20,258.5C16,260.5 11,260 8,259C7,254 8.5,249 8.5,244C6,232 4.5,219 5.5,207C6.5,198 6,192 5,184C3,168 2,152 1.2,139L0,137Z';
const KK_FASER={
  arm:'M38,112C41,122 45,133 48,142M42,109C45,120 48,131 50,141'
};
// [Muskel, Seite, Form, Faserlinien]
const KK_MUSKELN=[
  ['nacken','f','M2.5,41L6.6,44.5C10,50 17,52.3 23.5,53.8C17,56 10,57.5 5,57.5C3.8,53 2.8,47 2.5,41Z','M7,50C11,53 15,54 19,54.5'],
  ['schulter.v','f','M24.5,54.8C26.5,55 28.2,55.4 29.6,56C32.6,63 34,72 33.6,82.2L32.8,83C30.5,76 28.5,68 25.5,61C24,58.5 23.5,56.5 24.5,54.8Z','M27.5,58C29.5,66 31.5,74 32.6,80'],
  ['schulter.s','f','M30.7,56.5C35.3,59.5 37.7,66 37.8,73C37,77.5 35.8,79.8 34.6,81.3C34.9,72 33.6,63.5 30.7,56.5Z','M34,62C35.5,67 36.3,72 36,76'],
  ['brust','f','M.8,61C6,57.5 15,56.5 22.5,59.5C26.5,63 28.5,70 28,76C23,84 9,86 .8,81.5Z','M2,66C10,63 18,63 25,68M2,71C10,70 18,70 26.5,72.5M2,76C10,77.5 18,77 26,75.5'],
  ['bizeps','f','M30.2,81.5C35,81 39,86 40.5,94C41.8,100 41.5,105 39.5,109C35.5,107 32.6,99 30.8,91C30,87 29.6,84 30.2,81.5Z','M33,84C35,92 37,99 39,105M36,84C38,91 39.5,97 40,102'],
  ['unterarm','f','M35.6,111C39,107.5 43,103.5 45,105.5C48.5,117 51.3,130 52,142L47.2,145C42.5,135 36.8,124 35.6,111Z',KK_FASER.arm],
  ['bauch','f','M.8,86C4,87 7.5,86.5 9.8,85.5Q10.6,90.5 10.2,94.5Q5,96.5 .8,95.5ZM.8,97.3Q5.5,98.3 10.2,96.5Q10.7,101.5 10.4,105.5Q5,107.3 .8,106.5ZM.8,108.3Q5.5,109 10.4,107.4Q10.6,112 10.2,116.5Q5,118 .8,117.3ZM.8,119.2Q5.5,119.8 10,118.5C9.5,125 5,132 .8,135Z',''],
  ['bauch','f','M12,86C17,86 22,83 26,80.5C25.5,94 20,103 19.3,114C19.3,120 20.8,124 22.6,128.5C17.5,127 13.5,122.5 12,117.5Q12.8,101 12,86Z','M13,92C17,91 21,89 24.5,86M13,99C16,98.5 20,96.5 22.5,93.5M13,106C15.5,105.5 18,104 20,102M13,113C15,112.5 17,111.5 18.8,110'],
  ['hueftbeuger','f','M11.5,121C15,126.5 19.5,129.3 23.6,131.5C22.5,136 17.5,140.5 13,142C8.5,141 5,138.5 2.5,135.5C7,132 10.5,127 11.5,121Z','M12.5,126C12.5,131 11,136 8.5,138.5M16.5,129.5C16,134 14.5,138 12.5,140.5'],
  ['adduktor','f','M2,138C5,141.5 8,143.5 10.5,144C8.5,152 8,161 6.6,172C4,160 2.5,149 2,138Z','M4,143C5,151 5.8,158 6.3,165'],
  ['quad','f','M13.5,144.5C17.5,151 18.5,166 16,180C14,185 11.5,184 10.6,178C9,166 9.5,152 13.5,144.5Z','M13.6,149C12.8,160 12.8,171 13.4,181M13.8,149C15.8,160 15.8,171 14.3,181'],
  ['quad','f','M24.5,135C27.3,151 26,169 21.8,186C19.5,189 17,187 17.3,181C20,166 19.3,152 15,143C19,141 22,138.5 24.5,135Z','M22.5,141C24.5,154 23.5,168 20,183M19.5,144C22,155 21.8,167 19,180'],
  ['quad','f','M8.6,166C9,175 10,182 12.5,187.5C10,192 6.8,190 6.2,184C6,178 7,171 8.6,166Z','M8,173C8.2,179 9,184 10.5,188'],
  ['waden','f','M7.3,203C5.3,213 6.3,225 9.3,236C10.3,226 9.8,212 7.3,203Z',''],
  ['','f','M21.7,199C24.3,211 21.5,226 17,241C14.5,235 14,225 15,216C16.5,209 19,204 21.7,199Z','M21,205C21,216 19,227 16.5,236M18.5,208C17.5,217 16.5,226 16,232'],
  ['nacken','b','M.6,37.5L6.4,39.5C7,48 16,52 24.5,54.2C17,58.5 8,60.5 .6,60.5Z','M2.5,43C4,50 9,55 16,56.5M2.5,50C5,54.5 8,57 11,58'],
  ['ruecken','b','M.6,62.5C8,62.5 15,60.5 20,58.3C16,69 6.5,85 .6,99Z','M2,66C8,66 13,64 17.5,62M2,73C6,72.5 10,70.5 13.5,68.5M2,81C4.5,80 7,78 9.5,76M2,89L5.5,85'],
  ['schulter.h','b','M24.8,55C26.6,55.1 28.2,55.5 29.6,56C32.6,63 34,72 33.6,81.4L32.8,82C31,75.5 28,68 22.5,59.5C22.8,57 23.5,55.8 24.8,55Z','M26,58.5C29.5,66 31.5,73 32.6,79'],
  ['schulter.s','b','M30.7,56.5C35.3,59.5 37.7,66 37.8,73C37,77.5 35.8,79.6 34.6,80.7C34.9,72 33.6,63.5 30.7,56.5Z','M34,62C35.5,67 36.3,72 36,76'],
  ['ruecken','b','M21.3,60.5C26.5,66 29.5,73 30.3,79C24,80.5 16.5,78 12,74.5C16,70 19.5,65.5 21.3,60.5Z','M16,73C19,70 21,67 22.3,64M20,75.5C22.5,73 24,70.5 25,68'],
  ['lat','b','M11,76.5C16,80.5 23,82.7 28,81.3C27.5,96 21.5,104 20,114C13,113.5 6.5,109.5 2.8,104C3,97 7,86 11,76.5Z','M12.5,81C10,90 9,98 10,107M17.5,83.5C14.5,92 13.5,101 14.5,110.5M23,84.5C20,93 18,101 18,111'],
  ['uruecken','b','M.8,102C4,108.5 9.5,113.5 12,116.5C12,123 6,129 .8,135.5Z','M3,108C4.5,115 4.5,122 3,129M6.5,113C7.5,118 7,122 6,125.5'],
  ['trizeps','b','M35.3,80.5C39,85 42,94 43.5,103C42.5,107 40.5,106.5 39.5,103C37.5,96 35.5,88 35.3,80.5Z','M37,86C39,92 41,98 42,103'],
  ['trizeps','b','M30.3,83.5C32,83 33.3,82 34,81.5C34.5,90 36.5,98 38.5,104.5C38.5,108.5 36.5,108.5 35,105C32.5,98.5 30.5,91 30.3,83.5Z','M32.3,86C33.5,93 35,99 37,105'],
  ['unterarm','b','M35.6,111C39,107.5 43,103.5 45,105.5C48.5,117 51.3,130 52,142L47.2,145C42.5,135 36.8,124 35.6,111Z',KK_FASER.arm],
  ['gesaess','b','M.8,137C5,127 12,120.5 19.5,121C25.5,127 28,139 25,148.5C18,155.5 7,155 .8,149.5Z','M4,136C10,136 18,140 23,146M8,130C14,131 20,135 25,141M3,143C8,143.5 14,147 18,151'],
  ['beuger','b','M13.5,155C18,155.5 22.5,153.5 25.5,150.5C27,166 24.5,181 21,195C18,193 14.5,177 13.5,155Z','M17,157C17.5,169 19,181 20.5,190M21.5,155.5C22.5,166 22.3,178 21.5,188'],
  ['beuger','b','M2.8,153C6,155 9.5,156 12.3,155.5C13.5,171 13.3,184 8,197C5,184 3,168 2.8,153Z','M6,157C6.5,168 7.3,180 8,190M9.5,157.5C10.5,168 10.3,179 9,189'],
  ['waden','b','M15.3,199C20.5,196 24,204 23.3,214C22.5,222.5 18.5,227 15.5,227Z','M18,201C19,210 18.5,218 17,225M21,203C21.5,210 21,216 19.5,222'],
  ['waden','b','M14,199C8.5,196 5.2,204 6.2,215C7,224.5 11,229 14,228.5Z','M11.5,201C10.5,210 11,219 12.5,226M8.5,203C7.8,210 8.3,217 9.8,223'],
  ['waden','b','M8.5,227.5C11,231 17,231 21,226C19.5,235 17,241 16,246.5L9.8,246.5C9.3,240 8,234 8.5,227.5Z','']
];
// Die Schulter hat drei Teile: v = vorn, s = seitlich, h = hinten. Quellen: doku/UEBUNGSTEXTE.md
const MN_TEIL={'schulter.v':'Schulter vorn','schulter.s':'Schulter seitlich','schulter.h':'Schulter hinten'};
// Welche Teile arbeiten vor allem, und nach dem Strich: welche etwas weniger.
// Was hier fehlt, ist nicht gut belegt oder fordert die ganze Schulter. Dann leuchtet alles.
const SCHULTER_TEILE={};
Object.entries({
  'vs':'schulter lhschulter arnold khsitz lhmilitary kbpress schulterpresse kbdoppel khdrueckenein sandbagpress bandschulter kbcleanpress pike khthruster thruster wallball cleanpress',
  's/vh':'seit khseit seithebenkabel ytband',
  'v/s':'frontheben frontkabel lhfrontheben',
  'h/s':'vorgebeugtheben revfly bandpull',
  's/v':'aufrechtrudern',
  'h':'facepull slingfacepull dschulter',
  'v':'engbank diamant bankdip khbankeng slingdips serratus'
}).forEach(([t,ids])=>ids.split(' ').forEach(id=>SCHULTER_TEILE[id]=t));
// Muskeln einer Übung zum Zeichnen: „schulter“ wird durch die beteiligten Teile ersetzt
function muskelBild(e){
  const p=(e.p||[]).filter(Boolean),s=(e.s||[]).filter(Boolean),t=SCHULTER_TEILE[e.id]||(p.includes('brust')&&s.includes('schulter')?'v':'');
  if(!t||!(p.includes('schulter')||s.includes('schulter')))return {p,s};
  const [h,n]=t.split('/').map(x=>[...x].map(c=>'schulter.'+c)).concat([[]]),tausch=a=>a.flatMap(k=>k==='schulter'?h:k);
  return {p:tausch(p),s:p.includes('schulter')?[...tausch(s),...n]:tausch(s)};
}
const mTrifft=(liste,k)=>liste.includes(k)||liste.includes(k.split('.')[0]);
// Zusatz für die Namensliste, zum Beispiel „Schultern: vorn, seitlich“
function schulterText(e,k){
  if(k!=='schulter')return '';
  const b=muskelBild(e),l=(e.p.includes(k)?b.p:b.s).filter(x=>MN_TEIL[x]).map(x=>MN_TEIL[x].split(' ')[1]);
  return l.length?': '+l.join(', '):'';
}
function mapSvg(p,s){
  const kl=k=>mTrifft(p,k)?'kk-h':mTrifft(s,k)?'kk-n':'kk-o',nm=a=>[...new Set(a)].map(k=>MN[k]||MN_TEIL[k]).filter(Boolean).join(', '),
    lb=[nm(p)&&'Hauptmuskeln: '+nm(p),nm(s.filter(k=>!mTrifft(p,k)))&&'Unterstützend: '+nm(s.filter(k=>!mTrifft(p,k)))].filter(Boolean).join('. ');
  let o=`<svg class="mm kk" viewBox="0 0 280 274" role="img" aria-label="Beanspruchte Muskeln. ${lb}">`;
  [[70,'f','Vorne'],[210,'b','Hinten']].forEach(([c,v,l])=>{
    const kinn=v==='f'?'<path class="kk-f" d="M9.6,29.5C8.6,33.6 4.5,38 0,38.2"/>':'',teil=KK_MUSKELN.filter(m=>m[1]===v),
      halb=`<path class="kk-k" d="${KK_UMRISS}"/>`+kinn+teil.map(m=>`<path class="${kl(m[0])}" data-m="${m[0]}" d="${m[2]}"/>${m[3]?`<path class="kk-f" d="${m[3]}"/>`:''}`).join('');
    o+=`<g transform="translate(${c} 0)">${halb}</g><g transform="translate(${c} 0) scale(-1 1)">${halb}</g><text x="${c}" y="272" text-anchor="middle" font-size="10" fill="var(--mut)">${l}</text>`;
  });
  return o+'</svg>';
}
