# Auf GitHub einrichten

Am einfachsten am Computer im Browser, denn die GitHub-App am Handy kann keine Ordner hochladen.

## Einmalig

1. **Datensicherung machen:** in der bisherigen App unter „Mehr“ auf „JSON-Backup“ tippen.
2. **ZIP entpacken.**
3. **Hauptzweig prüfen:** Er muss `main` heißen.
4. **GitHub Pages einschalten:** „Settings“, „Pages“, bei „Source“ die Auswahl „GitHub Actions“.
5. **Hochladen:** Im Repository auf „Add file“ und „Upload files“ gehen. Den Inhalt des entpackten Ordners hineinziehen, nicht den Ordner selbst. Der Ordner `.github` muss dabei sein, sonst fehlt die Automatik. Danach „Commit changes“.
6. **Alte Dateien löschen:** Liegen im Repository noch `index.html`, `sw.js`, `manifest.json`, `three.min.js` oder Symbole direkt auf der obersten Ebene, kannst du sie entfernen. Sie liegen jetzt in `src`.
7. **Abwarten:** Nach dem Hochladen läuft unter „Actions“ von selbst „Prüfen und veröffentlichen“. Das dauert ein paar Minuten. Bei grünem Haken steht dort die Adresse der App.
8. **Aufs Handy:** Adresse öffnen, im Browsermenü „App installieren“ wählen und das Backup unter „Mehr“ importieren.

Mit einem kostenlosen GitHub-Konto braucht Pages ein öffentliches Repository. Dann kann jeder Code und App sehen, aber nicht deine Trainingsdaten.

## Danach bei jeder Änderung

Datei ändern und speichern. GitHub prüft die App und veröffentlicht sie nur, wenn alle Tests bestehen. Die App sucht beim Öffnen und beim Zurückkehren nach einer neuen Version und zeigt dann „Neue Version ist da“. Das klappt nur, wenn die Versionsnummer gestiegen ist.

## Wenn etwas nicht klappt

- **Rotes Kreuz unter „Actions“:** Ein Test ist fehlgeschlagen. Die alte Version bleibt online. Den Fehlertext an Claude oder Gemini geben.
- **Fehler bei „veroeffentlichen“:** Meist ist Schritt 4 noch nicht erledigt. Danach den Ablauf öffnen und „Re-run jobs“ drücken.
- **Alte Version auf dem Handy:** unter „Mehr“ auf „Nach neuer Version suchen“ tippen. Bei Version 31.7 und älter: App ganz schließen und zweimal öffnen.

## Nie hochladen

Backups, CSV-Exporte, Signaturschlüssel, Passwörter. Die Datei `.gitignore` schützt nur beim Arbeiten mit Git, nicht beim Hochladen im Browser.
