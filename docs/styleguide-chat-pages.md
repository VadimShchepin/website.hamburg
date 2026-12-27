# Styleguide: product pages (chat-pages style)

Source of truth: `app/website-per-chat-verwalten/page.jsx` and `src/components/chatcms/*`, styles in `src/styles/chatcms.css`. When this guide and the page disagree, the page wins; fix the guide.

Use it to build new product pages and to redesign existing ones, including the start page. Rules for how we write are in section 5 and matter as much as the visuals.

## 1. Principles

1. One page, one idea. The first screen says what it is and shows it working.
2. Show the result, not a description of it. Every claim has a live demo, a check or a real screenshot next to it.
3. One action per screen. No competing buttons.
4. Calm and light. White and warm grey, one soft grain gradient, rounded shapes, no decoration that does not carry meaning.
5. Nothing moves the layout. Fixed heights for everything animated.

## 2. Foundations

### Type
- Headings h1 and h2: Fraunces with the SOFT axis, weight 400, tight tracking (-0.03em). Sharp serifs (Instrument Serif) were rejected, Archivo Black was rejected.
- Everything else: Geist. Chat windows keep their own look (see 4).
- Fonts load with `next/font/google` inside the page file and are scoped with the class `cp` on `<main>`. The class overrides `--font-vx` and `--font-vx-display`. Do not change the global fonts without a decision.
- Sizes: h1 `clamp(2.8rem, 6.2vw, 5rem)`, h2 `clamp(2.2rem, 4.6vw, 3.4rem)`, lead 1.2rem, body 1rem to 1.1rem.

### Colour
- Ink `#171717`, muted `#666`, faint `#999`, line `#ebebeb`, surface `#fafafa`, white `#fff`, success `#1a7f4b`.
- ChatGPT user bubble `#e9f0fc` with text `#172033`. Claude variant cream `#faf9f5` with orange send button `#d97757`.
- No navy or blue backgrounds. No orange on blue. Brand colours appear only inside official logos and in the detection glow.
- Grain gradient (`.cc-grain`): peach `#ffbe8a`, rose `#ff9fbd`, lilac `#a99bff`, yellow `#ffe27a` over `#fff1e2`, with SVG noise on top. Use it on the hero and on one closing form band at most. Demo windows sit on it as white cards.

### Shape
- Buttons and chips: pill (999px). Cards and panels: 18 to 22px. Inputs: 12 to 14px.
- The site has a global `border-radius: 0 !important`. Rounded pages override it inside `.cc` with `!important` on every radius. A new component without that `!important` renders square.

### Space and motion
- Section padding `clamp(3.5rem, 8vw, 6rem)`, container width as the site container.
- Animations start when the element is in view (`useInView`), never on load. Respect `prefers-reduced-motion` and show the final state.
- Result moments (a detected system, a finished task) get one short, strong effect of about one second: glow, rings, a few sparks, a pop. Not continuous.
- Anything animated has a fixed height. The page must not jump.

## 3. Page anatomy

1. Hero on grain: h1, one sentence, one button, then the large live demo (chat left, result right).
2. Compatibility: logo tiles of what it works with, plus "own system".
3. How it connects: one real interaction mock, optional settings named as optional.
4. Check or tool: the interactive piece that qualifies the visitor and ends in the lead form.
5. FAQ as list plus fixed answer panel.

Every block follows idea, usage, benefit (see 5). Order inside the page follows the visitor's question: what is it, does it work with mine, how do I start, what do I do next.

## 4. Components

| Need | Component | Notes |
|---|---|---|
| Chat that looks like the real app | `ChatPlayer` | Scripted. Prompt is typed into the input at the bottom, left to right, then sent. ChatGPT and Claude variants. Script items: `{u}`, `{a, tool}`, `{perm}`. |
| Chat plus live result | `SiteBuilder`, `HeroDemo`, `UseCases` | Result pane reacts to the chat stage. Result is a believable mock of the real thing, labelled as example data. |
| Compatibility tiles | markup in `page.jsx` (`.cp-systems`), `Systems` | Official logos from `public/logos`, original colours. A generic icon for custom systems. |
| Connect step | `ConnectBlock` | Dialog mock that types, confirms, shows "Verbunden". Dialog labels must match the real ChatGPT and Claude UI before launch. |
| Qualify and capture | `TaskCheck` | Three steps. Step 1 never advances on its own or on Enter: the visitor presses the button inside the result. Calls `/api/ki-check`. |
| FAQ | `FaqPanel` | One open at a time, no layout shift, FAQ schema included. |
| Grain | class `.cc-grain` | Gradient plus noise on any section. |
| Logos | `Logo` in `Icons.jsx` | Official SVGs only, never letter badges. |

## 5. Copy rules

### Voice
- Business case. Each block answers three things in plain words: the idea (what it is), the usage (how it is used), the benefit (what changes for the visitor, concrete).
- Sie-form, "ich" as the speaker. No "wir" unless a team really exists.
- Headings name the content like chapters of a thesis: "Unterstützte Systeme", "Verbindung: direkt in ChatGPT oder Claude hinzufügen", "Preis". One short line under it may say what the block shows.
- Simple technical German. Short sentences. Concrete nouns and numbers. A claim without evidence is cut.

### Do
- Say what happens: "Sie schreiben im Chat, was sich ändern soll. Der Assistent ändert Ihre Website, Sie prüfen die Vorschau und geben frei."
- Name limits: "Welche Aufgaben möglich sind, hängt von Ihrem System ab."
- Label example data as example data.
- Give the price where the visitor decides, as a starting price with what it covers.
- Use the visitor's wording in tasks: "Öffnungszeiten ändern", "Preis senken".

### Do not
- No eyebrows, kickers or small label lines above headings. Also no repeated section titles ("Häufige Fragen" above "Fragen und Antworten").
- No numbered lists or numbered cards as page structure ("Schritt 1, 2, 3", "01, 02"). A progress indicator inside a form is a control, not content.
- No rhetorical or invented questions. Questions appear only in the FAQ (real questions from calls and search) and as tool prompts ("Kann das Ihre Website?").
- No sales language: "revolutionär", "nahtlos", "KI-Power", "Game Changer", "Ihr Partner für ...", slogans in headings.
- No invented numbers, customers, quotes or time savings. If a number is an estimate, show the assumption.
- No "nicht X, sondern Y" pairs, no staged reveals ("Die gute Nachricht:"), no forced triads.
- No em or en dashes, no curly quotes, no `ae/oe/ue` for umlauts.
- No fake UI that differs from the real product.

Run `slop-de` and `humanizer` before publishing.

### FAQ
Maximum five. Each answer starts with the answer, then the condition. No question exists only to hold a keyword.

## 6. Interaction and forms
- The demo shows a finished result within one loop of about 25 seconds.
- Detection and checks give feedback that is felt: a scan while working, a clear reveal when done, the result stays until the visitor moves on.
- Lead form: email required, phone optional ("für schnellen Kontakt"), "Kostenlos und unverbindlich", privacy link, honeypot field. Recipient from `LEAD_NOTIFY_EMAIL`, never in code.
- Each button carries a `data-umami-event`.

## 7. Redesign procedure (other pages, start page)
1. Write the one idea in a sentence. If it needs "und", it is two pages.
2. Write idea, usage, benefit in three short lines. They become the hero sentence and the first blocks.
3. Pick the live proof: demo, check, calculator or real before/after. No proof, no block.
4. Lay out with the anatomy in section 3. Delete every block the visitor's question does not need.
5. Build with `cc-*` classes. Scope fonts with `cp`. Add the page's own CSS to `chatcms.css` under a clearly named block.
6. Copy pass against section 5, then `slop-de` and `humanizer`.
7. Desktop and mobile screenshots, `npm run build`, click the whole flow once.
8. Commit without `Co-Authored-By`, stage only your own files, push to `main`.
9. Add to `app/sitemap.js`, header or footer, related lists, relevant articles and `public/llms.txt`.
10. Log to Werkbank.

### Start page (as built, 12.2026)

**Section order.** Hero, Ausgewählte Arbeiten, Leistungen und Preise, Bewertungen, Website per ChatGPT verwalten (chat demo on grain), Direkt mit dem Entwickler, FAQ, navy CTA "Kostenloses Erstgespräch" (Projekt anfragen primary, WhatsApp secondary). Work comes before prices: visitors judge the work first.

**Hero.**
- White, no grain, no gradient. h1 in Geist 600, two or three lines on desktop (`clamp(2.5rem, 3.5vw, 3.2rem)`), the keyword first ("Webdesign in Hamburg, ...").
- Lead text speaks about the customer's result, not about me: "Webseiten, die erste Positionen bei Google besetzen und echte Kunden bringen. Direkter Ansprechpartner, ..." Never open with "Ich baue ...".
- One button (Projekt anfragen) plus the Google rating as a link. Nothing else competes.
- Right half (54vw) bleeds to the viewport edge and holds one clip of a real business client. No browser frame, no numbers, a one-line caption with the client and the one thing that sets the site apart.
- Pick for the audience: established local businesses. A Steuerberater or a trade fits; a private-customer niche (wedding photography) does not belong in the hero, it goes into the gallery.
- If the client's own hero is weak, show the site scrolled top to bottom instead of its first screen.
- On mobile the copy and button come first, the clip below.

**Ausgewählte Arbeiten.**
- Horizontal gallery right after the hero: one project in view, the next one peeking, snap scrolling, arrow buttons on desktop. Each slide: 16:9 media, title, one line, one link. Nothing more.
- Order: strongest business case first, a recent project on place 2 or 3, then the rest; Designstudien and Eigenprojekte at the end. Keep it at most about ten.
- Links: "Case Study lesen" (internal) where a case page exists, otherwise "Website ansehen" (external, new tab), for Designstudien "Interaktive Demo ansehen". Use the canonical live URL (with `www` if the site redirects there).
- Label honestly in the line: "Designstudie für ...", "Eigenprojekt: ...". No separate "Konzepte" block.
- Show the best part of a project, not its first screen: if the hero is weak or AI-looking (DYBeauty), use a category or product page. If there is more than a website (iOS app, office app), show it on top of the site, and name it in the line ("als Website und iOS-App").
- Numbers stay in the case studies. The start page shows work, not reports.

**Motion.**
- Every clip is muted, plays once when 60% visible (the hero at 30%), and rests on its last frame. The poster is that last frame, so the still and the end state match. Reduced motion: the poster only, the clip never starts.
- Only sites that move get a clip. A site that is static on load gets a WebP still (Blitz); do not fake motion with zooms or pans.
- Length 3 to 8 s. Budget: a gallery clip under 600 KB, the hero clip under 900 KB, all start-page media together under 4 MB. Gallery clips use `preload="none"`, so they cost nothing until they play.

**Clip recipes** (all 1280x720, H.264, no audio, `-crf 27 -preset slow -pix_fmt yuv420p -movflags +faststart`; heavy scroll clips `-crf 32`):
- Opening animation: `sitepreview <url> -d desktop --intro 7 -m 9 --no-webm -o <dir>` (the page clock freezes on load, so the animation is captured from its start), then trim the first 3 to 4 s with ffmpeg.
- Interaction (Fleetwind): same, plus `--click '<selector>' --click-at 1.2`.
- Scroll-through (Hejzel hero, DYBeauty category): `--intro 1 -s 450 --no-stops`, trim, speed up with `setpts=PTS/1.5` if needed, then `xfade` back to the first frame so it ends on the site's hero.
- Product screens on top (KinderAlbum iOS, GL Sommer app): build a transparent 1280x720 PNG with PIL (rounded screens, soft shadow, phones with a dark 6 to 7 px bezel), then `overlay` it on the site clip with `fade=in:alpha=1` and a 40 px rise over 0.6 s. Use real screenshots only (App Store shots in `own/dsgvo/kinderalbum-ios/docs/screenshots/`, app shots in `clients/gl-sommer/gl-sommer-app/docs/screenshots/`).
- Poster: `ffmpeg -sseof -0.1 -i clip.mp4 -frames:v 1` to PNG, then WebP quality 82.
- Files go to `public/referenzen/home/clips/<key>.mp4` and `.webp`; stills to `public/referenzen/home/<key>.webp`. Components: `Clip` and `Gallery` in `src/components/chatcms/HomeWork.jsx`, data in the `work` array in `app/page.jsx`.

**Check before shipping.** `npm run build`, then with Playwright on `next start`: the hero clip ends (`ended === true`), every gallery clip plays after clicking through with the arrow, no broken images, no horizontal overflow on desktop. Look at a desktop and a mobile screenshot of the first screen.

- Open question: whether Fraunces and Geist replace Archivo site-wide. Decide on the start page first, then migrate section by section.

## Software and AI pages (since 12/2026)
- Frame: `PageShell.jsx` (hero, sections, FAQ, project form) with `software.css`. One proof per page: demo, tool list, calculator, screenshots. No proof, no page.
- Every enquiry goes through `ProjectForm.jsx`; topics live in `src/lib/contactTopics.js`. Preselect with `/kontakt?thema=<key>`.
- Say what is live, a demo or an example. GL Sommer app: demo with sample data until the pilot has numbers. Never use screenshots with real customers.

## 8. Known gaps
- `/chatgpt-statt-cms` still uses the earlier `.cc` look with Archivo headings. Migrate it to `cp` fonts and the same blocks.
- The video slot (`VideoSlot`) is unused until a real recording exists.
- Connector dialog labels in `ConnectBlock` are not yet checked against the live ChatGPT and Claude UI.
