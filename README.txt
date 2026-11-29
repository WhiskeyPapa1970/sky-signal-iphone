SKY & SIGNAL – iPhone Edition (Live-Vorbereitung)

INHALT
- Bestehende iPhone-PWA mit Aviation, Security und Signal Lab
- METAR und TAF für LOWW
- automatischer Abruf beim Öffnen und danach alle 5 Minuten
- lokale Zwischenspeicherung der letzten erfolgreichen Meldungen
- schmaler Cloudflare-Worker als Vermittlungsdienst (worker.js)

WARUM DER WORKER NÖTIG IST
AviationWeather.gov erlaubt laut offizieller API-Dokumentation keine Cross-Origin-
Browserabfragen (CORS). Eine reine iPhone-Web-App kann die API deshalb nicht
zuverlässig direkt ansprechen. Der Worker ruft ausschließlich METAR oder TAF
für LOWW ab und stellt die Antwort mit CORS-Headern bereit.

EINRICHTUNG
1. Den Worker-Code aus worker.js in einen Worker-Dienst einsetzen und veröffentlichen.
   Für Konto-/Veröffentlichungsschritte gegebenenfalls eine erwachsene Vertrauensperson
   um Hilfe bitten.
2. Die veröffentlichte Worker-Adresse kopieren, z. B. https://DEIN-WORKER.workers.dev
3. In index.html diese Zeile suchen:
   const PROXY_URL = "WORKER_URL_HIER_EINTRAGEN";
   Den Platzhalter durch die Worker-Adresse ersetzen.
4. Die Dateien im Ordner SkySignal_iPhone auf einen HTTPS-Webhost laden.
5. Die Website in Safari auf dem iPhone öffnen → Teilen → Zum Home-Bildschirm.

DATEN
- /metar und /taf werden vom Worker an AviationWeather.gov weitergereicht.
- Die App versucht beim Öffnen und alle 5 Minuten einen Abruf.
- Bei Fehlern zeigt sie die zuletzt lokal gespeicherten Meldungen mit Zeitstempel.
- "LIVE" erscheint nur nach erfolgreichem Abruf; den Meldungszeitpunkt im Rohtext
  trotzdem immer prüfen.

HINWEISE
- AviationWeather.gov kann Datenverfügbarkeit und Aktualisierungszeitpunkte ändern.
- Der Worker ist öffentlich erreichbar, aber auf zwei feste, lesende LOWW-Endpunkte
  beschränkt. Keine Schlüssel oder privaten Daten eintragen.
- Diese App ist ein privater Beobachtungs-Prototyp, keine zertifizierte
  Luftfahrtsoftware. Nicht für Flugvorbereitung oder Flugentscheidungen verwenden.
- Security Center kann keine iOS-Systemdaten prüfen.
- Lokale Notizen können beim Löschen der Website-Daten verloren gehen.
