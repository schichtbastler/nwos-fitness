
// BEGRIFFS-BIBLIOTHEK (GLOSSAR) & KONTEXT-HILFE (`?`-MODAL)
// =============================================================================
const GL_CATS={
  all:'Alle',
  train:'Training & Steuerung',
  load:'Belastung & Ermüdung',
  energy:'Energie & Stoffwechsel',
  macro:'Makros & Supplements'
};

const GLOSSARY=[
  // --- TRAINING & STEUERUNG ---
  {id:'rir',term:'RIR (Reps in Reserve)',cat:'train',
    sum:'Anzahl der sauberen Wiederholungen, die am Satzende theoretisch noch im Tank gewesen wären.',
    ex:'Du schaffst 8 Wdh. Bankdrücken und hättest maximal noch 2 weitere geschafft → RIR 2 (entspricht RPE 8).',
    app:'NWOS-Training (Eingabefeld pro Satz), Live-Autoregulation und 6-Wochen-Mesozyklus.',
    rel:['rpe','zns','meso']},
  {id:'rpe',term:'RPE (Rate of Perceived Exertion)',cat:'train',
    sum:'Subjektive Anstrengungsskala von 1–10; im Kraftsport gilt die direkte Umrechnung RPE = 10 − RIR.',
    ex:'RPE 9 bedeutet 1 Wiederholung Reserve (RIR 1); RPE 10 ist volles technisches Muskelversagen (RIR 0).',
    app:'NWOS-Wissen (RPE × Wdh. Prozent-Matrix) & Analytics (e1RM-Rechner).',
    rel:['rir','srpe','1rm']},
  {id:'1rm',term:'1RM / e1RM (One-Repetition Maximum)',cat:'train',
    sum:'Das Maximalgewicht für exakt 1 saubere Wiederholung — „e1RM“ ist der rechnerisch geschätzte Wert aus mehr Wiederholungen.',
    ex:'80 kg × 8 Wdh. bei RIR 2 (effektiv 10 Wdh.) ergeben im NWOS-Mittel (Epley/Brzycki/Wathen) ca. 106 kg e1RM. Über 10 Wdh. wird wegen hoher Fehlerquote gekappt.',
    app:'Klassisch (Auswertung → Kraftkurve) & NWOS (Analytics → Gekappte e1RM-Engine).',
    rel:['rir','inol','relkraft']},
  {id:'dup',term:'DUP (Daily Undulating Periodization)',cat:'train',
    sum:'Tägliche wellenförmige Periodisierung, bei der Wiederholungsbereich und Intensität von Einheit zu Einheit wechseln.',
    ex:'Montag Hypertrophie (8–10 Wdh.), Mittwoch Power/Technik (3–5 Wdh. explosiv), Freitag Maximalkraft (3–5 Wdh. schwer).',
    app:'NWOS-Pläne → Generator (Schalter „DUP aktivieren“) & DUP-Fertigpläne.',
    rel:['meso','1rm','deload']},
  {id:'meso',term:'Mesozyklus',cat:'train',
    sum:'Ein mehrwöchiger Trainingsblock (hier 6 Wochen), in dem Volumen und Intensität planmäßig gesteigert und mit einem Deload abgeschlossen werden.',
    ex:'Woche 1 startet moderat bei RIR 3, steigert bis Woche 5 (Peak · RIR 0–1) und entlastet in Woche 6 (Aktiver Deload).',
    app:'NWOS-Cockpit (W1–W6 Leiste & W1-vs.-W6-Fortschrittsbericht).',
    rel:['deload','rir','vol_lm']},
  {id:'deload',term:'Aktiver Deload',cat:'train',
    sum:'Geplante Entlastungswoche mit ~50 % weniger Satzvolumen bei gleichbleibendem Arbeitsgewicht und lockerer RIR 3–5, um angesammelte Ermüdung abzubauen.',
    ex:'Statt 4×8 mit 80 kg machst du in Woche 6 nur 2×6 mit 80 kg — so nimmst du Belastung heraus, ohne ganz zu pausieren. Das ist eine Praxisempfehlung, kein Studienergebnis: Coleman 2024 prüfte nur eine komplette Pausenwoche, und die brachte etwas weniger Kraftzuwachs in den Beinen.',
    app:'NWOS-Cockpit (Erholung & Deload-Steuerung) & Woche 6 im Mesozyklus.',
    rel:['meso','banister','dietbreak']},
  {id:'sfr',term:'SFR (Stimulus-to-Fatigue Ratio)',cat:'train',
    sum:'Verhältnis von wirksamem Wachstumsreiz (mechanische Spannung) zur erzeugten Gelenk- und ZNS-Ermüdung einer Übung.',
    ex:'Brustgestütztes Rudern hat oft eine höhere SFR für den oberen Rücken als schweres Langhantelrudern nach Kreuzheben, weil der untere Rücken nicht limitiert.',
    app:'NWOS-Wissen (Mythen-Check) & Übungs-Graph (Übungskarten).',
    rel:['zns','rom','vol_lm']},
  {id:'exz_kon',term:'Exzentrik & Konzentrik',cat:'train',
    sum:'Die beiden Bewegungsphasen: Konzentrik ist das Überwinden des Gewichts (Muskel verkürzt sich), Exzentrik das kontrollierte Ablassen unter Spannung.',
    ex:'Beim Bankdrücken ist das 2–3 s langsame Absenken zur Brust exzentrisch (orange in der 3D-Animation), das zügige Hochdrücken konzentrisch (blau).',
    app:'Jede Übung → 3D-/2D-Bewegungsanimation (Tempo-Balken & Pfeile).',
    rel:['rom','sfr']},
  {id:'rom',term:'ROM (Range of Motion · gedehnt vs. verkürzt)',cat:'train',
    sum:'Bewegungsumfang einer Übung; die Position der höchsten Last (gedehnt vs. verkürzt) beeinflusst regionales Muskelwachstum deutlich.',
    ex:'Sitzender Beinbeuger belastet den langen Biceps-femoris-Kopf in starker Dehnung (+14,4 % vs. +6,5 % liegend); tiefe Kniebeugen bauen ~3× mehr Gesäß auf als halbe.',
    app:'NWOS-Graph (Filter „Belastungsprofil“), Blind-Spot-Detektor & Übungsdetails.',
    rel:['exz_kon','sfr']},
  {id:'valsalva',term:'Valsalva & 360°-Bracing',cat:'train',
    sum:'Rumpfstabilisierung über gezieltes Einatmen in den Bauchraum und Rundum-Anspannung der Bauchwand; kurzes Luftanhalten bei sehr schweren Lasten erhöht die Wirbelsäulenstabilität.',
    ex:'Unter ~70 % 1RM fließend ausatmen; bei >80 % kurzes 360°-Bracing. Bei Bluthochdruck oder Beckenboden-Fokus das Profil „Schonend“ wählen (kein Luftanhalten).',
    app:'NWOS-Wissen → Atemtechnik-Profil & Hinweise direkt im Training.',
    rel:['1rm','zns']},
  {id:'dropset',term:'Drop-Set (Reduktionssatz)',cat:'train',
    sum:'Intensitätstechnik, bei der nach einem harten Satz das Gewicht sofort um ~20–30 % gesenkt und ohne Pause weitertrainiert wird.',
    ex:'10 Wdh. Seitheben mit 12 kg, sofort weiter mit 8 kg bis nahe ans Versagen. Spart Zeit, wird aber im Volumen getrennt vom regulären Arbeitssatz gezählt.',
    app:'Training (Klassisch & NWOS) — Satz-Button „S1“ antippen wechselt zu „D“.',
    rel:['restpause','supersatz','zns']},
  {id:'restpause',term:'Rest-Pause-Satz',cat:'train',
    sum:'Intensitätstechnik mit kurzem Durchatmen (10–20 Sek.) nach Satzende, gefolgt von weiteren Mini-Sätzen mit demselben Gewicht.',
    ex:'10 Wdh. Brustpresse, 15 s Pause, noch 4 Wdh., 15 s Pause, noch 2–3 Wdh. — ideal an sicheren Maschinen bei Zeitmangel.',
    app:'Training (Klassisch & NWOS) — Satz-Button „S1“ zweimal antippen wechselt zu „R“.',
    rel:['dropset','supersatz','zns']},
  {id:'supersatz',term:'Antagonisten-Supersatz',cat:'train',
    sum:'Zwei Übungen für gegensätzliche Muskelgruppen werden ohne lange Pause abwechselnd ausgeführt — spart ~35–40 % Trainingszeit ohne Kraftverlust.',
    ex:'Satz Bankdrücken (Brust) → 30–60 s → Satz Rudern (Rücken) → Pause → nächste Runde.',
    app:'NWOS-Pläne (Express-Option „Supersätze“) & Klassisch (Katalog → Supersätze).',
    rel:['dropset','restpause']},
  {id:'doubleprog',term:'Doppelte Progression',cat:'train',
    sum:'Erst die Wiederholungen innerhalb eines Zielbereichs steigern und erst danach das Trainingsgewicht erhöhen.',
    ex:'Ziel 3×8–12 Wdh.: Sobald du alle 3 Sätze sauber mit 12 Wdh. schaffst, erhöhst du beim nächsten Mal um 2,5 kg und startest wieder bei ~8 Wdh.',
    app:'NWOS-Cockpit (Steuerungs-Profil „Einsteiger“) & Smart-Training.',
    rel:['rir','1rm']},
  {id:'relkraft',term:'Relativkraft (× Körpergewicht)',cat:'train',
    sum:'Geschätztes 1RM geteilt durch dein Körpergewicht — macht deine Kraft unabhängig von Gewichtsveränderungen (z. B. im Cut) fair vergleichbar.',
    ex:'100 kg e1RM Bankdrücken bei 80 kg Körpergewicht = 1,25× BW (Körpergewicht). Hältst du 100 kg bei 75 kg Gewicht, steigt deine Relativkraft auf 1,33× BW.',
    app:'NWOS-Analytics (Relativkraft-Karte) & Klassisch (Auswertung → 1RM-KPI).',
    rel:['1rm','cut']},

  // --- BELASTUNG & ERMÜDUNG ---
  {id:'inol',term:'INOL (Intensity & Number of Lifts)',cat:'load',
    sum:'Belastungsmaß nach Hristov (2005), das Wiederholungen und relative Intensität in einer Zahl bündelt: Wdh. / (100 − %1RM).',
    ex:'4×5 mit 80 % 1RM = 20 / (100 − 80) = 1,0 pro Einheit. Erfahrungswert pro Einheit: 0,4–1,0 · pro Woche: 2,0–3,0. Durch Studien bestätigt ist das nicht.',
    app:'NWOS-Analytics → INOL-Belastungsmonitor (7 Tage).',
    rel:['1rm','srpe','deload']},
  {id:'srpe',term:'sRPE & Trainingslast (AU)',cat:'load',
    sum:'Session-RPE (1–10) bewertet die Gesamt-Anstrengung einer Einheit (~30 Min. danach); multipliziert mit der Dauer in Minuten ergibt sie die Trainingslast in AU (Arbitrary Units).',
    ex:'60 Minuten Training mit sRPE 7 = 420 AU. Grundlage für Monotony, Strain und den Banister-Readiness-Trend.',
    app:'NWOS-Training (Abschluss-Karte), Foster-Banner 30 Min. nach Training & Analytics.',
    rel:['monotony','strain','banister','rpe']},
  {id:'monotony',term:'Foster Monotony',cat:'load',
    sum:'Verhältnis aus mittlerer Tageslast und deren Streuung über 7 Tage — misst, wie eintönig deine Belastung ohne echte Ruhetage ist.',
    ex:'Täglich mittelhart trainieren ohne echte Erholungstage lässt die Monotony steigen. Der Grenzwert 2,0 ist für Krafttraining nicht bestätigt, also nur ein Hinweis.',
    app:'NWOS-Cockpit (KPI) & NWOS-Analytics → Foster sRPE, Monotony & Strain.',
    rel:['srpe','strain','deload']},
  {id:'strain',term:'Foster Strain',cat:'load',
    sum:'Produkt aus wöchentlicher Trainingslast (AU) und Foster Monotony — zeigt die kombinierte Gesamtbelastung deiner Woche.',
    ex:'Hohe Wochen-AU kombiniert mit hoher Monotony (kaum Ruhetage) lässt den Strain stark ansteigen → ein Hinweis, auf genug Ruhetage zu achten.',
    app:'NWOS-Analytics → Foster sRPE, Monotony & Strain.',
    rel:['srpe','monotony','deload']},
  {id:'vol_lm',term:'MV, MEV, MAV & MRV (Volumen-Landmarks)',cat:'load',
    sum:'Erfahrungswerte von Trainern für Sätze pro Muskelgruppe und Woche, nicht in Studien gemessen: Erhalt (MV), minimales Wachstum (MEV), optimaler Aufbau (MAV) und Erholungsgrenze (MRV).',
    ex:'Für Brust liegen typische Startwerte bei MV ~4, MEV ~6, MAV ~14 und MRV ~22 fraktionalen Sätzen pro Woche (bei ≥30 km Laufen sinken die Unterkörper-Grenzen).',
    app:'NWOS-Cockpit → Wochenvolumen-Balken (Striche markieren MEV & MAV).',
    rel:['frac','puos','meso']},
  {id:'puos',term:'PUOS (Per-Session Volume Cap)',cat:'load',
    sum:'Punkt, ab dem in Studien mit mehr Sätzen pro Muskel und Einheit kein weiterer Vorteil mehr nachweisbar war (Remmert 2025, Vorabveröffentlichung). Es ist keine Gefahrengrenze.',
    ex:'Muskelaufbau: etwa 11 fraktionelle Sätze pro Muskel und Einheit. Maximalkraft: etwa 2 direkte Sätze, das sind rund 3,5 fraktionelle. Die App zeigt den Hinweis bei Kraft über 3 fraktionellen oder 2 direkten Sätzen.',
    app:'NWOS-Cockpit (Hinweis bei Überschreitung) & Live-Balken im NWOS-Training.',
    rel:['vol_lm','frac','sfr']},
  {id:'frac',term:'Fraktionalsätze (1,0 / 0,5)',cat:'load',
    sum:'Zählmethode nach Pelland et al. (2026), bei der Hauptmuskeln als 1,0 Satz und mitarbeitende Hilfsmuskeln (Synergisten) als 0,5 Satz gewertet werden.',
    ex:'4 Sätze Bankdrücken zählen als 4,0 Sätze Brust + 2,0 Sätze Trizeps + 2,0 Sätze Schultern — deutlich realistischer als reine Direkt- oder 1:1-Zählung.',
    app:'NWOS-Cockpit → Wochenvolumen (umschaltbar: Fractional ★ / Direkt / Total).',
    rel:['vol_lm','puos']},
  {id:'banister',term:'Banister Fitness-Fatigue-Readiness',cat:'load',
    sum:'Zwei-Komponenten-Modell, das träge Fitness (Zeitkonstante τ₁ = 45 Tage) gegen schnellere Ermüdung (τ₂ = 15 Tage) abträgt; die Differenz zeigt deine Leistungsbereitschaft.',
    ex:'In einer Deload-Woche fällt die Ermüdung deutlich schneller ab als die Fitness — die grüne Readiness-Kurve steigt an (Superkompensation).',
    app:'NWOS-Analytics → Banister-Kurve (inkl. 5-Wochen-Deload-Demo) & Cockpit.',
    rel:['deload','srpe','readiness']},
  {id:'readiness',term:'Readiness & Ruhepuls-Check-in',cat:'load',
    sum:'Kurzer täglicher Belastungs-Check aus Schlafqualität (1–5), Gelenkgefühl (1–5) und optionalem Morgen-Ruhepuls.',
    ex:'Schlechter Schlaf (≤2) über mehrere Tage oder ein um ≥5 bpm erhöhter Ruhepuls im Vergleich zu deinem Schnitt triggern automatisch eine Deload-/Entlastungswarnung.',
    app:'NWOS-Cockpit → Tägliches Readiness-Check-in.',
    rel:['deload','banister','zns']},
  {id:'zns',term:'ZNS-Ermüdung & Muskelversagen',cat:'load',
    sum:'Zentrale Ermüdung des Nervensystems, die besonders bei ungeplantem Muskelversagen (RIR 0) in schweren Grundübungen stark ansteigt und die Regeneration um 24–48 h verlängert.',
    ex:'Training bei RIR 1–2 liefert nahezu denselben Muskelwachstumsreiz wie RIR 0, erlaubt aber mehr qualitatives Volumen über die Woche.',
    app:'NWOS-Training (Live-Autoregulation warnt bei ungeplantem RIR 0).',
    rel:['rir','sfr','deload']},

  // --- ENERGIE & STOFFWECHSEL ---
  {id:'rmr',term:'RMR / BMR (Ruhe- bzw. Grundumsatz)',cat:'energy',
    sum:'Tägliche Energie, die dein Körper in völliger Ruhe für Organe, Atmung und Gewebeerhalt verbraucht (~60–75 % des Gesamtumsatzes).',
    ex:'Standardformeln wie Mifflin-St Jeor unterschätzen muskulöse Sportler oft um 250–300 kcal; für Sportler war Ten Haaf in einer Meta-Analyse am genauesten (O’Neill 2023). Alle Formeln bleiben Schätzungen.',
    app:'Kalorien- & Proteinrechner (Tab Körper & NWOS-Analytics → „Formeln vergleichen“).',
    rel:['tdee','pal','ffm']},
  {id:'tdee',term:'TDEE (Gesamtenergieverbrauch)',cat:'energy',
    sum:'Dein gesamter täglicher Kalorienbedarf (Erhaltungskalorien) aus Ruheumsatz (RMR), Alltagsbewegung (NEAT), Verdauung (TEF) und Sport (EAT).',
    ex:'Bei 1.996 kcal RMR und PAL 1,55 liegt dein Start-TDEE bei ~3.094 kcal — der echte Wert wird über 14–21 Tage per 7-Tage-Gewichtsmedian kalibriert.',
    app:'Kalorien- & Proteinrechner (KPI „TDEE“ & 14-Tage-Kalibrierung).',
    rel:['rmr','pal','neat','tef']},
  {id:'pal',term:'PAL (Physical Activity Level)',cat:'energy',
    sum:'Multiplikator der DGE, der deinen Berufsalltag und Sport auf den Ruheumsatz (RMR) hochrechnet, um den Gesamtbedarf (TDEE) zu schätzen.',
    ex:'Bürojob + 3–5× Krafttraining startet realistisch konservativ bei PAL 1,55 (statt blind Smartwatch-Kalorien doppelt zu addieren).',
    app:'Kalorien- & Proteinrechner → Auswahlfeld „Aktivitätslevel · PAL“.',
    rel:['rmr','tdee','neat']},
  {id:'neat',term:'NEAT (Non-Exercise Activity Thermogenesis)',cat:'energy',
    sum:'Sämtliche Alltagsbewegungen außerhalb gezielten Sports (Gehen, Stehen, Hausarbeit, aktive Berufe) — der variabelste Teil deines Kalorienverbrauchs (6 bis >50 %).',
    ex:'Im Defizit sinkt NEAT oft unbemerkt stark ab. Ein festes Schrittziel (z. B. 8.000–12.000 Schritte/Tag) verhindert diesen versteckten Verbrauchseinbruch.',
    app:'NWOS-Wissen → Ernährung (6-Punkte-Checkliste).',
    rel:['tdee','adapt','eat_epoc']},
  {id:'tef',term:'TEF (Nahrungsinduzierte Thermogenese)',cat:'energy',
    sum:'Energieaufwand für Verdauung und Verstoffwechselung der Nahrung (~10 % des TDEE; bei Protein ~20–30 %, KH ~5–10 %, Fett ~0–3 %).',
    ex:'Da TEF bereits im Gesamtumsatz (TDEE) enthalten ist, werden diese Prozente nicht zusätzlich von Lebensmitteln abgezogen.',
    app:'Kalorien- & Proteinrechner (implizit im TDEE berücksichtigt).',
    rel:['tdee','neat','eat_epoc']},
  {id:'eat_epoc',term:'EAT & EPOC (Training & Nachbrenneffekt)',cat:'energy',
    sum:'EAT ist der direkte Kalorienverbrauch durch Sport; EPOC der leichte Mehrverbrauch nach dem Training (nur ~6–15 % des Netto-Trainingsverbrauchs).',
    ex:'1 h Krafttraining (70 kg) verbrennt netto nur ~175–350 kcal, plus ~18–45 kcal EPOC. Krafttraining schützt im Cut vor allem Muskeln, statt Unmengen Kalorien zu verbrennen.',
    app:'Kalorien- & Proteinrechner (EA-Berechnung nutzt realistische Netto-Werte statt Smartwatch-Schätzungen).',
    rel:['ea_reds','tdee','neat']},
  {id:'ffm',term:'FFM (Fettfreie Masse)',cat:'energy',
    sum:'Alles Körpergewicht abzüglich Körperfett (Muskulatur, Organe, Knochen, Wasser): FFM = Gewicht × (1 − KFA/100).',
    ex:'80 kg bei 15 % KFA ergeben 68,0 kg FFM. FFM ist die präziseste Basis für Sportler-Ruheumsatz (Ten Haaf), Proteinbedarf bei hohem KFA und Energieverfügbarkeit (EA).',
    app:'Kalorien- & Proteinrechner (sobald du optional KFA % einträgst).',
    rel:['kfa','rmr','ea_reds']},
  {id:'kfa',term:'KFA (Körperfettanteil)',cat:'energy',
    sum:'Prozentualer Anteil des Körperfetts am Gesamtgewicht — entscheidend für die Wahl der richtigen Kalorienformel und Protein-Referenz.',
    ex:'Mit KFA-Angabe schaltet der Rechner automatisch auf FFM-basierte Formeln (Ten Haaf / Katch-McArdle) um und berechnet deine exakte Energieverfügbarkeit.',
    app:'Kalorien- & Proteinrechner → Feld „KFA % (optional)“.',
    rel:['ffm','bmi','rmr']},
  {id:'bmi',term:'BMI (Body-Mass-Index)',cat:'energy',
    sum:'Verhältnis von Gewicht zu Körpergröße im Quadrat (kg / m²); grober Richtwert, der Muskelmasse nicht von Fett unterscheidet.',
    ex:'Ab BMI ≥27 (ohne KFA) rechnet die App dein Protein automatisch über das Normalgewicht (BMI 25), um unrealistisch hohe Proteinmengen zu vermeiden.',
    app:'Tab Körper (BMI-Karte) & Kalorienrechner (automatischer BMI-Schutz).',
    rel:['kfa','ffm']},
  {id:'ea_reds',term:'EA, LEA & REDs (Energieverfügbarkeit)',cat:'energy',
    sum:'Verfügbare Energie für alle Grundfunktionen nach Abzug des Trainingsverbrauchs: EA = (Kalorienaufnahme − Netto-Training) / FFM (IOC 2023).',
    ex:'Optimal ≥45, Diät-Fenster 30–45 kcal/kg FFM/Tag. Werte unter etwa 30 (Frauen) oder 25 (Männer) sind ein Hinweis auf zu wenig Energie, aber keine feste Grenze und keine Diagnose. Bei Beschwerden bitte ärztlich abklären.',
    app:'Kalorien- & Proteinrechner → farbige EA-Ampel direkt unter den Makros.',
    rel:['ffm','cut','dietbreak']},
  {id:'cut',term:'Cut / Definieren',cat:'energy',
    sum:'Gezielte Fettabbauphase mit moderatem Defizit (−10 bis −20 %, möglichst ≤500 kcal/Tag), erhöhtem Protein (2,0–2,5 g/kg) und progressivem Krafttraining zum Muskelerhalt.',
    ex:'Optimaltempo: −0,5 bis −0,8 % KG/Woche (schlank max. −0,7 %). Zu schnelle Diäten oder Schlafmangel (<7 h) kosten deutlich mehr Muskelmasse.',
    app:'Kalorien- & Proteinrechner → Ziel „Abnehmen (Cut)“.',
    rel:['ea_reds','dietbreak','adapt','ballast']},
  {id:'leanbulk',term:'Lean Bulk (Sauberer Muskelaufbau)',cat:'energy',
    sum:'Kontrollierter Kalorienüberschuss (+5 bis +15 %, ca. +150–450 kcal/Tag) für maximalen Muskelaufbau bei minimalem Fettzuwachs.',
    ex:'Zieltempo: ~0,25 % KG/Woche bei Fortgeschrittenen (~0,2 kg/Wo. bei 80 kg) bzw. 0,25–0,5 % bei Einsteigern (Helms 2023).',
    app:'Kalorien- & Proteinrechner → Ziel „Lean Bulk“ oder „Muskelaufbau“.',
    rel:['recomp','ballast','carbcyc']},
  {id:'recomp',term:'Body Recomposition',cat:'energy',
    sum:'Gleichzeitiger Fettabbau und Muskelaufbau nahe Erhaltungskalorien (0 bis −10 %) bei hoher Proteinzufuhr und hartem Krafttraining.',
    ex:'Funktioniert am stärksten bei Einsteigern, Wiedereinsteigern und höherem KFA; Fortschritt hier immer über Trainingsgewichte & Taillenumfang statt nur über die Waage prüfen.',
    app:'Kalorien- & Proteinrechner → Ziel „Body Recomposition“.',
    rel:['cut','leanbulk']},
  {id:'carbcyc',term:'Carb Cycling (Trainingstag vs. Ruhetag)',cat:'energy',
    sum:'Gezielte Verteilung von Kalorien und Kohlenhydraten zugunsten der Trainingstage bei identischem Protein und exaktem Wochen-Durchschnitt. Ein Vorteil ist nicht belegt, deshalb ist es standardmäßig aus.',
    ex:'Bei 2.300 kcal Ø und 4 Trainingstagen isst du z. B. 2.500 kcal (+KH) am Trainingstag und 2.030 kcal (+leicht mehr Fett) am Ruhetag — Wochenbilanz bleibt exakt 2.300 kcal/Tag.',
    app:'Kalorien- & Proteinrechner (Schalter „Carb Cycling“) & NWOS-Cockpit (Heute-Umschalter).',
    rel:['tdee','cut','leanbulk']},
  {id:'dietbreak',term:'Diet Break & Refeed',cat:'energy',
    sum:'Geplante Erhaltungsphase (Diet Break: 1–2 Wochen; Refeed: 1–2 Tage kohlenhydratbetont) innerhalb einer längeren Diät zur psychischen & trainingsseitigen Entlastung.',
    ex:'Alle 4–8 Diätwochen 1 Woche auf Erhaltungskalorien (TDEE) kann Hunger dämpfen und beim Durchhalten helfen. Mehr Fettverlust bringt es nicht, und die Diät dauert entsprechend länger. Bei Zyklusstörungen oder starker Müdigkeit bitte zuerst ärztlich abklären.',
    app:'NWOS-Wissen → Ernährung (6-Punkte-Checkliste).',
    rel:['cut','adapt','ea_reds']},
  {id:'adapt',term:'Adaptive Thermogenese',cat:'energy',
    sum:'Natürliche, vorübergehende Anpassung des Energieverbrauchs im Defizit (sinkendes NEAT, höhere Muskeleffizienz, leicht tieferer RMR ~70–110 kcal/Tag).',
    ex:'Kein dauerhafter „Stoffwechselschaden“ (Nunes 2022) — bildet sich nach der Diät weitgehend zurück. Mit Schrittziel & 14-Tage-Median-Kalibrierung sauber steuerbar.',
    app:'Kalorien- & Proteinrechner → Empirische 14–21-Tage-Kalibrierung.',
    rel:['neat','dietbreak','tdee']},

  // --- MAKROS, BALLASTSTOFFE & SUPPLEMENTS ---
  {id:'diaas',term:'DIAAS (Proteinqualität)',cat:'macro',
    sum:'Internationaler FAO-Standard für die tatsächliche Aminosäuren-Verdaulichkeit im Dünndarm (≥100 exzellent, 75–99 gut, <75 limitiert).',
    ex:'Milch/Whey/Ei/Soja liegen hoch; Reisprotein allein erreicht nur etwa 37, Erbse je nach Quelle bis 82. Zusammen ergänzen sie sich. Kollagen liegt wegen fehlendem Tryptophan nahe 0.',
    app:'Kalorien- & Proteinrechner (Ernährungsform-Puffer) & NWOS-Wissen.',
    rel:['leucin','kreatin']},
  {id:'leucin',term:'Leucin-Schwelle & Anabole Resistenz',cat:'macro',
    sum:'Ca. 2,5–3,0 g der Aminosäure Leucin pro Hauptmahlzeit starten die Muskelproteinsynthese maximal; ab ~60 Jahren steigt die nötige Einzeldosis (Anabole Resistenz).',
    ex:'Junge Erwachsene erreichen das Plateau oft mit ~25 g hochwertigem Protein (~0,25 g/kg), Veganer planen eher 30–45 g und Menschen ≥60 Jahre ~0,40 g/kg (~35–40 g) pro Mahlzeit.',
    app:'Kalorien- & Proteinrechner (Mahlzeiten-Aufteilung, Vegan- & Alters-Hinweis ≥60 J.).',
    rel:['diaas','cut']},
  {id:'ballast',term:'Ballaststoffe & Verträglichkeit',cat:'macro',
    sum:'DGE empfiehlt ≥30 g Ballaststoffe/Tag (~14,6 g/1.000 kcal). Beim Abnehmen hilft viel davon bei der Sättigung. Im Aufbau zählt, was du gut verträgst.',
    ex:'Bei 3.500+ kcal im Lean Bulk ergeben 14,6 g/1.000 kcal über 50 g Ballaststoffe. Manche bekommen davon Völlegefühl oder Blähungen, dann reichen 30–45 g. Das ist ein Praxistipp, keine getestete Obergrenze. Vor dem Training lieber ballaststoffarm essen.',
    app:'Kalorien- & Proteinrechner (Ballaststoff-Box) & NWOS-Wissen → BLS-4.0-Tabelle.',
    rel:['fodmap','si','leanbulk','cut']},
  {id:'fodmap',term:'FODMAPs & SCFAs (Kurzkettige Fettsäuren)',cat:'macro',
    sum:'FODMAPs sind schnell fermentierbare Kohlenhydrate (z. B. Zwiebeln, Kohl, Inulin), die vor dem Training Krämpfe auslösen können; SCFAs (Butyrat, Propionat, Acetat) entstehen positiv im Dickdarm aus löslichen Fasern.',
    ex:'1–3 h vor dem Training FODMAP- & ballaststoffarm essen (Banane, Reiswaffeln); im Alltag Hafer, Beeren & Hülsenfrüchte für darmstärkende SCFAs nutzen.',
    app:'NWOS-Wissen → Ernährung & Ballaststoffe (Sicherheitsregeln).',
    rel:['ballast','si']},
  {id:'si',term:'Sättigungsindex (SI)',cat:'macro',
    sum:'Maß nach Holt et al. (1995), wie stark 240 kcal eines Lebensmittels im Vergleich zu Weißbrot (100 %) sättigen.',
    ex:'Gekochte Kartoffeln (323 %), Haferbrei (209 %), Äpfel (197 %) und Vollkornpasta (188 %) sättigen pro Kalorie mehrfach stärker als Croissants (47 %).',
    app:'NWOS-Wissen → Ernährung → BLS-4.0-Tabelle (Sortierung „Sättigungsindex“).',
    rel:['ballast','cut']},
  {id:'ais',term:'AIS-Evidenzklassen & Kölner Liste®',cat:'macro',
    sum:'Das ABCD-System des Australian Institute of Sport trennt klar belegte Supplements (Gruppe A) von unwirksamen Produkten; die Kölner Liste® listet unabhängig auf Reinheit geprüfte Produkte.',
    ex:'Gruppe A für Kraftsport: Kreatin-Monohydrat, Proteinpulver, Koffein. Überflüssig: BCAAs (bei genug Gesamtprotein), Testo-Booster. Kollagen ist kein Ersatz für normales Eiweiß.',
    app:'NWOS-Wissen → Ernährung (AIS-Tabelle) & Kalorienrechner (Supplement-Box).',
    rel:['kreatin','diaas']},
  {id:'kreatin',term:'Kreatin-Monohydrat & Kollagen',cat:'macro',
    sum:'Kreatin-Monohydrat (3–5 g/Tag) ist das am besten belegte Kraftsport-Supplement (im Schnitt gut 1 kg mehr fettfreie Masse, teils Wasser); Kollagen zählt dagegen nicht aufs Muskel-Proteinziel.',
    ex:'Kreatin steigert Muskel-Phosphokreatin sicher bei gesunden Nieren (leichte Wasserzunahme im Muskel am Anfang ist kein Fett). Kollagen fehlt Tryptophan (DIAAS ≈ 0).',
    app:'Kalorien- & Proteinrechner (AIS-Box) & NWOS-Wissen → Ernährung.',
    rel:['ais','diaas']},
  // --- TECHNIK, ANATOMIE & SICHERHEIT (v17) ---
  {id:'doms',term:'DOMS (Muskelkater) & Repeated Bout Effect',cat:'load',
    sum:'Verzögerter Muskelkater (12–24 h nach Training, Peak 24–72 h) durch ungewohnte exzentrische Belastung — kein Beweis für Wachstum und kein Zeichen für Milchsäure.',
    ex:'Dumpf, flächig im Muskelbauch, lockert sich beim Aufwärmen auf und nimmt dank Repeated Bout Effect nach wenigen Einheiten stark ab. Stechender, einseitiger Schmerz an Sehnen/Gelenken spricht dagegen für eine Verletzung.',
    app:'NWOS-Wissen → Sicherheit (DOMS vs. Verletzung 6-Punkte-Matrix) & Check-in.',
    rel:['exz_kon','rhabdo','readiness']},
  {id:'ramp',term:'RAMP-Aufwärmprotokoll',cat:'train',
    sum:'Strukturiertes 7–10-Minuten-Aufwärmen in vier Phasen: Raise (Puls), Activate (Core/Zielmuskel), Mobilize (dynamisch) und Potentiate (skalierte Aufwärmsätze).',
    ex:'5 Min. locker einlaufen, 2× Bird Dog/Außenrotation, dynamisches Beinpendeln und 2–3 ansteigende Aufwärmsätze — schlägt statisches Dehnen (≥60 s hemmt Kraft, ~20 s unkritisch).',
    app:'NWOS-Training (interaktive RAMP-Checkliste & skalierte Aufwärmsätze).',
    rel:['valsalva','big3']},
  {id:'hollowing',term:'Abdominal Hollowing (ADIM)',cat:'train',
    sum:'Sanftes Einziehen des Bauchnabels nach innen bei neutralem Becken — aktiviert selektiv tiefe Rumpfmuskeln (Transversus abdominis, Obliquus internus, Multifidii).',
    ex:'Ideal in der frühen Reha oder bei geringer Last (z. B. Bird Dog, Seitstütz). Für schweres Heben ist 360°-Bracing stabiler (+32 % Knickstabilität im Modell).',
    app:'NWOS-Wissen → Sicherheit (Vergleich Hollowing vs. Bracing vs. Valsalva).',
    rel:['valsalva','iap','big3']},
  {id:'iap',term:'IAP (Intraabdominaler Druck)',cat:'train',
    sum:'Druck im Bauchraum, der die Lendenwirbelsäule von innen wie ein hydraulischer Zylinder stabilisiert.',
    ex:'Hollowing erhöht den IAP nur gering (~10–12 mmHg), 360°-Bracing deutlich stärker ohne Kehlkopf-Verschluss, Valsalva extrem (>200 mmHg bei schwerer Kniebeuge — mit starken Blutdruckspitzen).',
    app:'NWOS-Wissen → Sicherheit (Rumpf & Atmung).',
    rel:['valsalva','hollowing','belt_straps']},
  {id:'buttwink',term:'Butt Wink (Beckenkippung)',cat:'train',
    sum:'Einrunden des Beckens und unteren Rückens am tiefsten Punkt der Kniebeuge oder Beinpresse, wenn die individuelle Hüftbeugung erschöpft ist.',
    ex:'Die sinnvolle Kniebeugetiefe endet knapp oberhalb des Punkts, an dem das Becken unter Last sichtbar einrundet; Fersenkeile oder Standbreite anpassen.',
    app:'Übungsdetails (Kniebeuge / Beinpresse) & NWOS-Wissen → Sicherheit.',
    rel:['fai','wbl','rom']},
  {id:'fai',term:'FAI (Femoroazetabuläres Hüft-Impingement)',cat:'train',
    sum:'Knöcherner Engpass zwischen Hüftkopf/-hals und Hüftpfanne, der die tiefe Hüftbeugung mechanisch einschränkt.',
    ex:'Bei bekanntem FAI tiefe Kniebeugen auch bei Schmerzfreiheit meiden (deutlich geringere Beckenbeweglichkeit: ~14,7° vs. 24,2°), stattdessen kontrollierte Tiefe oder hüftschonende Varianten wählen.',
    app:'Übungsdetails (Kniebeuge) & NWOS-Wissen → Sicherheit.',
    rel:['buttwink','pfps']},
  {id:'pfps',term:'PFPS (Patellofemorales Schmerzsyndrom)',cat:'train',
    sum:'Überlastungsbedingter vorderer Knieschmerz rund um die Kniescheibe; der Anpressdruck steigt bei Kniebeugen zwischen 0° und 90° Beugung an.',
    ex:'Bei PFPS vorübergehend flachere Kniebeugen (0–45°), weiter gestellte Beinpresse oder Beinstrecker im 45–90°-Winkel nutzen und Beschwerden ärztlich/physiotherapeutisch abklären.',
    app:'NWOS-Graph (Gelenk-Guard „Knieschonend“) & Übungsdetails.',
    rel:['fai','wbl','rom']},
  {id:'wbl',term:'WBL-Test (Weight-Bearing Lunge)',cat:'train',
    sum:'Belasteter Knie-zur-Wand-Test zur realistischen Prüfung der Sprunggelenks-Dorsalextension im Stand.',
    ex:'Wenn die Ferse früh abhebt und du stark nach vorn kippst, kompensieren Gewichtheberschuhe oder Fersenkeile fehlende Sprunggelenksbeweglichkeit wirksam.',
    app:'Übungsdetails (Kniebeuge) & NWOS-Wissen → Sicherheit.',
    rel:['buttwink','pfps']},
  {id:'jkurve',term:'J-Kurve & Biakromiale Breite',cat:'train',
    sum:'Optimaler, leicht gebogener Hantelpfad beim Flachbankdrücken (über Schultern → untere Brust → zurück über Schultern); die biakromiale Breite ist der Abstand zwischen beiden Schulterdächern.',
    ex:'Ein Griff von 1,25–1,5× biakromialer Breite hält die Ellenbogen bei ~45–75° und schützt die Schulter — ab ≥2× Breite (90°-Flare) steigt das Schulterdrehmoment um ~50 %.',
    app:'Übungsdetails (Bankdrücken / Schrägbank) & NWOS-Wissen → Sicherheit.',
    rel:['impingement','rom']},
  {id:'impingement',term:'Skapulohumeraler Rhythmus & Subakromiales Impingement',cat:'train',
    sum:'Der Raum unter dem Schulterdach misst nur 5–10 mm; saubere Aufwärtsrotation & Rückwärtskippung des Schulterblatts verhindern schmerzhaftes Einklemmen (44–65 % aller Schulterschmerzen).',
    ex:'Beim Schulterdrücken leicht in der Skapulaebene arbeiten, bei Liegestützen Ellenbogen nicht 90° abspreizen, tiefe Bank-Dips (~88° Extension) und hohes aufrechtes Rudern (>90°) meiden.',
    app:'NWOS-Graph (Guard „Schulter <45°“), Übungsdetails & Sicherheit.',
    rel:['jkurve','rom']},
  {id:'partials',term:'Lengthened Partials (Gedehnte Teilwiederholungen)',cat:'train',
    sum:'Teilwiederholungen in der stark gedehnten Muskelposition unter Last — teils gleichwertig oder überlegen für Muskelwachstum (z. B. Waden +15,2 % vs. +6,7 %).',
    ex:'In der Praxis immer die untere, gedehnte Umkehrposition bewusst kontrollieren und niemals durch kurzes „Feder-Training“ verschenken.',
    app:'Übungsdetails (Wadenheben, Scott-Curl, Beinbeuger) & NWOS-Wissen.',
    rel:['rom','exz_kon']},
  {id:'big3',term:'McGill Big 3 (Core-Stabilisation)',cat:'train',
    sum:'Drei wirbelsäulenschonende Kernübungen nach Stuart McGill über alle Ebenen: McGill Curl-up, Seitstütz (Side Bridge) und Bird Dog.',
    ex:'Ergänzt durch Dead Bug und Pallof Press auf stabilem Boden verbessern sie nachweislich Bewegungsmuster und Rumpfstabilität bei minimaler LWS-Belastung.',
    app:'Übungsdetails (Seitstütz, Bird Dog, Dead Bug, Pallof) & NWOS-Wissen → Sicherheit.',
    rel:['hollowing','valsalva']},
  {id:'belt_straps',term:'Gewichthebergürtel, Zughilfen & Bandagen',cat:'train',
    sum:'Gürtel bieten dem aktiven Bracing ein Widerlager (mehr Wdh. & Tempo bei schweren Sätzen ≥80 % 1RM); Zughilfen entlasten die Griffkraft; Handgelenksbandagen dienen dem Komfort.',
    ex:'Gürtel nur bei schweren Sätzen mit aktivem Bracing nutzen (erhöht diastolischen Blutdruck & verleitet zu ~19 % mehr Last); Zughilfen beim Kreuzheben möglichst mit Gürtel kombinieren.',
    app:'NWOS-Wissen → Sicherheit (Trainingshilfen & Rack-Sicherheit).',
    rel:['iap','valsalva']},
  {id:'rhabdo',term:'Belastungs-Rhabdomyolyse (Red Flag)',cat:'load',
    sum:'Seltener, aber lebensbedrohlicher medizinischer Notfall durch extremen Muskelzellzerfall nach maßloser Überlastung.',
    ex:'Sofort ärztliche Notfallhilfe rufen bei unverhältnismäßig starken Muskelschmerzen/Schwellung + dunklem (cola-/teefarbenem) Urin, wenig Urin, Fieber oder Verwirrtheit.',
    app:'NWOS-Wissen → Sicherheit (Sofortige Abbruch- & Notfallkriterien).',
    rel:['doms','readiness']}
];

const GL_MAP=Object.fromEntries(GLOSSARY.map(g=>[g.id,g]));

function qBtn(id){
  const g=GL_MAP[id];
  return g?`<button type="button" class="qbtn" data-a="glOpen" data-i="${id}" aria-label="Erklärung zu ${X(g.term)}" title="${X(g.term)} erklären">?</button>`:'';
}

function renderGlossModal(){
  const host=document.getElementById('glossModal');
  if(!host)return;
  if(!glModal||!GL_MAP[glModal]){host.classList.remove('open');host.innerHTML='';return}
  const g=GL_MAP[glModal];
  const relChips=(g.rel||[]).map(rid=>GL_MAP[rid]).filter(Boolean).map(r=>`<button type="button" class="nw-chip-btn" style="font-size:12px;padding:4px 9px" data-a="glOpen" data-i="${r.id}">${X(r.term.split(' (')[0])}</button>`).join('');
  host.innerHTML=`<div class="gl-sheet">
    <div class="r sp" style="margin:0;align-items:flex-start">
      <div><span class="nw-pill" style="margin:0 0 4px">${X(GL_CATS[g.cat]||g.cat)}</span><h3 style="font-size:18px">${X(g.term)}</h3></div>
      <button type="button" class="b s" style="min-height:30px;padding:2px 9px" data-a="glClose" aria-label="Schließen">×</button>
    </div>
    <div class="gl-sec"><b>Kurz erklärt</b>${X(g.sum)}</div>
    <div class="gl-sec"><b>Konkretes Beispiel</b>${X(g.ex)}</div>
    <div class="gl-sec"><b>Wo in der App?</b>${X(g.app)}</div>
    ${relChips?`<div style="margin-top:9px"><span class="m" style="font-size:12px;display:block;margin-bottom:4px">Verwandte Begriffe:</span><div class="r" style="margin-top:0;gap:5px">${relChips}</div></div>`:''}
    <div class="r" style="margin-top:12px">
      <button type="button" class="b p" style="flex:1" data-a="glJump" data-i="${g.id}">Im Glossar öffnen</button>
      <button type="button" class="b" data-a="glClose">Schließen</button>
    </div>
  </div>`;
  applyLangDom(host);
  host.classList.add('open');
}

function vNwInfoGloss(){
  const q=glQ.trim().toLowerCase();
  const base=GLOSSARY.filter(g=>glCat==='all'||g.cat===glCat).sort((a,b)=>a.term.localeCompare(b.term,'de'));
  const letters=[...new Set(base.map(g=>g.term[0].toUpperCase()))].sort((a,b)=>a.localeCompare(b,'de'));
  const list=base.filter(g=>{
    if(glLetter&&!q&&g.term[0].toUpperCase()!==glLetter)return false;
    if(!q)return true;
    return (g.term+' '+g.sum+' '+g.ex+' '+g.app).toLowerCase().includes(q);
  });
  const catCounts={all:GLOSSARY.length};
  GLOSSARY.forEach(g=>{catCounts[g.cat]=(catCounts[g.cat]||0)+1});
  const catChips=Object.entries(GL_CATS).map(([k,lbl])=>`<button class="nw-chip-btn ${glCat===k?'on':''}" style="font-size:12px;padding:5px 9px" data-a="glCat" data-i="${k}">${lbl} (${catCounts[k]||0})</button>`).join('');
  const abcBar=!q?`<div class="gl-abc"><button class="${!glLetter?'on':''}" data-a="glLet" data-i="">Alle</button>${letters.map(L=>`<button class="${glLetter===L?'on':''}" data-a="glLet" data-i="${L}">${L}</button>`).join('')}</div>`:'';
  const cards=list.map(g=>{
    const rels=(g.rel||[]).map(rid=>GL_MAP[rid]).filter(Boolean).map(r=>`<button type="button" class="tag" style="border:0;cursor:pointer" data-a="glOpen" data-i="${r.id}">${X(r.term.split(' (')[0])}</button>`).join('');
    return `<div class="gl-card ${glFocusId===g.id?'hi':''}" id="gl_${g.id}">
      <div class="r sp" style="margin:0;align-items:flex-start"><div><b style="font-size:15px">${X(g.term)}</b>${isNoAbbr()?`<div class="m" style="font-size:11.5px" data-nolang="1">Fachbegriff / Kürzel: ${X(g.term)}</div>`:''}</div><span class="nw-pill" style="margin:0;flex-shrink:0">${X(GL_CATS[g.cat])}</span></div>
      <p style="margin:5px 0 6px;font-size:13.5px">${X(g.sum)}</p>
      <div class="cue-box" style="margin-top:4px"><b>Beispiel:</b> ${X(g.ex)}</div>
      <div class="m" style="font-size:12px;margin-top:5px"><b>In der App:</b> ${X(g.app)}</div>
      ${rels?`<div style="margin-top:5px">${rels}</div>`:''}
    </div>`;
  }).join('');
  return `
  <div class="c">
    <div class="r sp" style="margin:0"><h3>Begriffs-Bibliothek (${list.length} / ${GLOSSARY.length})</h3><span class="nw-pill">Training + Ernährung</span></div>
    <p class="m" style="margin:3px 0 8px;font-size:12.5px">Alle Fachbegriffe und Abkürzungen aus der App verständlich erklärt — mit Praxisbeispiel. Tippe überall auf ein ${qBtn('rir')}-Symbol für die Direkterklärung ohne Tab-Wechsel.</p>
    <input type="search" data-f="gl_q" value="${X(glQ)}" placeholder="Begriff suchen…" style="width:100%" aria-label="Glossar durchsuchen">
    <div class="r" style="margin-top:8px;gap:5px">${catChips}</div>
    ${abcBar}
  </div>
  ${cards||'<div class="c"><p class="m" style="margin:0">Kein Begriff für diesen Filter gefunden.</p></div>'}`;
}
