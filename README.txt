Fitness Planer · The New Way of Sports (v27 Offline-PWA)
=========================================================

Enthaltene Dateien:
- index.html      Haupt-App (Klassisch + The New Way of Sports, v27)
- three.min.js    Lokale 3D-Engine (Three.js r137 MIT) fuer 100 % Offline-3D im Studio
- sw.js           Service Worker (Offline-Cache + 2,5 s Fallback bei schwachem Empfang)
- manifest.json   PWA-Manifest fuer Vollbild-Installation auf iPhone & Android
- icon-192.png    App-Icon (192x192)
- icon-512.png    App-Icon (512x512)

Installation (empfohlen fuer 100 % Offline-Nutzung im Keller-Gym):
1. Alle Dateien dieses Ordners in ein GitHub-Pages-Repository (oder eigenen Webspace) hochladen.
2. URL einmalig mit Internetverbindung am Smartphone oeffnen (cached automatisch alle Assets inkl. three.min.js).
3. iPhone (Safari): Teilen -> "Zum Home-Bildschirm".
   Android (Chrome): Menue -> "App installieren" / "Zum Startbildschirm hinzufuegen".
4. Danach laeuft die App inkl. 3D-Animationen, Plaenen, Verlauf und NWOS-Analytics komplett offline.

Datensicherung:
Alle Trainings-, Koerper- und Check-in-Daten werden ausschliesslich lokal auf dem Geraet gespeichert
(localStorage). Regelmaessige Sicherung ueber Verlauf / Wissen -> JSON-Backup, Satz-CSV oder Wochen-CSV.
