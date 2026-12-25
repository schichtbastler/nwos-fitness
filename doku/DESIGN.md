# Designregeln

Ziel: ruhig, übersichtlich, mit einer Hand im Training bedienbar.

- **Eine Hauptaktion pro Seite.** Nur sie bekommt den gefüllten Knopf.
- **Eine Akzentfarbe:** Türkis `#0B6E6A`, im dunklen Modus die hellere Variante. Farben immer als Variable nutzen (`--accent`, `--ink`, `--mut`, `--line`, `--sub`).
- **Listen statt Kästen.** Trennung durch Abstand und feine Linien. Eine farbige Fläche pro Seite reicht.
- **Große Zahlen im Training** für Gewicht und Wiederholungen.
- **Selten Gebrauchtes** kommt auf eine Unterseite oder hinter „Mehr“.
- **Antippbares** ist mindestens 44 Pixel hoch.
- **Ecken nur leicht rund:** `--r-knopf` (8 Pixel) für Knöpfe und Felder, `--r-flaeche` (12 Pixel) für Flächen. Beide Werte stehen in der ersten Regel der Designdatei.
- **Schrift deutlich lesbar.** `npm test` misst den Kontrast.
- **Einfache Sprache.** Fachwörter nur im Fachmodus oder mit Erklärung.
- **Prüfen:** hell und dunkel, ab 320 Pixeln Breite ohne seitliches Schieben.

Die Regeln für den geführten Modus stehen in `src/css/07-ruhiges-design.css`.
