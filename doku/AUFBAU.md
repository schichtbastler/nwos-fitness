# Aufbau

`npm run bauen` hängt alle Dateien aus `src/css` und `src/js` nach ihrer Nummer aneinander, setzt sie in `src/index.vorlage.html` ein und schreibt die fertige App nach `dist`. Deshalb ist die Reihenfolge der Nummern wichtig.

## So läuft die App

1. Alle Nutzerdaten stehen in `S`, das laufende Training in `S2`.
2. `render()` baut die sichtbare Seite aus Textbausteinen.
3. Ein Knopfdruck ruft `act()` auf, ändert `S` oder `S2`, speichert und baut die Seite neu.
4. `sw.js` hält die App offline bereit. Sein Speichername enthält eine Prüfsumme, damit jede Änderung auf dem Handy ankommt.

## Dateien in src/js

| Datei | Inhalt |
|---|---|
| `01-daten-uebungen.js` | Alle Übungen mit Muskeln, Geräten und Hinweisen |
| `02-daten-klassische-plaene.js` | Pläne des klassischen Modus |
| `03-speicher.js` | Laden, Prüfen und Speichern der Nutzerdaten |
| `04-grundlagen.js` | Kleine Helfer, Meldungen, Dialoge, Zurücksetzen |
| `05-oberflaeche-zustand.js` | Was gerade geöffnet ist, Symbole, Aufklapp-Karten |
| `05a-koerperkarte.js` | Körperkarte Vorne und Hinten |
| `06-hauptseiten.js` | Rahmen der Seiten, Einstellungen, KI-Vermerk |
| `07-seitenaufbau.js` | render(): baut die sichtbare Seite |
| `08-plaene-und-uebungen.js` | Planliste, Plandetails, Plan bearbeiten |
| `08a-uebungsuebersicht.js` | Übersicht über alle Übungen: Suche, Gruppen, Filter, kleine Bilder |
| `08b-eigener-plan.js` | Eigenen Plan erstellen und ändern |
| `09-studio-hilfen.js` | Hantelscheiben-Rechner, Geräte-Notizen, Satztypen |
| `10-statistik.js` | Rekorde und Auswertung (klassisch) |
| `11-methoden.js` | Trainingsmethoden |
| `12-figur-2d.js` | Bewegungen und 2D-Figur |
| `12a-griff-und-stand.js` | Bilder zu Griffweite und Stand |
| `13-geraete.js` | Geräte und Ausstattung |
| `14-griffe-3d.js` | 3D-Griffe |
| `15-ausfuehrung.js` | Texte zur Übungsausführung |
| `15a-darauf-achten.js` | Zweite Beschreibung „Darauf achten“ und der Umschalter |
| `15b-eigene-ablaeufe.js` | Eigene Anleitungen je Übung, wo der gemeinsame Mustertext nicht passt, und die Sätze „Das bleibt ruhig“ |
| `14a-griffauswahl.js` | Griffvarianten zum Auswählen (`GRIFF_FAM`), Auswahl in `S.grf` |
| `16-figur-3d-bewegung.js` | 3D: Laden und allgemeine Bewegungsmuster |
| `16a-figur-3d-varianten.js` | Eigene Haltungen einzelner Übungen (`V3`), eigenes Tempo (`V3_ABLAUF`) |
| `17-figur-3d-material.js` | 3D: Haut, Stoff, Licht |
| `17a-figur-3d-muskeln.js` | Muskelformen der 3D-Figur |
| `16b-typische-fehler.js` | Typische Fehler: Texte und Haltungen (`FE`), Zuordnung (`FE_ID`), `j3` baut den Fehler ein |
| `18-figur-3d-koerper.js` | 3D: Körper und allgemeine Geräte |
| `18a-figur-3d-geraete.js` | Geräte zu den eigenen Haltungen (`V3G` ersetzt, `V3Z` ergänzt) |
| `19-training-klassisch.js` | Training und Verlauf im klassischen Modus |
| `20-ernaehrung.js` | Kalorien- und Eiweißrechner, Körpergewicht |
| `20a-ernaehrung-tagebuch.js` | Ernährungstagebuch: Suche, Mengen, eigene Gerichte, Woche |
| `21-pausentimer.js` | Pausentimer und Signalton |
| `22-export-import.js` | Backup, CSV, Wiederherstellen |
| `23-uebungswissen.js` | Muskelanteile und Eigenschaften je Übung |
| `24-berechnungen.js` | Formeln: Maximalkraft, Belastung, Ermüdung |
| `25-uebungsauswahl.js` | Passende Übungen und Ersatz finden |
| `26-daten-gefuehrte-plaene.js` | Pläne des geführten Modus |
| `27-planlogik.js` | Nächster Tag, Gewichtsvorschlag, Plan erzeugen |
| `28-hinweiskarten.js` | Tages-Check, Abschlusskarte, Blockbericht |
| `29-seite-heute.js` | Seite Heute |
| `30-seite-plaene.js` | Seite Pläne |
| `31-seite-training.js` | Seite Training |
| `32-seite-fortschritt.js` | Seite Fortschritt |
| `33-einleitung.js` | Fragen beim ersten Start |
| `34-sprache.js` | Einfache Sprache und Fachsprache |
| `35-aufwaermen.js` | Aufwärmprogramm |
| `36-glossar.js` | Begriffserklärungen |
| `37-seite-wissen.js` | Wissen, Sicherheit, Ernährung |
| `37a-eiweiss-und-booster.js` | Eiweißarten im Vergleich, Vorsicht bei Boostern, Koffein und Schlaf |
| `38-training-starten-speichern.js` | Training starten und speichern |
| `38a-melden.js` | Fehler melden oder Wunsch äußern (öffnet GitHub) |
| `39-aktionen.js` | act(): reagiert auf alle Knöpfe |
| `40-eingaben.js` | Reagiert auf Eingabefelder |
| `41-bildschirm-wach.js` | Bildschirm anlassen |
| `42-zurueck-geste-und-start.js` | Zurück-Geste und Start der App |
| `43-offline.js` | Offline-Betrieb anmelden |

## Tests

| Datei | Prüft |
|---|---|
| `test/ablauf.spec.mjs` | Ganzes Training, alle Seiten, beide Modi, KI-Vermerk |
| `test/plaene.spec.mjs` | Alle geführten und eine Auswahl der klassischen Pläne auf schmalen Bildschirmen |
| `test/daten.spec.mjs` | Alte Daten, Backup, beschädigte Daten |
| `test/offline.spec.mjs` | Start ohne Internet |
| `test/lesbarkeit.spec.mjs` | Kontrast der Schrift, hell und dunkel |
| `test/bewegungen.spec.mjs` | Animationen: Aufwärmübungen vollständig, Gelenke plausibel, 3D zeichnet |
| `test/eiweiss.spec.mjs` | Eiweißarten, Booster-Warnung und Koffein-Abstand |
| `test/ernaehrung.spec.mjs` | Ernährungstagebuch und Einlesen der BLS-Datei |
| `test/uebersicht.spec.mjs` | Übungsübersicht: alle Übungen, Suche, Blättern, Zurück |
| `test/lebensmittel.spec.mjs` | Mitgelieferte Lebensmitteldaten und Trefferreihenfolge |
| `test/beschreibung.spec.mjs` | Beide Beschreibungen, Vollständigkeit der Texte |
