import {test,expect,starten} from './hilfen.mjs';
// Prüft die mitgelieferten echten Daten und ob die Suche das Naheliegende zuerst zeigt
test('Lebensmittel-Datenbank ist vollständig und plausibel',async({page})=>{
  await starten(page);
  const r=await page.evaluate(async()=>{
    fdLoad();while(!fdDb)await new Promise(f=>setTimeout(f,50));
    const L=fdDb.list;
    return {n:L.length,ids:new Set(L.map(x=>x.id)).size,quelle:fdDb.quelle,
      schlecht:L.filter(x=>!(x.v[0]>=0&&x.v[0]<=905)||x.v.slice(1).some(v=>v!=null&&!(v>=0&&v<=100))||x.v[1]+x.v[2]+x.v[3]>101).map(x=>x.n),
      codes:[...new Set(Object.values(FD_KURZ).join(' ').split(' '))].filter(c=>!fdDb.map.has(c))};
  });
  expect(r.n).toBe(7140);expect(r.ids).toBe(7140);expect(r.quelle).toContain('Max Rubner-Institut');
  expect(r.schlecht).toEqual([]);expect(r.codes).toEqual([]);
});
test('Suche zeigt das Naheliegende zuerst',async({page})=>{
  await starten(page);
  const erw={ei:'Hühnerei roh',Haferflocken:'Hafer Flocken',milch:'Vollmilch frisch',nudeln:'Teigwaren eifrei, gekocht',Tomaten:'Tomate roh',Äpfel:'Apfel roh',bananen:'Banane roh',magerquark:'Speisequark Magerstufe','hähnchenbrust':'Hähnchen Brustfilet','Haehnchenbrust':'Hähnchen Brustfilet',wasser:'Trinkwasser',olivenöl:'Olivenöl',gurken:'Gurke roh',cola:'Colagetränk koffeinhaltig',brot:'Roggenmischbrot',skyr:'Skyr'};
  const r=await page.evaluate(async q=>{fdLoad();while(!fdDb)await new Promise(f=>setTimeout(f,50));return q.map(x=>[x,fdSearch(x)[0]?.n])},Object.keys(erw));
  for(const [q,n] of r)expect(n,q).toContain(erw[q]);
});
