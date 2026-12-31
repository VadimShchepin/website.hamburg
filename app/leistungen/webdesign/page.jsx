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
    title: 'Webdesigner in Hamburg: Websites ab 1.500 € Festpreis',
    description: 'Webdesigner in Hamburg, der selbst programmiert: Websites ohne Baukasten, Lighthouse 90 bis 100, Festpreis ab 1.500 €. Sie arbeiten direkt mit dem Entwickler.',
    alternates: {
        canonical: 'https://webseite.hamburg/leistungen/webdesign',
    },
    openGraph: {
        siteName: 'webseite.hamburg',
        locale: 'de_DE',
        title: 'Webdesigner in Hamburg: Websites ab 1.500 € Festpreis',
        description: 'Individuelles Webdesign für Unternehmen in Hamburg: programmiert statt Baukasten, Lighthouse 90 bis 100, gute Core Web Vitals, Conversion-Optimierung.',
        url: 'https://webseite.hamburg/leistungen/webdesign',
        type: 'website',
    },
};

const faqItems = [
    { q: 'Was kostet eine professionelle Website?', a: 'Der Einstieg ist der Website-Start ab 1.500 €: eine Seite auf Basis eines bewährten Layouts, mit Ihren Texten und Fotos. Eine individuell gestaltete Conversion Landingpage startet ab 2.900 €, eine mehrseitige Unternehmenswebsite ab 4.500 €. Sie erhalten vor Projektstart ein verbindliches Festpreis-Angebot, keine versteckten Kosten. Der finale Preis hängt vom Umfang ab (Seitenzahl, CMS, Shop, Sonderfunktionen).' },
    { q: 'Wie lange dauert die Erstellung einer Website?', a: 'Der Website-Start ist in 2 bis 5 Arbeitstagen online. Eine individuell gestaltete Landingpage ist in 2 bis 3 Wochen fertig, eine mehrseitige Website in 4 bis 6 Wochen. Komplexere Projekte mit Shop oder Mitgliederbereich dauern 6 bis 10 Wochen. Der genaue Zeitrahmen hängt vom Umfang und Ihrem Feedback-Tempo ab.' },
    { q: 'Nutzen Sie Baukastensysteme wie Wix oder Squarespace?', a: 'Nein. Jede Website wird individuell programmiert. Das garantiert maximale Performance, volle gestalterische Freiheit und Unabhängigkeit von Plattform-Einschränkungen. Wenn Sie Inhalte selbst pflegen wollen, binde ich ein CMS wie WordPress oder einen Headless-Ansatz ein.' },
    { q: 'Was bedeutet ein Lighthouse-Score von 90 bis 100?', a: 'Lighthouse ist Googles Werkzeug zur Bewertung von Performance, SEO und Zugänglichkeit, auf einer Skala von 0 bis 100 (sichtbar in den Chrome DevTools und in PageSpeed Insights). Viele Agentur-Websites erreichen nur 30 bis 60 Punkte. Meine Seiten liegen regelmäßig bei 90 bis 100, und das bedeutet schnelles Laden, bessere Rankings und höhere Conversion.' },
    { q: 'Was sind Core Web Vitals?', a: 'Core Web Vitals sind Googles offizielle Kennzahlen für Nutzererlebnis: LCP (Ladezeit des größten Elements, gut: unter 2,5 s), INP (Reaktionszeit auf Eingaben, gut: unter 200 ms) und CLS (Layout-Stabilität, gut: unter 0,1). Sie fließen in das Google-Ranking ein. Jede Website baue ich so, dass sie alle drei Werte im grünen Bereich erreicht.' },
    { q: 'Ist die Website SEO-optimiert?', a: 'Ja. Jede Website enthält eine SEO-Grundoptimierung: saubere URL-Struktur, Meta-Tags, strukturierte Daten (Schema.org), semantisches HTML, Bildoptimierung und Mobile-First-Entwicklung. Für laufende Betreuung gibt es das separate SEO-Paket.' },
    { q: 'Kann ich die Website später selbst bearbeiten?', a: 'Ja, wenn Sie das wünschen. Ich richte ein CMS ein und schule Sie in der Bedienung. Sie können Texte, Bilder und Seiten eigenständig anpassen, ohne technische Kenntnisse.' },
    { q: 'Rechnen Sie nach Stunden oder zum Festpreis ab?', a: 'Zum Festpreis. Sie bekommen vor Projektstart ein schriftliches Angebot mit Umfang, Preis und Liefertermin, ab 1.500 € für den Website-Start. Stundenzettel gibt es bei Website-Projekten nicht. Wie Stundensätze von Freelancern und Agenturen in Hamburg aussehen, steht im Vergleich Agentur oder Freelancer.' },
];

export default function WebdesignPage() {
    const serviceJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Webdesign & Website-Entwicklung Hamburg',
        provider: BUSINESS,
        areaServed: { '@type': 'City', name: 'Hamburg' },
        url: 'https://webseite.hamburg/leistungen/webdesign',
        description: 'Individuelles Webdesign für Unternehmen in Hamburg: programmiert statt Baukasten, Lighthouse 90 bis 100, gute Core Web Vitals, Conversion-Optimierung.',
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
            { '@type': 'ListItem', position: 3, name: 'Webdesign', item: 'https://webseite.hamburg/leistungen/webdesign' },
        ],
    };

    return (
        <div className={`sub-new ${sans.variable}`}>
            <AutoLinks path="/leistungen/webdesign">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

            <section className="subpage-hero section">
                <div className="container">
                    <Breadcrumbs items={[
                        { label: 'Home', href: '/' },
                        { label: 'Leistungen', href: '/leistungen' },
                        { label: 'Webdesign' },
                    ]} />
                    <div className="subpage-hero-split">
                        <div>
                        <h1 className="subpage-title animate-up">Webdesigner in Hamburg: professionelle Websites für Unternehmen</h1>
                        <p className="subpage-intro animate-up">
                            Ihre Website ist oft der erste Eindruck, den ein potenzieller Kunde von Ihrem Unternehmen bekommt. Wenige Sekunden entscheiden, ob er bleibt oder abspringt. Ich sorge dafür, dass er bleibt und anfragt.
                        </p>
                        <HeroFacts items={[['ab 1.500 €', 'Website-Start'], ['ab 2.900 €', 'Conversion Landingpage'], ['ab 4.500 €', 'Unternehmenswebsite']]} />
                        <ServiceMeta />
                        </div>
                        <div className="subpage-hero-media animate-up">
                            <img src="/leistungen/hero-webdesign.svg" alt="Illustration: Browserfenster mit klarer Seitenstruktur und rotem Button, darüber ein Layout-Raster" width="1200" height="900" />
                        </div>
                    </div>
                </div>
            </section>

            <JumpNav label="Abschnitte" items={[
                { id: 'kosten', num: '01', label: 'Kosten' },
                { id: 'probleme', num: '02', label: 'Typische Probleme' },
                { id: 'designentscheidungen', num: '03', label: 'Prinzipien' },
                { id: 'preise', num: '04', label: 'Preise' },
                { id: 'prozess', num: '05', label: 'Prozess' },
                { id: 'branchen', num: '06', label: 'Branchen' },
            ]} />

            <div className="sx-bands">
            <section id="kosten" className="sx-band is-alt">
                <div className="container">
                    <div className="sx-band-head is-solo">
                        <h2 className="animate-up">Was kostet ein Webdesigner in Hamburg?</h2>
                    </div>
                    <div className="sx-split animate-up">
                        <div className="subpage-takeaway">
                            <p>Eine professionelle Website kostet bei mir <strong>ab 1.500 €</strong> (Website-Start mit bewährtem Layout), <strong>ab 2.900 €</strong> (Conversion Landingpage) oder <strong>ab 4.500 €</strong> (mehrseitige Unternehmenswebsite), jeweils zum Festpreis statt nach Stunden. Sie wird individuell programmiert, ohne Baukasten und ohne gekauftes WordPress-Theme, und erreicht Lighthouse-Werte von 90 bis 100 sowie gute Core Web Vitals. Eine Landingpage ist in 2 bis 3 Wochen fertig, eine mehrseitige Website in 4 bis 6 Wochen.</p>
                        </div>
                        <figure className="subpage-figure">
                            <img src="/leistungen/fotos/webdesign.webp" alt="Naheinstellung: Hände tippen Code auf einer Tastatur vor zwei Monitoren mit Entwicklungsumgebung" width="1800" height="760" loading="lazy" decoding="async" />
                            <figcaption>Individuell programmiert statt Theme von der Stange: Jede Entscheidung lässt sich begründen.</figcaption>
                        </figure>
                    </div>
                </div>
            </section>

            <section id="probleme" className="sx-band">
                <div className="container">
                    <div className="sx-band-head">
                        <h2 className="animate-up">Warum viele Firmenwebsites Kunden verlieren</h2>
                        <p className="animate-up">Eine <a href="/wissen/warum-langsame-websites-kunden-kosten">langsame, unstrukturierte Website kostet täglich Anfragen</a>, ohne dass Sie es merken. Google fand bereits 2016: 53 % der mobilen Nutzer verlassen eine Seite, die länger als 3 Sekunden lädt. Gleichzeitig entscheidet das Design in Millisekunden über Vertrauen oder Absprung.</p>
                    </div>
                    <div className="subpage-stats animate-up">
                        <div className="subpage-stat">
                            <span className="subpage-stat-value">53%</span>
                            <span className="subpage-stat-label">verlassen mobile Seiten, die länger als 3 s laden (Google, 2016)</span>
                        </div>
                        <div className="subpage-stat">
                            <span className="subpage-stat-value">90 bis 100</span>
                            <span className="subpage-stat-label">Lighthouse-Score meiner Websites; viele Agentur-Seiten liegen bei 30 bis 60</span>
                        </div>
                        <div className="subpage-stat">
                            <span className="subpage-stat-value">&lt; 2,5 s</span>
                            <span className="subpage-stat-label">LCP-Zielwert für gute Core Web Vitals (Google)</span>
                        </div>
                    </div>
                    <div className="sx-split is-even animate-up">
                        <div className="sx-band-text">
                            <p>Die häufigsten Probleme, die ich bei Unternehmen in Hamburg sehe:</p>
                        </div>
                        <ul className="check-list">
                            <li>Ladezeiten von 5 bis 10 Sekunden statt unter 1 Sekunde</li>
                            <li>Keine klare Handlungsaufforderung, sodass Besucher nicht wissen, was sie tun sollen</li>
                            <li>Nicht mobiloptimiert, obwohl ein Großteil der Zugriffe über Smartphones kommt</li>
                            <li>Veraltetes Design, das Vertrauen zerstört statt aufbaut</li>
                            <li>Kein Tracking, sodass niemand weiß, ob die Website überhaupt funktioniert</li>
                        </ul>
                    </div>
                </div>
            </section>

            <section id="designentscheidungen" className="sx-band is-alt">
                <div className="container">
                    <div className="sx-band-head">
                        <h2 className="animate-up">Was hinter jeder Designentscheidung steckt</h2>
                        <p className="animate-up">Jede Designentscheidung folgt Daten und bewährten <a href="/wissen/website-conversion-optimierung">Conversion-Prinzipien</a>, nicht dem Geschmack. Wer einen Online-Shop braucht, findet das passende Angebot unter <a href="/leistungen/e-commerce-entwicklung">E-Commerce-Entwicklung</a>, für laufende Sichtbarkeit gibt es die <a href="/leistungen/seo">SEO-Betreuung</a>.</p>
                    </div>
                    <div className="subpage-features-grid is-four animate-up">
                        <div className="subpage-feature">
                            <h3>Performance-First</h3>
                            <p>Jede Website wird auf Geschwindigkeit gebaut. Lighthouse-Werte von 90 bis 100 und grüne Core Web Vitals (LCP, INP, CLS) sind Standard, nicht Ausnahme. Das senkt Absprünge und verbessert das Ranking.</p>
                        </div>
                        <div className="subpage-feature">
                            <h3>Conversion-Architektur</h3>
                            <p>Vor der ersten Codezeile plane ich den Conversion-Pfad: Wo kommt der Besucher an? Was sieht er zuerst? Wie führe ich ihn zur Anfrage? Jedes Element hat eine Aufgabe.</p>
                        </div>
                        <div className="subpage-feature">
                            <h3>Individueller Code</h3>
                            <p>Kein WordPress-Theme, kein Baukasten. Individuell programmierter Code gibt volle Kontrolle über Performance, Design und Funktionalität, ganz ohne Plattform-Abhängigkeit.</p>
                        </div>
                        <div className="subpage-feature">
                            <h3>SEO-Fundament</h3>
                            <p>Semantisches HTML, strukturierte Daten (Schema.org), optimierte Meta-Tags, saubere URLs und schnelle Ladezeiten. Ihre Website ist ab Tag 1 für Google und KI-Suche aufbereitet.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section id="preise" className="sx-band">
                <div className="container">
                    <div className="sx-band-head is-solo">
                        <h2 className="animate-up">Was im Preis enthalten ist</h2>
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
                            </ul>
                        </div>
                    </div>
                    <div className="sx-band-text sxa-measure sn-after animate-up">
                        <p>Was extra kostet und wie Änderungswünsche abgerechnet werden, steht unter <Link href="/leistungen/website-erstellen-lassen">Website zum Festpreis</Link>.</p>
                    </div>
                </div>
            </section>

            <section id="prozess" className="sx-band is-alt">
                <div className="container">
                    <div className="sx-band-head is-solo">
                        <h2 className="animate-up">Der Prozess: von der Idee zur fertigen Website</h2>
                    </div>
                    <div className="subpage-process animate-up">
                        <div className="sp-step"><span className="sp-step-num">1</span><div><strong>Erstgespräch & Analyse</strong><p>Wir besprechen Ziele, Zielgruppe und Wettbewerber. Ich analysiere Ihren Markt und zeige Chancen auf. Kostenlos und unverbindlich.</p></div></div>
                        <div className="sp-step"><span className="sp-step-num">2</span><div><strong>Konzept & Wireframe</strong><p>Auf Basis der Analyse erstelle ich Seitenstruktur und Conversion-Pfad. Sie sehen den Aufbau, bevor das Design beginnt.</p></div></div>
                        <div className="sp-step"><span className="sp-step-num">3</span><div><strong>Design & Entwicklung</strong><p>Saubere Umsetzung mit Fokus auf Performance und Nutzererlebnis. Sie erhalten regelmäßige Updates und geben jederzeit Feedback.</p></div></div>
                        <div className="sp-step"><span className="sp-step-num">4</span><div><strong>Testing & Launch</strong><p>Tests auf allen Geräten und Browsern, Tracking-Setup, Go-live und Übergabe mit Dokumentation.</p></div></div>
                    </div>
                </div>
            </section>

            <section id="branchen" className="sx-band">
                <div className="container">
                    <div className="sx-band-head">
                        <h2 className="animate-up">Webdesign für Ihre Branche</h2>
                        <p className="animate-up">
                            Jede Branche hat andere Pflichtangaben, andere Anfragewege und andere Erwartungen. Für diese
                            Bereiche habe ich das im Detail aufgeschrieben, inklusive Preisen und Rechtsgrundlagen:
                        </p>
                    </div>
                    <div className="subpage-cases sxa-cases-4 animate-up">
                        <Link href="/leistungen/webdesign-handwerker" className="subpage-case-card">
                            <span className="subpage-case-metric">Handwerk</span>
                            <span className="subpage-case-name">Aufträge über Notdienst-Suchen und lokale Sichtbarkeit</span>
                        </Link>
                        <Link href="/leistungen/webdesign-aerzte" className="subpage-case-card">
                            <span className="subpage-case-metric">Arztpraxen</span>
                            <span className="subpage-case-name">Terminbuchung, DSGVO und Google Maps</span>
                        </Link>
                        <Link href="/leistungen/webdesign-anwaelte" className="subpage-case-card">
                            <span className="subpage-case-metric">Kanzleien</span>
                            <span className="subpage-case-name">Mandate gewinnen im Rahmen von BRAO und BORA</span>
                        </Link>
                        <Link href="/leistungen/webdesign-steuerberater" className="subpage-case-card">
                            <span className="subpage-case-metric">Steuerberater</span>
                            <span className="subpage-case-name">Mandanten und Bewerber auf einer Website</span>
                        </Link>
                        <Link href="/leistungen/webdesign-gastronomie" className="subpage-case-card">
                            <span className="subpage-case-metric">Gastronomie</span>
                            <span className="subpage-case-name">Speisekarte, Reservierung, Pflichtangaben</span>
                        </Link>
                        <Link href="/leistungen/webdesign-hotels" className="subpage-case-card">
                            <span className="subpage-case-metric">Hotels</span>
                            <span className="subpage-case-name">Direktbuchungen statt Portalprovision</span>
                        </Link>
                        <Link href="/leistungen/webdesign-immobilienmakler" className="subpage-case-card">
                            <span className="subpage-case-metric">Immobilienmakler</span>
                            <span className="subpage-case-name">Eigentümer-Anfragen und GEG-Pflichtangaben</span>
                        </Link>
                    </div>
                    <div className="sx-split is-even animate-up">
                        <div className="sx-band-text">
                            <p>
                                Unsicher, ob Agentur, Freelancer oder Baukasten zu Ihrem Vorhaben passt? Der Vergleich steht im
                                Artikel <Link href="/wissen/webdesign-agentur-oder-freelancer">Agentur, Freelancer oder Baukasten</Link>,
                                die Kostenseite im <Link href="/wissen/webdesign-kosten">Kostenguide</Link>.
                            </p>
                        </div>
                        <div className="sx-band-text">
                            <p>
                                Zur Systemfrage gibt es zwei ausführliche Vergleiche:
                                {' '}<Link href="/wissen/wordpress-alternativen">WordPress-Alternativen</Link> und
                                {' '}<Link href="/wissen/webflow-oder-wordpress">Webflow oder WordPress</Link>. Und wenn Ihre
                                Seite Verträge abschließt, etwa über einen Shop oder eine Buchung, klärt
                                {' '}<Link href="/wissen/barrierefreie-website-pflicht">Barrierefreie Website: Pflicht nach dem BFSG</Link>,
                                was seit dem 28. Juni 2025 dafür gilt.
                            </p>
                        </div>
                    </div>
                    <div className="subpage-sources animate-up">
                        <h2>Quellen</h2>
                        <ol>
                            <li>Google, The Need for Mobile Speed (2016): 53 % Abbruch bei Ladezeit über 3 s. <a href="https://www.thinkwithgoogle.com/" rel="nofollow noopener" target="_blank">thinkwithgoogle.com</a></li>
                            <li>Google, Core Web Vitals: Schwellenwerte für LCP, INP, CLS. <a href="https://web.dev/articles/vitals" rel="nofollow noopener" target="_blank">web.dev/articles/vitals</a></li>
                        </ol>
                    </div>
                </div>
            </section>
            </div>

            <FaqSection title="Fragen an Ihren Webdesigner" items={faqItems} />
            <RelatedServices exclude="webdesign" />
            <ServiceCta text="Lassen Sie uns über Ihre neue Website sprechen. Im kostenlosen Erstgespräch analysiere ich Ihre aktuelle Situation und zeige Ihnen konkret, was möglich ist." />
            </AutoLinks>
        </div>
    );
}
