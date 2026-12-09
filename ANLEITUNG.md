# NULL GRAD – Seite online stellen (GitHub + Render)

Der Ordner enthält die fertige statische Website (kein Build nötig).

## 1. Auf GitHub hochladen
1. Neues Repository anlegen, z. B. `null-grad-website`.
2. Den **Inhalt** dieses Ordners hochladen (nicht den Ordner selbst): `index.html`, alle weiteren `.html`, `assets/`, `sitemap.xml`, `robots.txt`, `404.html`, `render.yaml`.

## 2. Bei Render veröffentlichen
1. Render → **New → Static Site** → Repository wählen.
2. Build Command: leer lassen. **Publish Directory: `.`**
3. Deploy starten. (Mit `render.yaml` kann auch **New → Blueprint** genutzt werden.)

## 3. Domain null-grad.net
Render → Static Site → **Settings → Custom Domains**: `null-grad.net` (Hauptadresse) und `www.null-grad.net` (Weiterleitung auf null-grad.net) hinzufügen und die angezeigten DNS-Einträge beim Domain-Anbieter setzen. HTTPS-Zertifikat erstellt Render automatisch. Canonical-URLs und Sitemap verwenden `https://www.null-grad.net/` – `www` sollte die Hauptadresse sein.

## 4. Nach dem Livegang
- Google Search Console: Domain-Property `null-grad.net` (deckt auch www ab) → Sitemaps → `sitemap.xml` einreichen.
- Alle Seiten, Rechner und Formular einmal live testen.
- Datenschutzerklärung: Hosting-Anbieter (Render) ergänzen; juristische Prüfung empfohlen.
- Bisherige Adressen der alten Seite ggf. per Weiterleitung auf neue Seiten lenken (Render: Settings → Redirects/Rewrites).

## Hinweise
- Das Anfrageformular öffnet das E-Mail-Programm (mailto) – kein Server nötig. Für Versand direkt aus der Seite später einen Formular-Dienst ergänzen.
- Seiten sind `.html`-Dateien, z. B. `/pizza-catering.html`.
