
// SPRACH-LEVEL ENGINE (Normale Sprache vs. Fachsprache + Ohne Abkürzungen · v19)
// =============================================================================
function isNormalLang(){return !S.nw||S.nw.langLevel!=='fach'}
function isNoAbbr(){return isNormalLang()||!S.nw||S.nw.noAbbr!==false}

// Ordered replacement rules: [regex, normalReplacement, fachNoAbbrReplacement]
const LANG_RULES=[
  // 1. Compound & parenthetical phrases first (prevents double words!)
  [/\bMuskelaufbau \(Hypertrophie\)/g,'Muskelaufbau','Muskelaufbau (Hypertrophie)'],
  [/\bHypertrophie & Kraftausdauer/g,'Muskelaufbau und Kraftausdauer','Hypertrophie und Kraftausdauer'],
  [/\bAbnehmen \(Cut\)/g,'Abnehmen','Abnehmen'],
  [/\bEntlastung \(Deload\)/g,'Entlastungswoche','Aktive Entlastung (Deload)'],
  [/\bIntervall \(HIIT\)/g,'Intervalltraining','Hochintensives Intervalltraining'],
  [/\bMischkost \(Omnivor\)/g,'Mischkost','Mischkost'],
  [/\bErhaltung \(MV\)/g,'Muskelerhalt','Erhaltungsvolumen'],
  [/\bMaximalkraft \(1RM\)/g,'Maximalkraft','Maximalkraft (1 Wiederholung)'],
  [/\bEnergieverfügbarkeit \(EA\)/g,'Verfügbare Energie','Energieverfügbarkeit'],
  [/\bRuheumsatz \(RMR\)/g,'Grundumsatz','Ruheumsatz'],
  [/\bRMR \/ BMR \(Ruhe- bzw\. Grundumsatz\)/g,'Grundumsatz','Ruhe- und Grundumsatz'],
  [/\bMuskelkater \(DOMS\)/g,'Muskelkater','Verzögerter Muskelkater'],
  [/\bSättigungsindex \(SI\)/g,'Sättigungswert','Sättigungsindex'],
  [/\bBewegungsumfang \(ROM\)/g,'Bewegungsumfang','Bewegungsumfang'],
  [/\bTrainingslast \(AU\)/g,'Trainingsbelastung','Trainingslast (Belastungspunkte)'],
  [/\b7-Tage-TL \(AU\)/g,'Wochenbelastung','7-Tage-Trainingslast'],
  [/\bWochen-TL \(AU\)/g,'Wochenbelastung','Wochen-Trainingslast'],
  [/\bFoster sRPE, Monotony & Strain/g,'Wochenbelastung & Abwechslung','Foster Session-Anstrengung, Monotonie & Belastung'],
  [/\bFoster sRPE/g,'Anstrengungsbewertung','Foster Session-Anstrengung'],
  [/\bSession-Abschluss \(Foster sRPE\)/g,'Training bewerten & abschließen','Einheits-Abschluss (Session-Anstrengung)'],
  [/\bSession-RPE \(CR-10: 1–10\)/g,'Wie anstrengend war das Training? (1–10)','Session-Anstrengung (1–10)'],
  [/\bBanister Fitness-Fatigue-Readiness/g,'Form, Ermüdung & Erholung','Banister Fitness-Ermüdungs-Modell'],
  [/\bINOL-Belastungsmonitor/g,'Belastungs-Check pro Übung','Intensitäts-Volumen-Monitor'],
  [/\bGekappte e1RM-Engine/g,'Maximalgewicht-Rechner','Gekappte Maximalgewicht-Berechnung'],
  [/\b7 Formeln \+ RIR/g,'7 Formeln + Reserve','7 Formeln + Reserve-Wiederholungen'],
  [/\bNWOS-Standard e1RM/g,'Geschätztes Maximalgewicht','Standard-Maximalgewicht'],
  [/\bGekapptes e1RM \(≤10 Wdh\.\)/g,'Geschätztes Maximalgewicht (bis 10 Wiederholungen)','Gekapptes Maximalgewicht (bis 10 Wiederholungen)'],
  [/\bGesch\. 1RM/g,'Maximalgewicht','Geschätztes Maximalgewicht'],
  [/\bNeuer e1RM-PR!/g,'Neue Bestleistung!','Neuer Maximalgewicht-Rekord!'],
  [/\bACSM 2026 Steuerungs-Profil/g,'Dein Trainingsprofil','Trainings-Steuerungsprofil (2026)'],
  [/\bRIR \/ RPE Autoregulation/g,'Steuerung nach Gefühl (Reserve)','Steuerung über Reserve-Wiederholungen'],
  [/\bAktivitätslevel · PAL/g,'Alltagsbewegung & Sport','Aktivitätsfaktor'],
  [/\bTrainingstag vs\. Ruhetag \(Carb Cycling\)/g,'Trainingstag & Ruhetag unterschiedlich essen','Trainingstag gegen Ruhetag (Kohlenhydrat-Aufteilung)'],
  [/\b\(Carb Cycling\)/g,'(Tage aufteilen)','(Kohlenhydrat-Steuerung)'],
  [/\bCarb Cycling/g,'Trainingstag-/Ruhetag-Aufteilung','Kohlenhydrat-Steuerung'],
  [/\bAIS Gruppe A/g,'Sinnvolle Ergänzungen','Belegte Ergänzungen (Gruppe A)'],
  [/\bAIS-Evidenzklassen/g,'Bewertung von Nahrungsergänzungen','Evidenzklassen für Nahrungsergänzungen'],
  [/\bDrop-Set \(Reduktionssatz\)/g,'Reduktionssatz','Reduktionssatz (Drop-Set)'],
  [/\bTippe S1 → D \(Drop\) \/ R \(Rest-Pause\)/g,'Tippe auf „Satz 1“ für Reduktions- oder Kurzpause-Satz','Tippe auf „Satz 1“ für Drop-Set oder Rest-Pause'],
  [/\bZughilfen \(Straps\)/g,'Zughilfen','Zughilfen'],
  [/\bVerschlüsse \(Collars\)/g,'Hantelverschlüsse','Hantelverschlüsse'],
  [/\bAbdominal Hollowing \(ADIM\)/g,'Bauchnabel einziehen','Abdominal Hollowing'],
  [/\bHollowing \(ADIM\)/g,'Bauchnabel einziehen','Abdominal Hollowing'],
  [/\bValsalva-Manöver/g,'Pressatmung','Valsalva-Manöver (Pressatmung)'],
  [/\bControlled Exhalation Bracing/g,'kontrolliertes Ausatmen mit Rumpfspannung','kontrolliertes Ausatmen mit Rumpfspannung'],
  [/\bStretch-Mediated Hypertrophy/g,'Muskelwachstum durch Dehnung unter Last','dehnungsbetonte Hypertrophie'],
  [/\bPer-Session Volume Cap/g,'Satzgrenze pro Einheit','Satz-Obergrenze pro Einheit'],
  [/\bHüft-dominant \(Hinge\)/g,'Hüftbewegung (Beugen & Strecken)','Hüft-dominant'],
  [/\bHorizontal Push/g,'Nach vorn drücken','Horizontales Drücken'],
  [/\bVertikal Push/g,'Über Kopf drücken','Vertikales Drücken'],
  [/\bHorizontal Pull/g,'Zum Körper ziehen (Rudern)','Horizontales Ziehen'],
  [/\bVertikal Pull/g,'Von oben ziehen','Vertikales Ziehen'],
  [/\bCore & Isolation/g,'Rumpf & Einzelmuskeln','Rumpf & Isolationsübungen'],
  [/\bKnie-dominant/g,'Kniebeuge-Muster','Knie-dominant'],
  [/\bW1 vs\. W6 Bericht/g,'Woche 1 gegen Woche 6','Woche 1 gegen Woche 6 Bericht'],
  [/\bW1–W6/g,'Woche 1 bis 6','Woche 1 bis 6'],
  [/\b(\d+)\s*Tage\/Wo\./g,'$1 Tage pro Woche','$1 Tage pro Woche'],
  [/\b(\d+)×\s*\/\s*Wo\./g,'$1× pro Woche','$1× pro Woche'],
  [/\bKG\/Wo\./g,'Körpergewicht pro Woche','Körpergewicht pro Woche'],
  [/\bkm\/Woche/g,'Kilometer pro Woche','Kilometer pro Woche'],
  [/\b(\d+)\s*Wdh\./g,'$1 Wiederholungen','$1 Wiederholungen'],
  [/\bWdh\./g,'Wiederholungen','Wiederholungen'],
  [/\bSek\./g,'Sekunden','Sekunden'],
  [/\bMin\./g,'Minuten','Minuten'],
  [/\bWo\./g,'Wochen','Wochen'],
  [/\bMon\./g,'Monate','Monate'],
  [/\bStd\./g,'Stunden','Stunden'],
  [/(\d)\s*J\./g,'$1 Jahre','$1 Jahre'],
  [/\b(\d+)m\b/g,'$1 Minuten','$1 Minuten'],
  [/\b(\d+)\s+m\b/g,'$1 Meter','$1 Meter'],
  [/(\d)\s*min\b/g,'$1 Minuten','$1 Minuten'],
  [/(\d)\s*h\b/g,'$1 Stunden','$1 Stunden'],
  [/~(\d+)s\b/g,'etwa $1 Sekunden','etwa $1 Sekunden'],
  [/\b1\s*s\b(?!\w)/g,'1 Sekunde','1 Sekunde'],
  [/(\d)\s*s\b(?!\w)/g,'$1 Sekunden','$1 Sekunden'],
  [/\b(\d+)s\b/g,'$1 Sekunden','$1 Sekunden'],
  [/−(\d+)s\b/g,'−$1 Sekunden','−$1 Sekunden'],
  [/\+(\d+)s\b/g,'+$1 Sekunden','+$1 Sekunden'],

  // 2. General German & Nutrition abbreviations
  [/\b1 TL,/g,'1 Teelöffel,','1 Teelöffel,'],
  [/\bmit KH\)/g,'mit Kurzhanteln)','mit Kurzhanteln)'],
  [/\bg KH\b/g,'g Kohlenhydrate','g Kohlenhydrate'],
  [/\b% KH\b/g,'% Kohlenhydrate','% Kohlenhydrate'],
  [/\bKH\/Fett\b/g,'Kohlenhydrate oder Fett','Kohlenhydrate oder Fett'],
  [/\bKH\b/g,'Kohlenhydrate','Kohlenhydrate'],
  [/\bg P\b/g,'g Protein','g Protein'],
  [/\bg F\b/g,'g Fett','g Fett'],
  [/\bEn%/g,'% der Tageskalorien','% der Tageskalorien'],
  [/\bØ\s*/g,'Durchschnitt ','Durchschnitt '],
  [/\bz\.\s*B\./g,'zum Beispiel','zum Beispiel'],
  [/\bbzw\./g,'beziehungsweise','beziehungsweise'],
  [/\bca\./g,'etwa','etwa'],
  [/\bggf\./g,'gegebenenfalls','gegebenenfalls'],
  [/\binkl\./g,'inklusive','inklusive'],
  [/\bGluteus max\./g,'großer Gesäßmuskel','Gluteus maximus'],
  [/\bGluteus med\./g,'seitlicher Gesäßmuskel','Gluteus medius'],
  [/\bmax\./g,'maximal','maximal'],
  [/\bmind\./g,'mindestens','mindestens'],
  [/\burspr\./g,'ursprünglich','ursprünglich'],
  [/\beff\./g,'effektive','effektive'],
  [/\bn\.s\./g,'nicht eindeutig','nicht signifikant'],
  [/\bu\.\s*a\./g,'unter anderem','unter anderem'],
  [/\bv\.\s*a\./g,'vor allem','vor allem'],
  [/\bd\.\s*h\./g,'das heißt','das heißt'],
  [/\busw\./g,'und so weiter','und so weiter'],
  [/\bvs\./g,'gegen','gegen'],
  [/\bbpm\b/g,'Schläge pro Minute','Schläge pro Minute'],
  [/\b×-BW-Faktoren/g,'Körpergewichts-Faktoren','Körpergewichts-Faktoren'],
  [/×\s*BW\b/g,'× Körpergewicht','× Körpergewicht'],
  [/\bBW\b/g,'Körpergewicht','Körpergewicht'],
  [/\bKG\b/g,'Körpergewicht','Körpergewicht'],

  // 3. Domain abbreviations (Training, Load, Anatomy, Nutrition, Safety)
  [/\bOK\/UK\b/g,'Oberkörper / Unterkörper','Oberkörper / Unterkörper'],
  [/\bUK-Volumen\b/g,'Bein-Volumen','Unterkörper-Volumen'],
  [/\bPPL\/Hybrid\b/g,'Drücken-Ziehen-Beine / Mix','Push-Pull-Beine / Hybrid'],
  [/\bPPL\b/g,'Drücken / Ziehen / Beine','Push / Pull / Beine'],
  [/\bLH\b/g,'Langhantel','Langhantel'],
  [/\bTL\/Monotony\/Strain\b/g,'Belastung, Abwechslung & Stress','Trainingslast, Monotonie & Belastung'],
  [/\bAU\b/g,'Belastungspunkte','Belastungspunkte'],
  [/\bNWOS-Evidenz-Pläne/g,'Empfohlene Trainingspläne','Wissenschaftliche Trainingspläne'],
  [/\bNWOS-Pläne/g,'Smart-Pläne','Smart-Trainingspläne'],
  [/\bNWOS-Biomechanik/g,'Übungs-Wissen','Biomechanik-Hinweise'],
  [/\bNWOS-Generator/g,'Plan-Generator','Trainingsplan-Generator'],
  [/\bThe New Way of Sports\b/g,'Smart-Training','The New Way of Sports'],
  [/\bNWOS\b/g,'Smart-Modus','The New Way of Sports'],
  [/\bWochen-CSV\b/g,'Wochen-Tabelle','Wochen-Tabelle'],
  [/\bSatz-CSV\b/g,'Satz-Tabelle','Satz-Tabelle'],
  [/\bJSON-Backup\b/g,'Sicherungsdatei','Sicherungsdatei (JSON)'],
  [/\bCSV\b/g,'Tabelle','Tabelle (CSV)'],
  [/\bJSON\b/g,'Sicherungsdatei','Sicherungsdatei'],
  [/\bPWA\b/g,'Offline-App','Offline-App'],
  [/\bDSGVO\b/g,'Datenschutz','Datenschutz-Grundverordnung'],
  [/\bkein MV nötig\b/g,'kein Muskelversagen nötig','kein Muskelversagen nötig'],
  [/\bweit vom MV\b/g,'weit weg vom Muskelversagen','weit weg vom Muskelversagen'],
  [/\bMV\b/g,'Erhaltungssätze','Erhaltungsvolumen'],
  [/\bMEV\b/g,'Mindest-Sätze','Minimales Aufbauvolumen'],
  [/\bMAV\b/g,'Optimal-Sätze','Optimales Aufbauvolumen'],
  [/\bMRV\b/g,'Erholungsgrenze','Maximales Erholungsvolumen'],
  [/\bPUOS-Obergrenze\b/g,'Satzgrenze pro Einheit','Satz-Obergrenze pro Einheit'],
  [/\bPUOS\b/g,'Satzgrenze pro Einheit','Satz-Obergrenze pro Einheit'],
  [/\bINOL\b/g,'Belastungszahl','Intensitäts-Volumen-Zahl'],
  [/\bsRPE\b/g,'Gesamtanstrengung','Session-Anstrengung'],
  [/\bRIR\b/g,'Wiederholungen Reserve','Reserve-Wiederholungen'],
  [/\bRPE\b/g,'Anstrengung (1–10)','Anstrengungsskala'],
  [/\be1RM\b/g,'geschätztes Maximalgewicht','geschätztes Ein-Wiederholungs-Maximum'],
  [/\b1RM\b/g,'Maximalgewicht','Ein-Wiederholungs-Maximum'],
  [/\b3RM\b/g,'3er-Maximalgewicht','Drei-Wiederholungs-Maximum'],
  [/\b6RM\b/g,'6er-Maximalgewicht','Sechs-Wiederholungs-Maximum'],
  [/\bDUP\b/g,'wechselnde Trainingsreize','tägliche Wellen-Periodisierung'],
  [/\bHPS\b/g,'Aufbau-Schnellkraft-Kraft','Hypertrophie-Power-Kraft'],
  [/\bROM-Fokus\b/g,'Spannungs-Schwerpunkt','Bewegungsumfang-Fokus'],
  [/\bROM\b/g,'Bewegungsumfang','Bewegungsumfang'],
  [/\bSFR\b/g,'Nutzen-Ermüdungs-Verhältnis','Reiz-Ermüdungs-Verhältnis'],
  [/\bDOMS\b/g,'Muskelkater','verzögerter Muskelkater'],
  [/\bZNS-Ermüdung\b/g,'Nervensystem-Ermüdung','Ermüdung des zentralen Nervensystems'],
  [/\bKP-\/ZNS-Erholung\b/g,'volle Energie- und Nerven-Erholung','volle Kreatinphosphat- und Nervensystem-Erholung'],
  [/\bZNS\b/g,'Nervensystem','Zentrales Nervensystem'],
  [/\bLWS-Last\b/g,'Belastung im unteren Rücken','Belastung der Lendenwirbelsäule'],
  [/\bLWS-Scherkräfte\b/g,'Scherkräfte im unteren Rücken','Scherkräfte an der Lendenwirbelsäule'],
  [/\bLWS-Vorlage\b/g,'Belastung im unteren Rücken','Vorlage der Lendenwirbelsäule'],
  [/\bLWS-Ermüdung\b/g,'Ermüdung im unteren Rücken','Ermüdung der Lendenwirbelsäule'],
  [/\bLWS-Hinweis\b/g,'Hinweis unterer Rücken','Hinweis Lendenwirbelsäule'],
  [/\bLWS-Limit\b/g,'empfindlicher unterer Rücken','Limit der Lendenwirbelsäule'],
  [/\bLWS-Bewegung\b/g,'Bewegung im unteren Rücken','Bewegung der Lendenwirbelsäule'],
  [/\bLWS\b/g,'unterer Rücken','Lendenwirbelsäule'],
  [/\bPFPS\b/g,'Kniescheiben-Schmerz','Kniescheibenschmerz'],
  [/\bPFP-Knieschmerz\b/g,'Kniescheiben-Schmerz','Kniescheibenschmerz'],
  [/\bPFP\b/g,'Kniescheiben-Schmerz','Kniescheibenschmerz'],
  [/\bPFJ-Druck\b/g,'Druck auf der Kniescheibe','Druck im Kniescheibengelenk'],
  [/\bPFJ-Stress\b/g,'Druck auf der Kniescheibe','Belastung im Kniescheibengelenk'],
  [/\bFAI\b/g,'Hüft-Engpass','Hüft-Impingement'],
  [/\bWBL-Test\b/g,'Knie-zur-Wand-Test','Knie-zur-Wand-Test'],
  [/\bWBL-Sprunggelenksbeweglichkeit\b/g,'Sprunggelenks-Beweglichkeit','Sprunggelenks-Beweglichkeit'],
  [/\bWBL\b/g,'Knie-zur-Wand-Test','Knie-zur-Wand-Test'],
  [/\bBAW\b/g,'Schulterbreite','Schulterdach-Breite'],
  [/\bADIM\b/g,'Bauchnabel einziehen','Bauchnabel-Einziehen'],
  [/\bIAP\b/g,'Bauchinnendruck','intraabdominaler Druck'],
  [/\bMVIC\b/g,'Maximalkraft','maximale Anspannung'],
  [/\bMVC\b/g,'Maximalkraft','maximale Willkürkraft'],
  [/\bsEMG\b/g,'Muskelstrommessung','Oberflächen-Elektromyografie'],
  [/\bEMG\b/g,'Muskelmessung','Elektromyografie'],
  [/\bMRT\b/g,'Schichtbild-Studien','Magnetresonanztomografie'],
  [/\bRAMP-Aufwärmprotokoll\b/g,'4-Stufen-Aufwärmen','4-Stufen-Aufwärmprotokoll'],
  [/\bRAMP-Aufwärmen\b/g,'4-Stufen-Aufwärmen','4-Stufen-Aufwärmen'],
  [/\bRAMP-Übungen\b/g,'Aufwärmübungen','Aufwärmübungen'],
  [/\bRAMP-Block\b/g,'Aufwärm-Block','Aufwärm-Block'],
  [/\b-RAMP\b/g,'-Aufwärmen','-Aufwärmen'],
  [/\bRAMP\b/g,'Aufwärm-Ablauf','4-Stufen-Aufwärmen'],
  [/\bTDEE\b/g,'Gesamtumsatz','Gesamtenergieverbrauch'],
  [/\bRMR\b/g,'Grundumsatz','Ruheumsatz'],
  [/\bBMR\b/g,'Grundumsatz','Grundumsatz'],
  [/\bPAL\b/g,'Aktivitätsfaktor','Aktivitätslevel'],
  [/\bFFM\b/g,'fettfreie Masse','fettfreie Körpermasse'],
  [/\bKFA\b/g,'Körperfettanteil','Körperfettanteil'],
  [/\bBMI\b/g,'Körpermasse-Index','Body-Mass-Index'],
  [/\bREDs-Warnschwelle\b/g,'Warnung vor Energiemangel','Warnschwelle für Energiedefizit'],
  [/\bREDs-Risiko\b/g,'Energiemangel-Risiko','Risiko für Energiedefizit'],
  [/\bREDs\b/g,'Energiemangel im Sport','Relatives Energiedefizit im Sport'],
  [/\bLEA\b/g,'zu wenig Energie','niedrige Energieverfügbarkeit'],
  [/\bEA-Ampel\b/g,'Energie-Ampel','Energieverfügbarkeits-Ampel'],
  [/\bEA-Berechnung\b/g,'Energie-Berechnung','Berechnung der Energieverfügbarkeit'],
  [/\bEA\b/g,'verfügbare Energie','Energieverfügbarkeit'],
  [/\bNEAT\b/g,'Alltagsbewegung','Alltagsbewegung außerhalb des Sports'],
  [/\bTEF\b/g,'Verdauungsenergie','nahrungsbedingte Verdauungsenergie'],
  [/\bEAT\b/g,'Trainingsverbrauch','direkter Trainingsverbrauch'],
  [/\bEPOC\b/g,'Nachbrenneffekt','Nachbrenneffekt'],
  [/\bDIAAS\b/g,'Eiweißqualität','Verdaulichkeitswert für Eiweiß'],
  [/\bFODMAPs\b/g,'blähende Kohlenhydrate','schnell vergärbare Kohlenhydrate'],
  [/\bFODMAP\b/g,'blähende Kohlenhydrate','schnell vergärbare Kohlenhydrate'],
  [/\bSCFAs\b/g,'darmfreundliche Fettsäuren','kurzkettige Fettsäuren'],
  [/\bAIS-Box\b/g,'Ergänzungs-Übersicht','Evidenz-Übersicht'],
  [/\bAIS-Tabelle\b/g,'Ergänzungs-Tabelle','Evidenz-Tabelle'],
  [/\bAIS\b/g,'Evidenz-Einstufung','Sportinstitut-Evidenzklasse'],
  [/\bDGE\b/g,'Ernährungsgesellschaft','Deutsche Gesellschaft für Ernährung'],
  [/\bBLS-4\.0-Tabelle\b/g,'Lebensmittel-Tabelle','Bundeslebensmittelschlüssel-Tabelle'],
  [/\bBLS 4\.0\b/g,'Lebensmittel-Datenbank','Bundeslebensmittelschlüssel 4.0'],
  [/\bBfR\b/g,'Risikobewertung','Bundesinstitut für Risikobewertung'],
  [/\bIOC\b/g,'Olympisches Komitee','Internationales Olympisches Komitee'],
  [/\bACSM\b/g,'Trainingsleitlinie','Sportmedizin-Leitlinie'],
  [/\bWHO\b/g,'Weltgesundheitsorganisation','Weltgesundheitsorganisation'],
  [/\bDGSP\b/g,'Sportmedizin','Deutsche Gesellschaft für Sportmedizin'],
  [/\bSI\b/g,'Sättigungswert','Sättigungsindex'],
  [/\bPRs\b/g,'Bestleistungen','Persönliche Rekorde'],
  [/\bPR\b/g,'Bestleistung','Rekord'],
  [/\bRCT\b/g,'Vergleichsstudie','randomisierte Studie'],
  [/\bTFL\b/g,'äußerer Hüftmuskel','Schenkelbindenspanner'],
  [/\bTrA\b/g,'tiefer Bauchmuskel','querer Bauchmuskel'],
  [/\bIO\b/g,'innerer Bauchmuskel','innerer schräger Bauchmuskel'],
  [/\bFMS\b/g,'Bewegungsqualität','Bewegungstest'],
  [/\bHIIT\b/g,'Intervalltraining','Hochintensives Intervalltraining'],
  [/\bfrakt\.\s*Sätze/g,'anteilige Sätze','fraktionale Sätze'],
  [/\bIntensität \(D\/R\)/g,'Zusatz-Sätze','Intensitätstechniken'],
  [/\b\(D\/R\)/g,'(Reduktion / Kurzpause)','(Drop-Set / Rest-Pause)'],
  [/\bW([1-6])\b/g,'Woche $1','Woche $1']
];

// Additional jargon -> plain everyday German rules (applied ONLY in 'normal' mode!)
const LANG_NORMAL_EXTRA=[
  [/\bHypertrophie\b/g,'Muskelaufbau'],
  [/\bFractional-Set-Gewichte\b/g,'Anteilige Satz-Wertung'],
  [/\bFractional-Methode\b/g,'anteilige Satz-Zählung'],
  [/\bFractional Sets\b/g,'Anteilige Sätze'],
  [/\bFractional\b/g,'Anteilig'],
  [/\bFraktionalsätze\b/g,'anteilige Sätze'],
  [/\bFraktionalsatz\b/g,'anteiliger Satz'],
  [/\bfraktionalen Sätzen\b/g,'anteiligen Sätzen'],
  [/\bAktive Deload-Woche\b/g,'Aktive Entlastungswoche'],
  [/\bAktiver Deload\b/g,'Aktive Entlastungswoche'],
  [/\bAktive Deload-Steuerung\b/g,'Entlastungswoche-Check'],
  [/\bDeload-Woche\b/g,'Entlastungswoche'],
  [/\bDeload-Demo\b/g,'Entlastungs-Beispiel'],
  [/\bDeload-Schalter\b/g,'Entlastungs-Schalter'],
  [/\bDeload-Indikator\b/g,'Entlastungs-Hinweis'],
  [/\bDeload-Signale\b/g,'Erholungs-Signale'],
  [/\bDeload\b/g,'Entlastungswoche'],
  [/\bMesozyklus-Serie\b/g,'Trainingswochen am Stück'],
  [/\bMesozyklus-Woche\b/g,'Trainingswoche im 6-Wochen-Block'],
  [/\bMesozyklus\b/g,'6-Wochen-Block'],
  [/\bReadiness-Check-in\b/g,'Tagesform-Check'],
  [/\bReadiness-Trend\b/g,'Tagesform-Trend'],
  [/\bReadiness\b/g,'Tagesform'],
  [/\bCheck-in\b/g,'Tages-Check'],
  [/\bMonotony\b/g,'Eintönigkeit'],
  [/\bStrain\b/g,'Wochenstress'],
  [/\bAutoregulation\b/g,'Gewichtsanpassung'],
  [/\bBiomechanischer Blind-Spot-Detektor\b/g,'Übungs-Lücken-Check'],
  [/\bbiomechanischen Blind Spots\b/g,'Trainingslücken'],
  [/\bBlind Spots\b/g,'Trainingslücken'],
  [/\bBlind Spot\b/g,'Trainingslücke'],
  [/\bBiomechanik & Evidenz\b/g,'Übungs-Wissen & Wirkung'],
  [/\bBiomechanisch passende\b/g,'Gut passende'],
  [/\bBiomechanik\b/g,'Technik & Wirkung'],
  [/\bEvidenz-Check\b/g,'Qualitäts-Check'],
  [/\bEvidenz-Standard\b/g,'Empfohlener Standard'],
  [/\bEvidenz-Optimierung\b/g,'Praxis-Tipp'],
  [/\bEvidenz-Pläne\b/g,'Fertige Pläne'],
  [/\bUnilateral\b/g,'Einseitig'],
  [/\bunilateral\b/g,'einseitig'],
  [/\bBilateral\b/g,'Beidseitig'],
  [/\bbilateral\b/g,'beidseitig'],
  [/\bExzentrik\b/g,'Ablassen'],
  [/\bKonzentrik\b/g,'Überwinden'],
  [/\bexzentrisch\b/g,'beim Ablassen'],
  [/\bkonzentrisch\b/g,'beim Überwinden'],
  [/\bisometrische\b/g,'haltende'],
  [/\bIsometrie\b/g,'statisches Halten'],
  [/\bSkapulaebene\b/g,'natürliche Schulterebene'],
  [/\bSkapulamuskulatur\b/g,'Schulterblatt-Muskulatur'],
  [/\bSkapula-Aufwärtsrotation\b/g,'Schulterblatt-Drehung nach oben'],
  [/\bSkapulakontrolle\b/g,'Schulterblatt-Kontrolle'],
  [/\bSkapulohumeraler Rhythmus\b/g,'Zusammenspiel von Schulter und Schulterblatt'],
  [/\bSkapula\b/g,'Schulterblatt'],
  [/\bPosterior Tilt\b/g,'Schulterblatt-Kippung nach hinten'],
  [/\bretrahiert & deprimiert\b/g,'nach hinten und unten gezogen'],
  [/\bprostrahieren\b/g,'nach vorn führen'],
  [/\bRetraktion\b/g,'Zusammenziehen'],
  [/\bSubakromiales Impingement\b/g,'Schulter-Engpass'],
  [/\bsubakromiales Impingement\b/g,'Schulter-Engpass'],
  [/\bSubakromialraum\b/g,'Raum unter dem Schulterdach'],
  [/\bImpingement\b/g,'Engpass'],
  [/\bklavikulär\b/g,'oberer Brustbereich'],
  [/\bsternal\/mittel\b/g,'mittlerer Brustbereich'],
  [/\bproximal\b/g,'oberer Muskelbereich'],
  [/\bdistal\b/g,'unterer Muskelbereich'],
  [/\bPectoralis major\b/g,'großer Brustmuskel'],
  [/\bDeltoideus anterior\b/g,'vordere Schulter'],
  [/\bDeltoideus medialis\b/g,'seitliche Schulter'],
  [/\bDeltoideus posterior\b/g,'hintere Schulter'],
  [/\bLatissimus dorsi\b/g,'breiter Rückenmuskel'],
  [/\bGastrocnemius\b/g,'oberer Wadenmuskel'],
  [/\bSoleus\b/g,'tiefer Wadenmuskel'],
  [/\bRectus femoris\b/g,'gerader Oberschenkelmuskel'],
  [/\bBiceps femoris\b/g,'äußerer Beinbeuger'],
  [/\bGluteus maximus\b/g,'großer Gesäßmuskel'],
  [/\bGluteus max\./g,'großer Gesäßmuskel'],
  [/\bGluteus medius\/minimus\b/g,'seitliche Gesäßmuskeln'],
  [/\bGluteus medius\b/g,'seitlicher Gesäßmuskel'],
  [/\bGluteus med\./g,'seitlicher Gesäßmuskel'],
  [/\bGlute-Fokus\b/g,'Gesäß-Fokus'],
  [/\bGlute-\b/g,'Gesäß-'],
  [/\bRectus abdominis\b/g,'gerader Bauchmuskel'],
  [/\bErector spinae\b/g,'Rückenstrecker'],
  [/\bObliquus ext\./g,'äußerer schräger Bauchmuskel'],
  [/\bObliqui\b/g,'schräge Bauchmuskeln'],
  [/\bTransversus\b/g,'tiefer Bauchmuskel'],
  [/\bMultifidii\b/g,'tiefe Rückenstabilisatoren'],
  [/\bLongissimus\b/g,'Rückenstrecker'],
  [/\bRhomboiden\b/g,'oberer Rücken'],
  [/\bInfraspinatus\b/g,'hinterer Schulter-Stabilisator'],
  [/\bHamstrings\b/g,'Oberschenkelrückseite'],
  [/\bQuadrizeps\b/g,'Oberschenkelvorderseite'],
  [/\bQuads\b/g,'Oberschenkel vorn'],
  [/\bVasti\b/g,'Oberschenkelmuskeln'],
  [/\bAdduktoren\b/g,'Oberschenkelinnenseite'],
  [/\bAdduktor\b/g,'Oberschenkelinnenseite'],
  [/\bButt Wink\b/g,'Becken-Einrunden'],
  [/\bValsalva\b/g,'Pressatmung'],
  [/\b360°-Bracing\b/g,'Rundum-Rumpfspannung'],
  [/\bBracing\b/g,'Rumpfspannung'],
  [/\bHollowing\b/g,'Baucheinziehen'],
  [/\bBody Recomposition\b/g,'Fett abbauen & Muskeln aufbauen'],
  [/\bLean Bulk\b/g,'Sauberer Muskelaufbau'],
  [/\bBulking-Paradoxon\b/g,'Ballaststoff-Falle im Aufbau'],
  [/\bCut\b/g,'Fettabbau'],
  [/\bDiet Break\b/g,'Diätpause'],
  [/\bRefeed\b/g,'Auffülltag'],
  [/\bAnabole Resistenz\b/g,'höherer Eiweißbedarf im Alter'],
  [/\bLeucin-Schwelle\b/g,'Eiweiß-Mindestmenge pro Mahlzeit'],
  [/\bDrop-Set\b/g,'Reduktionssatz'],
  [/\bDrop-Sätze\b/g,'Reduktionssätze'],
  [/\bDrop-Satz\b/g,'Reduktionssatz'],
  [/\bRest-Pause\b/g,'Kurzpause-Satz'],
  [/\bStraight Sets\b/g,'normale Sätze'],
  [/\bLockout\b/g,'Endposition'],
  [/\bFlexionsintoleranz\b/g,'empfindlicher unterer Rücken'],
  [/\bFlexionssicher\b/g,'rückenschonend'],
  [/\baxiale Wirbelsäulenlast\b/g,'Drucklast auf die Wirbelsäule'],
  [/\baxiale Last\b/g,'Druck auf die Wirbelsäule'],
  [/\bLengthened Partials\b/g,'gedehnte Teilwiederholungen'],
  [/\bSpotting\b/g,'Hilfestellung'],
  [/\bSpotter\b/g,'Trainingspartner'],
  [/\bSafety Bars\b/g,'Sicherheitsablagen'],
  [/\bBumper Plates\b/g,'Gummischeiben'],
  [/\bPower Rack\b/g,'Kniebeugenständer mit Sicherung'],
  [/\bWarm-up\b/g,'Aufwärmen'],
  [/\bCockpit\b/g,'Übersicht'],
  [/\bAnalytics\b/g,'Rechner & Auswertung'],
  [/\bMathematische Trainings-Engine\b/g,'Trainings- & Ernährungsrechner'],
  [/\bKnowledge Graph\b/g,'Übungs-Finder'],
  [/\bSafety-Graph\b/g,'Gelenk-Filter'],
  [/\bCompliance\b/g,'Datenschutz & Hinweise'],
  [/\bSupplements\b/g,'Nahrungsergänzungen'],
  [/\bSupplement\b/g,'Nahrungsergänzung'],
  [/\bHypertonie\b/g,'Bluthochdruck'],
  [/\bPrävalenz\b/g,'Häufigkeit'],
  [/\bdiastolischen\b/g,'unteren'],
  [/\bRed Flags\b/g,'Notfall-Warnzeichen'],
  [/\bBelastungs-Rhabdomyolyse\b/g,'schwerer Muskelzerfall'],
  [/\bRepeated Bout Effect\b/g,'Gewöhnungseffekt'],
  [/\bOly-Lifts\b/g,'Gewichtheben'],
  [/\bOly-Gewichtheben\b/g,'Olympisches Gewichtheben'],
  [/\bbiakromiale Breite\b/g,'Schulterbreite'],
  [/\bbiakromial\b/g,'Schulterbreite'],
  [/\bGlykogen-Fokus\b/g,'Energie-Fokus'],
  [/\bEmpirische Kalibrierung\b/g,'Automatische Anpassung nach Gewichtstrend'],
  [/\bSmart-Tausch\b/g,'Übung tauschen'],
  [/\bSmart-Training\b/g,'Geführtes Training'],
  [/\bPeak\b/g,'Spitzenwoche'],
  [/\bJunk Volume\b/g,'unnötige Extra-Sätze']
];

const langMerk=new Map();
function langText(str){
  if(!str||typeof str!=='string')return str;
  const norm=isNormalLang(),noAb=isNoAbbr();
  if(!norm&&!noAb)return str;
  // Gleiche Texte kommen oft vor, zum Beispiel im Verlauf. Das Ergebnis wird gemerkt.
  const key=(norm?1:0)+str,alt=langMerk.get(key);
  if(alt!==undefined)return alt;
  let out=str;
  for(const [rx,nRep,fRep] of LANG_RULES){
    out=out.replace(rx,norm?nRep:fRep);
  }
  if(norm){
    for(const [rx,rep] of LANG_NORMAL_EXTRA){
      out=out.replace(rx,rep);
    }
  }
  // Clean up redundant identical parentheticals & German article grammar after replacement
  out=out.replace(/\b([A-ZÄÖÜa-zäöüß-]{3,})\s*\(\1\)/gi,'$1');
  out=out.replace(/\bvolle Bewegungsumfang\b/g,'voller Bewegungsumfang');
  out=out.replace(/\bSatzgrenze pro Einheit-Konflikte\b/g,'Konflikte bei der Satzgrenze pro Einheit');
  if(langMerk.size>4000)langMerk.clear();
  langMerk.set(key,out);
  return out;
}

// Kilo-Angaben immer mit deutschem Komma: 62,5 kg statt 62.5 kg
const kommaKg=s=>s.includes('.')?s.replace(/(^|[^\d.])(\d+)\.(\d{1,2})(?=(?:\s*(?:bis|–|-)\s*[\d.,]+)?\s?kg(?![a-zäöü]))/gi,'$1$2,$3'):s;
function applyLangDom(root){
  if(!root)return;
  const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  const nodes=[];
  let n;
  while((n=tw.nextNode())){
    const p=n.parentElement;
    if(!p)continue;
    if(p.tagName==='SCRIPT'||p.tagName==='STYLE'||p.closest('[data-nolang="1"]'))continue;
    if(n.nodeValue&&n.nodeValue.trim())nodes.push(n);
  }
  for(const tn of nodes){
    const nv=kommaKg(langText(tn.nodeValue));
    if(nv!==tn.nodeValue)tn.nodeValue=nv;
  }
  // Also transform placeholders & tooltips safely (without altering user-typed values!)
  root.querySelectorAll('input[placeholder], [title]').forEach(el=>{
    if(el.closest('[data-nolang="1"]'))return;
    if(el.hasAttribute('placeholder')){
      let ph=el.getAttribute('placeholder');
      if(ph==='Wdh.')ph='Anzahl';
      else if(ph==='RIR')ph='Reserve';
      else ph=langText(ph);
      el.setAttribute('placeholder',ph);
    }
    if(el.hasAttribute('title')){
      el.setAttribute('title',langText(el.getAttribute('title')));
    }
  });
}

function langSettingsCard(compact){
  const norm=isNormalLang(),noAb=isNoAbbr();
  return `<div class="c" style="${compact?'padding:10px 13px':''}">
    <div class="r sp" style="margin:0">
      <h3 style="${compact?'font-size:15px':''}">Sprach-Level &amp; Abkürzungen</h3>
      <span class="nw-pill" style="margin:0" data-nolang="1">${norm?'Normale Sprache':'Fachsprache'}</span>
    </div>
    <p class="m" style="margin:3px 0 0;font-size:12.5px">Stelle ein, ob die App einfaches Alltagsdeutsch oder Sportwissenschafts-Fachbegriffe nutzt.</p>
    <div class="lang-seg" data-nolang="1">
      <button type="button" class="${norm?'on':''}" data-a="setLang" data-i="normal">Normale Sprache<small>Verständlich, keine Abkürzungen</small></button>
      <button type="button" class="${!norm?'on':''}" data-a="setLang" data-i="fach">Fachsprache<small>Sportwissenschaft &amp; Trainingslehre</small></button>
    </div>
    ${!norm
      ?`<label class="tog" style="margin-top:9px" data-nolang="1"><input type="checkbox" data-f="no_abbr" ${noAb?'checked':''}><span class="tog-sw"></span><span>Abkürzungen auch in Fachsprache ausschreiben (z. B. Wiederholungen statt Wdh.)</span></label>`
      :`<div class="m" style="font-size:12px;margin-top:7px" data-nolang="1">✓ In normaler Sprache werden alle Abkürzungen automatisch ausgeschrieben.</div>`}
  </div>`;
}
