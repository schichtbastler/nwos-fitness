// Kleiner lokaler Server zum Ausprobieren: http://localhost:8080
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {join,extname,normalize,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const DIST=join(dirname(fileURLToPath(import.meta.url)),'..','dist'),PORT=+(process.env.PORT||8080);
const ART={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.png':'image/png'};
createServer(async(q,a)=>{
  try{
    const weg=decodeURIComponent(new URL(q.url,'http://x').pathname);
    const datei=normalize(join(DIST,weg.endsWith('/')?weg+'index.html':weg));
    if(!datei.startsWith(DIST+sep))throw 0;
    const inhalt=await readFile(datei);
    a.writeHead(200,{'Content-Type':ART[extname(datei)]||'application/octet-stream','Cache-Control':'no-cache'});a.end(inhalt);
  }catch{a.writeHead(404);a.end('Nicht gefunden')}
}).listen(PORT,'127.0.0.1',()=>console.log('App läuft auf http://localhost:'+PORT));
