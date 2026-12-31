// Wissen → Ernährung: Eiweißarten im Vergleich und Warnung vor riskanten Boostern.
// Portion: Gramm reines Eiweiß mit so viel Leucin wie 25 g Whey-Eiweiß (Gorissen 2018, Tabelle 2)
const EIWEISS=[
  ['Whey (Molke)',25,'Viel Leucin und am besten untersucht.','Aus Milch. Konzentrat enthält Milchzucker, Isolat meist kaum.'],
  ['Milcheiweiß',31,'Mischung aus Whey und Casein.','Aus Milch, enthält oft Milchzucker.'],
  ['Casein',34,'Wird langsam verdaut.','Aus Milch. Abends getrunken nicht besser als tagsüber, wenn die Tagesmenge stimmt.'],
  ['Reis',37,'Ergänzt Erbse gut.','Allein schwach, weil Lysin fehlt.'],
  ['Erbse',38,'Ohne Milch und Soja, gut in Mischungen.','Allein wenig Methionin.'],
  ['Ei',39,'Sehr hochwertig, auch einfach als Lebensmittel.','Nicht geeignet bei Ei-Allergie.'],
  ['Soja',40,'Über Wochen gleich viel Muskelaufbau wie mit tierischem Eiweiß.','Nicht geeignet bei Soja-Allergie.'],
  ['Hanf',54,'Rein pflanzlich.','Wenig Leucin, deshalb große Portion.']
];
function eiweissKarte(){
  return `<div class="c" id="eiweissKarte">
    <h3>Eiweißarten im Vergleich</h3>
    <p style="margin:4px 0 0;font-size:14px"><b>Die Menge am Tag zählt mehr als die Art.</b> Rund 1,6 g pro kg Körpergewicht reichen den meisten. Normales Essen genügt dafür, Pulver ist nur bequem.</p>
    <p class="m" style="margin:8px 0 0;font-size:13px">So viel reines Eiweiß liefert gleich viel Leucin wie 25 g aus Whey. Leucin ist der Baustein, der den Muskelaufbau anstößt.</p>
    <ul class="ew">${EIWEISS.map(([n,g,gut,acht])=>`<li><div class="ew-k"><b>${n}</b><span>${g} g</span></div><i style="width:${Math.round(g/54*100)}%"></i><p>${gut} <span>${acht}</span></p></li>`).join('')}
      <li><div class="ew-k"><b>Kollagen</b><span>zählt nicht</span></div><p>Kein Ersatz für normales Eiweiß. <span>Ein Nutzen für Sehnen ist möglich, aber unsicher.</span></p></li></ul>
    <p style="margin:10px 0 0;font-size:14px"><b>Kurz gesagt:</b> Whey, wenn du Milch verträgst. Sonst Soja oder eine Mischung aus Erbse und Reis, dann eher 35 bis 40 g Eiweiß pro Portion.</p>
    <p class="m" style="margin:8px 0 0;font-size:12px">Die Grammzahl meint das Eiweiß, nicht das Pulver. Einzelne Produkte weichen ab. Quellen: Gorissen 2018, Morton 2018, Messina 2018, Hevia-Larraín 2021, Bischof 2024.</p>
  </div>`;
}
function boosterKarte(){
  return `<div class="c" id="boosterKarte">
    <h3>Vorsicht bei Boostern</h3>
    <p style="margin:4px 0 0;font-size:14px">Fertige Trainingsbooster brauchst du nicht. Eine Tasse Kaffee vor dem Training erfüllt meist den gleichen Zweck.</p>
    <div class="nw-warn"><b>Nicht kaufen, wenn das draufsteht:</b>
      <ul style="margin:6px 0 0 18px;padding:0">
        <li><b>Synephrin oder Bitterorange:</b> kann mit Koffein Blutdruck und Puls gefährlich erhöhen.</li>
        <li><b>Yohimbin:</b> in Nahrungsergänzung verboten.</li>
        <li><b>DMAA oder DMHA:</b> unerlaubte Aufputschmittel.</li>
        <li><b>„Blend“ oder „Matrix“ ohne Mengen:</b> Du weißt nicht, wie viel wovon drin ist.</li>
      </ul></div>
    <h4 style="margin:14px 0 4px">Koffein und Schlaf</h4>
    <p style="margin:0;font-size:14px">Es zählt der Abstand zu deinem Schlaf, nicht die Uhrzeit. Das gilt auch nach der Nachtschicht.</p>
    <ul class="ew">
      <li><div class="ew-k"><b>Bis 100 mg</b><span>mindestens 4 Stunden</span></div><p>Etwa eine Tasse Kaffee. Besser sind 8 bis 9 Stunden.</p></li>
      <li><div class="ew-k"><b>Mehr als 100 mg</b><span>mindestens 12 Stunden</span></div><p>Viele Booster liegen bei rund 200 mg.</p></li>
    </ul>
    <p class="m" style="margin:10px 0 0;font-size:12px">Jeder reagiert anders. Booster sind nichts für Jugendliche, in Schwangerschaft und Stillzeit. Bei Herz-, Blutdruck- oder Nierenproblemen und bei Medikamenten vorher ärztlich fragen. Bei Brustschmerz, Herzrasen oder Atemnot nach der Einnahme: 112 rufen. Quellen: Verbraucherzentrale, Bundesinstitut für Risikobewertung, Jagim 2019, Gardiner 2023 und 2025.</p>
  </div>`;
}
