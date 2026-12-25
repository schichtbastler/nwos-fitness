const METH={'Standard':'Klassisch: feste Sätze und Wiederholungen mit gleichbleibendem Gewicht.',
'Massephase':'Muskelaufbau mit viel Volumen (8 bis 12 Wiederholungen) und schweren Grundübungen. Wochenweise steigern, meist zusammen mit etwas mehr Kalorien.',
'Definition':'Muskeln erhalten und Fett abbauen: etwas höhere Wiederholungen (10 bis 15), kurze Pausen und zusätzliche Ausdauer. Kraft möglichst halten.',
'Pyramide':'Die Wiederholungen sinken von Satz zu Satz (zum Beispiel 12-10-8-6), das Gewicht steigt dabei. Satz 1 dient auch zum Eingewöhnen.',
'Umgekehrte Pyramide':'Zuerst der schwerste Satz mit wenigen Wiederholungen, danach weniger Gewicht und mehr Wiederholungen (zum Beispiel 6-8-10-12).',
'Supersätze':'Zwei Übungen ohne Pause direkt nacheinander, meist Gegenspieler wie Bizeps und Trizeps. Spart Zeit und erhöht die Intensität.',
'Drop-Sätze':'Nach dem letzten Satz einer Übung das Gewicht sofort um etwa 20 bis 30 Prozent senken und weitermachen. Nur bei der letzten Übung eines Muskels einsetzen.',
'Zirkeltraining':'Mehrere Übungen im Wechsel, dann kurze Pause und die nächste Runde. Gut für Kondition und wenig Zeit.',
'Kraftaufbau':'Wenige Grundübungen mit schweren Gewichten, 3 bis 6 Wiederholungen und lange Pausen von 2 bis 3 Minuten. Ziel ist maximale Kraft.',
'Intervall (HIIT)':'Kurze, intensive Belastung im Wechsel mit kurzer Erholung, zum Beispiel 30 Sekunden Arbeit und 30 Sekunden Pause. Vorher gut aufwärmen.',
'Entlastung (Deload)':'Eine leichte Woche mit weniger Sätzen und weniger Gewicht, damit sich der Körper erholt. Alle 4 bis 8 Wochen sinnvoll.'};
const mOf=p=>p.m||'Standard';
function vCat(){return `<h2>Katalog der Trainingsarten</h2><div class="r"><button class="b" data-a="cat">‹ Zurück zur Liste</button></div>`+Object.keys(METH).map(k=>{const L=all().filter(p=>mOf(p)===k&&!S.arch.includes(p.id)),c=[1,2,3].map(v=>`${LV[v]}: ${L.filter(p=>p.lv===v).length}`).join(' · ');return `<div class="c"><h3>${k}</h3><p style="margin:4px 0">${METH[k]}</p><p class="m" style="margin:0">${L.length} Pläne · ${c}</p><div class="r"><button class="b p" data-a="catm" data-i="${k}">Pläne anzeigen</button></div></div>`}).join('')}
