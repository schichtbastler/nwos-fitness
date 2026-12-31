
const BLS_FIBER=[
  ['Kidneybohnen, gekocht (150 g)',11.1,16.7,128,140,'Löslich & unlöslich · Top Portionsleistung'],
  ['Kichererbsen, gekocht (150 g)',10.6,15.9,151,140,'Löslich & unlöslich · ideal für Bowls & Currys'],
  ['Linsen, gekocht (150 g)',7.2,10.8,119,133,'Löslich & unlöslich · +13,7 g Protein · SI 133 %'],
  ['Vollkornnudeln, gekocht (200 g)',3.9,7.8,130,188,'Überwiegend unlöslich · SI 188 %'],
  ['Heidelbeeren / Himbeeren (125 g)',4.9,6.1,61,175,'Pektin (löslich) & unlöslich · sehr kalorienarm'],
  ['Haferflocken, trocken (50 g)',11.0,5.5,348,209,'Beta-Glucan (≥3 g/Tag senkt LDL) · Porridge SI 209 %'],
  ['Roggenvollkornbrot (1 Sch., 50 g)',9.6,4.8,210,157,'Unlöslich & löslich · Vollkornbrot SI 157 %'],
  ['Kartoffeln, gekocht (250 g)',1.7,4.3,76,323,'Spitzenreiter im Sättigungsindex (SI 323 %)'],
  ['Brokkoli, gedünstet (150 g)',2.7,4.1,39,190,'Überwiegend unlöslich · extremes Magenvolumen'],
  ['Chiasamen (1 EL, 10 g)',40.2,4.0,486,120,'Stark quellend, löslich & unlöslich'],
  ['Flohsamenschalen (1 TL, 4 g)',82.0,3.3,198,160,'Hochviskos löslich, mild · 200–300 ml Wasser!'],
  ['Apfel mit Schale (125 g)',2.3,2.8,58,197,'Reich an Pektin · hoher Sättigungsindex (SI 197 %)'],
  ['Mandeln (1 Handvoll, 25 g)',10.0,2.5,544,120,'Unlöslich & löslich + gesunde Fette'],
  ['Leinsamen, geschrotet (1 EL, 10 g)',22.7,2.3,534,115,'Omega-3 (ALA) · BfR-Limit max. 15 g/MZ, 20 g/Tag!'],
  ['Naturreis, gekocht (150 g)',1.4,2.1,128,138,'Moderate Faser · leicht verdaulich im Aufbau']
];

function vNwInfoNutr(){
  const fde=n=>String(n).replace('.',',');
  const sorted=[...BLS_FIBER].sort((a,b)=>fibSort==='100g'?b[1]-a[1]:(fibSort==='si'?b[4]-a[4]:b[2]-a[2]));
  const fRows=sorted.map(r=>`<tr><td><b>${r[0]}</b><div class="m" style="font-size:11px">${r[5]}</div></td><td><b>${fde(r[2])} g</b></td><td>${fde(r[1])} g</td><td>${r[3]}</td></tr>`).join('');
  return `
  <div class="c">
    <div class="r sp" style="margin:0"><h3>BLS 4.0 Ballaststoff- &amp; Sättigungs-Tabelle</h3><button class="b s" data-a="goNutr">Zum Rechner</button></div>
    <p class="m" style="margin:3px 0 6px;font-size:12.5px">Richtwert DGE: mind. <b>30 g/Tag</b>. Im Cut hohe Dichte (≥14,6 g/1.000 kcal, 30–45 g); im Aufbau so viel, wie du gut verträgst. Sortieren:</p>
    <div class="r" style="margin-top:4px">
      <button class="nw-chip-btn ${fibSort==='port'?'on':''}" data-a="fibSort" data-i="port">Nach Portion ★</button>
      <button class="nw-chip-btn ${fibSort==='100g'?'on':''}" data-a="fibSort" data-i="100g">Je 100 g</button>
      <button class="nw-chip-btn ${fibSort==='si'?'on':''}" data-a="fibSort" data-i="si">Sättigungsindex</button>
    </div>
    <table class="nw-tbl"><tr><th>Lebensmittel (Portion)</th><th>Portion</th><th>/100g</th><th>kcal</th></tr>${fRows}</table>
    <div class="nw-safe" style="margin-top:8px">
      <b>4 Sicherheits- &amp; Verträglichkeitsregeln:</b><br>
      1. <b>Schrittweise +5 g/Woche</b> steigern (Mikrobiom-Anpassung).<br>
      2. <b>Trinkmenge erhöhen:</b> Zu Flohsamenschalen sofort 200–300 ml + weiteres Glas Wasser.<br>
      3. <b>BfR-Leinsamenlimit:</b> Max. 15 g pro Mahlzeit und max. <b>20 g/Tag</b> (Cadmium/Blausäure).<br>
      4. <b>Medikamente &amp; Pre-Workout:</b> Flohsamenschalen 30–60 Min. getrennt von Medikamenten; 1–3 h vor Training ballaststoff- &amp; fettarm essen (FODMAPs/Inulin meiden).
    </div>
  </div>

  ${eiweissKarte()}

  <div class="c">
    <h3>DGE-Mikronährstoffe im Kraftsport</h3>
    <p class="m" style="margin:2px 0 6px;font-size:12.5px">Typische Lücken bei Defizit, Winterhalbjahr oder pflanzlicher Kost (inkl. Tolerierbarer Obergrenze UL):</p>
    <table class="nw-tbl">
      <tr><th>Nährstoff</th><th>Referenz / Tag</th><th>Praxis &amp; Obergrenze (UL)</th></tr>
      <tr><td><b>Eisen</b> <span class="m">(2024)</span></td><td>M: 11 mg<br>W: 16 mg (post: 14)</td><td>Nie blind supplementieren — erst Ferritin/Blutbild ärztlich prüfen.</td></tr>
      <tr><td><b>Vitamin D</b></td><td>20 µg (800 IE)</td><td>Im Winter kaum Eigensynthese; UL gesamt 100 µg (4.000 IE).</td></tr>
      <tr><td><b>Calcium</b></td><td>1.000 mg</td><td>Kritisch im Defizit/vegan (angereicherte Drinks &amp; Ca-Wasser); UL 2.500 mg.</td></tr>
      <tr><td><b>Zink</b></td><td>M: 11–16 mg<br>W: 7–10 mg</td><td>Phytatabhängig (höher bei Vollkorn/Hülsenfrüchten); UL 25 mg, BfR-NEM-Limit 6,5 mg.</td></tr>
      <tr><td><b>Magnesium</b></td><td>M: 350 mg<br>W: 300 mg</td><td>Reichlich in Vollkorn, Nüssen, Hülsenfrüchten; Supplement-UL 250 mg (Durchfall).</td></tr>
      <tr><td><b>Vitamin B12</b></td><td>4,0 µg</td><td>Bei veganer Ernährung zwingend über Supplement decken.</td></tr>
      <tr><td><b>Jod / Folat</b></td><td>150 µg / 300 µg</td><td>Jodsalz/Algen (Jod-UL 600 µg); Folat über grünes Gemüse &amp; Hülsenfrüchte.</td></tr>
    </table>
  </div>

  <div class="c">
    <h3>Supplements (AIS-Evidenzklassen &amp; Kölner Liste®)</h3>
    <ul class="ew">
      <li><div class="ew-k"><b>Kreatin-Monohydrat</b><span class="nw-pill">Gruppe A</span></div><p><b>3–5 g/Tag</b> dauerhaft. Zusammen mit Krafttraining im Schnitt gut 1 kg mehr fettfreie Masse, ein Teil davon ist Wasser. Für Gesunde gut verträglich. Sag vor einer Blutuntersuchung, dass du Kreatin nimmst: Der Kreatininwert kann leicht steigen. Bei Nierenerkrankung vorher ärztlich klären.</p></li>
      <li><div class="ew-k"><b>Proteinpulver</b><span class="nw-pill">Gruppe A</span></div><p><b>20–40 g/Portion</b> (Whey, Casein, Soja, Erbse-Reis 70:30) zum flexiblen Schließen der Tages- &amp; Leucin-Lücke.</p></li>
      <li><div class="ew-k"><b>Koffein</b><span class="nw-pill">Gruppe A</span></div><p><b>Bis 200 mg</b> (höchstens 3 mg/kg) ~60 Min. vor dem Training, am Tag höchstens <b>400 mg</b> aus allen Quellen (EFSA 2015, gesunde Erwachsene). Studien nutzen teils 3–6 mg/kg, das liegt oft darüber. Schwanger oder stillend: höchstens 200 mg am Tag. Bei Herzproblemen, Bluthochdruck oder Medikamenten vorher ärztlich fragen. Kein reines Koffeinpulver. Vor dem Schlaf: bis 100 mg mindestens 4 Stunden Abstand, bei mehr mindestens 12.</p></li>
      <li><div class="ew-k"><b>Beta-Alanin</b><span class="tag">Speziell</span></div><p><b>4–6 g/Tag</b> (Einzeldosen ≤1,6 g) über 4–8 Wo. Nur bei 1–4-Min.-Belastungen (Zirkel/HIIT), kaum Effekt bei kurzen Sätzen.</p></li>
      <li><div class="ew-k"><b>Citrullin-Malat</b><span class="tag">Nachrangig</span></div><p>6–8 g vor Training; gemischte Studienlage &amp; schwankende Qualität.</p></li>
      <li><div class="ew-k"><b>Kollagen</b><span class="tag">Unsicher</span></div><p>Kein Ersatz für normales Eiweiß. Ein Nutzen für Sehnen ist möglich, aber unsicher.</p></li>
      <li><div class="ew-k"><b>BCAAs / Testo-Booster</b><span class="pr-tag" style="margin:0;background:#FEE2E2;color:#991B1B">Überflüssig</span></div><p>BCAAs ohne Mehrwert bei genug Gesamtprotein; zu 61,5 % der Inhaltsstoffe von Testo-Boostern fanden sich keine Daten zu Testosteron (Clemesha 2020).</p></li>
    </ul>
    <p class="m" style="margin:6px 0 0;font-size:12px"><b>Rechtlicher Hinweis (DE):</b> Nahrungsergänzungsmittel werden beim BVL nur angezeigt, nicht vorab geprüft. Im Zweifel unabhängig geprüfte Produkte der <b>Kölner Liste®</b> wählen.</p>
  </div>

  ${boosterKarte()}

  <div class="c">
    <h3>6-Punkte-Checkliste zur Feinsteuerung</h3>
    <ol style="margin:6px 0 0 18px;padding:0;font-size:13.5px">
      <li style="margin-bottom:5px"><b>7-Tage-Median statt Tagesgewicht:</b> 4–5×/Wo. morgens nüchtern wiegen; Einzel-Schwankungen von ±1–2 kg (Wasser, Glykogen, Salz, Zyklus) ignorieren.</li>
      <li style="margin-bottom:5px"><b>Kraftwerte &amp; Taillenumfang mitführen:</b> Stabile/steigende Gewichte bei sinkendem Umfang belegen Muskelerhalt zuverlässiger als die Waage.</li>
      <li style="margin-bottom:5px"><b>In 150–250-kcal-Schritten nachsteuern:</b> Erst nach 2–3 Wochen Stagnation über KH/Fett anpassen — Protein bleibt konstant.</li>
      <li style="margin-bottom:5px"><b>NEAT über Schrittziel sichern:</b> 8.000–12.000 Schritte/Tag verhindern das unbewusste Absinken des Alltagsverbrauchs im Defizit.</li>
      <li style="margin-bottom:5px"><b>Warnzeichen zuerst ärztlich abklären:</b> Bei Zyklusstörungen, starker Müdigkeit, ständigem Frieren oder anhaltendem Kraftabfall in die Arztpraxis gehen und das Defizit beenden. Eine Diätpause ersetzt die Abklärung nicht.</li>
      <li><b>7–8 Stunden Schlaf &amp; Basis-Gesundheit:</b> Schlafmangel (5,5 h vs. 8,5 h) senkte in Laborstudien den Fettverlust um ~55 % bei +60 % höherem FFM-Verlust (Nedeltcheva 2010).</li>
    </ol>
  </div>`;
}


function vNwInfoSafety(){
  const cfg=S.nw;
  return `
  <div class="c" id="safetyDomCard">
    <div class="r sp" style="margin:0"><h3>Sofortige Abbruchkriterien (Red Flags)</h3><span class="pr-tag" style="margin:0;background:#FEE2E2;color:#991B1B">Notfall-Regeln</span></div>
    <p class="m" style="margin:3px 0 6px;font-size:12.5px">Übung sofort beenden und ärztlich abklären, sobald eines dieser Warnzeichen auftritt:</p>
    <div class="red-flag">
      <b>• Herz-Kreislauf / Gefäße:</b> Plötzlich einschießender, heftiger Kopfschmerz beim Heben, Brustschmerz oder Druckgefühl, anhaltende Herzrhythmusstörungen, starker Schwindel/Ohnmacht, Atemnot oder Sehstörungen (Tunnelblick, Punkte).<br>
      <b>• Orthopädie / Nerven:</b> Sichtbare Fehlstellung, Belastungsunfähigkeit, rasch zunehmende Schwellung/Hämatom, neues Taubheitsgefühl, Kribbeln, ausstrahlender Nervenschmerz oder plötzlicher Kraftverlust.<br>
      <b>• Verdacht auf Belastungs-Rhabdomyolyse${qBtn('rhabdo')}:</b> Unverhältnismäßig starke Muskelschmerzen/Schwellung nach extremer Anstrengung + dunkler (cola-/teefarbener) Urin, stark verminderte Urinmenge, Fieber oder Verwirrtheit → <b>medizinischer Notfall!</b>
    </div>
  </div>

  <div class="c">
    <h3>Muskelkater (DOMS)${qBtn('doms')} vs. akute Verletzung</h3>
    <p class="m" style="margin:2px 0 6px;font-size:12.5px">DOMS entsteht durch ungewohnte exzentrische Belastung (nicht Milchsäure) und ist kein Beweis für Muskelwachstum.</p>
    <table class="nw-tbl">
      <tr><th>Merkmal</th><th>Normaler DOMS</th><th>Wahrscheinliche Verletzung</th></tr>
      <tr><td><b>Beginn</b></td><td>Verzögert 12–24 h · Peak 24–72 h</td><td>Plötzlich in einer Wdh. („Plopp“/Riss) oder über Einheiten zunehmend</td></tr>
      <tr><td><b>Ort</b></td><td>Flächig im Muskelbauch, meist beidseitig</td><td>Punktuell, scharf begrenzt; oft einseitig an Sehne, Gelenk oder Knochen</td></tr>
      <tr><td><b>Qualität</b></td><td>Dumpf, ziehend, steif, druckempfindlich</td><td>Stechend, reißend, einklemmend, pochend oder ausstrahlend</td></tr>
      <tr><td><b>Bewegung</b></td><td>Lockert sich bei leichtem Aufwärmen</td><td>Bleibt gleich oder verschlimmert sich unter Last/Dehnung</td></tr>
      <tr><td><b>Funktion</b></td><td>Leichte Steifheit, volle Kontrolle bleibt</td><td>Hinken, Instabilität, Blockieren, Schwellung/Bluterguss, Kraftverlust</td></tr>
      <tr><td><b>Verlauf</b></td><td>Bessert sich täglich, weg in 3–5 Tagen</td><td>Verschlechtert sich nach Tag 2–3 oder hält &gt;7 Tage an</td></tr>
    </table>
  </div>

  <div class="c">
    <h3>Rumpfspannung &amp; Atmung: Hollowing${qBtn('hollowing')} vs. Bracing vs. Valsalva${qBtn('valsalva')}</h3>
    <table class="nw-tbl">
      <tr><th>Technik</th><th>Wirkung &amp; IAP${qBtn('iap')}</th><th>Beste Anwendung</th></tr>
      <tr><td><b>Hollowing (ADIM)</b><div class="m" style="font-size:11px">Bauchnabel sanft einziehen</div></td><td>Tiefe Muskeln (TrA, IO, Multifidii); geringer IAP (~10–12 mmHg), kaum Blutdruck-Stress</td><td>Frühe Reha &amp; motorische Ansteuerung bei geringer Last</td></tr>
      <tr><td><b>360°-Bracing</b><div class="m" style="font-size:11px">Rundum versteifen, offen atmen</div></td><td>Globale Rumpfwand; +32 % Knickstabilität (Modell), moderater Blutdruck-Anstieg</td><td><b>Standard</b> für Kraftübungen, Tragen &amp; Gesundheitssport</td></tr>
      <tr><td><b>Valsalva</b><div class="m" style="font-size:11px">Gegen geschlossene Stimmritze</div></td><td>Extremer IAP (&gt;200 mmHg Kniebeuge), extreme Blutdruckspitzen (bis 320/250+ mmHg)</td><td>Nur gesunde, erfahrene Athleten bei &gt;80 % MVC ohne Risikofaktoren</td></tr>
    </table>
    <div style="margin-top:8px">
      <label class="m" style="display:block;margin-bottom:4px"><b>Dein aktives Atem- &amp; Schutzprofil (wirkt live im Training):</b></label>
      <select data-f="nw_breath" style="width:100%">
        <option value="standard" ${cfg.breath==='standard'?'selected':''}>Standard (gesunde Erwachsene: &lt;70 % fließend, 360°-Bracing, kurzes Valsalva nur &gt;80 %)</option>
        <option value="schonend" ${cfg.breath==='schonend'?'selected':''}>Blutdruck- &amp; Beckenbodenschonend (5-Punkte-Schutzprotokoll · Pausen ≥90 s)</option>
      </select>
    </div>
    <div class="nw-safe" style="margin-top:8px">
      <b>5-Punkte-Blutdruck- &amp; Beckenbodenschutz (bei Hypertonie ≥130/80, Gefäßrisiko oder Beckenboden-Symptomen):</b><br>
      1. <b>Offene Atmung:</b> Konzentrik aus-, Exzentrik einatmen — niemals pressen.<br>
      2. <b>Unilateral bevorzugen:</b> Einbeinige/einarmige Varianten erzeugen deutlich geringere Blutdruckspitzen als schwere beidbeinige Beinpressen.<br>
      3. <b>Kein Muskelversagen &amp; Pausen ≥90 s</b> (bei hoher Anstrengung 2–3 Min.).<br>
      4. <b>Kein Verkrampfen / Extrem-Zeitlupe:</b> Locker greifen, unnötige Isometrie &amp; sehr langsames Tempo meiden.<br>
      5. <b>Lagewechsel &amp; Medikamente:</b> Ruhig aufstehen (Schwindel). Bei Bluthochdruck, Herz-Kreislauf-Erkrankung oder Medikamenten dafür das Training vorher in der Arztpraxis besprechen. Fragen zur Einnahme beantwortet auch die Apotheke.
    </div>
  </div>

  <div class="c">
    <h3>Rack-Sicherheit, Verschlüsse &amp; Spotting</h3>
    <table class="nw-tbl">
      <tr><th>Übung</th><th>Power Rack &amp; Verschlüsse</th><th>Spotting / Abwurf</th></tr>
      <tr><td><b>Kniebeuge</b></td><td>Rack Pflicht; Ablagen 25–50 mm unter Tiefpunkt (leer testen) · <b>Mit Verschlüssen</b></td><td>Kontrolliert tiefer auf Ablagen legen &amp; nach vorn heraustreten — nie abwerfen. Spotter nur geübt an beiden Enden.</td></tr>
      <tr><td><b>Bankdrücken</b></td><td>Rack-Ablagen knapp unter Brusthöhe (bei Hohlkreuz) · Mit Rack: <b>mit Verschlüssen</b></td><td>Im Rack: Hohlkreuz lösen, ablegen, fußwärts raus. Spotter: Kreuzgriff, erst bei Stillstand helfen. (Solo ohne Rack teils ohne Verschlüsse zum seitlichen Abkippen.)</td></tr>
      <tr><td><b>Kreuzheben</b></td><td>Keine Rack-Sicherungen · <b>Verschlüsse</b> bei Mehrfach-Wdh.</td><td><b>Niemals spotten!</b> Kontrolliert ablegen.</td></tr>
      <tr><td><b>Schulterdrücken</b></td><td>Optional Rack (Ablage Kinn, Sicherung Stirn) · <b>Mit Verschlüssen</b></td><td><b>Niemals spotten!</b> Immer nach vorn abwerfen, nie hinter den Kopf.</td></tr>
      <tr><td><b>Oly-Lifts</b></td><td>Freie Abwurffläche + Bumper Plates · <b>Verschlüsse</b></td><td><b>Niemals spotten!</b> Sicheres Abwerfen im Freiraum üben.</td></tr>
    </table>
    <div class="cue-box" style="margin-top:8px">
      <b>Trainingshilfen${qBtn('belt_straps')} (Evidenz):</b><br>
      • <b>Gewichthebergürtel:</b> Wirkt nur mit aktivem Bracing (mehr Wdh. &amp; schnelleres Tempo); nur bei schweren Sätzen (≥80 % 1RM) nutzen. Achtung: steigert diastolischen Blutdruck &amp; verleitet zu ~19 % höherer Last.<br>
      • <b>Zughilfen (Straps):</b> Entlasten die Griffkraft beim Kreuzheben — laut Beobachtungsdaten möglichst mit Gürtel kombinieren.<br>
      • <b>Handgelenksbandagen:</b> Keine nachgewiesene Kraftsteigerung beim Bankdrücken (JSCR 2024), rein individueller Komfort.
    </div>
  </div>

  <div class="c">
    <h3>Schrägbank-Winkel &amp; 10-Übungen-Kompaktmatrix</h3>
    <p class="m" style="margin:2px 0 6px;font-size:12.5px"><b>Schrägbankdrücken (PMC7579505):</b> 30° maximiert die obere Brust; darüber übernimmt die vordere Schulter.</p>
    <table class="nw-tbl">
      <tr><th>Winkel</th><th>Pectoralis major</th><th>Vordere Schulter</th><th>Trizeps</th></tr>
      <tr><td><b>0° Flach</b></td><td>Max. Mitte/Unten</td><td>Moderat</td><td>~15 % MVIC</td></tr>
      <tr><td><b>15°</b></td><td>Übergang nach oben</td><td>Leicht steigend</td><td>~15 % MVIC</td></tr>
      <tr style="background:var(--accent-bg,#E6F7F7);font-weight:700"><td><b>30° ★</b></td><td><b>Maximum obere Brust</b></td><td>Deutlich aktiv</td><td>~15 % MVIC</td></tr>
      <tr><td><b>45°–60°</b></td><td>Signifikanter Abfall (&gt;30°)</td><td>Maximum (~33 % bei 60°)</td><td>~15 % MVIC</td></tr>
    </table>
    <table class="nw-tbl" style="margin-top:10px">
      <tr><th>Übung</th><th>Schlüssel-Technik</th><th>Evidenz-Optimierung</th></tr>
      <tr><td><b>Kniebeuge</b></td><td>Zehen ~30°, Knie über Zehen, kein Butt Wink${qBtn('buttwink')}</td><td>Fersenkeil bei WBL${qBtn('wbl')}-Limit; flacher bei FAI${qBtn('fai')}/PFPS${qBtn('pfps')}</td></tr>
      <tr><td><b>Beinpresse</b></td><td>Gesäß/LWS fest am Polster, offene Atmung</td><td>Einbeinig bei Bluthochdruck; Beinstrecker ergänzen</td></tr>
      <tr><td><b>Beinbeuger</b></td><td>Sitzend (~90° Hüfte), Polster fest</td><td>Sitzend +14,1 % vs. +9,3 % liegend (Maeo 2021)</td></tr>
      <tr><td><b>Kreuzheben</b></td><td>Stange eng, Bracing vor Zug, kein Ruck</td><td>Regulär ≤90 % 3RM; danach brustgestütztes Rudern</td></tr>
      <tr><td><b>Bankdrücken</b></td><td>Griff 1,25–1,5× BAW, J-Kurve${qBtn('jkurve')}, 45–75°</td><td>30° Schrägbank oben; 4–6 cm Stopp bei Schulterproblemen</td></tr>
      <tr><td><b>Schulterdrücken</b></td><td>Skapulaebene${qBtn('impingement')}, kein Hohlkreuz</td><td>Nie Nackendrücken; im Rack nach vorn ablegen</td></tr>
      <tr><td><b>Liegestütz / Dips</b></td><td>Keine 90°-Ellbogen; Dips-Tiefe begrenzen</td><td>Barren-Dips statt tiefer Bank-Dips (~88° Extension!)</td></tr>
      <tr><td><b>Latzug / Klimmzug</b></td><td>1–2× BAW vor das Gesicht zur oberen Brust</td><td>~30° Rücklage am Latzug betont hinteren Delta</td></tr>
      <tr><td><b>Rudern</b></td><td>Neutrale LWS, kontrollierte Endposition</td><td>Eng = Lat · Weit = Trapez/Delta · langsame Außenrotation (+7,3 %)</td></tr>
      <tr><td><b>Core (Big 3${qBtn('big3')})</b></td><td>Rippen über Becken („Stacking“), ruhig atmen</td><td>Stabile Bodenstände bei Pallof statt Wackelbrett</td></tr>
    </table>
  </div>

  <div class="c">
    <h3>Aufwärmen (RAMP), Dehnen &amp; Verletzungsraten</h3>
    <div class="nw-safe" style="margin-top:4px">
      <b>RAMP${qBtn('ramp')} &amp; Dehn-Regel:</b> 7–10 Min. dynamisches Aufwärmen + ansteigende Aufwärmsätze. <b>Langes statisches Dehnen (≥60 s/Muskel)</b> unmittelbar vor Krafttraining kann Kraft &amp; Power hemmen — kurzes Dehnen (~20 s) vermeidet diesen Effekt. Beweglichkeit langfristig separat trainieren.<br>
      <b>Freihanteln vs. Maschinen (Haugen 2023):</b> Praktisch identische Kraft- &amp; Muskelzuwächse (≤2 % Differenz) — nach Zielspezifität &amp; Gelenkverträglichkeit kombinieren. Gedehnte Position (Lengthened Partials${qBtn('partials')}) bewusst kontrollieren.
    </div>
    <table class="nw-tbl" style="margin-top:8px">
      <tr><th>Sportart</th><th>Rate / 1.000 h</th><th>Häufigste Regionen</th></tr>
      <tr><td><b>Bodybuilding</b></td><td>0,24–1,0</td><td>Schulter, LWS, Knie, Ellbogen</td></tr>
      <tr><td><b>Breitensport-Kraft</b></td><td>1,86</td><td>LWS (24 %), Schulter/Nacken (20 %), Knie (17 %)</td></tr>
      <tr><td><b>Powerlifting</b></td><td>1,0–4,4</td><td>LWS/Becken, Schulter, Ellbogen</td></tr>
      <tr><td><b>Oly-Gewichtheben</b></td><td>2,4–3,3</td><td>Knie, Hand/Finger, LWS, Schulter</td></tr>
      <tr><td><b>Strongman</b></td><td>4,5–6,1</td><td>LWS, Schulter, Knie, Bizeps</td></tr>
      <tr><td class="m">Vergleich: Profifußball</td><td class="m">8,1 (Spiel 36)</td><td class="m">Deutlich höher als Kraftsport</td></tr>
    </table>
    <p class="m" style="margin:6px 0 0;font-size:12px"><b>3 Haupt-Risikofaktoren:</b> Vorverletzungen (wer schon verletzt war, verletzt sich deutlich häufiger erneut), sprunghafte Umfangssteigerungen und fehlende Technik-Kontrolle. Bei wiederkehrenden Beckenboden-Symptomen unter schwerer Last (Prävalenz bis 50 % Frauen / 9,3 % Männer) Atemkontrolle anpassen &amp; ärztlich/physiotherapeutisch abklären.</p>
  </div>`;
}

function vNwInfo(){
  const cfg=S.nw;
  const rpeRows=Object.entries(RPE_MAT).sort((a,b)=>b[0]-a[0]).map(([rpe,arr])=>`<tr><td><b>${Number(rpe).toFixed(1).replace('.',',')}</b></td>${[0,2,4,6,9].map(idx=>`<td>${String(arr[idx]).replace('.',',')} %</td>`).join('')}</tr>`).join('');
  return `
  <div class="c" id="haltungKarte">
    <h3>Haltung: Was stimmt?</h3>
    <ul style="margin:6px 0 0 18px;padding:0;font-size:14px">
      <li style="margin-bottom:6px"><b>Die eine perfekte Haltung gibt es nicht.</b> Körper sind verschieden gebaut. Dass eine bestimmte Haltung Rückenschmerzen verursacht, ist nicht belegt.</li>
      <li style="margin-bottom:6px"><b>Wechseln ist besser als gerade sitzen.</b> Steh beim Sitzen öfter kurz auf und beweg dich. In einer kleineren Studie bekamen Büroangestellte so seltener Nacken- und Kreuzschmerzen.</li>
      <li style="margin-bottom:6px"><b>Kraft hilft deinem Rücken.</b> Wer regelmäßig trainiert, bekommt seltener Kreuzschmerzen. Empfohlen sind 2 bis 3 Einheiten pro Woche. Kräftigung kann auch Nacken und oberen Rücken aufrichten, ein Versprechen gegen Schmerzen ist das nicht.</li>
      <li><b>Dehnen macht beweglich, aber nicht gerade.</b> Für die Haltung bringt Dehnen allein nichts. Beweglicher wirst du auch durch Krafttraining mit Gewichten über den ganzen Weg.</li>
    </ul>
    <p class="m" style="margin:8px 0 0;font-size:12px">Quellen: Swain 2020, Waongenngarm 2021, Shiri 2018, Warneke 2024 und 2025, Alizadeh 2023. Bei anhaltenden oder starken Schmerzen bitte ärztlich abklären.</p>
    <div class="r"><button type="button" class="b s" data-a="open" data-i="p6">Plan „Rücken &amp; Haltung“ ansehen</button></div>
  </div>


  <div class="c">
    <h3>3 Mythen, die NWOS bewusst ausschließt</h3>
    <ul style="margin:6px 0 0 18px;padding:0;font-size:14px">
      <li style="margin-bottom:6px"><b>Muskelkater ≠ Wachstum (Damas 2016/2018):</b> Frühe Proteinsynthese-Spitzen reparieren Schaden; frühe Querschnittszuwächse sind teils Ödeme. Kontinuierliche Progression in stabilen Übungen schlägt ständiges „Muskel-Schocken“.</li>
      <li style="margin-bottom:6px"><b>Akutes sEMG ≠ Hypertrophie-Ranking (Vigotsky 2018/2022):</b> Oberflächen-EMG korreliert nicht zuverlässig mit Langzeitwachstum (z. B. tiefe Kniebeuge: niedrigeres Glute-EMG unten, aber ~3× mehr MRT-Wachstum).</li>
      <li><b>Erschöpfung ≠ Reiz (SFR · IUSCA 2025):</b> Zentrale &amp; Kalziumionen-Ermüdung senken die Rekrutierung großer Typ-II-Fasern. NWOS maximiert mechanische Spannung pro Ermüdungseinheit.</li>
    </ul>
  </div>

  <div class="c">
    <h3>RPE × Wiederholungen Prozent-Matrix (% 1RM)</h3>
    <p class="m" style="margin:2px 0 6px">Nach Zourdos (2016) &amp; Helms (2016) · RIR = 10 − RPE (Tagesformschwankung ±2–3 %):</p>
    <p class="m" id="rpeNote" style="margin:0 0 6px;font-size:12.5px"><b>Nur Mittelwerte:</b> Je nach Person und Übung schaffst du deutlich mehr oder weniger Wiederholungen, vor allem bei höheren Wiederholungszahlen und an der Beinpresse (Nuzzo 2024). Sobald du genug eigene Sätze hast, richtet sich die Empfehlung im Training nach ihnen.</p>
    <table class="nw-tbl"><tr><th>RPE</th><th>1 Wdh.</th><th>3 Wdh.</th><th>5 Wdh.</th><th>7 Wdh.</th><th>10 Wdh.</th></tr>${rpeRows}</table>
  </div>

  <div class="c">
    <h3>Atemtechnik &amp; Valsalva-Profil</h3>
    <p class="m" style="margin:2px 0 8px">Steuert die kontextabhängigen Hinweise im Training (Hackett &amp; Chow 2013).</p>
    <select data-f="nw_breath" style="width:100%">
      <option value="standard" ${cfg.breath==='standard'?'selected':''}>Standard (gesunde Erwachsene: &lt;70 % fließend, &gt;80 % kurzes 360°-Bracing)</option>
      <option value="schonend" ${cfg.breath==='schonend'?'selected':''}>Blutdruck- &amp; Beckenbodenschonend (Controlled Exhalation Bracing, kein Luftanhalten)</option>
    </select>
  </div>

  ${pwaStatusCard()}

  <div class="c">
    <h3>Datenschutz (DSGVO Art. 9) &amp; Rechtsrahmen DE/EU</h3>
    <div class="nw-safe" style="margin-top:6px">
      <b>Gesundheitsdaten (Art. 9 Abs. 2 lit. a DSGVO):</b> Körpergewicht, Größe, BMI und Komfort-Präferenzen sind sensible Gesundheitsdaten. Sie werden <b>ausschließlich lokal auf deinem Gerät</b> gespeichert und niemals an Werbepartner übertragen. Reines Trainings-Logging funktioniert komplett ohne diese Einwilligung.
      <label style="display:flex;gap:8px;align-items:flex-start;margin-top:8px;font-weight:600"><input type="checkbox" data-f="nw_consent" ${cfg.healthConsent?'checked':''}><span>Ich willige ausdrücklich in die lokale Verarbeitung meiner optionalen Körper- &amp; Komfortdaten ein (jederzeit widerrufbar).</span></label>
      ${cfg.healthConsent&&cfg.consentTs?`<div class="m" style="font-size:11px;margin-top:4px">Einwilligung protokolliert am ${new Date(cfg.consentTs).toLocaleString('de-DE')}.</div>`:''}
    </div>
    <p class="m" style="margin:8px 0 0;font-size:13px"><b>Zweckbestimmung (EU-MDR / MDCG 2025-4):</b> Allgemeine Trainings- und Wellness-Software für gesunde Erwachsene — kein Medizinprodukt, keine Diagnose, keine Reha-Verschreibung. Bei Schmerzen oder Vorerkrankungen bitte ärztlich abklären.<br><b>Produkthaftungsgesetz (ab 09.12.2026) &amp; § 309 Nr. 7a BGB:</b> Keine pauschalen Haftungsausschlüsse; deterministische Sicherheits-Guardrails (Lastsprung-Warnung, Volumen-Obergrenzen, Safety-Bar-Hinweise) sind fest im Code verankert.</p>
    <div class="r"><button class="b p" data-a="exp">JSON-Backup (Alles)</button><label class="b">Importieren<input type="file" accept="application/json" data-f="imp" class="hide"></label>${S.log.length?'<button class="b" data-a="expCsv">Satz-CSV</button><button class="b" data-a="expWkCsv">Wochen-CSV (NWOS)</button>':''}</div>
  </div>`;
}
