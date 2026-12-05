# MCP-Connector: Seiten per Claude oder ChatGPT veröffentlichen

Hybrid: die handgebauten Seiten (Startseite, `/leistungen/*`, `/referenzen/*`, die bestehenden `/wissen`-Artikel) bleiben Code.
Neue Seiten legt ein KI-Assistent über einen Remote-MCP-Server an und ändert sie später auf Zuruf. Gleiche Technik wie bei Arina
(`clients/arina/arina-coaching/docs/publish-connector.md`), aber die Seiten erscheinen im echten Layout der Website.

- Endpunkt: `https://webseite.hamburg/api/mcp` (Streamable HTTP, OAuth mit Passwort-Login, `PUBLISH_TOKEN` als Bearer für Claude Code/Skripte)
- Speicher: privater Vercel Blob (`publish/index.json` + unveränderliche Revisionsdateien). Ohne `BLOB_READ_WRITE_TOKEN` (nur lokal) liegt alles in `.publish-data/`
- Nichts wird gelöscht: jede Änderung ist eine neue Revision, "Löschen" archiviert

## Seitentypen

| Typ | URL | Wie gerendert |
|---|---|---|
| `article` | `/wissen/<slug>` | HTML-Body im `ArticleLayout` (Hero, Inhaltsverzeichnis aus den h2, Weiterlesen, CTA), FAQ mit FAQPage-Schema, Article-Schema, Auto-Verlinkung, Eintrag in `/wissen` (Gruppe "Neu") |
| `page` | `/<slug>` | gleicher Body, normales Seiten-Layout mit Hero und CTA |
| `document` | `/tools/<slug>` | komplettes HTML-Dokument (Rechner, Quiz), sandboxed wie bei Arina |

Alle veröffentlichten Seiten stehen in `sitemap.xml` (außer `noindex`). Statische Ordner gewinnen immer gegen `[slug]`; `create_draft` weist Slugs ab, die schon eine handgebaute Seite hat.

## Tools

`get_site_context`, `list_content`, `get_content`, `list_revisions`, `get_preview`, `create_draft`, `update_content`, `publish_content`, `unpublish_content`,
`archive_content`, `set_content_meta` (neuer Slug mit 308, meta_title, description, og_image, noindex, canonical), `restore_revision`, `upload_asset` (Bilder unter `/medien/<name>`).

Regeln, die der Server erzwingt: Body ohne h1/Script/iframe/style (wird bereinigt), keine Gedankenstriche und keine typografischen Anführungszeichen
(Text wird abgelehnt), Beschreibung Pflicht zum Veröffentlichen. Weiche Hinweise (Länge, du-Form, fehlende interne Links) kommen als `warnings` zurück.
Veröffentlicht wird nur auf ausdrückliche Anweisung; Vorschau: `/vorschau?t=<Token>` (7 Tage, noindex).

## Einrichtung (einmalig, Produktion)

1. Vercel-Projekt `webseite.hamburg` (Team `vadimshchepinit-gmailcoms-projects`): Storage → Blob-Store anlegen und mit dem Projekt verbinden (setzt `BLOB_READ_WRITE_TOKEN`).
2. Env-Variablen (Production und Preview): `PUBLISH_SECRET` (≥ 32 Zeichen, signiert alle Tokens), `PUBLISH_PASSWORD` (Login-Seite), optional `PUBLISH_TOKEN` (≥ 24 Zeichen, Bearer für Claude Code).
3. Deploy (Push auf `main`).
4. Claude: Einstellungen → Connectors → eigenen Connector hinzufügen, URL `https://webseite.hamburg/api/mcp`, Passwort eingeben. ChatGPT: Apps → eigener MCP-Connector, gleiche URL (je nach Tarif).
5. Alle Verbindungen widerrufen: `PUBLISH_SECRET` ändern und neu deployen.

## Lokal testen

`npm run build && npx next start -p 3100`, `.env.local` mit `PUBLISH_SECRET`, `PUBLISH_PASSWORD`, `PUBLISH_TOKEN`; Aufruf z. B. mit dem MCP-Inspector
(`npx @modelcontextprotocol/inspector`, URL `http://localhost:3100/api/mcp`, Header `Authorization: Bearer <PUBLISH_TOKEN>`).

## Nicht abgedeckt (v2)

- Texte der handgebauten Seiten (Startseite, Preise, Hero, FAQ): dafür müssten die Texte aus den Komponenten in eine Content-Datei mit Schema wandern (wie `alt13/content.ts` bei Arina).
- `llms.txt` / `llms-full.txt` werden nicht automatisch ergänzt; neue Artikel stehen nur in Sitemap und `/wissen`.
- Weiterlesen-Block der handgebauten Artikel zeigt keine Connector-Artikel.
- Redirects von alten Slugs liefern zwei gleiche `Location`-Header (Verhalten von `permanentRedirect` in Next 15), funktioniert, ist nur unschön.
