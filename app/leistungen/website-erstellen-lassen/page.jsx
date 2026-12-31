import '../../../src/styles/chatcms.css';
import '../../../src/styles/software.css';
import '../../../src/styles/hero-live.css';
import '../../../src/styles/festpreis.css';
import Link from 'next/link';
import { Geist } from 'next/font/google';
import AutoLinks from '../../../src/components/AutoLinks';
import Breadcrumbs from '../../../src/components/Breadcrumbs';
import ScopePicker from '../../../src/components/ScopePicker';
import ServiceMeta from '../../../src/components/ServiceMeta';
import FaqPanel from '../../../src/components/chatcms/FaqPanel';
import ShaderBackdrop from '../../../src/components/shaders/ShaderBackdrop';
import { Clip } from '../../../src/components/chatcms/HomeWork';
import { CheckIcon } from '../../../src/components/chatcms/Icons';
import { BUSINESS } from '../../../src/lib/schema';

const sans = Geist({ subsets: ['latin'], variable: '--cp-sans', display: 'swap' });

export const metadata = {
    title: 'Website erstellen lassen Hamburg: Festpreis ab 1.500 €',
    description: 'Website oder Homepage erstellen lassen in Hamburg: Festpreis ab 1.500 €, individuell programmiert, Lighthouse 90 bis 100. Online in 2 Arbeitstagen bis 6 Wochen.',
    alternates: {
        canonical: 'https://webseite.hamburg/leistungen/website-erstellen-lassen',
    },
    openGraph: {
        siteName: 'webseite.hamburg',
        locale: 'de_DE',
        title: 'Website erstellen lassen Hamburg: Festpreis ab 1.500 €',
        description: 'Website erstellen lassen in Hamburg: Festpreis ab 1.500 €, individuell programmiert, Lighthouse 90 bis 100. Umfang und Preis stehen vor dem Start schriftlich fest.',
        url: 'https://webseite.hamburg/leistungen/website-erstellen-lassen',
        type: 'website',
    },
};

const plans = [
    { key: 'start', name: 'Website-Start', price: '1.500 €', time: 'Online in 2 bis 5 Arbeitstagen', text: 'Eine Seite auf Basis eines bewährten Layouts, mit Ihren Texten und Fotos.', items: ['Eine Seite für alle Geräte', 'Ihre Texte und Fotos übernommen', 'Kontaktformular, SSL und Datenschutz', 'SEO-Grundoptimierung'] },
    { key: 'landingpage', name: 'Conversion Landingpage', price: '2.900 €', time: 'Fertig in 2 bis 3 Wochen', text: 'Eine eigens gestaltete Seite für eine Leistung oder eine Kampagne.', items: ['Eigenes Design', 'Aufbau und Struktur der Seite', 'Kontaktformular und Tracking', 'SSL und Datenschutz', 'SEO-Grundoptimierung'] },
    { key: 'unternehmen', main: true, name: 'Unternehmenswebsite', price: '4.500 €', time: 'Fertig in 4 bis 6 Wochen', text: 'Mehrere Seiten für Leistungen, Referenzen und Kontakt. Inhalte pflegen Sie selbst.', items: ['Ab 5 Seiten, eigenes Design und Konzept', 'CMS mit Einweisung', 'Blog oder News auf Wunsch', 'Erweiterte SEO-Optimierung', 'Conversion-Tracking und Statistik (GA4)'] },
];

const systems = [
    ['Baukasten (Wix, Squarespace)', 'mittel', 'durch Vorlagen begrenzt', 'Hobby, schneller Start'],
    ['WordPress-Theme', 'mittel, hängt von der Pflege ab', 'hängt vom Theme ab', 'Standard-Websites'],
    ['Individuell programmiert', 'sehr hoch, Lighthouse 90 bis 100', 'frei', 'Unternehmen mit eigenen Anforderungen'],
];

const related = [
    ['/leistungen/webdesign', 'Webdesign'], ['/leistungen/e-commerce-entwicklung', 'Onlineshop'], ['/leistungen/seo', 'SEO'],
    ['/leistungen/google-ads', 'Google Ads'], ['/website-per-chat-verwalten', 'Website per ChatGPT verwalten'], ['/leistungen/website-audit', 'Website-Audit'],
];

const PlusIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>;

const scopeRows = [
    ['Texte, Bilder und Layout anpassen', 'Kleine Anpassungen bis zur Abnahme', 'Neuer Entwurf, nachdem Sie das Design freigegeben haben'],
    ['Seiten', 'Alle Seiten, die im Angebot stehen', 'Weitere Seiten oder Seitentypen'],
    ['Funktionen', 'Kontaktformular und Besucherstatistik, ab der Unternehmenswebsite auch ein CMS', 'Shop, Buchungssystem oder Kundenbereich'],
    ['Sprachen', 'Deutsch', 'Jede weitere Sprache'],
    ['Google', 'SEO-Grundoptimierung', 'SEO-Betreuung ab 1.000 € im Monat, Google Ads ab 500 € im Monat plus Setup ab 700 € und Werbebudget'],
    ['Recht', 'Datenschutz in der Technik, etwa Cookie-Banner und verschlüsseltes Formular', 'Rechtsberatung und die rechtliche Freigabe Ihrer Texte'],
    ['Betrieb', 'Veröffentlichung und Einweisung', 'Domain und Hosting, Sie zahlen direkt beim Anbieter'],
];

const projects = [
    {
        client: 'Steuerberater Marek Hejzel',
        clip: '/referenzen/home/clips/hejzel',
        alt: 'Startseite von stb-hejzel.de, der Website einer Steuerkanzlei in Hamburg',
        scope: 'Kanzlei-Website auf Deutsch, Polnisch und Englisch. Neun Seiten für einzelne Mandantengruppen, ein Formular für neue Anfragen und ein Bereich mit Downloads.',
        driver: 'Drei Sprachen und die Seiten für Mandantengruppen',
        href: 'https://stb-hejzel.de/', cta: 'Website ansehen',
    },
    {
        client: 'Blitz Hamburg',
        image: '/referenzen/home/blitz.webp',
        alt: 'Startseite von blitz-hamburg.de, einem Betrieb für Entrümpelung in Hamburg',
        scope: 'Website für Entrümpelung und Sanierung mit Leistungsseiten, Einsatzgebieten und einer Galerie mit Vorher-Nachher-Fotos.',
        driver: 'Kostenschätzer mit Foto-Upload und die Ratgeber-Seiten',
        href: '/referenzen/blitz-hamburg', cta: 'Case Study lesen',
    },
    {
        client: 'Solovei Beauty Co.',
        image: '/referenzen/home/solovei.webp',
        alt: 'Startseite von Solovei Beauty Co., einem Beauty-Coworking in Hamburg',
        scope: 'Website für ein Beauty-Coworking auf Deutsch, Englisch und Russisch. Räume, Preise und Texte pflegt die Inhaberin selbst.',
        driver: 'Raumbuchung, drei Sprachen und ein eigenes CMS',
        href: '/referenzen/solovei-beauty', cta: 'Case Study lesen',
    },
];

const faqItems = [
    { q: 'Was kostet es, eine Website erstellen zu lassen?', a: 'Der Einstieg ist der Website-Start ab 1.500 €: eine Seite auf Basis eines bewährten Layouts, mit Ihren Texten und Fotos. Eine individuell gestaltete Conversion Landingpage startet ab 2.900 €, eine mehrseitige Unternehmenswebsite ab 4.500 €. Der finale Preis hängt vom Umfang ab, aber Sie erhalten vor Projektstart ein verbindliches Festpreis-Angebot. Für eine Unternehmenswebsite mit mehreren Seiten sollten Sie mit rund 5.000 € rechnen.' },
    { q: 'Kann der Festpreis während des Projekts steigen?', a: 'Nur wenn Sie den Umfang erweitern und dem Zusatzpreis vorher zustimmen. Für den Umfang im Angebot bleibt der Preis gleich, auch wenn ich länger brauche als geplant. Kleine Anpassungen an Texten, Bildern und Layout sind bis zur Abnahme enthalten.' },
    { q: 'Wie lange dauert die Erstellung?', a: 'Der Website-Start ist in 2 bis 5 Arbeitstagen online. Eine individuell gestaltete Landingpage ist in 2 bis 3 Wochen fertig, eine mehrseitige Website in 4 bis 6 Wochen. Der genaue Zeitrahmen hängt vom Umfang und Ihrem Feedback-Tempo ab. Den konkreten Zeitplan besprechen wir im Erstgespräch.' },
    { q: 'Ist die Website SEO-optimiert?', a: 'Ja. Jede Website enthält eine SEO-Grundoptimierung: saubere URL-Struktur, Meta-Tags, strukturierte Daten (Schema.org), semantisches HTML, Bildoptimierung und Mobile-First-Entwicklung. Für laufende SEO-Betreuung gibt es separate Pakete.' },
    { q: 'Kann ich die Website selbst bearbeiten?', a: 'Ja, wenn Sie das wünschen. Ich richte ein CMS ein und schule Sie in der Bedienung. Sie können Texte, Bilder und Seiten eigenständig anpassen, ohne technische Kenntnisse.' },
    { q: 'Was ist der Unterschied zwischen Homepage und Website?', a: 'Im Alltag meinen beide dasselbe, den Internetauftritt eines Unternehmens. Genau genommen ist die Homepage nur die Startseite, die Website das Ganze mit allen Unterseiten. Für Ihr Angebot zählt nur, wie viele Seiten Sie brauchen: eine Seite ab 1.500 €, eine mehrseitige Website ab 4.500 €.' },
    { q: 'Ist WordPress noch zeitgemäß?', a: 'Für viele Websites ja, WordPress läuft auf rund 40 Prozent aller Websites. Der Preis sind Updates, Plugins und Sicherheitspflege. Ich programmiere standardmäßig individuell und setze ein CMS ein, wenn Sie viele Inhalte selbst pflegen wollen. Die Abwägung steht im Artikel WordPress-Alternativen.' },
    { q: 'Kann ChatGPT mir eine Website erstellen?', a: 'Einen Entwurf ja, eine fertige Unternehmenswebsite nicht. KI-Baukästen erzeugen in Minuten eine Seite, aber Impressum, Datenschutz, Ladezeit, Google-Sichtbarkeit und ein durchdachter Weg zur Anfrage bleiben Ihre Aufgabe. Für einen ersten Auftritt kann das reichen. Wenn die Website Anfragen bringen soll, lohnt sich der Blick eines Entwicklers.' },
];

export default function WebsiteErstellenLassenPage() {
    const serviceJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Website erstellen lassen Hamburg',
        provider: BUSINESS,
        areaServed: { '@type': 'City', name: 'Hamburg' },
        url: 'https://webseite.hamburg/leistungen/website-erstellen-lassen',
        description: 'Professionelle Website erstellen lassen in Hamburg. Individuell programmiert, Lighthouse 90 bis 100, Festpreis ab 1.500 €.',
        offers: [
            { '@type': 'Offer', name: 'Website-Start', price: '1500', priceCurrency: 'EUR' },
            { '@type': 'Offer', name: 'Conversion Landingpage', price: '2900', priceCurrency: 'EUR' },
            { '@type': 'Offer', name: 'Unternehmenswebsite', price: '4500', priceCurrency: 'EUR' },
        ],
    };

    const breadcrumbJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://webseite.hamburg/' },
            { '@type': 'ListItem', position: 2, name: 'Leistungen', item: 'https://webseite.hamburg/leistungen' },
            { '@type': 'ListItem', position: 3, name: 'Website erstellen lassen', item: 'https://webseite.hamburg/leistungen/website-erstellen-lassen' },
        ],
    };

    return (
        <main className={`cc cp vx hp fx ${sans.variable}`}>
            <AutoLinks path="/leistungen/website-erstellen-lassen">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

                <section className="fx-hero cc-grain no-autolink">
                    <div className="container">
                        <Breadcrumbs items={[
                            { label: 'Home', href: '/' },
                            { label: 'Leistungen', href: '/leistungen' },
                            { label: 'Website erstellen lassen' },
                        ]} />
                        <div className="fx-hero-grid">
                            <div>
                                <h1>Website erstellen lassen in Hamburg zum Festpreis</h1>
                                <p className="cc-lead">Nach dem Erstgespräch bekommen Sie ein schriftliches Angebot mit Umfang, Preis und Termin. Wählen Sie aus, was Sie brauchen, und Sie sehen den Einstiegspreis.</p>
                            </div>
                            <ScopePicker />
                        </div>
                    </div>
                </section>

                <section id="kosten" className="cc-sec">
                    <div className="container">
                        <div className="cc-head">
                            <h2>Was kostet es, eine Website erstellen zu lassen?</h2>
                            <p>Ab 1.500 € für eine Seite, ab 4.500 € für eine Website mit mehreren Seiten. Jeweils als Festpreis und individuell programmiert.</p>
                        </div>
                        <div className="fx-plans no-autolink">
                            {plans.map((p) => (
                                <div key={p.key} className={`fx-plan${p.main ? ' is-main' : ''}`}>
                                    <h3>{p.name}</h3>
                                    <p className="fx-price"><small>ab</small>{p.price}</p>
                                    <p className="fx-time">{p.time}</p>
                                    <p>{p.text}</p>
                                    <ul>{p.items.map((x) => <li key={x}><CheckIcon size={18} />{x}</li>)}</ul>
                                    <Link href={`/kontakt?thema=website-neu&umfang=${p.key}`} className={`vx-btn ${p.main ? 'vx-btn-dark' : 'fx-btn-line'}`} data-umami-event="festpreis-plan" data-umami-event-plan={p.key}>Angebot anfragen</Link>
                                </div>
                            ))}
                        </div>
                        <p className="fx-under">Für eine Unternehmenswebsite mit mehreren Seiten sollten Sie mit <strong>rund 5.000 €</strong> rechnen. Teurer wird es vor allem durch weitere Sprachen, viele einzelne Seiten und eigene Funktionen wie eine Buchung.</p>
                    </div>
                </section>

                <section id="projekte" className="cc-sec fx-warm">
                    <div className="container">
                        <div className="cc-head">
                            <h2>Drei Projekte und ihr Umfang</h2>
                            <p>Der Preis hängt vom Umfang ab. An diesen Websites sehen Sie, was ein Projekt größer macht.</p>
                        </div>
                        <div className="fx-work no-autolink">
                            {projects.map((p) => {
                                const ext = p.href.startsWith('http');
                                const L = ext ? 'a' : Link;
                                const lp = { href: p.href, 'data-umami-event': 'festpreis-project', 'data-umami-event-client': p.client, ...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {}) };
                                return (
                                    <article key={p.client} className="fx-row">
                                        <L {...lp} className="fx-shot" tabIndex={-1} aria-hidden="true">
                                            {p.clip
                                                ? <Clip src={`${p.clip}.mp4`} poster={`${p.clip}.webp`} w={1280} h={720} label={p.alt} />
                                                : <img src={p.image} alt="" width="1280" height="720" loading="lazy" decoding="async" />}
                                        </L>
                                        <div>
                                            <h3>{p.client}</h3>
                                            <p>{p.scope}</p>
                                            <p><strong>Mehr Aufwand durch:</strong> {p.driver}</p>
                                            <L {...lp} className="cc-link">{p.cta}</L>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>

                <section id="festpreis" className="cc-sec">
                    <div className="container">
                        <div className="cc-head">
                            <h2>Was im Festpreis enthalten ist und was extra kostet</h2>
                            <p>Der Festpreis gilt für den Umfang, der im Angebot steht. Was darüber hinausgeht, bekommt einen eigenen Preis, bevor ich damit anfange.</p>
                        </div>
                        <table className="fx-table">
                            <thead><tr><th scope="col">Bereich</th><th scope="col">Im Festpreis</th><th scope="col">Extra</th></tr></thead>
                            <tbody>
                                {scopeRows.map(([area, inside, extra]) => (
                                    <tr key={area}>
                                        <th scope="row">{area}</th>
                                        <td data-label="Im Festpreis"><span className="fx-cell"><CheckIcon size={18} /><span>{inside}</span></span></td>
                                        <td data-label="Extra"><span className="fx-cell"><PlusIcon /><span>{extra}</span></span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section id="aenderungen" className="cc-sec fx-warm">
                    <div className="container">
                        <div className="cc-head">
                            <h2>Änderungswünsche, Abnahme und Fehler</h2>
                        </div>
                        <div className="fx-cols">
                            <div><h3>Kleine Änderungen</h3><p>Ein anderes Foto, ein neuer Absatz, eine andere Reihenfolge: Das gehört bis zur Abnahme zum Festpreis. Wie viele Korrekturrunden es gibt, steht im Angebot.</p></div>
                            <div><h3>Neue Wünsche</h3><p>Kommt eine Seite, eine Sprache oder eine Funktion dazu, nenne ich Ihnen vorher Preis und Zeitbedarf. Ohne Ihre Zustimmung entstehen keine Zusatzkosten.</p></div>
                            <div><h3>Fehler nach dem Start</h3><p>Fehler an der Website behebe ich in den ersten 30 Tagen nach dem Start kostenlos. Ihre gesetzlichen Rechte bleiben davon unberührt.</p></div>
                            <div><h3>Eigentum</h3><p>Website, Texte und alle Zugänge gehören Ihnen. Domain und Hosting laufen auf Ihren Namen.</p></div>
                        </div>
                    </div>
                </section>

                <section id="ablauf" className="cc-sec">
                    <div className="container fx-side">
                        <div>
                            <h2>Von der Anfrage zur fertigen Website</h2>
                            <p>Den Festpreis kennen Sie nach dem Erstgespräch.</p>
                        </div>
                        <ul className="fx-list">
                            <li><strong>Erstgespräch und Angebot</strong>Wir besprechen Ziele, Zielgruppe und Wettbewerb. Danach erhalten Sie das schriftliche Angebot mit Festpreis. Kostenlos und unverbindlich.</li>
                            <li><strong>Konzept und Struktur</strong>Ich plane die Seiten und den Weg zur Anfrage. Sie sehen den Aufbau als Skizze, bevor das Design beginnt.</li>
                            <li><strong>Design und Entwicklung</strong>Sie geben das Design frei, danach programmiere ich die Website. Zwischenstände sehen Sie laufend und geben Rückmeldung.</li>
                            <li><strong>Test und Start</strong>Ich teste auf Handy, Tablet und Computer, richte die Statistik ein und veröffentliche die Website. Zur Übergabe gehört eine Einweisung.</li>
                        </ul>
                    </div>
                </section>

                <section id="baukasten-wordpress-individuell" className="cc-sec">
                    <div className="container">
                        <div className="cc-head">
                            <h2>Baukasten, WordPress oder individuell programmiert?</h2>
                            <p>Die drei Wege unterscheiden sich bei Ladezeit, Gestaltung und laufenden Kosten.</p>
                        </div>
                        <table className="fx-table is-four">
                            <thead><tr><th scope="col">Weg</th><th scope="col">Ladezeit</th><th scope="col">Gestaltung</th><th scope="col">Geeignet für</th></tr></thead>
                            <tbody>
                                {systems.map(([name, speed, design, fit], i) => (
                                    <tr key={name} className={i === 2 ? 'is-mine' : undefined}><th scope="row">{name}</th><td data-label="Ladezeit">{speed}</td><td data-label="Gestaltung">{design}</td><td data-label="Geeignet für">{fit}</td></tr>
                                ))}
                            </tbody>
                        </table>
                        <div className="fx-cols">
                            <div><h3>Ladezeit</h3><p>Lighthouse 90 bis 100 und grüne Core Web Vitals (LCP unter 2,5 s, INP unter 200 ms, CLS unter 0,1) lassen sich nach dem Start mit PageSpeed Insights nachmessen.</p></div>
                            <div><h3>Weg zur Anfrage</h3><p>Besucher finden Leistung, Preis und Kontakt ohne Umwege. Telefonnummer und Formular sind auf jeder Seite erreichbar.</p></div>
                            <div><h3>Eigener Code</h3><p>Ich programmiere die Website selbst, ohne Baukasten und ohne gekauftes Theme. Sie können damit zu jedem Anbieter umziehen.</p></div>
                            <div><h3>Google</h3><p>Saubere Adressen, Seitentitel und strukturierte Daten gehören dazu. Google kann die Seiten ab dem Start lesen und einordnen.</p></div>
                        </div>
                    </div>
                </section>

                <section id="anbieterauswahl" className="cc-sec fx-warm">
                    <div className="container">
                        <div className="fx-side">
                            <div>
                                <h2>Angebote vergleichen</h2>
                                <p>Auf diese Punkte sollten Sie bei jedem Anbieter achten. Alle Kostenfaktoren stehen im Artikel <Link href="/wissen/webdesign-kosten">Webdesign Kosten 2026</Link>.</p>
                            </div>
                            <ul className="fx-list">
                                <li><strong>Festpreis mit klarem Umfang</strong>Im Angebot sollten Seitenzahl, Funktionen, Korrekturen und Folgekosten stehen. Ein Preis ohne diese Angaben lässt sich nicht vergleichen.</li>
                                <li><strong>Referenzen mit Zahlen</strong>Fragen Sie nach Ladezeiten, Rankings und Anfragen. Ein Beispiel ist die <Link href="/referenzen/blitz-hamburg">Case Study Blitz Hamburg</Link>.</li>
                                <li><strong>Eigentum</strong>Domain, Zugang zum Hosting und Quellcode sollten Ihnen gehören. Sonst wird ein Wechsel später teuer.</li>
                                <li><strong>Ladezeit der Anbieter-Website</strong>Geben Sie deren Adresse in <a href="https://pagespeed.web.dev/" target="_blank" rel="noopener noreferrer">Google PageSpeed Insights</a> ein.</li>
                                <li><strong>Zeitplan</strong>Ein gutes Angebot nennt Zwischenschritte und einen Termin für den Start.</li>
                            </ul>
                        </div>
                        <div className="fx-side" id="checkliste">
                            <div>
                                <h2>Das Erstgespräch vorbereiten</h2>
                                <p>Mit diesen Angaben bekommen Sie schneller ein genaues Angebot.</p>
                            </div>
                            <ul className="fx-list">
                                <li><strong>Ziel</strong>Was soll die Website erreichen: Anfragen, Verkäufe, Bewerbungen?</li>
                                <li><strong>Zielgruppe</strong>Wer soll die Website finden, und was soll diese Person dort tun?</li>
                                <li><strong>Beispiele</strong>Zwei bis drei Websites, die Ihnen gefallen, und zwei, die Ihnen nicht gefallen.</li>
                                <li><strong>Inhalte</strong>Welche Texte, Fotos und Logos gibt es schon?</li>
                                <li><strong>Budget und Termin</strong>Ein grober Rahmen und ein fester Tag, falls es einen gibt, etwa eine Messe oder eine Eröffnung.</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section id="fragen" className="cc-sec">
                    <div className="container">
                        <div className="cc-head"><h2>Fragen und Antworten</h2></div>
                        <FaqPanel items={faqItems} />
                    </div>
                </section>

                <section className="cc-sec fx-end">
                    <div className="container">
                        <h2>Weitere Leistungen</h2>
                        <div className="fx-more">{related.map(([href, label]) => <Link key={href} href={href} className="fx-chip">{label}</Link>)}</div>
                        <p className="fx-src">Schwellenwerte für LCP, INP und CLS: <a href="https://web.dev/articles/vitals" rel="nofollow noopener" target="_blank">Google, Core Web Vitals</a></p>
                        <ServiceMeta />
                    </div>
                </section>

                <section className="vx-cta-section hp-cta">
                    <div className="container">
                        <div id="cta" className="vx-cta shader-host">
                            <ShaderBackdrop scene="cta" />
                            <h2>Kostenloses Erstgespräch</h2>
                            <p>Wir klären den Umfang. Danach erhalten Sie ein schriftliches Angebot mit Festpreis und Termin.</p>
                            <div className="vx-actions">
                                <Link href="/kontakt?thema=website-neu" className="vx-btn vx-btn-light" data-umami-event="cta-click" data-umami-event-location="festpreis-cta">Projekt anfragen</Link>
                                <a href="https://wa.me/4917632194754" target="_blank" rel="noopener noreferrer" className="vx-btn vx-btn-ghost" data-umami-event="whatsapp-click" data-umami-event-location="festpreis-cta">WhatsApp</a>
                            </div>
                        </div>
                    </div>
                </section>
            </AutoLinks>
        </main>
    );
}
