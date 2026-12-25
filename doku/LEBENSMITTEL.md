# Lebensmittel-Datenbank einlesen

Version 4.0 ist enthalten. Diese Schritte braucht es nur für eine neuere Ausgabe des BLS.

1. Auf https://blsdb.de/download die BLS-Daten herunterladen (kostenlos, ZIP-Datei).
2. Im Projektordner ausführen: `node werkzeuge/lebensmittel.mjs PFAD-ZUR-DATEI`
3. `npm test` ausführen.

Das Programm nimmt die ZIP-Datei oder die darin enthaltene `BLS_4_0_Daten_2025_DE.xlsx`. Es übernimmt Kalorien, Eiweiß, Kohlenhydrate, Fett, Ballaststoffe, Zucker und Salz je 100 g. Fehlt eine Spalte oder stimmt eine Einheit nicht, bricht es ab.

Alternativ die ZIP-Datei an Claude geben und um das Einlesen bitten.

Die heruntergeladene Originaldatei gehört nicht ins Projekt, nur der Auszug `src/statisch/lebensmittel.json`.

Alltagswörter wie „Ei“ oder „Nudeln“ verweisen in `FD_KURZ` (`src/js/20a-ernaehrung-tagebuch.js`) auf BLS-Codes. Fehlt nach einem Wechsel ein Code, meldet das der Test.
