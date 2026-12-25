
// =============================================================================
// THE NEW WAY OF SPORTS (NWOS) — Evidenzbasierte Trainingswissenschaft (2026)
// =============================================================================
const NW_PAT_NAMES={
  knie:'Knie-dominant',
  hinge:'Hüft-dominant (Hinge)',
  hpush:'Horizontal Push',
  vpush:'Vertikal Push',
  hpull:'Horizontal Pull',
  vpull:'Vertikal Pull',
  core_iso:'Core & Isolation',
  cardio:'Ausdauer / Kondition',
  mob:'Mobilität & Dehnen'
};

const NW_GOALS={
  hypertrophie:{
    n:'Muskelaufbau (Hypertrophie)',short:'Hypertrophie',
    load:'65–85 % 1RM (wirksam 30–85+ %)',reps:'6–15 Wdh.',rir:'0–2 RIR (RPE 8–10)',
    vol:'10–20 frakt. Sätze/Woche (Min ~4, PUOS ~11/Einheit)',freq:'2–3×/Woche',
    rest:120,restCmp:150,restTxt:'90–120 s (Verbund 2–3 min)',
    tempo:'1–4 s Exzentrik · zügige Konzentrik · volle/gedehnte ROM',
    order:'Reihenfolge flexibel; Prioritätsmuskel zuerst',
    defSets:3,defReps:'8-12'
  },
  kraft:{
    n:'Maximalkraft (1RM)',short:'Maximalkraft',
    load:'≥80–85 % 1RM',reps:'1–6 Wdh.',rir:'2–5 RIR (RPE 5–8; kein MV nötig)',
    vol:'2–3 direkte Sätze/Übung (PUOS ~2–3/Einheit)',freq:'≥2–3×/Woche pro Ziellift',
    rest:210,restCmp:240,restTxt:'3–5 min (volle KP-/ZNS-Erholung)',
    tempo:'Kontrollierte Exzentrik · maximal explosive Absicht · volle ROM',
    order:'Ziellift zwingend an Position 1; DUP (HPS) > Linear bei Trainierten',
    defSets:3,defReps:'3-5'
  },
  power:{
    n:'Explosivkraft (Power)',short:'Power',
    load:'30–70 % 1RM (ballistisch/Oly 75–90 %)',reps:'1–5 Wdh. (≤24 Ges.-Wdh.)',rir:'Weit vom MV (≤10–20 % Geschwindigkeitsverlust)',
    vol:'3–5 Sätze à 1–5 Wdh. (niedrig–moderat)',freq:'2–4×/Woche',
    rest:210,restCmp:240,restTxt:'3–5 min (volle neuronale Frische)',
    tempo:'Maximal schnelle konzentrische Ausführung',
    order:'Power-Übungen zwingend zuerst im frischen Zustand',
    defSets:4,defReps:'3-5'
  },
  ausdauer:{
    n:'Lokale Kraftausdauer',short:'Kraftausdauer',
    load:'40–60 % 1RM (≤67 %)',reps:'15–25+ Wdh.',rir:'0–2 RIR (metabolische Toleranz)',
    vol:'6–12 Sätze/Woche (2–4 Sätze/Übung)',freq:'2–3×/Woche',
    rest:60,restCmp:60,restTxt:'30–90 s (kurze Pausen)',
    tempo:'Moderat bis zügig · volle kontrollierte ROM',
    order:'Nach Priorität; Zirkel oder Supersätze ideal',
    defSets:3,defReps:'15-20'
  }
};

// Base Volume Landmarks (Israetel-Heuristik als individueller Start-Schätzwert + Pelland 2026 Leitplanken)
const NW_LANDMARKS_BASE={
  brust:{mv:4,mev:6,mav:14,mrv:22},
  lat:{mv:4,mev:6,mav:14,mrv:22},
  ruecken:{mv:4,mev:6,mav:14,mrv:22},
  schulter:{mv:4,mev:6,mav:14,mrv:22},
  quad:{mv:4,mev:6,mav:14,mrv:20},
  beuger:{mv:3,mev:5,mav:12,mrv:18},
  gesaess:{mv:3,mev:4,mav:12,mrv:18},
  bizeps:{mv:3,mev:5,mav:12,mrv:20},
  trizeps:{mv:3,mev:5,mav:12,mrv:18},
  waden:{mv:4,mev:6,mav:12,mrv:18},
  bauch:{mv:2,mev:4,mav:10,mrv:16},
  uruecken:{mv:2,mev:4,mav:8,mrv:14}
};
function nwLandmarks(m){
  const b=NW_LANDMARKS_BASE[m]||{mv:3,mev:4,mav:12,mrv:18};
  const km=S.nw.hybridKm||0;
  if(km>=30){
    if(m==='quad')return {mv:4,mev:6,mav:12,mrv:15};
    if(m==='beuger')return {mv:3,mev:5,mav:10,mrv:12};
    if(m==='gesaess')return {mv:2,mev:4,mav:9,mrv:12};
  }
  return b;
}

// Master Knowledge Graph Overrides from PDF Section 2 (Master-Referenztabelle)
const KG_OVR={
  knie:{pat:'knie',rom:'gedehnt',reg:'Vasti, Gluteus max. & Adduktor (Rectus femoris kaum)',tags:['safety_bars','valsalva_zone'],
    cue:'Fester Stand, Zehen nach Komfort (~30° auswärts), Knie über Zehen, 360°-Bracing, Tiefe nur bis neutrales Becken/LWS (kein Butt Wink unter Last).',
    sci:'Tiefe Kniebeugen schaden gesunden Knien nicht (14/15 Studien). Lange Oberschenkel (Femur/Tibia, r=0,86) erfordern mechanisch mehr Vorlage — kein Fehler! Bei geringer WBL-Sprunggelenksbeweglichkeit helfen Fersenkeile/Gewichtheberschuhe. Bei FAI tiefe Beugen meiden; bei PFPS vorübergehend flacher (0–45°). Rectus femoris wächst kaum (+1,1 %) → Beinstrecker ergänzen!',
    rack:'Power Rack mit Sicherheitsablagen 25–50 mm unter dem tiefsten Umkehrpunkt (mit leerer Stange testen) + Verschlüsse (Collars). Im Fehlerfall kontrolliert nach unten auf die Ablagen ablegen und nach vorn heraustreten — niemals nach hinten abwerfen.'},
  frontknie:{pat:'knie',rom:'gedehnt',reg:'Vasti & oberer Rücken',tags:['safety_bars','valsalva_zone'],
    cue:'Ellbogen hoch, aufrechter Oberkörper, neutrale LWS, kontrollierte Tiefe.',
    sci:'Aufrechtere Position reduziert LWS-Vorlage & Kniekompression (niedrige Evidenzsicherheit). Gute Alternative bei LWS-Limit.',
    rack:'Im Power Rack mit Sicherheitsablagen + Verschlüssen trainieren; im Fehlerfall kontrolliert nach vorn auf die Ablagen ablegen.'},
  presse:{pat:'knie',rom:'gedehnt',reg:'Vasti, Gluteus max. (+15,4 %), Adduktor (+6,2 %)',tags:['no_axial_load','valsalva_zone'],
    cue:'Gesäß & Kreuzbein dauerhaft fest am Polster (kein Abrollen!), kontrollierte Beugung, offene Atmung.',
    sci:'Kinoshita et al. (2026): Kein axialer Wirbelsäulendruck, hohe Lastkontrolle (~109° Knieflexion). Vorsicht bei Bluthochdruck: Beidbeinige Maximal-Beinpresse mit Pressatmung erzeugt extreme Blutdruckspitzen (MacDougall 1985) → offene Atmung oder einbeinig trainieren! Rectus femoris wächst kaum (+1,1 %) → Beinstrecker ergänzen.'},
  beinpresseein:{pat:'knie',lat:'unilateral',rom:'gedehnt',reg:'Vasti & Gluteus max.',tags:['no_axial_load'],
    cue:'Becken ruhig auf dem Polster, Knie über Zehenlinie, gleichmäßig weiteratmen.',
    sci:'Unilateral: zeigt Kraftunterschiede zwischen rechts und links und ist deutlich blutdruckschonender als schwere beidbeinige Beinpresse.'},
  beinstrecker:{pat:'core_iso',mech:'isolation',rom:'gedehnt',reg:'Rectus femoris (+13,2 %) & Vasti',tags:['no_axial_load','flexion_intolerant_safe'],
    cue:'Gelenkachse exakt am Knie ausrichten, volle Amplitude, ohne Schwung.',
    sci:'Zwingende Ergänzung zu Kniebeugen/Beinpresse: Nur isolierte Kniestreckung lässt den zweigelenkigen Rectus femoris signifikant wachsen (+13,2 % vs. +1,1 %, Kinoshita 2026). Bei PFPS: 45–90° gebeugt hat geringeren PFJ-Druck als 0–30° Endstreckung.'},
  bulgar:{pat:'knie',lat:'unilateral',rom:'gedehnt',reg:'Quadrizeps, Gluteus max. & Gluteus medius',tags:['no_axial_load','knee_safe'],
    cue:'80–90 % Last auf Vorderfuß, Füße hüftbreit („Schienen, kein Seil“).',
    sci:'Längerer Schritt + ~20° Vorlage = Hüft-/Glute-Fokus; kurzer, aufrechter Schritt = Quad-Fokus. Geringere Wirbelsäulenlast als Langhantel-Kniebeuge.'},
  ausfallrueck:{pat:'knie',lat:'unilateral',rom:'gedehnt',reg:'Quadrizeps & Gluteus max.',tags:['knee_safe','no_axial_load'],
    cue:'Großer Schritt zurück, vorderes Knie stabil über Fuß.',
    sci:'Gelenkschonende Einsteiger-Alternative zu Bulgarian Split Squats.'},
  stepup:{pat:'knie',lat:'unilateral',rom:'gedehnt',reg:'Quadrizeps & Gluteus max.',tags:['knee_safe','no_axial_load'],
    cue:'Aktiv über das Standbein hochdrücken, nicht hinten abstoßen.',
    sci:'Sehr kniefreundliche unilaterale Alternative.'},
  kreuz:{pat:'hinge',rom:'gedehnt',reg:'Gluteus max., Hamstrings, Adduktor, Erector spinae',tags:['lws_heavy','valsalva_zone'],
    cue:'Stange eng an Schienbeinen/Oberschenkeln, 360°-Bracing vor dem Zug, kein ruckartiges Anreißen, volle Hüftstreckung.',
    sci:'Reguläre Trainingslasten meist ≤90 % 3RM halten (darüber erzwingt Ermüdung deutliche Technikdrift & hohe LWS-Scherkräfte). Zughilfen beim Kreuzheben idealerweise mit Gürtel kombinieren. e1RM wird formelbedingt um 9–14 % unterschätzt (LeSuer 1997). Danach brustgestütztes Rudern statt Langhantelrudern wählen!',
    rack:'Keine Rack-Sicherungen nötig; Verschlüsse (Collars) bei Mehrfachwiederholungen nutzen. NIEMALS spotten — Sicherheit entsteht über saubere Technik und kontrolliertes Ablegen.'},
  sumo:{pat:'hinge',rom:'gedehnt',reg:'Gluteus max., Adduktoren & Vasti',tags:['lws_heavy','valsalva_zone'],
    cue:'Weiter außenrotierter Stand, Hände innen, Brust hoch, Stange eng am Körper.',
    sci:'~10 % kürzerer Hantelweg, 10–20 % geringere anteriore LWS-Scherkräfte, aber ~3× höheres Kniemoment & stärkere Vasti-Aktivität als konventionell.',
    rack:'Keine Rack-Sicherungen nötig; Verschlüsse nutzen und NIEMALS spotten — im Fehlerfall kontrolliert ablegen.'},
  rdl:{pat:'hinge',rom:'gedehnt',reg:'Hamstrings (exzentrische Dehnung) & Gluteus max.',tags:['knee_safe','lws_heavy'],
    cue:'Knie leicht (~15°) fixieren, Hüfte weit zurückschieben, Stange eng an den Beinen.',
    sci:'Umkehren, sobald die Hüfte nicht weiter nach hinten wandert (meist Mitte Schienbein). Deutlich geringere systemische Ermüdung als Boden-Kreuzheben.',
    rack:'Verschlüsse nutzen; nicht spotten — bei Technikverlust Stange kontrolliert vorn absenken.'},
  khrdl:{pat:'hinge',rom:'gedehnt',reg:'Hamstrings & Gluteus max.',tags:['knee_safe'],
    cue:'Hüfte zurückschieben, Kurzhanteln eng am Oberschenkel.',
    sci:'Hohe exzentrische Dehnungslast bei niedriger systemischer Ermüdung.'},
  hipthrust:{pat:'hinge',rom:'verkuerzt',reg:'Gluteus maximus (Spitzenlast verkürzt · −106° Kniewinkel)',tags:['knee_safe','no_axial_load','flexion_intolerant_safe'],
    cue:'Schulterblatt-Unterkante auf Bank, Schienbeine oben vertikal, Becken aufrichten (kein Hohlkreuz), 1 s Lockout.',
    sci:'Plotkin et al. (2023): Im MRT vergleichbares Gluteus-max.-Wachstum wie tiefe Kniebeugen, ergänzt Kniebeuge & Kreuzheben durch ein eigenständiges Kniewinkel-Profil beim Spitzenmoment (−106° vs. −85° / −43°).'},
  abduktor:{pat:'core_iso',mech:'isolation',rom:'mitte',reg:'Gluteus medius/minimus (+4 %) & oberer Gluteus max. (+10 %)',tags:['knee_safe','no_axial_load','flexion_intolerant_safe'],
    cue:'Rücken ruhig am Polster, kontrolliert nach außen drücken.',
    sci:'Attarieh et al. (2026): Einzige Übung mit signifikantem Gluteus-medius/minimus-Wachstum (+4 %) und bestem Gluteus-medius-zu-TFL-Verhältnis.'},
  beinbeuger:{pat:'core_iso',mech:'isolation',rom:'gedehnt',reg:'Biceps femoris langer Kopf (+14,4 % sitzend vs. +6,5 % liegend)',tags:['knee_safe','no_axial_load','flexion_intolerant_safe'],
    cue:'Sitzende Variante (~90° Hüfte) bevorzugen: Oberschenkelpolster fest verriegeln, kontrollierte Dehnung.',
    sci:'Maeo et al. (2021): Sitzender Beinbeuger (gebeugte Hüfte) baut das Gesamtvolumen um +14,1 % vs. +9,3 % liegend auf (langer Bizeps-femoris-Kopf +14,4 % vs. +6,5 %) bei gleichem Schutz vor exzentrischem Muskelschaden.'},
  waden:{pat:'core_iso',mech:'isolation',rom:'gedehnt',reg:'Gastrocnemius (+9,2–12,4 %) & Soleus',tags:['knee_safe','no_axial_load'],
    cue:'Knie gestreckt, volle Dehnung unten kurz pausieren ohne zu federn (gedehnte Teilwiederholungen ebenfalls hochwirksam).',
    sci:'Kinoshita et al. (2023) & Frontiers (2025): Stehendes Wadenheben (gestrecktes Knie) schlägt sitzendes beim Gastrocnemius massiv (+12,4 % vs. +1,7 %); betonte Dehnung (−25° bis 0°) erzielte bis +15,2 % Dickenzuwachs.'},
  wadenstehend:{pat:'core_iso',mech:'isolation',rom:'gedehnt',reg:'Gastrocnemius & Soleus (gestrecktes Knie)',tags:['knee_safe'],
    cue:'Knie gestreckt, volle Dehnung unten bewusst kontrollieren.',
    sci:'Evidenzbasiert die effektivste Wadenübung (+12,4 % vs. +1,7 % sitzend, Kinoshita 2023).'},
  sitzwaden:{pat:'core_iso',mech:'isolation',rom:'verkuerzt',reg:'Soleus (Gastrocnemius kaum signifikant)',tags:['knee_safe','no_axial_load'],
    cue:'Voller Weg ohne Federn.',
    sci:'Hinweis (Kinoshita 2023): Sitzendes Wadenheben trainiert den Gastrocnemius kaum (+1,7 % vs. +12,4 % stehend) und den Soleus nicht besser als stehendes Wadenheben.'},
  bank:{pat:'hpush',rom:'gedehnt',reg:'Pectoralis major (sternal/mittel)',tags:['safety_bars','valsalva_zone','no_axial_load'],
    cue:'Griff 1,25–1,5× biakromiale Breite, Ellenbogen ~45–75°, Schulterblätter zurück/unten, flache J-Kurve zur unteren Brust, Stange tief im Handballen (kein Abknicken), Gesäß auf Bank.',
    sci:'Griff ≥2× biakromial (~90°-Flare) steigert das Schulterdrehmoment um ~50 % ohne Brust-Mehrwert und senkt Trizeps-Aktivität (−10,6 %). Moderates Hohlkreuz ist sicher; bei Schulterbeschwerden 4–6 cm über der Brust stoppen. Handgelenksbandagen steigern Kraft nicht, dienen aber dem Komfort.',
    rack:'Sicherste Solo-Option: Bank im Power Rack mit Ablagen knapp unter Brusthöhe (bei aktivem Hohlkreuz) + Verschlüsse; im Notfall Hohlkreuz lösen, Stange auf Ablagen legen und fußwärts herausrutschen. Mit Spotter: Kreuzgriff, erst bei Stillstand/Absinken helfen.'},
  schraeg:{pat:'hpush',rom:'gedehnt',reg:'Pectoralis major klavikulär (Optimum 30°)',tags:['safety_bars','no_axial_load'],
    cue:'Bank auf etwa 30° einstellen (nicht steiler als 45°), Oberarme ~45–60°, kontrollierte Dehnung.',
    sci:'EMG-Winkelstudie (PMC7579505) & Chaves (2020): 30° maximiert den oberen (klavikulären) Brustanteil. Über 30° (45°–60°) fallen alle drei Brustanteile signifikant ab, während die vordere Schulter dominiert (~33 % MVIC bei 60°).',
    rack:'Im Power Rack mit Sicherheitsablagen knapp unter oberer Brust + Verschlüssen trainieren.'},
  khbank:{pat:'hpush',rom:'gedehnt',reg:'Pectoralis major (große ROM)',tags:['no_axial_load','shoulder_friendly_under_45deg'],
    cue:'Leicht neutral gedrehter Griff, Ellenbogen ~45–60°, kontrollierte Dehnung.',
    sci:'Schulterfreundliche Alternative zum Langhantel-Bankdrücken mit hoher gedehnter ROM.'},
  khschraeg:{pat:'hpush',rom:'gedehnt',reg:'Pectoralis major klavikulär (Optimum 30°)',tags:['no_axial_load','shoulder_friendly_under_45deg'],
    cue:'Bank auf ~30°, Oberarme ~45° zum Rumpf.',
    sci:'Kombiniert das 30°-Optimum für die obere Brust mit schulterfreundlichem Kurzhantel-Pfad.'},
  brustpresse:{pat:'hpush',rom:'gedehnt',reg:'Pectoralis major',tags:['no_axial_load','shoulder_friendly_under_45deg','knee_safe','flexion_intolerant_safe'],
    cue:'Griffe auf Brusthöhe, Schulterblätter am Polster.',
    sci:'Haugen et al. (2023): Gleichwertige Hypertrophie & Kraft wie Freihanteln (≤2 % Differenz) bei sehr sicherer Ausbelastung.'},
  engbank:{pat:'hpush',rom:'mitte',reg:'Trizeps & innere/mittlere Brust',tags:['safety_bars','no_axial_load','shoulder_friendly_under_45deg'],
    cue:'Griff ~1,0–1,25× biakromial, Ellbogen eng am Körper.',
    sci:'Enger Griff steigert Trizeps-Aktivierung und hält die Schulterabduktion unter 45°.',
    rack:'Bank im Power Rack mit Sicherheitsablagen + Verschlüssen nutzen.'},
  lhdecline:{pat:'hpush',rom:'gedehnt',reg:'Pectoralis major (unterer Anteil)',tags:['safety_bars','no_axial_load'],
    cue:'Kontrolliert zur unteren Brust, Ellenbogen ~45–60°.',
    sci:'Nur mit verlässlicher Absicherung ausführen.',
    rack:'Zwingend im Power Rack mit Sicherheitsablagen oder mit erfahrenem Spotter trainieren.'},
  lhschulter:{pat:'vpush',rom:'gedehnt',reg:'Deltoideus anterior, Trizeps (+20–39 %) & Core',tags:['valsalva_zone'],
    cue:'Ellbogen leicht nach vorn in der Skapulaebene (nicht strikt seitlich), Gesäß & Bauch fest, aktive Schulterblatt-Aufwärtsrotation, kein Hohlkreuz.',
    sci:'Subakromialraum misst nur 5–10 mm — Skapulaebene schützt das Schulterdach. Stehendes Langhanteldrücken maximiert Trizeps & Core; niemals Nackendrücken!',
    rack:'Optional im Power Rack (Ablage Kinnhöhe, Sicherungen ca. Stirnhöhe) + Verschlüsse. NIEMALS spotten — im Fehlerfall immer nach vorn auf Sicherungen oder Bumper Plates abwerfen, nie hinter den Kopf!'},
  lhmilitary:{pat:'vpush',rom:'gedehnt',reg:'Deltoideus anterior, Trizeps & Core',tags:['valsalva_zone'],
    cue:'Ellbogen leicht in der Skapulaebene, Rumpf neutral, Stange vertikal über Mittelfuß.',
    sci:'Aktive Aufwärtsrotation & Posterior Tilt des Schulterblatts (Serratus + unterer Trapez) schützen vor subakromialem Impingement.',
    rack:'Mit Verschlüssen trainieren; NIEMALS spotten — bei Versagen kontrolliert nach vorn ablegen/abwerfen, nie hinter den Kopf.'},
  schulter:{pat:'vpush',rom:'gedehnt',reg:'Deltoideus anterior (+11–15 % vs. LH)',tags:['shoulder_friendly_under_45deg'],
    cue:'Ellbogen leicht vor der Frontalebene (Skapulaebene), kein Hohlkreuz.',
    sci:'Kurzhanteln erlauben freie Gelenkpfade; einarmiges Kettlebell-Drücken zeigte in Pilotdaten nochmals höhere vordere (+19 %) & hintere (+7,5 %) Delta-Aktivität.'},
  liege:{pat:'hpush',rom:'gedehnt',reg:'Pectoralis major, Trizeps, vordere Schulter & Core',tags:['knee_safe','no_axial_load','shoulder_friendly_under_45deg','flexion_intolerant_safe'],
    cue:'Hände ~1,25–1,5× Schulterbreite, Ellenbogen moderat am Körper (nicht 90° abspreizen!), Körper in einer Linie.',
    sci:'Kinematikstudie (PubMed 23952043): 90° abgespreizte Ellenbogen verringern Posterior Tilt & Außenrotation des Schulterblatts und begünstigen Schulter-Impingement.'},
  seit:{pat:'core_iso',mech:'isolation',rom:'verkuerzt',reg:'Deltoideus medialis',tags:['knee_safe','no_axial_load','shoulder_friendly_under_45deg'],
    cue:'Leicht vor der Frontalebene (Skapulaebene) bis max. 90°, Nacken locker.',
    sci:'Larsen, Wolf & Schoenfeld (2025): Kurzhantel und Kabelzug erzeugen bei gleicher ROM exakt dasselbe Wachstum (+3,3–4,6 %).'},
  seithebenkabel:{pat:'core_iso',mech:'isolation',rom:'gedehnt',reg:'Deltoideus medialis (Spitzenlast gedehnt)',tags:['knee_safe','no_axial_load','shoulder_friendly_under_45deg'],
    cue:'Kabel unten, Arm in Skapulaebene bis max. Schulterhöhe.',
    sci:'Larsen et al. (2025): Identisches Wachstum wie Kurzhantel-Seitheben, aber feinere Gewichtssprünge möglich.'},
  aufrechtrudern:{pat:'vpush',rom:'mitte',reg:'Deltoideus medialis & oberer Trapez',tags:['no_axial_load'],
    cue:'Ellbogen unter Schulterhöhe lassen (unter 90°), Griff etwas weiter. Alternative: Seitheben.',
    sci:'Warnung (Schoenfeld & Kolber 2011): >90° Abduktion in Innenrotation erzeugt direktes subakromiales Impingement (kritischer Bereich 70–90°).'},
  facepull:{pat:'hpull',mech:'isolation',rom:'verkuerzt',reg:'Deltoideus posterior & oberer Rücken',tags:['knee_safe','no_axial_load','shoulder_friendly_under_45deg','flexion_intolerant_safe'],
    cue:'Seil zu den Ohren ziehen, Ellbogen hoch, Schulterblätter zusammen.',
    sci:'Gute Ausgleichsübung; zur gezielten Infraspinatus-Prävention zusätzlich langsame Außenrotationen mit geringer Last einbauen.'},
  aussenrot:{pat:'hpull',mech:'isolation',rom:'mitte',reg:'Rotatorenmanschette (Infraspinatus +7,3 %)',tags:['knee_safe','no_axial_load','shoulder_friendly_under_45deg','flexion_intolerant_safe'],
    cue:'Geringe Last, sehr langsame & kontrollierte Ausführung, Ellbogen fixiert.',
    sci:'RCT (Phys Ther Res, 2023): Außenrotation mit geringer Last und langsamer Ausführung (3×10, 3×/Wo.) ließ den Infraspinatus-Querschnitt um +7,3 % wachsen — bei schnellem Standardtempo blieb der Effekt aus.'},
  aussenrotkh:{pat:'hpull',mech:'isolation',rom:'mitte',reg:'Rotatorenmanschette (Infraspinatus +7,3 %)',tags:['knee_safe','no_axial_load','shoulder_friendly_under_45deg','flexion_intolerant_safe'],
    cue:'Seitlage bei 0° Abduktion, leichte Hantel, sehr langsam & kontrolliert.',
    sci:'Klinisch bestens belegte Außenrotations-Variante für Infraspinatus und Schulter-Prävention (Phys Ther Res 2023).'},
  bandaussen:{pat:'hpull',mech:'isolation',rom:'mitte',reg:'Rotatorenmanschette (Infraspinatus)',tags:['knee_safe','no_axial_load','shoulder_friendly_under_45deg','flexion_intolerant_safe'],
    cue:'Ellbogen eng am Körper, leichtes Band, langsame kontrollierte Drehung.',
    sci:'Ideal im RAMP-Aufwärmen oder als langsame Präventionsübung (3×10).'},
  klimm:{pat:'vpull',rom:'gedehnt',reg:'Latissimus dorsi & unterer Trapez',tags:['knee_safe','no_axial_load','flexion_intolerant_safe'],
    cue:'Sauberer Aushang, Schulterblätter senken, Kinn über die Stange, kein Pendeln (niemals Nackenziehen).',
    sci:'Dickie et al. (2017) & Review (PMC13510307): Lat-Aktivierung bleibt über Griffarten weitgehend stabil; geschlossene Kette fordert Rumpf & Skapula stärker als Latzug; Neutralgriff schont die Ellbogen.'},
  latzug:{pat:'vpull',rom:'gedehnt',reg:'Latissimus dorsi (6 Faser-Segmente)',tags:['knee_safe','no_axial_load','flexion_intolerant_safe'],
    cue:'Griff 1–2× biakromial vor dem Gesicht zur oberen Brust — niemals in den Nacken ziehen!',
    sci:'Buonsenso (2025) & Andersen (2014): Lat-Aktivierung über Ober-, Unter- & Neutralgriff weitgehend stabil. Extra-Hebel: ~30° Rücklage bei breitem Obergriff betont den hinteren Deltamuskel signifikant (p=0,011).'},
  rudern:{pat:'hpull',rom:'gedehnt',reg:'Latissimus (eng) / Trapez & hinterer Delta (weit)',tags:['knee_safe','no_axial_load','flexion_intolerant_safe','shoulder_friendly_under_45deg'],
    cue:'Neutrale LWS, kein Schwung. Oberarm-Rumpf-Winkel steuert Fokus: eng = Lat, weit = Trapez & seitlicher/hinterer Delta.',
    sci:'Steuert die Rückenbelastung präzise über Griffbreite und Oberarmwinkel bei geringer LWS-Ermüdung.'},
  langrudern:{pat:'hpull',rom:'mitte',reg:'Mittlerer Trapez, Rhomboiden & Lat',tags:['lws_heavy'],
    cue:'Neutrale Wirbelsäule, kein Hüftschwung. Ellbogen eng = Lat, ausgestellt = oberer Rücken.',
    sci:'Fenwick et al. (2009): Erzeugt die höchste LWS-Last aller Rudervarianten. Nach schwerem Kreuzheben besser brustgestütztes Rudern wählen!'},
  khrudernst:{pat:'hpull',rom:'gedehnt',reg:'Mittlerer Trapez, Rhomboiden & Lat',tags:['knee_safe','no_axial_load','flexion_intolerant_safe','shoulder_friendly_under_45deg'],
    cue:'Brust fest am Polster, Schulterblätter vorn kontrolliert prostrahieren, beim Zug zusammenführen.',
    sci:'Entlastet den unteren Rücken maximal — ideale Wahl an Kreuzheben-Tagen (Fenwick 2009).'},
  ruderm:{pat:'hpull',rom:'gedehnt',reg:'Mittlerer Trapez, Rhomboiden & Lat',tags:['knee_safe','no_axial_load','flexion_intolerant_safe','shoulder_friendly_under_45deg'],
    cue:'Brust am Polster, Ellbogen eng (Lat) oder hoch (oberer Rücken).',
    sci:'Hohe Stimulus-to-Fatigue-Ratio (SFR) ohne LWS-Ermüdung.'},
  australian:{pat:'hpull',rom:'mitte',reg:'Oberer Rücken (41–60 % MVIC) & Core',tags:['knee_safe','no_axial_load','shoulder_friendly_under_45deg','flexion_intolerant_safe'],
    cue:'Körper wie ein Brett, Brust zur Stange.',
    sci:'Fenwick et al. (2009): Geringste LWS-Belastung bei starker oberer Rückenaktivierung.'},
  overheadtri:{pat:'core_iso',mech:'isolation',rom:'gedehnt',reg:'Trizeps langer Kopf (+28,5 % vs. +19,6 % Pushdown)',tags:['knee_safe','no_axial_load','flexion_intolerant_safe'],
    cue:'Ellbogen ruhig nach vorn, volle Dehnung hinter dem Kopf.',
    sci:'Maeo et al. (2023): Überkopf-Strecken baut trotz geringerer Absolutlast den langen Kopf ~1,5× stärker auf (+28,5 % vs. +19,6 %) und das Gesamtvolumen 1,4× stärker (+19,9 % vs. +13,9 %).'},
  lhtrizeps:{pat:'core_iso',mech:'isolation',rom:'gedehnt',reg:'Trizeps langer Kopf (überstreckt)',tags:['knee_safe','no_axial_load','flexion_intolerant_safe'],
    cue:'Ellbogen eng, volle kontrollierte Dehnung.',
    sci:'Nutzt Stretch-Mediated Hypertrophy für den zweigelenkigen langen Trizepskopf (Maeo 2023).'},
  trizeps:{pat:'core_iso',mech:'isolation',rom:'mitte',reg:'Trizeps lateraler & medialer Kopf',tags:['knee_safe','no_axial_load','shoulder_friendly_under_45deg','flexion_intolerant_safe'],
    cue:'Oberarme fix am Körper, volle Streckung unten.',
    sci:'Sehr schulter- und ellenbogenfreundlich; ideal in Kombination mit Überkopf-Trizepsstrecken.'},
  dips:{pat:'hpush',rom:'gedehnt',reg:'Brust (unterer Anteil), Trizeps & vordere Schulter',tags:['no_axial_load'],
    cue:'Tiefe aktiv kontrollieren (Oberarme ~waagerecht), Schultern nicht nach vorn einrollen.',
    sci:'Kontrollierte Barren-Dips sind deutlich schulterfreundlicher als tiefe Bank-Dips (~88° Extension). Bei Schulterbeschwerden Tiefe begrenzen oder Kabel-Pushdowns wählen.'},
  bankdip:{pat:'hpush',rom:'verkuerzt',reg:'Trizeps (verkürzter langer Kopf)',tags:['no_axial_load'],
    cue:'Nur sehr geringe Tiefe — Schultern nicht nach vorn kippen lassen!',
    sci:'Hohes Risiko für vordere Schulterkapsel (PMC9603242): Tiefe Bank-Dips erzwingen im Schnitt 88,1° Schulterextension (101,4 % des Maximaltests!). Besser kontrollierte Barren-Dips oder Überkopf-Trizeps am Kabel wählen.'},
  inclinecurl:{pat:'core_iso',mech:'isolation',rom:'gedehnt',reg:'Bizeps proximal (+0,08 cm regional)',tags:['knee_safe','no_axial_load','flexion_intolerant_safe'],
    cue:'Oberarme hängen senkrecht nach hinten, kein Schulterpendeln.',
    sci:'Regionale Ergänzung: Überstreckte Schulter fördert den proximalen Bizepsbereich stärker; ideal gepaart mit Scott-/Preacher-Curls.'},
  scottcurl:{pat:'core_iso',mech:'isolation',rom:'gedehnt',reg:'Bizeps distal (24 % vs. 13,1 % in gedehnter Hälfte)',tags:['knee_safe','no_axial_load','shoulder_friendly_under_45deg','flexion_intolerant_safe'],
    cue:'Oberarm voll am Polster, kontrollierte Streckung (0°–68°) ohne Rucken.',
    sci:'Training in der gedehnten Anfangshälfte (0°–68°) förderte im distalen Bizeps stärkeres Wachstum (24,0 % vs. 13,1 %); ergänzt Incline Curls optimal.'},
  cleanpress:{pat:'hinge',rom:'mitte',reg:'Ganzkörper-Power (Hüfte, Rücken, Schultern)',tags:['valsalva_zone'],
    cue:'Explosiver Hüftstreck, Stange eng am Körper, weich auf Schultern abfangen.',
    sci:'Für Schnellkraft (ACSM 2026) submaximal ohne Technikverlust trainieren.',
    rack:'Hindernisfreie Abwurffläche, Bumper Plates & Verschlüsse nutzen. NIEMALS spotten — sicheres Abwerfen im Freiraum gezielt üben!'},
  thruster:{pat:'knie',rom:'gedehnt',reg:'Ganzkörper (Quadrizeps, Gesäß, Schultern, Trizeps)',tags:['valsalva_zone'],
    cue:'Aufrechter Rumpf in der Kniebeuge, Schwung aus den Beinen in den Überkopfstoß nutzen.',
    sci:'Hohe metabolische und koordinative Forderung.',
    rack:'Mit Verschlüssen trainieren; NIEMALS spotten — im Fehlerfall kontrolliert nach vorn ablegen.'},
  plank:{pat:'core_iso',mech:'isolation',rom:'mitte',reg:'Anti-Extension Core (Obliqui, Transversus)',tags:['knee_safe','no_axial_load','flexion_intolerant_safe','shoulder_friendly_under_45deg'],
    cue:'Rippenbogen über Becken ausrichten („Stacking“), Gesäß & Bauch fest, ruhig weiteratmen.',
    sci:'Isometrische Core-Stabilisation — ideal bei Flexionsintoleranz.'},
  seitplank:{pat:'core_iso',mech:'isolation',rom:'mitte',reg:'McGill Big 3 · Obliquus ext., Gluteus med., Longissimus',tags:['knee_safe','no_axial_load','flexion_intolerant_safe','shoulder_friendly_under_45deg'],
    cue:'Ellenbogen unter Schulter, Körper in gerader Linie, Rippen über Becken.',
    sci:'Teil der McGill Big 3 (Side Bridge): 12-Wo.-RCT zeigte signifikante Verbesserungen bei Bewegungsmustern (FMS, p=0,02) und sportlicher Kontrolle.'},
  deadbug:{pat:'core_iso',mech:'isolation',rom:'mitte',reg:'Anti-Extension Core (Transversus, Rectus)',tags:['knee_safe','no_axial_load','flexion_intolerant_safe','shoulder_friendly_under_45deg'],
    cue:'Schultern/Hüfte/Knie 90°, LWS sanft am Boden halten, kontrolliertes diagonales Strecken.',
    sci:'Wirbelsäulenfreundliche Core-Stabilisation ohne dynamische Flexion.'},
  birddog:{pat:'core_iso',mech:'isolation',rom:'mitte',reg:'McGill Big 3 · Anti-Rotation, Multifidii & Erector spinae',tags:['knee_safe','no_axial_load','flexion_intolerant_safe','shoulder_friendly_under_45deg'],
    cue:'Becken waagerecht, kein Hohlkreuz, langsame diagonale Streckung.',
    sci:'Teil der McGill Big 3; in Ultraschallstudien mit Hollowing höchster Dickenzuwachs der tiefen Rumpfmuskeln (TrA, IO, Multifidii).'},
  pallof:{pat:'core_iso',mech:'isolation',rom:'mitte',reg:'Anti-Rotation Core (Obliqui, Transversus)',tags:['knee_safe','no_axial_load','flexion_intolerant_safe','shoulder_friendly_under_45deg'],
    cue:'Stabiler Bodenstand (Kniestand, geschlossener Stand oder Tandemstand) — Arme gerade nach vorn strecken.',
    sci:'PMC11857476: Stabile Bodenprogressionen wirken gezielter auf den Rumpf als stark instabile Unterlagen (Halbkugelball).'},
  crunch:{pat:'core_iso',mech:'isolation',rom:'verkuerzt',reg:'Rectus abdominis (~50 % MVC dynamisch)',tags:['knee_safe','no_axial_load','shoulder_friendly_under_45deg'],
    cue:'Kontrolliert ~30° einrollen (oder als McGill Curl-up mit einem gestreckten Bein für minimale LWS-Bewegung).',
    sci:'Contreras & Schoenfeld (2011): Für gesunde Wirbelsäulen sicher (~2.000 N kurzzeitig) und top für Rectus-abdominis-Hypertrophie. Bei Flexionsintoleranz auf McGill Big 3 / Dead Bug / Pallof umsteigen.'},
  kabelcrunch:{pat:'core_iso',mech:'isolation',rom:'gedehnt',reg:'Rectus abdominis (progressiv beladbar)',tags:['knee_safe','shoulder_friendly_under_45deg'],
    cue:'Wirbelsäule kontrolliert ~30° einrollen, Hüfte bleibt ruhig.',
    sci:'Beste dynamische Beladbarkeit für Rectus abdominis bei gesunder Wirbelsäule.'}
};

// Build complete 3-layer Knowledge Graph for ALL exercises in E
const KG={};
(function buildKG(){
  const patByAni={
    sq:'knie',sqb:'knie',dsq:'knie',ps:'knie',lg:'knie',step:'knie',jsq:'knie',wsit:'knie',lpress:'knie',
    hg:'hinge',srdl:'hinge',bridge:'hinge',sbridge:'hinge',swing:'hinge',bext:'hinge',clean:'hinge',snatch:'hinge',hpull:'hinge',lkick:'hinge',donk:'hinge',
    bp:'hpush',pu:'hpush',dip:'hpush',cpress:'hpush',fly:'hpush',
    ohp:'vpush',ohps:'vpush',thr:'vpush',urow:'vpush',wang:'vpush',
    row:'hpull',brow:'hpull',arow:'hpull',fp:'hpull',rfly:'hpull',pa:'hpull',rr:'hpull',
    lat:'vpull',pull:'vpull',po:'vpull',hang:'vpull',scap:'vpull',dpo:'vpull'
  };
  const isoPat=new Set(['curl','curls','tri','skull','otri','kick','sr','raise','raises','wc','calf','lext','lcurl','hab','hadd','sleg','shrug','er','ir','crunch','scrunch','sit','vup','hollow','rcrunch','bicycle','hold','dead','bird','sup','cobra','tt','flut','vs','tuck','rt','sb','roll','lraise','hlr','fly','pa','rfly','fp']);
  const uniSet=new Set('aus ausfallrueck bulgar khsplit khlunge lhlunge kbausfall slingausfall stepup khstepseit pistol einbeinrdl khkreuzein einbeinhueft wadenein khrudern kbrudern kbswing1 khdrueckenein einarmkabel seithebenkabel frontkabel kabelbrust aussenrot aussenrotkh konzcurl scottcurl beinpresseein beinbeugerstehend kabelkick kabelabduktion kabeladd standseit fire donkey birddog curtsy skater kosaken'.split(' '));
  E.forEach(e=>{
    const a=ANI[e.id]||'',n=e.n.toLowerCase();
    let pat=e.g==='Ausdauer'?'cardio':e.g==='Dehnen'?'mob':(patByAni[a]||'core_iso');
    if(e.id==='beinstrecker'||e.id==='beinbeuger'||e.id==='beinbeugerstehend'||e.id==='abduktor'||e.id==='adduktormasch')pat='core_iso';
    const mech=(isoPat.has(a)||e.g==='Arme'||e.g==='Bauch'||e.id==='seit'||e.id==='khseit'||e.id==='seithebenkabel'||e.id==='waden'||e.id==='wadenstehend'||e.id==='sitzwaden'||e.id==='beinstrecker'||e.id==='beinbeuger')?'isolation':'verbund';
    const lat=(uniSet.has(e.id)||/einarm|einbein|bulgar|ausfall|step-up|split|konzentration|pistol/.test(n))?'unilateral':'bilateral';
    const rom=(/überkopf|overhead|incline|schräg|rdl|rumän|fliegend|fly|pullover|kniebeuge|squat|presse|klimm|latzug|waden(?!.*sitz)/.test(n))?'gedehnt':(/hip thrust|hüftheben|kickback|face pull|shrug|crunch|sitzwaden|reverse fly|butterfly/.test(n)?'verkuerzt':'mitte');
    const res=e.eq==='Kabelzug'||e.eq==='Maschine'?'flach':(e.eq==='Widerstandsband'||e.eq==='Miniband'?'aufsteigend':'absteigend');
    // Fractional Set weights (Pelland et al. 2026: Primary = 1.0, Secondary = 0.5)
    const w={};
    e.p.filter(Boolean).forEach(m=>{w[m]=1.0});
    e.s.filter(Boolean).forEach(m=>{if(!w[m])w[m]=0.5});
    // Default safety tags
    const tags=[];
    const axial=e.eq==='Langhantel'&&['knie','frontknie','lhlunge','goodmorning','kreuz','sumo','lhschulter','lhmilitary','thruster','zercher','lhoverhead'].includes(e.id);
    if(!axial)tags.push('no_axial_load');
    if(!['knie','frontknie','sprungknie','tuckjump','pistol','box','frosch','jumplunge','zercher','lhoverhead'].includes(e.id)&&e.g!=='Ausdauer')tags.push('knee_safe');
    if(!['aufrechtrudern','bankdip','dips','slingdips','pike'].includes(e.id))tags.push('shoulder_friendly_under_45deg');
    if(!['crunch','situp','vup','kabelcrunch','bauchpresse','schraegcrunch','negcrunch','seitcrunch','bicycle','toetouch','butterflysit','reverscrunch'].includes(e.id))tags.push('flexion_intolerant_safe');
    if(['kreuz','sumo','rdl','langrudern','pendlay','goodmorning','tbar'].includes(e.id))tags.push('lws_heavy');
    if(['knie','frontknie','bank','schraeg','lhdecline','engbank','zercher'].includes(e.id))tags.push('safety_bars');
    if(['knie','frontknie','kreuz','sumo','bank','lhschulter','lhmilitary','presse'].includes(e.id))tags.push('valsalva_zone');
    const ov=KG_OVR[e.id]||{};
    KG[e.id]={
      pat:ov.pat||pat,mech:ov.mech||mech,lat:ov.lat||lat,rom:ov.rom||rom,res:ov.res||res,
      reg:ov.reg||((MN[e.p[0]]||e.g)+(rom==='gedehnt'?' · gedehnter Fokus':rom==='verkuerzt'?' · verkürzter Fokus':'')),
      w:ov.w||w,
      tags:ov.tags?Array.from(new Set(ov.tags)):tags,
      cue:ov.cue||e.tip||e.how,
      sci:ov.sci||'',
      rack:ov.rack||''
    };
  });
})();
