# Regeln für KI-Helfer (Claude, Gemini und andere)

Offline-Web-App in reinem JavaScript, ohne Framework. Der Nutzer programmiert nicht selbst: Antworte auf Deutsch, kurz und in einfacher Sprache.

## Arbeitsweise

1. Lies zuerst `AUFGABEN.md`, `doku/AUFBAU.md` und bei Oberflächen `doku/DESIGN.md`.
2. Ändere nur Dateien in `src`. Der Ordner `dist` wird gebaut und nie von Hand bearbeitet.
3. Eine Aufgabe pro Änderung. Bestehende Funktionen nicht nebenbei entfernen oder umbauen.
4. Führe danach `npm test` aus. Alle Tests müssen bestehen. Tests nicht löschen oder abschwächen, damit sie durchlaufen.
5. Neue Funktion bedeutet neuer Test.
6. Erhöhe `version` in `package.json` und `package-lock.json` (`npm version 31.2.0 --no-git-tag-version`) und ergänze `AENDERUNGEN.md`.

## Darf nicht passieren

- **Trainingsdaten verlieren.** Die Speicherschlüssel `fp2` und `fp2_act` bleiben. Neue Felder brauchen einen Standardwert in `src/js/03-speicher.js` (`clean`, `cleanNw`, `cleanNutr`, `cleanFood`), weil dort unbekannte und ungültige Felder aussortiert werden.
- **Nährwerte erfinden.** Lebensmittelwerte kommen nur aus der offiziellen BLS-Datei über `werkzeuge/lebensmittel.mjs`, nie aus dem Gedächtnis einer KI.
- **Daten verschicken.** Die App sendet keine Nutzerdaten ins Internet.
- **Offline-Betrieb brechen.** Neue Dateien in `src/statisch` auch in `src/sw.vorlage.js` bei `CORE_ASSETS` eintragen.
- **Persönliches hochladen.** Keine Backups, Schlüssel oder Passwörter ins Projekt.
- **KI-Vermerk entfernen.** Er bleibt in App, README und `KI-VERMERK.md`.

## Technisch wichtig

- Alle Dateien in `src/js` werden nach Nummer aneinandergehängt und teilen sich einen Namensraum. Ein `const` darf beim Laden erst nach seiner Definition benutzt werden. Kein `import` oder `export`.
- Eingaben von Nutzern in HTML immer mit `X()` absichern.
- Knöpfe tragen `data-a="name"` und landen in `act()` in `39-aktionen.js`.
- Trainingswissen nur mit Quelle ergänzen. Unsicheres als unsicher kennzeichnen.
