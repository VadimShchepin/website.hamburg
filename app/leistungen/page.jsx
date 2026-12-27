import '../../src/styles/chatcms.css';
import '../../src/styles/software.css';
import Link from 'next/link';
import Image from 'next/image';
import { Geist } from 'next/font/google';
import AutoLinks from '../../src/components/AutoLinks';
import FaqPanel from '../../src/components/chatcms/FaqPanel';
import ShaderBackdrop from '../../src/components/shaders/ShaderBackdrop';
import { ArrowIcon, CheckIcon } from '../../src/components/chatcms/Icons';
import { Clip } from '../../src/components/chatcms/HomeWork';
import { projects } from '../../src/data/work';

const sans = Geist({ subsets: ['latin'], variable: '--cp-sans', display: 'swap' });

// Canonical price list. Keep in sync with the start page (`services` in app/page.jsx)
// and with the AI prices on aiseo.hamburg.
export const metadata = {
    title: 'Preise für Webdesign, Software, KI und SEO in Hamburg',
    description: 'Alle Leistungen mit Preisen: Websites ab 1.500 €, KI-Anbindung ab 990 €, SEO ab 1.000 €/Monat, Google Ads ab 500 €/Monat plus Setup. Direkt vom Entwickler.',
    alternates: { canonical: 'https://webseite.hamburg/leistungen' },
    openGraph: {
        siteName: 'webseite.hamburg',
        locale: 'de_DE',
        title: 'Preise für Webdesign, Software, KI und SEO in Hamburg',
        description: 'Websites ab 1.500 € Festpreis, SEO ab 1.000 € im Monat, Google Ads ab 500 € im Monat plus Setup. Direkt vom Entwickler.',
        url: 'https://webseite.hamburg/leistungen',
        type: 'website',
    },
};

// Prices at a glance. Each tile jumps to its section.
const overview = [
    { id: 'webdesign', title: 'Webdesign', price: 'ab 1.500 €', note: 'einmalig, Festpreis' },
    { id: 'ki', title: 'KI-Integration', price: 'ab 990 €', note: 'Website-Anbindung, einmalig' },
    { id: 'software', title: 'Individuelle Software', price: 'Festpreis', note: 'nach kostenloser Ersteinschätzung' },
    { id: 'seo', title: 'SEO', price: 'ab 1.000 € im Monat', note: '3 Monate Mindestlaufzeit' },
    { id: 'ai-seo', title: 'AI SEO', price: 'Sprint ab 1.500 €', note: 'Kurzanalyse kostenlos' },
    { id: 'ads', title: 'Google Ads', price: 'Setup ab 700 €', note: 'Betreuung ab 500 € im Monat' },
    { id: 'chatgpt-ads', title: 'ChatGPT Ads', price: 'Setup ab 1.400 €', note: 'Betreuung ab 1.000 € im Monat' },
    { id: 'audit', title: 'Website-Audit', price: 'kostenlos', note: 'Bericht in 2 bis 3 Werktagen' },
];

const services = [
    {
        id: 'webdesign',
        title: 'Webdesign',
        text: 'Ich entwerfe und programmiere Ihre Website selbst, ohne Baukasten. Sie liefern Inhalte und Feedback, ich kümmere mich um Struktur, Design, Technik und die Grundlage für Google.',
        tiers: [
            { label: 'Website-Start', price: 'ab 1.500 €', desc: 'Eine Seite auf Basis eines bewährten Layouts, mit Ihren Texten und Fotos. In 2 bis 5 Arbeitstagen online.' },
            { label: 'Conversion Landingpage', price: 'ab 2.900 €', desc: 'Eine individuell gestaltete Seite für eine Leistung oder Kampagne, mit Kontaktformular, Tracking und SEO-Grundsetup. 2 bis 3 Wochen.' },
            { label: 'Unternehmenswebsite', price: 'ab 4.500 €', desc: 'Mehrere Seiten mit Leistungen, Referenzen und CMS, damit Sie Inhalte selbst pflegen. Conversion-Tracking inklusive. 4 bis 6 Wochen.' },
        ],
        includes: ['Responsiv auf Smartphone, Tablet und Desktop', 'Ladezeit als Ziel: PageSpeed 90 oder besser', 'Title, Description, Schema und Sitemap', 'SSL, Datenschutz, Cookie-Hinweis', 'Ihre Website, Ihre Domain, Ihre Zugänge'],
        note: 'Den Festpreis erhalten Sie nach dem Erstgespräch schriftlich.',
        proof: { key: 'hejzel', line: 'Beispiel: Website für Steuerberater Marek Hejzel in drei Sprachen.' },
        branches: [
            ['/leistungen/webdesign-handwerker', 'Handwerker'],
            ['/leistungen/webdesign-aerzte', 'Arztpraxen'],
            ['/leistungen/webdesign-anwaelte', 'Anwälte'],
            ['/leistungen/webdesign-steuerberater', 'Steuerberater'],
            ['/leistungen/webdesign-gastronomie', 'Gastronomie'],
            ['/leistungen/webdesign-hotels', 'Hotels'],
            ['/leistungen/webdesign-immobilienmakler', 'Immobilienmakler'],
            ['/leistungen/website-erstellen-lassen', 'Website erstellen lassen'],
        ],
    },
    {
        id: 'ki',
        title: 'KI-Integration und Automatisierung',
        text: 'ChatGPT oder Claude arbeiten mit Ihrer Website und Ihrer Software. Welche Aktionen erlaubt sind und was Sie freigeben, legen wir vorher fest.',
        tiers: [
            { label: 'Bestehende Website anbinden', price: 'ab 990 €', desc: 'Einmalig. Prüfung der Schnittstellen, Rechte und Freigaben, Einweisung in den Chat-Ablauf.' },
            { label: 'Neue Website mit Chat-Verwaltung', price: 'ab 5.000 €', desc: 'Einmalig. Design, Texte und eigenes System mit Vorschau, Freigabe und früheren Fassungen.' },
            { label: 'Mehrere Unternehmenssysteme', price: 'ab 20.000 €', desc: 'Nach Aufwand. CRM, Buchhaltung und interne Abläufe mit eigenem Rechtekonzept.' },
        ],
        includes: ['Kostenloser Sofort-Check für bestehende Websites', 'Vorschau vor der Veröffentlichung', 'Begrenzte Rechte für den Assistenten'],
        note: 'Für die Automatisierung eines einzelnen Arbeitsablaufs erhalten Sie nach der kostenlosen Ersteinschätzung ein Festpreisangebot. Kosten für ChatGPT, Claude und andere Dienste kommen hinzu.',
        heading: 'Einzelne Themen',
        branches: [
            ['/website-per-chat-verwalten', 'Website per ChatGPT'],
            ['/leistungen/prozessautomatisierung', 'Prozessautomatisierung'],
            ['/leistungen/api-integration', 'Schnittstellen'],
            ['/leistungen/mcp-server', 'MCP-Server'],
            ['/leistungen/wordpress-chatgpt', 'WordPress mit ChatGPT'],
            ['/leistungen/ki-fuer-handwerker', 'KI für Handwerker'],
        ],
        more: ['/leistungen/ki-integration', 'Alles zur KI-Integration'],
    },
    {
        id: 'software',
        title: 'Individuelle Software',
        text: 'Web-Apps, Buchungssysteme und interne Werkzeuge für Abläufe, die fertige Programme nicht abdecken.',
        tiers: [
            { label: 'Softwareprojekt', price: 'Festpreis nach Ersteinschätzung', desc: 'Wir beginnen mit einem abgegrenzten ersten Teil, den Ihr Team mit Beispieldaten testet. Danach entscheiden Sie über den Ausbau.' },
        ],
        includes: ['Zugänge und Rollen für Ihr Team', 'Für Handy und Computer', 'Anbindung an vorhandene Programme', 'Hosting und Betreuung auf Wunsch'],
        proof: { key: 'glapp', line: 'GL Sommer: Angebotsentwurf aus dem Diktat, funktionsfähige Demo mit Beispieldaten.' },
        more: ['/leistungen/softwareentwicklung', 'Alles zur Softwareentwicklung'],
    },
    {
        id: 'seo',
        title: 'SEO',
        text: 'Lokale Suchmaschinenoptimierung, damit Ihr Betrieb erscheint, wenn jemand in Hamburg nach Ihrer Leistung sucht: in der Trefferliste und auf Google Maps.',
        tiers: [
            { label: 'SEO-Betreuung', price: 'ab 1.000 € im Monat', desc: 'Mindestlaufzeit 3 Monate, danach monatlich kündbar. Erste Veränderungen nach 4 bis 8 Wochen, die volle Wirkung nach 3 bis 6 Monaten.' },
        ],
        includes: ['Technisches SEO und On-Page-Optimierung', 'Google-Unternehmensprofil und lokale Einträge', 'Neue Seiten und Ratgeber zu echten Suchanfragen', 'Keyword-Tracking und Wettbewerber-Vergleich', 'Monatlicher Report mit Klicks, Rankings und Anfragen'],
        proof: { key: 'blitz', line: 'Blitz Hamburg: organische Google-Klicks von 24 im April auf 374 im September 2026.' },
        more: ['/leistungen/seo', 'Alles zu SEO'],
    },
    {
        id: 'ai-seo',
        title: 'AI SEO',
        text: 'Immer mehr Menschen fragen ChatGPT, Perplexity oder Gemini nach einem Anbieter. AI SEO bereitet Ihre Website so auf, dass diese Systeme Sie als Quelle nennen.',
        tiers: [
            { label: 'KI-Kurzanalyse', price: 'kostenlos', desc: '15 Minuten live: Werden Sie in KI-Antworten genannt, wer wird stattdessen empfohlen, welche drei Hebel zählen.' },
            { label: 'AI Visibility Sprint', price: 'ab 1.500 €', desc: 'Einmalig. Ihre wichtigsten Seiten werden für KI-Antworten aufbereitet, mit Messung vorher und nachher. 10 bis 14 Tage.' },
            { label: 'AI Visibility Betreuung', price: 'ab 600 € im Monat', desc: 'Optional nach dem Sprint, monatlich kündbar. Monitoring der KI-Antworten, neue zitierfähige Inhalte, monatlicher Report.' },
        ],
        includes: ['Analyse der Nennungen in ChatGPT, Perplexity und Gemini', 'Strukturierte Daten (Schema)', 'Crawler-Zugang und Indexierung', 'Inhalte, die Fragen direkt beantworten', 'Google AI Overviews'],
        proof: { key: 'aiseo', line: 'Eigenprojekt: aiseo.hamburg, meine Beratung für Sichtbarkeit in KI-Suchen.' },
        more: ['/leistungen/ai-seo', 'Alles zu AI SEO'],
    },
    {
        id: 'ads',
        title: 'Google Ads',
        text: 'Anzeigen bei Google für Menschen, die gerade nach Ihrer Leistung suchen. Jeder Anruf und jede Anfrage wird gemessen, Sie sehen, was ein Kontakt kostet.',
        tiers: [
            { label: 'Kampagnen-Setup', price: 'ab 700 €', desc: 'Einmalig. Kontoaufbau, Keyword-Recherche, Anzeigentexte und Conversion-Tracking. Danach können Sie auch selbst weitermachen.' },
            { label: 'Laufende Betreuung', price: 'ab 500 € im Monat', desc: 'Monatlich kündbar. Wöchentliche Optimierung, Anzeigen- und Landingpage-Tests, monatlicher Report.' },
        ],
        includes: ['Search-Kampagnen für kaufbereite Suchen', 'Local Services Ads für lokale Dienstleister', 'Conversion-Tracking für Anrufe und Formulare', 'Report mit Kosten pro Anfrage', 'Das Konto gehört Ihnen'],
        note: 'Dazu kommt Ihr Werbebudget, empfohlen sind mindestens 500 € im Monat. Es läuft über Ihr eigenes Google-Konto, ich verdiene daran nichts.',
        proof: { key: 'glsommer', line: 'GL Sommer: Kosten je Kontaktaktion von 27,15 € auf 11,06 € gesenkt (Januar bis März gegen April bis September 2026).' },
        more: ['/leistungen/google-ads', 'Alles zu Google Ads'],
    },
    {
        id: 'chatgpt-ads',
        title: 'ChatGPT Ads',
        text: 'Seit dem 24. August 2026 laufen Anzeigen in ChatGPT auch in Deutschland, seit dem 31. August ist der OpenAI Ads Manager im Self-Service buchbar. Gesteuert wird über Kontext-Hinweise statt Keywords.',
        tiers: [
            { label: 'Kampagnen-Setup', price: 'ab 1.400 €', desc: 'Einmalig. Konto, Kampagne, Anzeigen mit Bild-Assets, Pixel und Conversions API.' },
            { label: 'Laufende Betreuung', price: 'ab 1.000 € im Monat', desc: 'Monatlich kündbar. Gebote, Hinweise, Kreative, Landingpage-Tests, monatlicher Report.' },
        ],
        includes: ['Ads-Manager-Konto auf Ihren Namen', 'Kontext-Hinweise und Geo-Targeting', 'Anzeigentexte und Bilder in Varianten', 'Tracking über OpenAI-Pixel und Conversions API', 'Nach vier Wochen eine Bilanz: ausbauen, umbauen oder stoppen'],
        note: 'Testbudget mindestens 500 € im Monat über zwei bis drei Monate, über Ihr eigenes OpenAI-Konto. Belastbare Branchenwerte für Klickpreise gibt es noch nicht.',
        more: ['/leistungen/chatgpt-ads', 'Alles zu ChatGPT Ads'],
    },
    {
        id: 'audit',
        title: 'Website-Audit',
        text: 'Ich prüfe Ihre Website und schicke Ihnen innerhalb von 2 bis 3 Werktagen einen Bericht mit priorisierten Empfehlungen. Sie können sie auch ohne mich umsetzen.',
        tiers: [
            { label: 'Website-Audit', price: 'kostenlos', desc: 'Bericht plus 30 Minuten Gespräch auf Wunsch. Unverbindlich.' },
        ],
        includes: ['Ladezeit, Core Web Vitals, Mobilansicht', 'Rankings, technische Fehler, fehlende Seiten', 'Weg vom Besuch zur Anfrage', 'Vergleich mit zwei bis drei Wettbewerbern', 'Empfehlungen nach Priorität'],
        more: ['/leistungen/website-audit', 'Alles zum Audit'],
    },
];

const faqItems = [
    { q: 'Muss ich mich langfristig binden?', a: 'Nur bei SEO, für 3 Monate. So lange brauchen die Maßnahmen, um zu wirken, danach ist SEO monatlich kündbar. Google Ads, ChatGPT Ads und die AI-Betreuung sind von Anfang an monatlich kündbar, Websites zahlen Sie einmalig.' },
    { q: 'Wie lange dauert die Erstellung einer Website?', a: 'Der Website-Start ist in 2 bis 5 Arbeitstagen online, eine Landingpage in 2 bis 3 Wochen, eine mehrseitige Website in 4 bis 6 Wochen. Das hängt vom Umfang und Ihrem Feedback-Tempo ab.' },
    { q: 'Brauche ich SEO und Google Ads gleichzeitig?', a: 'Nicht unbedingt. Anzeigen sind schnell sichtbar, SEO baut über Monate Besucher ohne Klickkosten auf. Was zuerst kommt, hängt von Budget und Wettbewerb ab, das klären wir im Erstgespräch.' },
    { q: 'Was ist der Unterschied zwischen SEO und AI SEO?', a: 'SEO zielt auf die Trefferliste bei Google. AI SEO zielt darauf, dass ChatGPT, Perplexity und Google AI Overviews Ihr Unternehmen als Quelle nennen. AI SEO baut auf einer sauberen SEO-Grundlage auf.' },
    { q: 'Arbeiten Sie allein oder mit einem Team?', a: 'Sie arbeiten direkt mit mir. Analyse, Website, SEO und Anzeigen mache ich selbst. Braucht ein Projekt Design, Text oder Fotografie, hole ich geprüfte Spezialisten dazu. Ansprechpartner bleibe ich.' },
];

const articles = [
    { href: '/wissen/webdesign-kosten', title: 'Webdesign Kosten 2026: Was eine professionelle Website wirklich kostet' },
    { href: '/wissen/lokales-seo-hamburg-guide', title: 'Lokales SEO in Hamburg: Der komplette Leitfaden für 2026' },
    { href: '/wissen/google-ads-fehler-lokale-unternehmen', title: 'Die 7 teuersten Google Ads Fehler lokaler Unternehmen' },
    { href: '/wissen/ai-seo-was-unternehmen-jetzt-wissen-muessen', title: 'AI SEO: Was Unternehmen jetzt wissen müssen' },
];

function Proof({ proof }) {
    const p = projects[proof.key];
    const ext = p.href.startsWith('http');
    const L = ext ? 'a' : Link;
    const lp = ext ? { target: '_blank', rel: 'noopener noreferrer' } : {};
    return (
        <figure className="lp-proof">
            <L href={p.href} {...lp} className="hp-slide-media" tabIndex={-1} aria-hidden="true">
                {p.clip
                    ? <Clip src={`${p.clip}.mp4`} poster={`${p.clip}.webp`} w={1280} h={720} label={`${p.client}: ${p.what}`} />
                    : <Image src={p.image} alt="" width={1280} height={720} sizes="(max-width: 900px) 92vw, 560px" />}
            </L>
            <figcaption>
                {proof.line}{' '}
                <L href={p.href} {...lp} className="hp-more" data-umami-event="leistungen-proof" data-umami-event-client={p.client}>{p.cta} <ArrowIcon size={16} /></L>
            </figcaption>
        </figure>
    );
}

function Service({ s }) {
    const wide = s.tiers.length === 3; // three cards need the full width
    const tiers = (
                        <div className={`lp-tiers lp-tiers-${s.tiers.length}`}>
                            {s.tiers.map((t) => (
                                <div key={t.label} className="lp-tier">
                                    <h3>{t.label}</h3>
                                    <p className="lp-price">{t.price}</p>
                                    <p>{t.desc}</p>
                                </div>
                            ))}
                        </div>
    );
    const details = (
        <>
                        <ul className="cc-ticks lp-ticks">
                            {s.includes.map((i) => <li key={i}><CheckIcon /> {i}</li>)}
                        </ul>
                        {s.note && <p className="cc-fine lp-note">{s.note}</p>}
                        {s.more && (
                            <p className="lp-more"><Link href={s.more[0]} className="cc-link" data-umami-event="leistungen-more" data-umami-event-service={s.title}>{s.more[1]} <ArrowIcon size={16} /></Link></p>
                        )}
        </>
    );
    return (
        <section id={s.id} className="cc-sec lp-service">
            <div className="container">
                <div className={`lp-grid${s.proof ? '' : ' is-solo'}`}>
                    <div>
                        <div className="cc-head">
                            <h2>{s.title}</h2>
                            <p>{s.text}</p>
                        </div>
                        {!wide && tiers}
                        {!wide && details}
                    </div>
                    {s.proof && <Proof proof={s.proof} />}
                </div>
                {wide && <div className="lp-wide">{tiers}{details}</div>}
                {s.branches && (
                    <div className="lp-branches">
                        <h3>{s.heading || 'Webdesign für Ihre Branche'}</h3>
                        <div className="lp-chips">
                            {s.branches.map(([href, label]) => <Link key={href} href={href} className="lp-chip">{label}</Link>)}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}

export default function ServicesPage() {
    const breadcrumbJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://webseite.hamburg/' },
            { '@type': 'ListItem', position: 2, name: 'Leistungen', item: 'https://webseite.hamburg/leistungen' },
        ],
    };

    return (
        <main className={`cc cp vx hp lp ${sans.variable}`}>
            <AutoLinks path="/leistungen">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

                <section className="rf-hero lp-hero">
                    <div className="container">
                        <h1>Leistungen und Preise für Webdesign, Software, KI und Marketing</h1>
                        <p className="cc-lead">Websites und Software zum Festpreis, Betreuung für Google und Anzeigen im Monat. Sie buchen einzelne Leistungen oder mehrere zusammen und sprechen immer mit mir.</p>
                        <div className="cc-hero-cta">
                            <Link href="/kontakt" className="vx-btn vx-btn-dark" data-umami-event="cta-click" data-umami-event-location="services-hero">Projekt anfragen <ArrowIcon /></Link>
                            <a href="tel:+4917632194754" className="lp-tel" data-umami-event="phone-call" data-umami-event-location="services-hero">0176 321 94 754</a>
                        </div>
                        <nav className="hp-services lp-overview" aria-label="Preise auf einen Blick">
                            {overview.map((o) => (
                                <a key={o.id} href={o.href || `#${o.id}`} className="hp-service" data-umami-event="leistungen-overview" data-umami-event-service={o.title}>
                                    <h3>{o.title}</h3>
                                    <span className="lp-ov-price">{o.price}</span>
                                    <p>{o.note}</p>
                                </a>
                            ))}
                        </nav>
                    </div>
                </section>

                {services.map((s) => <Service key={s.id} s={s} />)}

                <section className="cc-sec">
                    <div className="container">
                        <div className="cc-head">
                            <h2>Fragen und Antworten</h2>
                        </div>
                        <FaqPanel items={faqItems} />
                    </div>
                </section>

                <section className="cc-sec">
                    <div className="container">
                        <div className="cc-head">
                            <h2>Ratgeber</h2>
                            <p>Kosten, lokale Suche, Anzeigen und KI-Suche im Detail. <Link href="/wissen" className="cc-link">Alle Artikel</Link></p>
                        </div>
                        <ul className="lp-articles">
                            {articles.map((a) => (
                                <li key={a.href}><Link href={a.href}>{a.title} <ArrowIcon size={16} /></Link></li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className="vx-cta-section hp-cta">
                    <div className="container">
                        <div id="cta" className="vx-cta shader-host">
                            <ShaderBackdrop scene="cta" />
                            <h2>Kostenloses Erstgespräch</h2>
                            <p>Sie beschreiben Ihr Projekt, ich antworte innerhalb von 24 Stunden mit einer ersten Einschätzung. Den Festpreis erhalten Sie nach dem Gespräch schriftlich.</p>
                            <div className="vx-actions">
                                <Link href="/kontakt" className="vx-btn vx-btn-light" data-umami-event="cta-click" data-umami-event-location="services-cta">Projekt anfragen</Link>
                                <a href="https://wa.me/4917632194754" target="_blank" rel="noopener noreferrer" className="vx-btn vx-btn-ghost" data-umami-event="whatsapp-click" data-umami-event-location="services-cta">WhatsApp</a>
                            </div>
                        </div>
                    </div>
                </section>
            </AutoLinks>
        </main>
    );
}
