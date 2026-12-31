import Link from 'next/link';
import { Geist } from 'next/font/google';
import '../../../src/styles/sub-new.css';
import '../../../src/styles/bands-a.css';
import AutoLinks from '../../../src/components/AutoLinks';
import Breadcrumbs from '../../../src/components/Breadcrumbs';
import HeroFacts from '../../../src/components/HeroFacts';
import JumpNav from '../../../src/components/JumpNav';
import FaqSection from '../../../src/components/FaqSection';
import RelatedServices from '../../../src/components/RelatedServices';
import ServiceCta from '../../../src/components/ServiceCta';
import ServiceMeta from '../../../src/components/ServiceMeta';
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
        image: '/referenzen/home/clips/hejzel.webp',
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
    { q: 'Baukasten, WordPress oder individuell programmiert: was ist besser?', a: 'Baukästen wie Wix oder Squarespace sind günstig im Start, aber durch Templates begrenzt und oft langsam. WordPress-Themes sind flexibler, brauchen aber Pflege und Plugins. Individuell programmierter Code liefert die beste Performance (Lighthouse 90 bis 100), volle Gestaltungsfreiheit und keine Plattform-Abhängigkeit, also die richtige Wahl für Unternehmen mit Anspruch. Genau das baue ich.' },
    { q: 'Nutzen Sie WordPress oder Baukastensysteme?', a: 'Standardmäßig nein, jede Website wird individuell programmiert. Das garantiert maximale Performance, volle Flexibilität und Unabhängigkeit von Plattform-Einschränkungen. Wenn Sie Inhalte selbst pflegen wollen, binde ich ein CMS ein.' },
    { q: 'Ist die Website SEO-optimiert?', a: 'Ja. Jede Website enthält eine SEO-Grundoptimierung: saubere URL-Struktur, Meta-Tags, strukturierte Daten (Schema.org), semantisches HTML, Bildoptimierung und Mobile-First-Entwicklung. Für laufende SEO-Betreuung gibt es separate Pakete.' },
    { q: 'Kann ich die Website selbst bearbeiten?', a: 'Ja, wenn Sie das wünschen. Ich richte ein CMS ein und schule Sie in der Bedienung. Sie können Texte, Bilder und Seiten eigenständig anpassen, ohne technische Kenntnisse.' },
    { q: 'Was ist im Preis enthalten?', a: 'Konzeption, Design (beim Website-Start ein bewährtes Layout, ab der Conversion Landingpage individuell), Entwicklung, SEO-Grundoptimierung, SSL-Zertifikat, DSGVO-konforme Umsetzung, Kontaktformular, Tracking-Setup (GA4), Testing auf allen Geräten und eine Einweisung nach Launch. Hosting und Domain sind nicht enthalten.' },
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
        <div className={`sub-new ${sans.variable}`}>
            <AutoLinks path="/leistungen/website-erstellen-lassen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

            <section className="subpage-hero section">
                <div className="container">
                    <Breadcrumbs items={[
                        { label: 'Home', href: '/' },
                        { label: 'Leistungen', href: '/leistungen' },
                        { label: 'Website erstellen lassen' },
                    ]} />
                    <div className="subpage-hero-split">
                        <div>
                        <h1 className="subpage-title animate-up">Website erstellen lassen in Hamburg zum Festpreis</h1>
                        <p className="subpage-intro animate-up">
                            Nach dem Erstgespräch bekommen Sie ein schriftliches Angebot mit Umfang, Preis und Termin. Hier steht, was im Festpreis enthalten ist, was extra kostet und wie Änderungswünsche abgerechnet werden.
                        </p>
                        <HeroFacts items={[['ab 1.500 €', 'Website-Start'], ['ab 2.900 €', 'Conversion Landingpage'], ['ab 4.500 €', 'Unternehmenswebsite']]} />
                        <ServiceMeta />
                        </div>
                        <div className="subpage-hero-media animate-up">
                            <img src="/leistungen/hero-website-erstellen.svg" alt="Illustration: Browserfenster, das aus zwei Hälften zusammengesetzt wird, daneben ein rotes Preisschild" width="1200" height="900" />
                        </div>
                    </div>
                </div>
            </section>

            <JumpNav label="Abschnitte" items={[
                { id: 'kosten', label: 'Kosten' },
                { id: 'festpreis', label: 'Im Festpreis enthalten' },
                { id: 'aenderungen', label: 'Änderungswünsche' },
                { id: 'projekte', label: 'Projekte' },
                { id: 'baukasten-wordpress-individuell', label: 'Systemvergleich' },
                { id: 'ablauf', label: 'Ablauf' },
                { id: 'anbieterauswahl', label: 'Anbieterauswahl' },
                { id: 'checkliste', label: 'Checkliste' },
            ]} />

            <div className="sx-bands">
            <section id="kosten" className="sx-band is-alt">
                <div className="container">
                    <div className="sx-band-head is-solo">
                        <h2 className="animate-up">Was kostet es, eine Website erstellen zu lassen?</h2>
                    </div>
                    <div className="sx-split animate-up">
                        <div className="subpage-takeaway">
                            <p>Eine Website erstellen zu lassen kostet bei mir <strong>ab 1.500 €</strong> (Website-Start mit bewährtem Layout), <strong>ab 2.900 €</strong> (Conversion Landingpage) bzw. <strong>ab 4.500 €</strong> (mehrseitige Unternehmenswebsite), jeweils als Festpreis. Der Website-Start ist in 2 bis 5 Arbeitstagen online, eine Landingpage in 2 bis 3 Wochen, eine mehrseitige Website in 4 bis 6 Wochen.</p>
                        </div>
                        <div className="sx-band-text">
                            <p>Für eine Unternehmenswebsite mit mehreren Seiten sollten Sie mit <strong>rund 5.000 €</strong> rechnen. Teurer wird es vor allem durch weitere Sprachen, viele einzelne Seiten und eigene Funktionen wie eine Buchung.</p>
                        </div>
                    </div>
                    <div className="subpage-pricing-compare is-three animate-up">
                        <div className="subpage-price-col">
                            <h3>Website-Start</h3>
                            <div className="sp-price-value">ab 1.500 &euro;</div>
                            <p>Der schnelle Einstieg: eine Seite auf Basis eines bewährten Layouts, mit Ihren Texten und Fotos. In 2 bis 5 Arbeitstagen online.</p>
                            <ul className="sp-price-includes">
                                <li>1 Seite, vollständig responsiv</li>
                                <li>Bewährtes Layout statt individuellem Design</li>
                                <li>Ihre Texte und Fotos werden übernommen</li>
                                <li>Kontaktformular, SSL & DSGVO-konform</li>
                                <li>SEO-Grundsetup, Lighthouse 90 bis 100</li>
                                <li>Fertig in 2 bis 5 Arbeitstagen</li>
                            </ul>
                        </div>
                        <div className="subpage-price-col">
                            <h3>Conversion Landingpage</h3>
                            <div className="sp-price-value">ab 2.900 &euro;</div>
                            <p>Für eine konkrete Dienstleistung oder Kampagne. Inklusive Struktur, Design, Entwicklung, Tracking und SEO-Grundlage.</p>
                            <ul className="sp-price-includes">
                                <li>1 Seite, vollständig responsiv</li>
                                <li>Individuelles Design</li>
                                <li>Kontaktformular & Tracking</li>
                                <li>SEO-Grundoptimierung</li>
                                <li>SSL & DSGVO-konform</li>
                                <li>Lighthouse 90 bis 100</li>
                                <li>Fertig in 2 bis 3 Wochen</li>
                            </ul>
                        </div>
                        <div className="subpage-price-col subpage-price-featured">
                            <h3>Unternehmenswebsite</h3>
                            <div className="sp-price-value">ab 4.500 &euro;</div>
                            <p>Mehrseitige Website mit Leistungsseiten, Referenzen, CMS und Conversion-Tracking.</p>
                            <ul className="sp-price-includes">
                                <li>5+ Seiten</li>
                                <li>Individuelles Design & Konzept</li>
                                <li>CMS für eigene Inhaltspflege</li>
                                <li>Blog / News optional</li>
                                <li>Erweiterte SEO-Optimierung</li>
                                <li>Conversion-Tracking & Analytics (GA4)</li>
                                <li>Lighthouse 90 bis 100</li>
                                <li>Schulung zur Bedienung</li>
                                <li>Fertig in 4 bis 6 Wochen</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section id="festpreis" className="sx-band">
                <div className="container">
                    <div className="sx-band-head">
                        <h2 className="animate-up">Was im Festpreis enthalten ist und was extra kostet</h2>
                        <p className="animate-up">Der Festpreis gilt für den Umfang, der im Angebot steht. Was darüber hinausgeht, bekommt einen eigenen Preis, bevor ich damit anfange.</p>
                    </div>
                    <div className="subpage-table-wrap sn-table animate-up">
                        <table className="subpage-table">
                            <thead>
                                <tr><th>Bereich</th><th>Im Festpreis</th><th>Extra</th></tr>
                            </thead>
                            <tbody>
                                {scopeRows.map(([area, inside, extra]) => (
                                    <tr key={area}><th scope="row">{area}</th><td data-label="Im Festpreis">{inside}</td><td data-label="Extra">{extra}</td></tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            <section id="aenderungen" className="sx-band is-alt">
                <div className="container">
                    <div className="sx-band-head is-solo">
                        <h2 className="animate-up">Änderungswünsche, Abnahme und Fehler</h2>
                    </div>
                    <div className="subpage-features-grid is-four animate-up">
                        <div className="subpage-feature">
                            <h3>Kleine Änderungen</h3>
                            <p>Ein anderes Foto, ein neuer Absatz, eine andere Reihenfolge: Das gehört bis zur Abnahme zum Festpreis. Wie viele Korrekturrunden es gibt, steht im Angebot.</p>
                        </div>
                        <div className="subpage-feature">
                            <h3>Neue Wünsche</h3>
                            <p>Kommt eine Seite, eine Sprache oder eine Funktion dazu, nenne ich Ihnen vorher Preis und Zeitbedarf. Ohne Ihre Zustimmung entstehen keine Zusatzkosten.</p>
                        </div>
                        <div className="subpage-feature">
                            <h3>Fehler nach dem Start</h3>
                            <p>Fehler an der Website behebe ich in den ersten 30 Tagen nach dem Start kostenlos. Ihre gesetzlichen Rechte bleiben davon unberührt.</p>
                        </div>
                        <div className="subpage-feature">
                            <h3>Eigentum</h3>
                            <p>Website, Texte und alle Zugänge gehören Ihnen. Domain und Hosting laufen auf Ihren Namen.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section id="projekte" className="sx-band">
                <div className="container">
                    <div className="sx-band-head">
                        <h2 className="animate-up">Drei Projekte und ihr Umfang</h2>
                        <p className="animate-up">Der Preis hängt vom Umfang ab. An diesen Websites sehen Sie, was ein Projekt größer macht.</p>
                    </div>
                    <div className="sn-projects animate-up">
                        {projects.map((p) => {
                            const ext = p.href.startsWith('http');
                            return (
                                <article key={p.client} className="sn-project no-autolink">
                                    <img src={p.image} alt={p.alt} width="1280" height="720" loading="lazy" decoding="async" />
                                    <h3>{p.client}</h3>
                                    <p>{p.scope}</p>
                                    <p><strong>Mehr Aufwand durch:</strong> {p.driver}</p>
                                    {ext
                                        ? <a href={p.href} target="_blank" rel="noopener noreferrer" data-umami-event="festpreis-project" data-umami-event-client={p.client}>{p.cta}</a>
                                        : <Link href={p.href} data-umami-event="festpreis-project" data-umami-event-client={p.client}>{p.cta}</Link>}
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section id="baukasten-wordpress-individuell" className="sx-band is-alt">
                <div className="container">
                    <div className="sx-band-head">
                        <h2 className="animate-up">Baukasten, WordPress oder individuell programmiert?</h2>
                        <p className="animate-up">Drei Wege führen zu einer Website. Sie unterscheiden sich vor allem in Performance, Freiheit und langfristigen Kosten:</p>
                    </div>
                    <div className="subpage-table-wrap animate-up">
                        <table className="subpage-table">
                            <thead>
                                <tr><th>Option</th><th>Performance</th><th>Individualität</th><th>Geeignet für</th></tr>
                            </thead>
                            <tbody>
                                <tr><th>Baukasten (Wix, Squarespace)</th><td>mittel</td><td>durch Templates begrenzt</td><td>Hobby, schneller Start</td></tr>
                                <tr><th>WordPress-Theme</th><td>mittel, pflegeabhängig</td><td>Theme-abhängig</td><td>Standard-Websites</td></tr>
                                <tr><th>Individuell programmiert</th><td>sehr hoch (Lighthouse 90 bis 100)</td><td>unbegrenzt</td><td>Unternehmen mit Anspruch</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            <section id="gute-website" className="sx-band">
                <div className="container">
                    <div className="sx-band-head">
                        <h2 className="animate-up">Was eine gute Website ausmacht</h2>
                        <p className="animate-up">Diese vier Punkte gelten für jede Website, die ich baue.</p>
                    </div>
                    <div className="subpage-features-grid is-four animate-up">
                        <div className="subpage-feature">
                            <h3>Performance-First</h3>
                            <p>Lighthouse 90 bis 100 und grüne Core Web Vitals (LCP unter 2,5 s, INP unter 200 ms, CLS unter 0,1) lassen sich nach dem Start mit PageSpeed Insights nachmessen. Auf schnellen Seiten springen weniger Besucher ab.</p>
                        </div>
                        <div className="subpage-feature">
                            <h3>Conversion-Architektur</h3>
                            <p>Besucher finden Leistung, Preis und Kontakt ohne Umwege. Telefonnummer und Formular sind auf jeder Seite erreichbar.</p>
                        </div>
                        <div className="subpage-feature">
                            <h3>Individueller Code</h3>
                            <p>Ich programmiere die Website selbst, ohne Baukasten und ohne gekauftes Theme. Sie können damit zu jedem Anbieter umziehen.</p>
                        </div>
                        <div className="subpage-feature">
                            <h3>SEO-Fundament</h3>
                            <p>Semantisches HTML, strukturierte Daten (Schema.org), optimierte Meta-Tags, saubere URLs und schnelle Ladezeiten. Google kann die Seiten ab dem Start lesen und einordnen.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section id="ablauf" className="sx-band is-alt">
                <div className="container">
                    <div className="sx-band-head">
                        <h2 className="animate-up">Der Ablauf: von der Anfrage zur fertigen Website</h2>
                        <p className="animate-up">Vom Erstgespräch bis zum Start in vier Schritten. Den Festpreis kennen Sie nach dem ersten.</p>
                    </div>
                    <div className="subpage-process animate-up">
                        <div className="sp-step"><span className="sp-step-num">1</span><div><strong>Erstgespräch & Analyse</strong><p>Wir besprechen Ihre Ziele, Zielgruppe und den Wettbewerb. Ich analysiere Ihre aktuelle Situation und zeige konkret, was möglich ist. Danach erhalten Sie das schriftliche Angebot mit Festpreis. Kostenlos und unverbindlich.</p></div></div>
                        <div className="sp-step"><span className="sp-step-num">2</span><div><strong>Konzept & Struktur</strong><p>Auf Basis der Analyse erstelle ich Seitenstruktur, Conversion-Pfad und ein Wireframe. Sie sehen den Aufbau, bevor das Design beginnt.</p></div></div>
                        <div className="sp-step"><span className="sp-step-num">3</span><div><strong>Design & Entwicklung</strong><p>Saubere Umsetzung mit Fokus auf Performance und Nutzererlebnis. Regelmäßige Updates und Feedback-Runden, Sie sind jederzeit eingebunden.</p></div></div>
                        <div className="sp-step"><span className="sp-step-num">4</span><div><strong>Testing & Launch</strong><p>Tests auf allen Geräten und Browsern. Tracking-Setup, Performance-Optimierung, Go-live und Übergabe mit Einweisung.</p></div></div>
                    </div>
                </div>
            </section>

            <section id="anbieterauswahl" className="sx-band">
                <div className="container">
                    <div className="sx-band-head">
                        <h2 className="animate-up">Worauf Sie bei der Anbieterauswahl achten sollten</h2>
                        <p className="animate-up">Der häufigste Fehler: Preis als einziges Kriterium. Eine Agentur, die 1.500 Euro weniger verlangt, aber eine langsame Website ohne SEO liefert, kostet Sie am Ende mehr, nämlich entgangene Anfragen. Achten Sie auf diese Punkte:</p>
                    </div>
                    <ul className="sx-cards sxa-cards-3 animate-up">
                        <li><strong>Festpreis mit klarem Umfang:</strong> im Angebot sollten Seitenzahl, Funktionen, Korrekturen und Folgekosten stehen. Ein Preis ohne diese Angaben lässt sich nicht vergleichen.</li>
                        <li><strong>Referenzen mit messbaren Ergebnissen:</strong> fragen Sie nach Ladezeiten, Rankings und Anfragen, nicht nur nach Screenshots. Wie das aussieht, zeigt <Link href="/referenzen/blitz-hamburg">die Case Study Blitz Hamburg</Link>.</li>
                        <li><strong>Eigentümerschaft prüfen:</strong> Sie sollten Domain, Hosting-Zugang und den Quellcode erhalten. Manche Anbieter halten Kunden über proprietäre Systeme gefangen.</li>
                        <li><strong>Performance der Agentur-Website testen:</strong> tragen Sie die Agentur-URL in <a href="https://pagespeed.web.dev/" target="_blank" rel="noopener noreferrer">Google PageSpeed Insights</a> ein. Wer die eigene Seite nicht optimiert, optimiert Ihre auch nicht.</li>
                        <li><strong>Konkreter Zeitplan:</strong> ein professionelles Angebot enthält Meilensteine und einen realistischen Liefertermin. Ein Angebot ohne Liefertermin ist kein verlässliches Angebot.</li>
                    </ul>
                    <div className="sx-band-text sxa-measure animate-up">
                        <p>Eine ausführlichere Übersicht aller Kostenfaktoren, inkl. versteckter Folgekosten für Hosting, Wartung und Updates, finden Sie im Artikel <Link href="/wissen/webdesign-kosten">Webdesign Kosten 2026</Link>.</p>
                    </div>
                </div>
            </section>

            <section id="checkliste" className="sx-band is-alt">
                <div className="container">
                    <div className="sx-band-head">
                        <h2 className="animate-up">Checkliste: Was Sie vor dem Erstgespräch vorbereiten sollten</h2>
                        <p className="animate-up">Je besser Sie vorbereitet sind, desto schneller kommen wir zu einem konkreten Angebot. Diese Punkte helfen:</p>
                    </div>
                    <div className="sx-split animate-up">
                        <ul className="check-list">
                            <li>Ziel der Website: Anfragen generieren, online verkaufen, Praxis vorstellen, Produkt launchen?</li>
                            <li>Zielgruppe: Wer soll die Website finden und was soll er als nächstes tun?</li>
                            <li>Wettbewerber: Zwei bis drei Websites, die Ihnen gefallen, und zwei, die nicht funktionieren.</li>
                            <li>Content: Haben Sie Texte, Fotos und Logo bereits? Oder muss das alles noch entstehen?</li>
                            <li>Budget: Grober Rahmen (ab 1.500 € für den Website-Start, ab 2.900 € für eine Landingpage, ab 4.500 € für eine mehrseitige Website).</li>
                            <li>Zeitplan: Gibt es einen konkreten Launch-Termin (Messe, Eröffnung, Kampagne)?</li>
                        </ul>
                        <figure className="subpage-figure">
                            <img src="/leistungen/fotos/website-erstellen-lassen.webp" alt="Aufsicht auf einen aufgeräumten Schreibtisch mit Rechner, Tastatur, Tablet und Notizblock" width="1800" height="760" loading="lazy" decoding="async" />
                            <figcaption>Vor dem ersten Entwurf steht die Frage, was die Seite für Ihr Geschäft leisten soll.</figcaption>
                        </figure>
                    </div>
                    <div className="subpage-sources animate-up">
                        <h2>Quellen</h2>
                        <ol>
                            <li>Google, Core Web Vitals: Schwellenwerte für LCP, INP, CLS. <a href="https://web.dev/articles/vitals" rel="nofollow noopener" target="_blank">web.dev/articles/vitals</a></li>
                        </ol>
                    </div>
                </div>
            </section>
            </div>

            <FaqSection title="Häufige Fragen zum Website erstellen lassen" items={faqItems} />
            <RelatedServices exclude="webdesign" />
            <ServiceCta text="Im kostenlosen Erstgespräch klären wir den Umfang. Danach erhalten Sie ein schriftliches Angebot mit Festpreis und Termin." />
            </AutoLinks>
        </div>
    );
}
