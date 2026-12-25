// Griffvarianten zum Auswählen. Jede Familie listet die Möglichkeiten in einer Reihe.
// ex: Übung, k: Griff innerhalb dieser Übung, t: Knopf, h: Hinweis, g/w: Griffart und Weite, att: Kabelaufsatz
// Quellen zu den Hinweisen stehen in doku/UEBUNGSTEXTE.md
const GW_ENG='Ellbogen nah am Körper. Eher der breite Rückenmuskel.',GW_BREIT='Ellbogen zeigen nach außen, etwas weniger Gewicht nehmen. Eher oberer Rücken und hintere Schulter.',GW_UNTER='Handflächen zeigen nach oben, Ellbogen nah am Körper. Die Handgelenke bleiben gerade.';
const GRIFF_FAM=[
  [{ex:'rudern',k:'eng',t:'Eng',h:'V-Griff, Handflächen zueinander. '+GW_ENG,g:'Neutralgriff',w:'eng',att:'v'},
   {ex:'rudern',k:'mittel',t:'Mittel',h:'Parallelgriff, etwa schulterbreit, Handflächen zueinander. Angenehm für Schultern und Handgelenke.',g:'Neutralgriff',w:'schulterbreit',att:'par'},
   {ex:'rudern',k:'breit',t:'Breit',h:'Lange Stange, Handflächen nach unten. '+GW_BREIT,g:'Obergriff',w:'breit',att:'lat'},
   {ex:'rudern',k:'unter',t:'Untergriff',h:'Gerade Stange, etwa schulterbreit. '+GW_UNTER,g:'Untergriff',w:'schulterbreit',att:'bar'},
   {ex:'seilrudern',t:'Seil',h:'Die Seilenden am Schluss leicht auseinanderziehen.'}],
  [{ex:'bandrudern',k:'eng',t:'Eng',h:'Handflächen zueinander. '+GW_ENG,g:'Neutralgriff',w:'eng'},
   {ex:'bandrudern',k:'breit',t:'Breit',h:'Handflächen nach unten. '+GW_BREIT,g:'Obergriff',w:'breit'},
   {ex:'bandrudern',k:'unter',t:'Untergriff',h:GW_UNTER,g:'Untergriff',w:'schulterbreit'}],
  [{ex:'ruderm',k:'eng',t:'Eng',h:'Die senkrechten Griffe nehmen, Handflächen zueinander. '+GW_ENG,g:'Neutralgriff',w:'schulterbreit'},
   {ex:'ruderm',k:'breit',t:'Breit',h:'Die waagerechten Griffe nehmen, Handflächen nach unten. '+GW_BREIT,g:'Obergriff',w:'breit'}],
  [{ex:'langrudern',k:'normal',t:'Normal',h:'Hände knapp außerhalb der Knie, Handflächen zu dir.',g:'Obergriff',w:'schulterbreit'},
   {ex:'langrudern',k:'breit',t:'Breit',h:'Stange eher zum unteren Brustkorb ziehen. '+GW_BREIT,g:'Obergriff',w:'breit'},
   {ex:'lhrudernunter',t:'Untergriff',h:GW_UNTER}],
  [{ex:'latzug',t:'Breit',h:'Etwas breiter als die Schultern greifen, Handflächen nach vorn.'},
   {ex:'latzugeng',t:'Eng',h:'Enger Griff, die Ellbogen bleiben vor dem Körper.'},
   {ex:'latuntergriff',t:'Untergriff',h:'Schulterbreit greifen, Handflächen zu dir.',g:'Untergriff',w:'schulterbreit'},
   {ex:'einarmkabel',t:'Einarmig',h:'Eine Seite nach der anderen, der Oberkörper bleibt gerade.'}],
  [{ex:'klimm',t:'Normal',h:'Etwas breiter als die Schultern greifen, Handflächen nach vorn.'},
   {ex:'klimmbreit',t:'Breit',h:'Deutlich breiter greifen. Der Weg wird kürzer, die Übung meist schwerer.'},
   {ex:'klimmeng',t:'Untergriff',h:'Schulterbreit greifen, Handflächen zu dir.',g:'Untergriff',w:'schulterbreit'}]
];
const griffFam=id=>GRIFF_FAM.find(f=>f.some(v=>v.ex===id));
// Gezeigte Fehler (siehe 16b) werden nicht gespeichert, beim nächsten Öffnen läuft wieder die richtige Bewegung
let fehlerBild={};
// Gewählter Griff einer Übung, sonst der erste der Reihe
function griffVon(id){const l=(griffFam(id)||[]).filter(v=>v.ex===id);return l.find(v=>v.k&&v.k===(S.grf||{})[id])||l[0]||null}
// Hinweis zum gewählten Griff, steht unter der Animation
const griffHinweis=id=>griffBox(id)?`<p class="gw-h">${X(griffVon(id).h)}</p>`:'';
function griffBox(id){
  const detail=!!(sub&&sub.e===id),l=(griffFam(id)||[]).filter(v=>detail||v.ex===id); // im Training nur Griffe derselben Übung
  if(l.length<2)return '';const c=griffVon(id);
  return `<div class="gw"><div class="gw-l" role="group" aria-label="Griff wählen">${l.map(v=>`<button type="button" class="${v===c?'on':''}" data-a="griffW" data-i="${v.ex}:${v.k||''}" aria-pressed="${v===c}">${v.t}</button>`).join('')}</div></div>`;
}
