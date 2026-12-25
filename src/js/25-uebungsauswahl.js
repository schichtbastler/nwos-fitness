
// =============================================================================
// BIOMECHANICAL SUBSTITUTION & ACSM 2026 / NWOS PLAN GENERATOR
// =============================================================================
// Ab hier ist pro Einheit kein weiterer Vorteil nachweisbar (Remmert 2025, Preprint): Aufbau ~11 fraktionelle, Kraft ~3,5 fraktionelle bzw. 2 direkte Sätze
function nwSetCap(goal,mode){return goal==='kraft'?(mode==='direct'?2:3):11}
function nwMatchesGuards(id,g){
  const k=KG[id];if(!k)return true;
  if(g.knee&&!k.tags.includes('knee_safe'))return false;
  if(g.axial&&!k.tags.includes('no_axial_load'))return false;
  if(g.shoulder&&!k.tags.includes('shoulder_friendly_under_45deg'))return false;
  if(g.flexion&&!k.tags.includes('flexion_intolerant_safe'))return false;
  return true;
}
function nwMatchesEquip(id,eq){
  const e=ex(id);if(!e)return false;
  if(eq==='alle')return true;
  if(eq==='kurzhantel')return ['Kurzhanteln','Kurzhantel','Körpergewicht','Widerstandsband'].includes(e.eq);
  if(eq==='maschinen')return ['Maschine','Kabelzug','Multipresse','Körpergewicht'].includes(e.eq);
  if(eq==='koerper')return ['Körpergewicht','Klimmzugstange','Barren','Widerstandsband'].includes(e.eq);
  return true;
}
function nwSmartAlts(id,g){
  const cur=KG[id],ce=ex(id);if(!cur||!ce)return [];
  return E.filter(x=>x.id!==id&&KG[x.id]&&KG[x.id].pat===cur.pat&&nwMatchesGuards(x.id,g||S.nw.guard))
    .sort((a,b)=>{
      const sa=(a.p[0]===ce.p[0]?0:2)+(a.eq===ce.eq?1:0)+(KG[a.id].rom===cur.rom?0:1);
      const sb=(b.p[0]===ce.p[0]?0:2)+(b.eq===ce.eq?1:0)+(KG[b.id].rom===cur.rom?0:1);
      return sa-sb||a.lv-b.lv;
    });
}
const NW_NOFILL=new Set(['wandengel','serratus','bandaussen','bandinnen','aussenrot','aussenrotkh','schulterkreisen','armkreisen','krebsgang','bankdip','katzekuh','beinpendel']);
// Gelenkfilter und Geräte sind Pflicht. Gibt es nichts Passendes, wird null geliefert statt still auszuweichen (M10)
function nwPick(list,eq,g,used){
  const ok=id=>!!ex(id)&&!(used&&used.has(id))&&nwMatchesEquip(id,eq)&&nwMatchesGuards(id,g);
  for(const id of list)if(ok(id))return id;
  const ref=list.find(id=>ex(id)&&KG[id]);if(!ref)return null;
  const p0=ex(ref).p[0],pat=KG[ref].pat;
  const c=E.filter(e=>KG[e.id]&&KG[e.id].pat===pat&&e.p[0]===p0&&e.lv<=2&&!NW_NOFILL.has(e.id)&&!['Dehnen','Ausdauer','Ganzkörper'].includes(e.g)&&ok(e.id)).sort((a,b)=>a.lv-b.lv);
  return c.length?c[0].id:null;
}
