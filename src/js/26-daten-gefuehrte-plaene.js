
// =============================================================================
// 11 KURATIERTE EVIDENZBASIERTE NWOS-TRAININGSPLÄNE (ACSM 2026 / PELLAND 2026)
// =============================================================================
const NW_MESO=[
  {w:1,tag:'MEV Start',rir:3,rirTxt:'2–3 RIR',setAdd:0,deload:false,desc:'Einstieg nahe MEV: Technik sauber setzen, volle ROM, 2–3 Wdh. Reserve.'},
  {w:2,tag:'MAV Aufbau',rir:2,rirTxt:'2 RIR',setAdd:0,deload:false,desc:'Solides Aufbauvolumen im MAV-Korridor, Fokus auf Doppelte Progression / +1 Wdh.'},
  {w:3,tag:'MAV+',rir:2,rirTxt:'1–2 RIR',setAdd:1,deload:false,desc:'+1 Satz auf die erste Prioritätsübung pro Tag, kontrollierte Exzentrik.'},
  {w:4,tag:'MRV Aufbau',rir:1,rirTxt:'1 RIR',setAdd:1,deload:false,desc:'Hohe mechanische Spannung (1 RIR), auf Erholung & Schlaf achten.'},
  {w:5,tag:'MRV Peak',rir:0.5,rirTxt:'0–1 RIR',setAdd:1,deload:false,desc:'Maximale Reizwoche vor dem aktiven Deload — saubere Technik hat Vorrang.'},
  {w:6,tag:'Aktiver Deload',rir:4,rirTxt:'3–5 RIR',setAdd:-99,deload:true,desc:'Aktiver Deload (Praxisempfehlung): −50 % Sätze, Arbeitsgewichte halten, locker bei 3–5 RIR.'}
];

const NW_PLANS=[
  {
    id:'nwp_hyp_okuk',n:'NWOS Hypertrophie · 4-Tage OK/UK',goal:'hypertrophie',lv:2,equip:'alle',m:'Stretch & Blind-Spot-Optimiert',
    why:'Deckt alle 7 Bewegungsmuster mit 12–16 fraktionellen Sätzen/Woche ab und schließt gezielt alle MRT-Blind-Spots: Schrägbank 30° (klavikuläre Brust), Beinstrecker (Rectus femoris +13,2 %), sitzender Beinbeuger (+14,4 %), stehendes Wadenheben (+12,4 %), Überkopf-Trizeps (+28,5 %) & brustgestütztes Rudern.',
    days:[
      {t:'Oberkörper A (Push/Pull)',n:'Start mit schwerem Horizontal Push/Pull + Überkopf-Trizeps (Maeo 2023).',ex:[
        ['bank',3,'6-10','5-Punkt-Kontakt, Griff ≤1,5× BAW, ~45° Oberarme'],
        ['khrudernst',3,'8-12','Brust am Polster (hohe SFR, keine LWS-Last)'],
        ['schulter',3,'8-12','Skapulaebene, kein Hohlkreuz'],
        ['latzug',3,'8-12','Mittelbreiter Griff vor die obere Brust'],
        ['seithebenkabel',3,'12-15','Spitzenlast in der Dehnung, feine Steigerung'],
        ['overheadtri',3,'10-14','Langer Trizepskopf überstreckt (+28,5 %, Maeo 2023)']
      ]},
      {t:'Unterkörper A (Knie + RF)',n:'Tiefe Kniebeuge + zwingender Beinstrecker für den Rectus femoris (Kinoshita 2026).',ex:[
        ['knie',3,'6-10','Volle Tiefe (~140° Kniewinkel) für ~3× Glute-Wachstum'],
        ['rdl',3,'8-10','Hüfte nach hinten, Umkehr bei maximaler Dehnung'],
        ['beinstrecker',3,'10-15','Schließt den Rectus-femoris-Blind-Spot (+13,2 %)'],
        ['beinbeuger',3,'10-14','Sitzend (gebeugte Hüfte) → ~2,2× Biceps femoris'],
        ['wadenstehend',3,'10-15','Gestrecktes Knie, 1 s Pause in voller Dehnung'],
        ['kabelcrunch',3,'10-15','Kontrolliert ~30° einrollen, Hüfte ruhig']
      ]},
      {t:'Oberkörper B (Schräg + Zug)',n:'30–43° Schrägbank (Chaves 2020) + regionale Bizeps-Kombi (Incline + Scott).',ex:[
        ['khschraeg',3,'8-12','30° Winkel maximiert obere (klavikuläre) Brust'],
        ['klimmeng',3,'6-10','Volle Dehnung oben, Brust zur Stange'],
        ['ruderm',3,'8-12','Ellbogen hoch für mittleren Trapez & hintere Schulter'],
        ['seit',3,'12-15','Leicht vor der Frontalebene bis max. 90°'],
        ['inclinecurl',3,'10-12','Proximaler Bizeps-Fokus (überstreckte Schulter)'],
        ['scottcurl',2,'10-12','Distaler Bizeps-Fokus (ergänzt Incline Curl)']
      ]},
      {t:'Unterkörper B (Hinge + Glute)',n:'Komplementärprinzip Gesäß: verkürzte Spitzenlast (Hip Thrust) + gedehnte Last (Unilateral) + Abduktion.',ex:[
        ['hipthrust',3,'8-12','1 s Pause im Lockout, Becken aufrichten'],
        ['bulgar',3,'8-12','Langer Schritt + ~20° Vorlage = Glute-Fokus'],
        ['beinbeuger',3,'10-14','Sitzend, voller Bewegungsweg'],
        ['abduktor',3,'12-15','Einzige Übung mit sign. Gluteus medius/minimus (+4 %)'],
        ['wadenstehend',3,'10-15','Stehend, gestrecktes Knie ohne Federn'],
        ['pallof',3,'12-15','Anti-Rotation Core ohne Wirbelsäulenflexion']
      ]}
    ]
  },
  {
    id:'nwp_hyp_gk3',n:'NWOS Ganzkörper · 3-Tage (Doppelte Progression)',goal:'hypertrophie',lv:1,equip:'alle',m:'Doppelte Progression',
    why:'Ideal für Einsteiger (<6 Mon.) & 3-Tage-Allrounder (ACSM 2026 & Plotkin 2022). Stabile Übungsauswahl statt wöchentlichem „Muskel-Schocken“ (Damas 2018) mit 10–13 fraktionellen Sätzen/Woche.',
    days:[
      {t:'Ganzkörper A',n:'Fokus Knie + Horizontal Push/Pull + Rectus femoris.',ex:[
        ['presse',3,'8-12','Becken fest am Polster, volle kontrollierte ROM'],
        ['khbank',3,'8-12','Leicht neutraler Griff schont die Schulter'],
        ['ruderm',3,'8-12','Brust am Polster, Schulterblätter voll arbeiten lassen'],
        ['beinstrecker',2,'12-15','Rectus-femoris-Ergänzung zur Beinpresse'],
        ['overheadtri',2,'10-14','Überkopf-Dehnung für den langen Trizepskopf'],
        ['deadbug',3,'10-12','LWS ruhig am Boden, fließend atmen']
      ]},
      {t:'Ganzkörper B',n:'Fokus Hinge + Vertikal Push/Pull + sitzender Beinbeuger & stehende Waden.',ex:[
        ['khrdl',3,'8-12','Hohe Dehnungslast bei niedriger systemischer Ermüdung'],
        ['schulter',3,'8-12','Kurzhanteln in Skapulaebene'],
        ['latzug',3,'8-12','Mittelbreiter Griff vor die obere Brust'],
        ['beinbeuger',3,'10-14','Sitzend bevorzugt (Maeo 2021)'],
        ['wadenstehend',3,'12-15','Gestrecktes Knie, volle Dehnung unten'],
        ['curl',2,'10-14','Oberarme ruhig am Körper']
      ]},
      {t:'Ganzkörper C',n:'Fokus Unilateral + 30° Schrägbank + Schultern & Gesäß.',ex:[
        ['ausfallrueck',3,'8-12','Kniefreundliche unilaterale Basis'],
        ['khschraeg',3,'8-12','30° Winkel für obere Brust'],
        ['rudern',3,'10-12','Aufrechter Rumpf, Schulterblätter zusammen'],
        ['hipthrust',3,'10-12','Verkürzte Spitzenlast für Gluteus maximus'],
        ['seithebenkabel',3,'12-15','Saubere Abduktion bis max. 90°'],
        ['pallof',3,'12-15','Isometrische Rumpfstabilität']
      ]}
    ]
  },
  {
    id:'nwp_kraft_dup',n:'NWOS Maximalkraft · 4-Tage DUP (HPS)',goal:'kraft',lv:3,equip:'alle',m:'DUP (HPS)',
    why:'Moesgaard et al. (2022) & ACSM 2026: Für Maximalkraft schlägt DUP lineare Pläne (ES = 0,31). Die Reihenfolge Hypertrophie (H) → Power (P) → Kraft (S) nutzt den ermüdungsarmen Power-Tag als Erholungsbrücke vor dem schweren Krafttag. Ziellift immer an Position 1!',
    days:[
      {t:'Tag 1 · Hypertrophie (H)',n:'Muskelaufbau-Basis (8–12 Wdh., 1–2 RIR, 2 min Pause).',ex:[
        ['knie',3,'8-10','Volle Tiefe, kontrollierte Exzentrik'],
        ['bank',3,'8-10','5-Punkt-Kontakt, saubere J-Kurve'],
        ['khrudernst',3,'8-12','Entlastet LWS nach Kniebeugen'],
        ['beinstrecker',2,'12-15','Rectus-femoris-Pflege'],
        ['beinbeuger',2,'10-12','Sitzend für Hamstring-Schutz'],
        ['overheadtri',2,'10-12','Lockout-Kraft & langer Kopf']
      ]},
      {t:'Tag 2 · Power-Brücke (P)',n:'Explosiv (50–65 % 1RM, maximal schnelle Konzentrik, 3 min Pause, weit vom MV).',ex:[
        ['knie',4,'3 (explosiv)','60 % 1RM · maximale Geschwindigkeit, ≤10 % Verlust'],
        ['bank',4,'3 (explosiv)','60 % 1RM · kurze Pause auf Brust, explosiv drücken'],
        ['kbswing',4,'6 (explosiv)','Hüftstreck-Power ohne schwere LWS-Kompression'],
        ['latzug',3,'8-10','Kontrolliert, ermüdungsarm'],
        ['facepull',3,'15','Schultergesundheit & Rotatorenmanschette']
      ]},
      {t:'Tag 3 · Maximalkraft (S)',n:'Schwerer Krafttag (≥82–88 % 1RM, 2–4 RIR, 3–5 min Pause, kein Muskelversagen!).',ex:[
        ['knie',3,'3-5','Ziellift Position 1 · 2–3 RIR · Safety Bars nutzen!'],
        ['bank',3,'3-5','Ziellift · 2–3 RIR · 3–5 min Pause'],
        ['kreuz',2,'3-5','Hohe Intensität, PUOS ~2–3 direkte Sätze einhalten'],
        ['khrudernst',3,'6-8','Brustgestützt statt Langhantelrudern (Fenwick 2009)!'],
        ['plank',3,'35 Sek.','360°-Bracing ohne Ermüdung']
      ]},
      {t:'Tag 4 · Schwachstellen & Balance',n:'Moderate Last, hohe SFR zur Stabilisierung der Grundübungen.',ex:[
        ['schraeg',3,'6-8','30° Schrägbank für oberen Brust-Antrieb'],
        ['bulgar',3,'8-10','Unilaterale Knie-/Beckenstabilität'],
        ['lhschulter',3,'5-8','Vertikale Kraft + Trizeps (+20–39 %)'],
        ['klimm',3,'6-8','Latissimus-Spannung für Bank & Kreuzheben'],
        ['wadenstehend',3,'10-15','Stehend, volle Dehnung'],
        ['pallof',3,'12','Rumpfstabilität']
      ]}
    ]
  },
  {
    id:'nwp_exp_ss',n:'NWOS Express · 3-Tage Agonist-Antagonist Supersätze',goal:'hypertrophie',lv:2,equip:'alle',m:'Supersätze (~36 % schneller)',
    why:'Burke et al. (2025/2026) & Zhang et al. (2025): Gegensätzliche Muskelgruppen im Wechsel ohne Pause, danach 2 min Satzpause → ~36–37 % kürzere Trainingszeit bei identischer Hypertrophie, Kraft und Power!',
    days:[
      {t:'Express A (Push/Pull + Beine)',n:'Jedes Paar (A1+A2, B1+B2, C1+C2) direkt im Wechsel, danach 2 min Pause.',ex:[
        ['bank',3,'8-10','Direkt weiter zu A2','A1'],
        ['khrudernst',3,'8-12','Nach A2 → 2 min Pause','A2'],
        ['beinstrecker',3,'10-14','Rectus femoris · direkt weiter zu B2','B1'],
        ['beinbeuger',3,'10-14','Sitzend · nach B2 → 2 min Pause','B2'],
        ['inclinecurl',3,'10-12','Direkt weiter zu C2','C1'],
        ['overheadtri',3,'10-12','Nach C2 → 2 min Pause','C2']
      ]},
      {t:'Express B (Vertikal + Hinge)',n:'35–40 Min. Vollwert-Einheit durch 3 Antagonist-Paare.',ex:[
        ['schulter',3,'8-12','Direkt weiter zu A2','A1'],
        ['latzug',3,'8-12','Nach A2 → 2 min Pause','A2'],
        ['presse',3,'8-12','Direkt weiter zu B2','B1'],
        ['rdl',3,'8-10','Nach B2 → 2 min Pause','B2'],
        ['seithebenkabel',3,'12-15','Direkt weiter zu C2','C1'],
        ['facepull',3,'12-15','Nach C2 → 2 min Pause','C2']
      ]},
      {t:'Express C (Schräg + Unilateral)',n:'Abrundung aller 7 Muster unter 40 Minuten.',ex:[
        ['khschraeg',3,'8-12','30° · direkt weiter zu A2','A1'],
        ['ruderm',3,'8-12','Nach A2 → 2 min Pause','A2'],
        ['bulgar',3,'8-12','Direkt weiter zu B2','B1'],
        ['hipthrust',3,'10-12','Nach B2 → 2 min Pause','B2'],
        ['wadenstehend',3,'12-15','Direkt weiter zu C2','C1'],
        ['kabelcrunch',3,'12-15','Nach C2 → 90 s Pause','C2']
      ]}
    ]
  },
  {
    id:'nwp_safe_mach',n:'NWOS Gelenkschonend & Maschinen · 4-Tage (Hohe SFR)',goal:'hypertrophie',lv:1,equip:'maschinen',m:'Gelenkschonend / Hohe SFR',
    why:'Haugen et al. (2023): Maschinen liefern identische Hypertrophie wie Freihanteln (SMD = −0,055) bei null axialer Wirbelsäulenlast, schulterfreundlichem Winkel (<45°) und isometrischem McGill-Core ohne Wirbelsäulenflexion.',
    days:[
      {t:'Oberkörper A (Geführt)',n:'Hohe mechanische Spannung, minimale Gelenk- und ZNS-Ermüdung.',ex:[
        ['brustpresse',3,'8-12','Schulterblätter am Polster, Griffe auf Brusthöhe'],
        ['ruderm',3,'8-12','Brustpolster entlastet die LWS vollständig'],
        ['schulterpresse',3,'10-12','Saubere geführte Bahn ohne Hohlkreuz'],
        ['latzug',3,'8-12','Mittelbreiter Griff vor die Brust'],
        ['seithebenkabel',3,'12-15','Kabelzug für feinste Progression'],
        ['kabeltrizeps',3,'10-14','Ellbogen fix, schulterfreundlich']
      ]},
      {t:'Unterkörper A (Keine axiale Last)',n:'Beinpresse + Beinstrecker + sitzender Beinbeuger + McGill Core.',ex:[
        ['presse',3,'8-12','Weiterer Stand senkt PFJ-Stress (~18 %); Becken fix'],
        ['beinstrecker',3,'10-15','Rectus femoris (+13,2 %); bei Kniereiz 45–90° betonen'],
        ['beinbeuger',3,'10-14','Sitzend (+14,4 % Biceps femoris)'],
        ['abduktor',3,'12-15','Gluteus medius & oberer Gluteus max.'],
        ['wadenstehend',3,'12-15','Gestrecktes Knie an der Maschine'],
        ['deadbug',3,'10-12','Flexionssicherer Core (McGill-orientiert)']
      ]},
      {t:'Oberkörper B (Kabel & Maschine)',n:'Schrägbankpresse + enger Latzug + hintere Schulter & Arme.',ex:[
        ['schraegmasch',3,'8-12','Obere Brust, geführter Pfad'],
        ['latzugeng',3,'8-12','Ellbogenfreundlicher neutraler/enger Zug'],
        ['revfly',3,'12-15','Hintere Schulter & Schulterblatt-Balance'],
        ['facepull',3,'15','Rotatorenmanschette & oberer Rücken'],
        ['kabelcurl',3,'10-14','Gleichmäßiger Kabelwiderstand'],
        ['trizepsmasch',3,'10-14','Stabile Oberarm-Auflage']
      ]},
      {t:'Unterkörper B (Unilateral + Core)',n:'Einbeinige Beinpresse, damit beide Beine gleich viel arbeiten + Hüftstreckung.',ex:[
        ['beinpresseein',3,'10-12','Unilateral ohne Wirbelsäulenkompression'],
        ['hipthrust',3,'10-12','Hohe Gesäßspannung ohne Knie-Stress'],
        ['beinbeuger',3,'10-14','Sitzend, volle Amplitude'],
        ['wadenpresse',3,'12-15','Gestrecktes Knie an der Beinpresse'],
        ['pallof',3,'12-15','Anti-Rotation Core'],
        ['birddog',3,'10','McGill Big 3 · Wirbelsäulenstabilität']
      ]}
    ]
  },
  {
    id:'nwp_ppl_5',n:'NWOS Hochvolumen · 5-Tage PPL / Hybrid (MAV–MRV)',goal:'hypertrophie',lv:3,equip:'alle',m:'Hochvolumen (PUOS-konform)',
    why:'Verteilt 14–18 fraktionelle Sätze pro Muskelgruppe auf 2 Frequenzen/Woche und bleibt dabei in jeder Einheit sicher unter etwa 11 fraktionellen Sätzen pro Einheit (Remmert 2025).',
    days:[
      {t:'Push A',n:'Flachbank + 30° Schrägbank + Überkopf-Trizeps.',ex:[
        ['bank',4,'6-8','Schwere Grundübung zuerst'],
        ['khschraeg',3,'8-12','30° für klavikuläre Brust'],
        ['schulterpresse',3,'8-12','Stabile vertikale Druckübung'],
        ['seithebenkabel',4,'12-15','Volle ROM in Skapulaebene'],
        ['overheadtri',3,'10-14','Langer Trizepskopf (+28,5 %)']
      ]},
      {t:'Pull A',n:'Vertikal & Horizontal Pull + Incline & Scott Curl.',ex:[
        ['latzug',4,'8-10','Mittelbreiter Griff vor die Brust'],
        ['khrudernst',4,'8-12','Brustgestützt (hohe SFR)'],
        ['facepull',3,'15','Hintere Schulter & Außenrotation'],
        ['inclinecurl',3,'10-12','Proximaler Bizeps-Fokus'],
        ['scottcurl',3,'10-12','Distaler Bizeps-Fokus']
      ]},
      {t:'Beine A (Quad + RF)',n:'Kniebeuge + RDL + Beinstrecker + Beinbeuger + stehende Waden.',ex:[
        ['knie',4,'6-8','Volle Tiefe (~140°)'],
        ['rdl',3,'8-10','Exzentrische Dehnungslast'],
        ['beinstrecker',3,'10-15','Rectus-femoris-Wachstum (+13,2 %)'],
        ['beinbeuger',3,'10-14','Sitzend (+14,4 % Biceps femoris)'],
        ['wadenstehend',4,'10-15','Gestrecktes Knie, 1 s Pause unten'],
        ['kabelcrunch',3,'12-15','Progressiver dynamischer Core']
      ]},
      {t:'Oberkörper B (2. Frequenz)',n:'Zweite wöchentliche Reizsetzung für Brust, Rücken, Schultern & Arme.',ex:[
        ['schraeg',3,'6-10','30° Langhantel-Schrägbank'],
        ['klimmeng',3,'6-10','Volle Dehnung, Untergriff/Neutral'],
        ['ruderm',3,'10-12','Oberer Rücken & Rhomboiden'],
        ['kabelfly',3,'12-15','Gedehnte Brust-Isolation (optional Drop-Set)'],
        ['seit',4,'12-15','Seitlicher Deltoideus'],
        ['trizeps',3,'10-14','Pushdown ergänzt Überkopf-Trizeps']
      ]},
      {t:'Unterkörper B (Glute + Ham)',n:'Komplementär-Beintag mit Hip Thrust, Unilateral & Abduktion.',ex:[
        ['hipthrust',4,'8-12','Spitzenlast im Lockout'],
        ['bulgar',3,'8-12','Unilaterale Dehnungslast'],
        ['beinbeuger',3,'10-14','Sitzend'],
        ['beinstrecker',2,'12-15','2. Frequenz für Rectus femoris'],
        ['abduktor',3,'12-15','Gluteus medius & oberer Gluteus max.'],
        ['wadenstehend',3,'12-15','Stehend']
      ]}
    ]
  },
  {
    id:'nwp_hybrid',n:'NWOS Hybrid-Athlet (Kraft + 30–50 km Laufen) · 3-Tage',goal:'hypertrophie',lv:2,equip:'alle',m:'Hybrid (Lauf-angepasst)',
    why:'Praxismodell für Hybrid-Sportler (PDF Kap. 3): Senkt das Unterkörper-Volumen gezielt ab (Quads ~10–12, Hamstrings ~8–10, Glutes ~8–10 fraktionelle Sätze) für schnelle Lauf-Regeneration, während der Oberkörper voll trainiert wird.',
    days:[
      {t:'Hybrid A · Unterkörper + Core (Kompakt)',n:'Hoher Reiz bei minimaler Lauf-Störung (1–2 RIR, kein Muskelversagen → spart 24–48 h Erholung).',ex:[
        ['presse',3,'6-10','Keine axiale LWS-Last'],
        ['rdl',3,'6-8','Hamstring-Resilienz & Hüftstreckung'],
        ['beinstrecker',2,'10-12','Rectus femoris'],
        ['wadenstehend',3,'10-15','Achillessehnen- & Wadenkraft für Läufer'],
        ['pallof',3,'12','Lauf-Rumpfstabilität']
      ]},
      {t:'Hybrid B · Oberkörper Voll',n:'Volles Oberkörpervolumen (unabhängig vom Laufumfang).',ex:[
        ['bank',3,'6-10','Horizontal Push'],
        ['khrudernst',3,'8-12','Horizontal Pull ohne LWS-Ermüdung'],
        ['schulter',3,'8-12','Vertikal Push'],
        ['latzug',3,'8-12','Vertikal Pull'],
        ['seithebenkabel',3,'12-15','Seitliche Schulter'],
        ['overheadtri',2,'10-14','Trizeps'],
        ['inclinecurl',2,'10-12','Bizeps']
      ]},
      {t:'Hybrid C · Ganzkörper Unilateral & oberer Rücken',n:'Einbeinige Lauf-Stabilität + Oberkörper-2. Frequenz.',ex:[
        ['bulgar',3,'8-10','Einbeinige Kraft & Gluteus medius'],
        ['beinbeuger',2,'10-12','Sitzend — Schutz des langen Biceps-femoris-Kopfes'],
        ['khschraeg',3,'8-12','30° Schrägbank'],
        ['klimmeng',3,'6-10','Vertikal Pull'],
        ['abduktor',2,'12-15','Beckenstabilität beim Laufen'],
        ['facepull',3,'15','Kräftigt oberen Rücken & hintere Schulter']
      ]}
    ]
  },
  {
    id:'nwp_power',n:'NWOS Explosivkraft & Athletik (Power) · 3-Tage',goal:'power',lv:2,equip:'alle',m:'Explosivkraft (ACSM 2026)',
    why:'ACSM 2026: Power erfordert moderate Lasten (30–70 % 1RM bzw. ballistische Lifts), maximal schnelle konzentrische Ausführung, niedriges Volumen (≤24 Ges.-Wdh.) und 3–5 min Pause — zwingend an Position 1 im frischen Zustand!',
    days:[
      {t:'Power A · Unterkörper Explosiv',n:'Power-Übungen zwingend zuerst! Jede Wdh. maximal explosiv, weit vom Muskelversagen.',ex:[
        ['box',4,'3 (explosiv)','Maximaler Abdruck, weich landen, 3 min Pause'],
        ['kbswing',4,'5 (explosiv)','Maximale Hüftstreck-Geschwindigkeit'],
        ['knie',3,'3-5','70–80 % 1RM · explosiv aus der Tiefe drücken'],
        ['beinbeuger',2,'8-10','Sitzend · Verletzungsprävention Hamstrings'],
        ['deadbug',3,'10','Rumpf-Kraftübertragung']
      ]},
      {t:'Power B · Oberkörper Explosiv',n:'Schnellkraft Push/Pull + Schulter-Stabilität.',ex:[
        ['liege',4,'4 (explosiv)','Maximal schnelle konzentrische Phase, 3 min Pause'],
        ['bank',3,'3-5','60–75 % 1RM · explosiver Druck'],
        ['khrudernst',3,'5 (explosiv)','Zügiger Zug, kontrolliertes Ablassen'],
        ['lhschulter',3,'4-5','Explosiv über Kopf, 3 min Pause'],
        ['facepull',3,'12-15','Schulterstabilität']
      ]},
      {t:'Power C · Ganzkörper Ballistik',n:'Kraftübertragung von Boden bis Überkopf.',ex:[
        ['kbclean',4,'4 (explosiv)','Hüftstreck-Power, weich abfangen'],
        ['khthruster',4,'4 (explosiv)','Beine → Schulter Beschleunigung'],
        ['sprungknie',3,'4 (explosiv)','Weich landen, 3 min Pause'],
        ['klimm',3,'5','Zügiger Zug, weit vom MV'],
        ['pallof',3,'10','Rotations-Stabilität']
      ]}
    ]
  },
  {
    id:'nwp_home_uni',n:'NWOS Home-Gym Unilateral (Kurzhanteln) · 3-Tage',goal:'hypertrophie',lv:2,equip:'kurzhantel',m:'Unilateral / Home-Gym',
    why:'Nutzt das bilaterale Kraftdefizit (5–15 % mehr Kraft pro Gliedmaße unilateral, Liao 2022): Ideal für Home-Gyms mit begrenztem Kurzhantel-Gewicht, lässt beide Seiten gleich viel arbeiten und belastet die Wirbelsäule weniger.',
    days:[
      {t:'Home A · Push/Beine Unilateral',n:'Hohe mechanische Spannung mit moderaten Kurzhanteln.',ex:[
        ['bulgar',3,'8-12','Pro Bein · 80–90 % Last auf Vorderfuß'],
        ['khschraeg',3,'8-12','30° Schrägbank oder Boden-Schräge'],
        ['khrudern',3,'8-12','Einarmig abgestützt, volle Dehnung'],
        ['khdrueckenein',3,'8-12','Einarmiges Drücken steigert Core massiv (Saeterbakken 2013)'],
        ['overheadtri',3,'10-14','Langer Trizepskopf gedehnt'],
        ['wadenein',3,'12-15','Einbeinig an einer Stufe, volle Dehnung']
      ]},
      {t:'Home B · Hinge/Pull Unilateral',n:'Hintere Kette + Schultern & Arme.',ex:[
        ['khrdl',3,'8-12','Maximale exzentrische Hamstring-Dehnung'],
        ['khbank',3,'8-12','Große ROM, leicht neutraler Griff'],
        ['khrudernst',3,'10-12','Brustgestützt (oder vorgebeugt mit KH)'],
        ['seit',3,'12-15','Gleichwertig zu Kabel-Seitheben (Larsen 2025)'],
        ['inclinecurl',3,'10-12','Proximaler Bizeps-Fokus'],
        ['seitplank',3,'30 Sek.','Laterale Rumpfstabilität']
      ]},
      {t:'Home C · Ganzkörper-Balance',n:'Split Squat + Glute-Fokus + Arm-Finisher.',ex:[
        ['khsplit',3,'8-12','Fester Ausfallschritt, Knie über Zehen'],
        ['khhueft',3,'10-15','Gesäß-Lockout + 1 s Pause'],
        ['liege',3,'10-15','Füße erhöht oder langsam exzentrisch'],
        ['khrudern',3,'10-12','Pro Seite sauber zur Hüfte ziehen'],
        ['hammer',3,'10-14','Brachialis & Brachioradialis'],
        ['deadbug',3,'10-12','Sauberes Bracing']
      ]}
    ]
  },
  {
    id:'nwp_min_mv',n:'NWOS Minimal-Dosis & Erhaltung (Spiering 2021) · 2-Tage',goal:'kraft',lv:1,equip:'alle',m:'Erhaltung (MV)',
    why:'Spiering et al. (2021) & Pelland (2026): Junge Erwachsene halten Muskelmasse & Kraft bis zu 32 Wochen mit nur 1–2 Einheiten/Woche und 1–2 harten Sätzen/Übung, solange die relative Last (Intensität ~75–85 % 1RM) hoch bleibt! Perfekt für Prüfungsphasen & Urlaub.',
    days:[
      {t:'Minimal A (25 Min.)',n:'Nur 2 intensive Sätze je Übung (1–2 RIR) — Gewicht hoch halten!',ex:[
        ['presse',2,'6-10','Hohe Last halten!'],
        ['bank',2,'6-8','Intensität erhalten'],
        ['latzug',2,'6-10','Volle Dehnung'],
        ['beinstrecker',2,'10-12','Rectus femoris erhalten'],
        ['wadenstehend',2,'10-15','Stehend']
      ]},
      {t:'Minimal B (25 Min.)',n:'Hintere Kette + Vertikal Push + Horizontal Pull.',ex:[
        ['rdl',2,'6-8','Hohe Last halten!'],
        ['schulter',2,'6-10','Vertikal Push'],
        ['khrudernst',2,'8-10','Horizontal Pull'],
        ['beinbeuger',2,'8-12','Sitzend'],
        ['plank',2,'40 Sek.','Rumpf-Erhalt']
      ]}
    ]
  },
  {
    id:'nwp_glute_leg',n:'NWOS Gesäß- & Bein-Komplementärplan · 4-Tage',goal:'hypertrophie',lv:2,equip:'alle',m:'Komplementär-MRT-Fokus',
    why:'Kombiniert nach Plotkin (2023), Kinoshita (2026) & Attarieh (2026) alle drei Gesäß-/Bein-Mechanismen: gedehnte Tiefe (Kniebeuge/Unilateral), verkürzte Spitzenlast (Hip Thrust), Gluteus medius (Abduktion) & Rectus femoris (Beinstrecker).',
    days:[
      {t:'Unterkörper 1 (Kniebeuge + RF)',n:'Tiefe Kniebeuge (~3× Glute vs. halb) + Beinstrecker + Abduktion.',ex:[
        ['knie',3,'6-10','Volle Tiefe (~140° Kniewinkel)'],
        ['hipthrust',3,'8-12','Komplementäre Spitzenlast im Lockout'],
        ['beinstrecker',3,'10-15','Rectus femoris (+13,2 %)'],
        ['abduktor',3,'12-15','Gluteus medius/minimus (+4 %)'],
        ['wadenstehend',3,'12-15','Stehend']
      ]},
      {t:'Oberkörper 1 (Balance)',n:'Kompakter Oberkörper-Ausgleich mit hoher SFR.',ex:[
        ['khschraeg',3,'8-12','30° Schrägbank'],
        ['latzug',3,'8-12','Mittelbreiter Griff'],
        ['khrudernst',3,'10-12','Brustgestützt'],
        ['seithebenkabel',3,'12-15','Seitliche Schulter'],
        ['overheadtri',2,'10-14','Langer Trizepskopf']
      ]},
      {t:'Unterkörper 2 (Hinge + Unilateral)',n:'RDL + Bulgarian Split Squat + sitzender Beinbeuger.',ex:[
        ['rdl',3,'8-10','Exzentrische Dehnungslast'],
        ['bulgar',3,'8-12','Langer Schritt + ~20° Vorlage = Glute-Fokus'],
        ['beinbeuger',3,'10-14','Sitzend (+14,4 % Biceps femoris)'],
        ['kabelabduktion',3,'12-15','Oberer Gluteus max. & medius'],
        ['kabelcrunch',3,'12-15','Core']
      ]},
      {t:'Oberkörper 2 (Oberer Rücken & Arme)',n:'Hintere Schulter + Arme + Core.',ex:[
        ['schulter',3,'8-12','Skapulaebene'],
        ['ruderm',3,'10-12','Oberer Rücken'],
        ['facepull',3,'15','Rotatorenmanschette'],
        ['inclinecurl',3,'10-12','Bizeps'],
        ['pallof',3,'12','Anti-Rotation Core']
      ]}
    ]
  }
];
