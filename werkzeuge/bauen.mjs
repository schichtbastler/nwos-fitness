// Baut aus dem Ordner src die fertige App im Ordner dist.
// Die Dateien in src/js und src/css werden nach ihrer Nummer aneinandergehängt.
import {readFileSync,writeFileSync,readdirSync,mkdirSync,rmSync,copyFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';

const ROOT=join(dirname(fileURLToPath(import.meta.url)),'..'),SRC=join(ROOT,'src'),DIST=join(ROOT,'dist');
const lies=p=>readFileSync(p,'utf8').replace(/\r\n/g,'\n');
const liste=(ordner,endung)=>readdirSync(join(SRC,ordner)).filter(f=>f.endsWith(endung)).sort();
const version=JSON.parse(lies(join(ROOT,'package.json'))).version;
const OFFLINE='43-offline.js';

const jsDateien=liste('js','.js');
const nummern=jsDateien.map(f=>f.split('-')[0]);
if(new Set(nummern).size!==nummern.length)throw new Error('Zwei Dateien in src/js haben dieselbe Nummer.');
for(const f of jsDateien){
  try{new vm.Script(lies(join(SRC,'js',f)),{filename:'src/js/'+f})}
  catch(e){console.error(e.stack.split('\n').slice(0,4).join('\n'));process.exit(1)}
}
const js=jsDateien.filter(f=>f!==OFFLINE).map(f=>lies(join(SRC,'js',f))).join('');
const css=liste('css','.css').map(f=>lies(join(SRC,'css',f))).join('');
try{new vm.Script(js,{filename:'gesamte App'})}
catch(e){console.error(e.message+' (derselbe Name kommt in zwei Dateien vor?)');process.exit(1)}

const teile={CSS:css.trimEnd(),JS:js.trimEnd(),OFFLINE:lies(join(SRC,'js',OFFLINE)).trimEnd()};
let html=lies(join(SRC,'index.vorlage.html'));
for(const [k,v] of Object.entries(teile))html=html.replace(`{{${k}}}`,()=>v);
html=html.replaceAll('{{VERSION}}',version);

rmSync(DIST,{recursive:true,force:true});mkdirSync(DIST,{recursive:true});
writeFileSync(join(DIST,'index.html'),html);
const summe=createHash('sha256').update(html);
for(const f of readdirSync(join(SRC,'statisch')).sort()){
  copyFileSync(join(SRC,'statisch',f),join(DIST,f));
  summe.update(readFileSync(join(SRC,'statisch',f)));
}
const sw=lies(join(SRC,'sw.vorlage.js')).replace('{{VERSION}}',version).replace('{{PRUEFSUMME}}',summe.digest('hex').slice(0,8));
writeFileSync(join(DIST,'sw.js'),sw);
for(const [n,t] of [['index.html',html],['sw.js',sw]])if(/\{\{[A-Z]+\}\}/.test(t))throw new Error('Platzhalter übrig in '+n);
console.log(`Fertig: dist, Version ${version}, ${Math.round(html.length/1024)} KB`);
