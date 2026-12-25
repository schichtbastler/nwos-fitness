# Fitness Planer

Trainingsplaner als Web-App. Läuft offline auf Android und iPhone, alle Trainingsdaten bleiben auf dem Gerät.

> **KI-Vermerk:** Der Programmcode wurde mit künstlicher Intelligenz erstellt, mit **Gemini (Google)** und **Claude (Anthropic)**. Einzelheiten stehen in [KI-VERMERK.md](KI-VERMERK.md).

## Wo finde ich was?

| Datei oder Ordner | Inhalt |
|---|---|
| `src/js` | Programmcode in 43 Dateien, nach Thema |
| `src/css` | Gestaltung |
| `src/statisch` | Symbole, App-Beschreibung, 3D-Bibliothek |
| `test` | Automatische Prüfungen |
| `doku` | Aufbau, Designregeln, GitHub-Anleitung |
| [AUFGABEN.md](AUFGABEN.md) | Was als Nächstes kommt |
| [AENDERUNGEN.md](AENDERUNGEN.md) | Was sich in jeder Version geändert hat |
| [AGENTS.md](AGENTS.md) | Regeln für Claude, Gemini und andere KI-Helfer |

## Einrichten auf GitHub

Schritt für Schritt: [doku/GITHUB.md](doku/GITHUB.md). Danach wird jede Änderung automatisch geprüft und veröffentlicht.

## Am eigenen Computer (freiwillig)

Nötig ist [Node.js](https://nodejs.org) ab Version 20.

```
npm install
npx playwright install chromium
npm start
npm test
```

- `npm start` baut die App und zeigt sie unter http://localhost:8080
- `npm test` baut die App und prüft sie im Browser
- `npm run bauen` baut nur, das Ergebnis liegt im Ordner `dist`

## Hinweis

Allgemeine Trainings-Software für gesunde Erwachsene, kein Medizinprodukt. Bei Schmerzen oder Vorerkrankungen bitte ärztlich abklären.
