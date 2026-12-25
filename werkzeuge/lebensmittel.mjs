// Liest die offizielle BLS-Datei (.xlsx oder .zip von https://blsdb.de/download) ein und schreibt
// daraus einen kleinen Auszug nach src/statisch/lebensmittel.json.
// Aufruf: node werkzeuge/lebensmittel.mjs PFAD-ZUR-DATEI
import {readFileSync,writeFileSync} from 'node:fs';
import {inflateRawSync} from 'node:zlib';
import {join,dirname} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';

export const FELDER=['ENERCC','PROT625','CHO','FAT','FIBT','SUGAR','NACL'];
export const QUELLE='Max Rubner-Institut (2025): Bundeslebensmittelschlüssel (BLS), Version 4.0, Lizenz CC BY 4.0';

function zip(buf){
  let p=buf.length-22;while(p>=0&&buf.readUInt32LE(p)!==0x06054b50)p--;
  if(p<0)throw new Error('Das ist keine ZIP- oder Excel-Datei.');
  const aus=new Map();let o=buf.readUInt32LE(p+16);
  for(let n=buf.readUInt16LE(p+10);n>0;n--){
    const nl=buf.readUInt16LE(o+28),name=buf.toString('utf8',o+46,o+46+nl),art=buf.readUInt16LE(o+10),len=buf.readUInt32LE(o+20),l=buf.readUInt32LE(o+42);
    aus.set(name,()=>{const s=l+30+buf.readUInt16LE(l+26)+buf.readUInt16LE(l+28),d=buf.subarray(s,s+len);return art?inflateRawSync(d):d});
    o+=46+nl+buf.readUInt16LE(o+30)+buf.readUInt16LE(o+32);
  }
  return aus;
}
const text=s=>s.replace(/&#x([0-9a-f]+);/gi,(_,h)=>String.fromCodePoint(parseInt(h,16))).replace(/&#(\d+);/g,(_,d)=>String.fromCodePoint(+d)).replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,'&');
const inhalt=x=>[...x.matchAll(/<(?:\w+:)?t(?:\s[^>]*)?>([\s\S]*?)<\/(?:\w+:)?t>/g)].map(m=>text(m[1])).join('');
const spalte=r=>{let n=0;for(const c of r)n=n*26+c.charCodeAt(0)-64;return n-1};

function* zeilen(xml,texte){
  const zelle=/<(?:\w+:)?c\s([^>]*?)(?:\/>|>([\s\S]*?)<\/(?:\w+:)?c>)/g;
  let p=0;
  for(;;){
    const a=xml.slice(p).search(/<(?:\w+:)?row[\s>]/);if(a<0)return;
    const s=p+a,e=xml.indexOf('row>',s+5);if(e<0)return;
    const teil=xml.slice(s,e),z=[];let m,k=0;zelle.lastIndex=0;
    while((m=zelle.exec(teil))){
      const r=/\br="([A-Z]+)\d+"/.exec(m[1]),t=(/\bt="(\w+)"/.exec(m[1])||[])[1],b=m[2]||'';
      const i=r?spalte(r[1]):k;k=i+1;
      const v=(/<(?:\w+:)?v>([\s\S]*?)<\/(?:\w+:)?v>/.exec(b)||[])[1];
      z[i]=t==='s'?texte[+v]:t==='inlineStr'?inhalt(b):v==null?'':text(v);
    }
    yield z;p=e+4;
  }
}
// Leer oder „-“ heißt: kein Wert bekannt. Spuren und Werte unter der Messgrenze zählen als 0.
export function wert(x,k){
  const s=String(x==null?'':x).trim();
  if(s===''||s==='-')return null;
  if(/^(TR|<\s*LO[QD](\s*or\s*<\s*LO[QD])?)$/i.test(s))return 0;
  const n=Number(s.replace(',','.'));if(!Number.isFinite(n)||n<0)return null;
  return +n.toFixed(k===0?0:k===6?2:1);
}
export function einlesen(buf){
  let z=zip(buf);
  const innen=[...z.keys()].find(n=>/Daten.*\.xlsx$/i.test(n));if(innen)z=zip(z.get(innen)());
  const ss=z.get('xl/sharedStrings.xml'),texte=ss?[...ss().toString('utf8').matchAll(/<(?:\w+:)?si>([\s\S]*?)<\/(?:\w+:)?si>/g)].map(m=>inhalt(m[1])):[];
  for(const blatt of [...z.keys()].filter(n=>/^xl\/worksheets\/[^/]+\.xml$/.test(n)).sort()){
    let sp=null,aus=0;const d=[],ids=new Set();let n=0;
    for(const r of zeilen(z.get(blatt)().toString('utf8'),texte)){
      if(!sp){
        if(++n>20)break;
        const h=Array.from(r,x=>String(x==null?'':x).trim());
        const code=h.findIndex(x=>/^BLS[ -]?Code$/i.test(x)),name=h.findIndex(x=>/^Lebensmittelbezeichnung/i.test(x));
        if(code<0||name<0)continue;
        const w=FELDER.map(f=>h.findIndex(x=>x.startsWith(f+' ')&&!/Datenherkunft|Referenz/.test(x)));
        const fehlt=FELDER.filter((_,i)=>w[i]<0);if(fehlt.length)throw new Error('Spalten fehlen: '+fehlt.join(', '));
        const einheit=i=>(/\[([^\]]+)\]/.exec(h[w[i]])||[])[1]||'';
        FELDER.forEach((f,i)=>{if(!(i?/^g\s*\/\s*100\s*g$/i:/^kcal\s*\/\s*100\s*g$/i).test(einheit(i)))throw new Error(`Unerwartete Einheit bei ${f}: ${einheit(i)}`)});
        sp={code,name,w};continue;
      }
      const c=String(r[sp.code]||'').trim(),b=String(r[sp.name]||'').trim().replace(/\s+/g,' ');
      if(!c&&!b)continue;
      const v=sp.w.map((i,k)=>wert(r[i],k));
      if(!/^[A-Z][A-Z0-9]{6}$/.test(c)||!b||ids.has(c)||v[0]==null){aus++;continue}
      ids.add(c);d.push([c,b,...v]);
    }
    if(d.length)return {q:QUELLE,v:'4.0',d,aus};
  }
  throw new Error('Keine Lebensmittel gefunden. Ist das die Datei BLS_4_0_Daten_2025_DE.xlsx?');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  if(!process.argv[2]){console.error('Aufruf: node werkzeuge/lebensmittel.mjs PFAD-ZUR-DATEI');process.exit(1)}
  const r=einlesen(readFileSync(process.argv[2])),j='{"q":'+JSON.stringify(r.q)+',"v":"'+r.v+'","d":[\n'+r.d.map(x=>JSON.stringify(x)).join(',\n')+'\n]}\n';
  writeFileSync(join(dirname(fileURLToPath(import.meta.url)),'../src/statisch/lebensmittel.json'),j);
  console.log(`${r.d.length} Lebensmittel, ${Math.round(j.length/1024)} KB, ${r.aus} Zeilen ausgelassen`);
}
