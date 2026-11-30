# Adventskalender 2026 — Arbeitsregeln

## Deploy-Regel (verbindlich)

Jede Änderung geht **sofort live**. Es gibt keinen Zwischenstand, der nur lokal existiert.

Ablauf für jede Änderung, ohne Nachfrage:

1. Datei in diesem Repo bearbeiten.
2. `git add` + `git commit` mit klarer Nachricht.
3. `git push origin main` — Hostinger deployt automatisch.
4. Warten (ca. 2–3 Minuten), dann die **Live-URL** mit Cache-Buster prüfen
   (`?cb=<unix-timestamp>` plus `Cache-Control: no-cache`), nicht die lokale Datei.
5. Erst antworten, wenn die Live-Version bestätigt ist.

Nach der Antwort nie „liegt lokal bereit" o. Ä. — entweder es ist live oder es ist nicht fertig.

## Live

- URL: https://adventskalender.pathofgrace.de
- Türchen-Seiten: `/herz-ankommen`, `/sanfter-atem`, `/klare-grenze`, `/neuer-wunsch` usw. (Slugs aus `doors.js`)
- Repo: https://github.com/AnkonRezwan/adventskalender-2026 (Branch `main`)
- Hostinger hCDN ist zeitweise sehr langsam (7–100 KB/s); große Dateien brauchen Geduld.

## Technische Notizen

- **Cache-Busting:** `styles.css`, `test-gift.css`, `reveal.js`, `tuer.js`, `script.js` werden in den HTML-Dateien mit `?v=<n>` geladen. Bei Änderung die Version erhöhen, sonst liefern Browser die alte Datei.
- **Audio:** echte Aufnahmen liegen als base64-Data-URI in `reveal.js` (`AUDIO_FILES`, `AUDIO_LENGTHS`) — 64 kbps mono, normalisiert, mit Xing/Info-Header. Kein separater CDN-Request, spielt dadurch zuverlässig.
- **Formulare:** Brevo-Feld für den Namen ist `VORNAME` (nicht `NACHNAME`). Drei Formulare: Hero (`index.html`), unten (`index.html`), Dialog (`script.js` → `signupFormMarkup()`). Einwilligungs-Checkbox blockiert das Absenden clientseitig.
- **Türchen-Seite:** Buttons unter dem Umschlag (`#doorActions`) erscheinen erst nach dem Öffnen — Download nur bei Audio-Türen, „Termin buchen" überall (Calendly-Link aus `ADVENT_LINKS.intro`).
- **Encoding:** PowerShell kann UTF-8 zerstören (`Get-Content`/`Set-Content` ohne `-Encoding utf8` erzeugt Mojibake). Textänderungen mit dem Edit-Tool machen, nicht per PowerShell-Rewrite. Danach auf `Ã`/`U+FFFD` prüfen.
