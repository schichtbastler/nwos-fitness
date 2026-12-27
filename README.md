# Fitness Planer

**Kostenloser Trainingsplaner fürs Krafttraining, mit 3D-Animationen und Ernährungstagebuch. Läuft ohne Internet, ohne Konto und ohne Werbung.**

[![Prüfen und veröffentlichen](https://github.com/schichtbastler/nwos-fitness/actions/workflows/pruefen-und-veroeffentlichen.yml/badge.svg)](https://github.com/schichtbastler/nwos-fitness/actions/workflows/pruefen-und-veroeffentlichen.yml)

### [▶ App im Browser öffnen](https://schichtbastler.github.io/nwos-fitness/)

| Heute | Training | Übung in 3D |
|:---:|:---:|:---:|
| ![Startseite mit dem nächsten Training](doku/bilder/heute.png) | ![Gewicht und Wiederholungen eintragen](doku/bilder/training.png) | ![Kniebeuge als 3D-Animation mit hervorgehobenen Muskeln](doku/bilder/uebung.png) |
| **Typische Fehler** | **Beanspruchte Muskeln** | **Griff und Stand** |
| ![Kniebeuge mit dem Fehler Knie nach innen](doku/bilder/fehler.png) | ![Körperkarte von vorn und hinten beim Bankdrücken](doku/bilder/muskeln.png) | ![Griffweite, Fußstellung und Knierichtung bei der Kniebeuge](doku/bilder/griff.png) |

## Was die App kann

**Trainieren**

- 11 geführte Trainingspläne, dazu eigene Pläne
- Gewichtsvorschläge nach deinen letzten Sätzen
- Aufwärmprogramm, Pausentimer und Hantelscheiben-Rechner
- Zwei Ansichten: geführtes Training oder schlichtes Abhaken

**Übungen verstehen**

- 341 Übungen mit Suche und Filter nach Muskel und Gerät
- 296 davon mit bewegter Figur zum Drehen und Vergrößern
- Muskelfigur in 3D und Körperkarte zeigen, welche Muskeln arbeiten
- Bilder zu Griffweite und Stand
- Typische Fehler zum Ansehen bei 169 Übungen, mit „So nicht“ und „Besser“
- Verschiedene Griffe bei Rudern, Latzug und Klimmzug
- Zwei Beschreibungen: Schritt für Schritt oder „Darauf achten“

**Dranbleiben**

- Verlauf, Rekorde und Wochenauswertung
- Ernährungstagebuch mit 7.140 Lebensmitteln und eigenen Gerichten
- Rechner für Kalorien und Eiweiß
- Einfache Sprache oder Fachsprache, dazu ein Glossar

## Aufs Handy holen

**Android (Chrome):** [App öffnen](https://schichtbastler.github.io/nwos-fitness/), im Menü oben rechts „App installieren“ oder „Zum Startbildschirm hinzufügen“ wählen.

**iPhone (Safari):** [App öffnen](https://schichtbastler.github.io/nwos-fitness/), auf „Teilen“ tippen und „Zum Home-Bildschirm“ wählen.

Nach dem ersten Öffnen läuft die App auch ohne Internet. Neue Versionen meldet sie von selbst.

## Deine Daten

- Alles bleibt auf deinem Gerät. Die App sendet keine Trainings- oder Ernährungsdaten ins Internet.
- Kein Konto, keine Werbung, kein Tracking.
- **Wichtig:** Wer die Browserdaten löscht oder das Handy wechselt, verliert auch den Verlauf. Sichere ihn deshalb regelmäßig als Datei, in der App unter „Fortschritt“ bei „Datensicherung“.

## Worauf die Inhalte beruhen

- **Training:** Studien und Leitlinien, unter anderem die Empfehlungen des American College of Sports Medicine von 2026. Zur besten Technik einzelner Übungen gibt es nur wenige Studien, viele Hinweise folgen deshalb üblicher Trainingspraxis. Quellen: [doku/UEBUNGSTEXTE.md](doku/UEBUNGSTEXTE.md)
- **Nährwerte:** Bundeslebensmittelschlüssel 4.0 des Max Rubner-Instituts, Lizenz CC BY 4.0. Einzelheiten: [DRITTANBIETER.md](DRITTANBIETER.md)

> **Gesundheit:** Die App ist für gesunde Erwachsene gedacht und kein Medizinprodukt. Bei Schmerzen oder Vorerkrankungen bitte ärztlich abklären.

> **KI-Vermerk:** Der Programmcode wurde mit künstlicher Intelligenz erstellt, mit **Gemini (Google)** und **Claude (Anthropic)**. Auch Texte und Pläne sind mit KI entstanden und können Fehler enthalten. Einzelheiten: [KI-VERMERK.md](KI-VERMERK.md)

## Fehler gefunden oder eine Idee?

In der App unter „Mehr“ gibt es „Fehler melden oder Wunsch äußern“, auf jeder Übungsseite einen eigenen Knopf. Die App füllt die Meldung aus, abgeschickt wird sie erst von dir auf GitHub. Du kannst sie auch direkt als [neues Issue](https://github.com/schichtbastler/nwos-fitness/issues/new) schreiben. Hilfreich sind Handy, Version (steht unter „Mehr“) und ein Bildschirmfoto. Bitte keine Datensicherung anhängen, denn Issues sind öffentlich.

## Für Entwickler

Reines JavaScript, HTML und CSS ohne Framework, 3D mit Three.js, Tests mit Playwright. Nötig ist [Node.js](https://nodejs.org) ab Version 20.

```
npm install
npx playwright install chromium
npm start
npm test
```

- `npm start` baut die App und zeigt sie unter http://localhost:8080
- `npm test` baut die App und prüft sie im Browser
- `npm run bauen` baut nur, das Ergebnis liegt im Ordner `dist`

Jede Änderung auf `main` wird automatisch geprüft und bei bestandenen Tests veröffentlicht.

| Datei oder Ordner | Inhalt |
|---|---|
| `src` | Quellcode, nach Themen aufgeteilt |
| `test` | Automatische Prüfungen |
| [doku/AUFBAU.md](doku/AUFBAU.md) | Wie die App aufgebaut ist |
| [doku/DESIGN.md](doku/DESIGN.md) | Regeln für die Gestaltung |
| [doku/GITHUB.md](doku/GITHUB.md) | Einrichten und veröffentlichen |
| [AENDERUNGEN.md](AENDERUNGEN.md) | Was sich in jeder Version geändert hat |
| [AUFGABEN.md](AUFGABEN.md) | Was als Nächstes kommt |
| [AGENTS.md](AGENTS.md) | Regeln für Claude, Gemini und andere KI-Helfer |

## In English

Free offline workout planner (German UI): guided strength plans, 341 exercises, 3D animations including common mistakes, and a food diary. Installable web app, no account, all data stays on your device.
