import '../src/styles/chatcms.css';
import Link from 'next/link';
import Image from 'next/image';
import { Geist } from 'next/font/google';
import AutoLinks from '../src/components/AutoLinks';
import FaqPanel from '../src/components/chatcms/FaqPanel';
import SiteBuilder from '../src/components/chatcms/SiteBuilder';
import ShaderBackdrop from '../src/components/shaders/ShaderBackdrop';
import { ArrowIcon } from '../src/components/chatcms/Icons';
import { Clip, Gallery } from '../src/components/chatcms/HomeWork';

const sans = Geist({ subsets: ['latin'], variable: '--cp-sans', display: 'swap' });

const GOOGLE_REVIEWS = 'https://share.google/Ta1IQevSFQFxhXvvn';

// Real Google reviews
const reviews = [
    { name: 'ZumaXX', text: 'Ausgezeichneter Webentwickler! Er hat die Arbeit qualitativ hochwertig und termingerecht erledigt. Sehr zu empfehlen!' },
    { name: 'Alexey Karasev', text: 'Vadim hat super Arbeit geleistet. Er hat sehr schnell zugestimmt, sich mit mir getroffen und alles professionell umgesetzt.' },
    { name: 'steiko', text: 'Schnelle Umsetzung und kompetente, kundenorientierte Beratung! Kann ich nur empfehlen!' },
];

// Selected work for the horizontal gallery. Hejzel sits in the hero.
// Numbers live in the case studies, not here.
const work = [
    { key: 'blitz', client: 'Blitz Hamburg', what: 'Entrümpelung und Haushaltsauflösung in Hamburg', image: '/referenzen/home/blitz.webp', href: '/referenzen/blitz-hamburg', cta: 'Case Study lesen' },
    { key: 'lina', client: 'Lina Wissen', what: 'Hochzeitsfotografin in der Pfalz', clip: '/referenzen/home/clips/lina', href: 'https://www.linawissen.com/', cta: 'Website ansehen' },
    { key: 'glsommer', client: 'GL Sommer', what: 'Gartenpflege und Gartenbau in Hamburg, dazu eine App für Angebote per Diktat und Einsätze im Außendienst', clip: '/referenzen/home/clips/glsommer', href: '/referenzen/gl-sommer', cta: 'Case Study lesen' },
    { key: 'kinderalbum', client: 'KinderAlbum', what: 'DSGVO-konforme Foto-Plattform für Schulen und Kitas, als Website und iOS-App', clip: '/referenzen/home/clips/kinderalbum', href: '/referenzen/kinderalbum', cta: 'Case Study lesen' },
    { key: 'dybeauty', client: 'DYBeauty', what: 'K-Beauty-Shop auf Shopify, Produkt- und Kategorieseiten', clip: '/referenzen/home/clips/dybeauty', href: '/referenzen/dybeauty', cta: 'Case Study lesen' },
    { key: 'aiseo', client: 'aiseo.hamburg', what: 'Eigenprojekt: Beratung für Sichtbarkeit in ChatGPT, Perplexity und Gemini', clip: '/referenzen/home/clips/aiseo', href: 'https://aiseo.hamburg/', cta: 'Website ansehen' },
    { key: 'arina', client: 'Arina Hertle', what: 'Gründungsberatung auf Deutsch, Englisch und Russisch', clip: '/referenzen/home/clips/arina', href: 'https://www.arina-hertle.de/', cta: 'Website ansehen' },
    { key: 'vitrine', client: 'Vitrine der Nacht', what: 'Designstudie für DYBeauty: zehn Produkte in beleuchteten Nischen', clip: '/referenzen/home/clips/vitrine', href: 'https://dybeauty-vitrine.vercel.app/', cta: 'Interaktive Demo ansehen' },
    { key: 'fleetwind', client: 'Backstube Fleetwind', what: 'Designstudie für eine Bäckerei: Sorte wählen, Preis sehen, vorbestellen', clip: '/referenzen/home/clips/fleetwind', href: 'https://backstube-fleetwind.vercel.app', cta: 'Interaktive Demo ansehen' },
];

const I = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' };
const icons = {
    web: <svg width="30" height="30" viewBox="0 0 24 24" {...I} aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M3 9h18M7 14h6" /></svg>,
    seo: <svg width="30" height="30" viewBox="0 0 24 24" {...I} aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.2-4.2M8.5 12.5l2-2 1.5 1.5 2-2.5" /></svg>,
    ai: <svg width="30" height="30" viewBox="0 0 24 24" {...I} aria-hidden="true"><path d="M5 5h14a2 2 0 012 2v8a2 2 0 01-2 2h-7l-4 3v-3H5a2 2 0 01-2-2V7a2 2 0 012-2z" /><path d="M9 10h6M9 13h3" /></svg>,
    ads: <svg width="30" height="30" viewBox="0 0 24 24" {...I} aria-hidden="true"><path d="M4 19V10M10 19V5M16 19v-7M22 19H2" /></svg>,
    chat: <svg width="30" height="30" viewBox="0 0 24 24" {...I} aria-hidden="true"><path d="M4 6a2 2 0 012-2h12a2 2 0 012 2v9a2 2 0 01-2 2H10l-5 4v-4a2 2 0 01-1-2V6z" /><path d="M8 9l2 2-2 2M12 13h4" /></svg>,
};

// Prices follow the canonical price list (/leistungen).
const services = [
    { title: 'Webdesign', desc: 'Schnelle Websites, die aus Besuchern Anfragen machen.', price: 'ab 1.500 €', href: '/leistungen/webdesign', icon: 'web' },
    { title: 'SEO', desc: 'Bei Google gefunden werden, wenn Kunden in Hamburg suchen.', price: 'ab 1.000 € im Monat', href: '/leistungen/seo', icon: 'seo' },
    { title: 'AI SEO', desc: 'Empfohlen werden, wenn Kunden ChatGPT, Perplexity oder Gemini fragen.', price: 'Sprint ab 1.500 €', href: '/leistungen/ai-seo', icon: 'ai' },
    { title: 'Google Ads', desc: 'Anfragen ab dem ersten Tag, mit Kampagnen, deren Ergebnis Sie sehen.', price: 'Setup ab 700 €', href: '/leistungen/google-ads', icon: 'ads' },
    { title: 'Website per Chat', desc: 'Ihre Website in ChatGPT oder Claude ändern, mit Vorschau und Freigabe.', price: 'ab 990 €, einmalig', href: '/website-per-chat-verwalten', icon: 'chat' },
];

const faqItems = [
    { q: 'Was kostet eine professionelle Website?', a: 'Eine Website kostet bei mir ab 1.500 Euro (Website-Start), eine individuell gestaltete Conversion Landingpage ab 2.900 Euro, eine mehrseitige Unternehmenswebsite ab 4.500 Euro. Den finalen Festpreis erhalten Sie nach dem kostenlosen Erstgespräch schriftlich und ohne versteckte Kosten.' },
    { q: 'Wie lange dauert die Erstellung einer Website?', a: 'Der Website-Start ist in 2 bis 5 Arbeitstagen online, eine individuell gestaltete Landingpage in 2 bis 3 Wochen, eine mehrseitige Website in 4 bis 6 Wochen. Abhängig von Umfang und Ihrem Feedback-Tempo.' },
    { q: 'Was passiert in der kostenlosen Website-Analyse?', a: 'Ich prüfe Ladezeit, SEO, Struktur und Conversion-Potenzial Ihrer Website und schicke Ihnen innerhalb von 2 bis 3 Werktagen einen Bericht mit priorisierten Empfehlungen. Auf Wunsch besprechen wir ihn in 30 Minuten. Unverbindlich und ohne Verkaufsdruck.' },
    { q: 'Wie schnell sehe ich SEO-Ergebnisse?', a: 'Erste messbare Verbesserungen typischerweise nach 4 bis 8 Wochen. Volle Wirkung nach 3 bis 6 Monaten. Sie erhalten monatliche Reports mit echten Zahlen.' },
    { q: 'Gibt es lange Vertragslaufzeiten?', a: 'Nur bei SEO. Websites sind Festpreisprojekte. Die SEO-Betreuung hat eine Mindestlaufzeit von 3 Monaten und ist danach monatlich kündbar, die Google-Ads-Betreuung ist von Anfang an monatlich kündbar. Ihre Daten, Zugänge und Ihre Website gehören Ihnen.' },
];

export const metadata = {
    title: 'Webdesign Hamburg, SEO & Google Ads | webseite.hamburg',
    description: 'Webdesign in Hamburg direkt vom Entwickler: schnelle Websites ab 1.500 € Festpreis, dazu SEO und Google Ads aus einer Hand. 5,0 Sterne bei Google.',
    alternates: { canonical: 'https://webseite.hamburg' },
    openGraph: {
        siteName: 'webseite.hamburg',
        locale: 'de_DE',
        title: 'Webdesign Hamburg, SEO & Google Ads | webseite.hamburg',
        description: 'Professionelles Webdesign, SEO und Google Ads für lokale Unternehmen in Hamburg. Datenbasiert, transparent, ergebnisorientiert.',
        url: 'https://webseite.hamburg',
        type: 'website',
    },
};

function Stars() {
    return (
        <span className="hp-stars" aria-label="5 von 5 Sternen">
            {[0, 1, 2, 3, 4].map((i) => (
                <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
            ))}
        </span>
    );
}

export default function HomePage() {
    const professionalServiceJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        name: 'webseite.hamburg',
        url: 'https://webseite.hamburg',
        telephone: '+4917632194754',
        email: 'hallo@webseite.hamburg',
        founder: { '@type': 'Person', name: 'Vadim Shchepin', url: 'https://www.linkedin.com/in/vadim-shchepin/' },
        address: { '@type': 'PostalAddress', addressLocality: 'Hamburg', addressCountry: 'DE' },
        areaServed: { '@type': 'City', name: 'Hamburg' },
        sameAs: [
            'https://aiseo.hamburg/',
            'https://www.linkedin.com/in/vadim-shchepin/',
            'https://www.instagram.com/aiseo.hamburg/',
            'https://www.tiktok.com/@aiseo.hamburg/',
        ],
        serviceType: ['Webdesign', 'SEO', 'AI SEO', 'Google Ads'],
        description: 'Professionelles Webdesign, SEO und Google Ads für lokale Unternehmen in Hamburg. Datenbasiert, transparent, ergebnisorientiert.',
    };
    const breadcrumbJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://webseite.hamburg/' }],
    };

    return (
        <main className={`cc cp vx hp ${sans.variable}`}>
            <AutoLinks path="/">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceJsonLd) }} />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

                <section className="hp-hero">
                    <div className="hp-hero-grid">
                        <div className="hp-hero-copy">
                            <h1>Webdesign in Hamburg, das Anfragen bringt.</h1>
                            <p className="cc-lead">Webseiten, die erste Positionen bei Google besetzen und echte Kunden bringen. Direkter Ansprechpartner, vom ersten Entwurf bis zur laufenden Betreuung.</p>
                            <div className="cc-hero-cta">
                                <Link href="/kontakt" className="vx-btn vx-btn-dark" data-umami-event="cta-click" data-umami-event-location="hero">Projekt anfragen <ArrowIcon /></Link>
                                <a href={GOOGLE_REVIEWS} target="_blank" rel="noopener noreferrer" className="hp-rating" data-umami-event="hero-google-rating">
                                    <Stars /> 5,0 bei Google
                                </a>
                            </div>
                        </div>
                        <figure className="hp-hero-media">
                            <Clip src="/referenzen/home/clips/hejzel.mp4" poster="/referenzen/home/clips/hejzel.webp" w={1280} h={720} label="Website von Steuerberater Marek Hejzel in Hamburg, einmal von oben nach unten gescrollt" eager />
                            <figcaption><a href="https://stb-hejzel.de/" target="_blank" rel="noopener noreferrer" data-umami-event="home-hero-work">Steuerberater Marek Hejzel · Website auf Deutsch, Polnisch und Englisch</a></figcaption>
                        </figure>
                    </div>
                </section>

                <section className="cc-sec hp-work-sec">
                    <div className="container">
                        <div className="cc-head">
                            <h2>Ausgewählte Arbeiten</h2>
                        </div>
                    </div>
                    <Gallery>
                        {work.map((p) => {
                            const ext = p.href.startsWith('http');
                            const L = ext ? 'a' : Link;
                            const lp = ext ? { target: '_blank', rel: 'noopener noreferrer' } : {};
                            return (
                                <article key={p.key} className="hp-slide">
                                    <L href={p.href} {...lp} className="hp-slide-media" tabIndex={-1} aria-hidden="true">
                                        {p.clip
                                            ? <Clip src={`${p.clip}.mp4`} poster={`${p.clip}.webp`} w={1280} h={720} label={`${p.client}: ${p.what}`} />
                                            : <Image src={p.image} alt="" width={1280} height={720} sizes="(max-width: 900px) 88vw, 920px" />}
                                    </L>
                                    <div className="hp-slide-text">
                                        <h3>{p.client}</h3>
                                        <p>{p.what}</p>
                                        <L href={p.href} {...lp} className="hp-more" data-umami-event="home-project" data-umami-event-client={p.client}>{p.cta} <ArrowIcon size={16} /></L>
                                    </div>
                                </article>
                            );
                        })}
                    </Gallery>
                    <div className="container">
                        <p className="cc-fine"><Link href="/referenzen" className="cc-link">Alle Arbeiten ansehen</Link></p>
                    </div>
                </section>

                <section className="cc-sec">
                    <div className="container">
                        <div className="cc-head">
                            <h2>Leistungen und Preise</h2>
                            <p>Website, Google, KI-Suche und Anzeigen aus einer Hand. Eine Website ist der Anfang, danach messe ich Anfragen und schärfe nach, auf Wunsch dauerhaft.</p>
                        </div>
                        <div className="hp-services">
                            {services.map((s) => (
                                <Link key={s.title} href={s.href} className="hp-service" data-umami-event="home-service" data-umami-event-service={s.title}>
                                    <span className="hp-ico">{icons[s.icon]}</span>
                                    <h3>{s.title}</h3>
                                    <p>{s.desc}</p>
                                    <span className="hp-price">{s.price}</span>
                                </Link>
                            ))}
                        </div>
                        <p className="cc-fine"><Link href="/leistungen" className="cc-link">Alle Leistungen und Preise</Link></p>
                    </div>
                </section>

                <section className="cc-sec">
                    <div className="container">
                        <div className="cc-head">
                            <h2>Bewertungen</h2>
                            <p><a href={GOOGLE_REVIEWS} target="_blank" rel="noopener noreferrer" className="cc-link" data-umami-event="proof-google-rating">5,0 Sterne bei Google</a></p>
                        </div>
                        <div className="hp-reviews">
                            {reviews.map((r) => (
                                <figure key={r.name} className="hp-review">
                                    <Stars />
                                    <blockquote>{r.text}</blockquote>
                                    <figcaption>{r.name}</figcaption>
                                </figure>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="cc-sec cc-grain">
                    <div className="container">
                        <div className="cc-head">
                            <h2>Website per ChatGPT verwalten</h2>
                            <p>Sie schreiben im Chat, was sich ändern soll. Der Assistent ändert Ihre Website, Sie prüfen die Vorschau und geben frei. Anbindung ab 990 € einmalig.</p>
                        </div>
                        <SiteBuilder />
                        <div className="cc-hero-cta hp-chat-cta">
                            <Link href="/website-per-chat-verwalten" className="vx-btn vx-btn-dark" data-umami-event="home-chat-cta">Sofort-Check für Ihre Website <ArrowIcon /></Link>
                            <span>Kostenlos und unverbindlich</span>
                        </div>
                    </div>
                </section>

                <section className="cc-sec">
                    <div className="container hp-founder">
                        <Image src="/referenzen/vadim-shchepin-quadrat.webp" alt="Vadim Shchepin" width={640} height={640} sizes="200px" />
                        <div>
                            <h2>Direkt mit dem Entwickler</h2>
                            <p>Analyse, Code und Betreuung liegen bei mir, Sie haben einen festen Ansprechpartner. Braucht ein Projekt zusätzliche Expertise, etwa bei Design, Text oder Fotografie, hole ich geprüfte Spezialisten dazu. Der Schwerpunkt liegt auf Hamburg und dem Umland, Projekte in ganz Deutschland setze ich remote um.</p>
                            <p className="cc-fine"><strong>Vadim Shchepin</strong>, Webentwickler aus Hamburg, 10+ Jahre Erfahrung</p>
                        </div>
                    </div>
                </section>

                <section className="cc-sec">
                    <div className="container">
                        <div className="cc-head">
                            <h2>Fragen und Antworten</h2>
                        </div>
                        <FaqPanel items={faqItems} />
                    </div>
                </section>

                <section className="vx-cta-section hp-cta">
                    <div className="container">
                        <div id="cta" className="vx-cta shader-host">
                            <ShaderBackdrop scene="cta" />
                            <h2>Kostenloses Erstgespräch</h2>
                            <p>Sie beschreiben Ihr Projekt, ich antworte innerhalb von 24 Stunden mit einer Einschätzung und einem Festpreis.</p>
                            <div className="vx-actions">
                                <Link href="/kontakt" className="vx-btn vx-btn-light" data-umami-event="cta-click" data-umami-event-location="cta-section">Projekt anfragen</Link>
                                <a href="https://wa.me/4917632194754" target="_blank" rel="noopener noreferrer" className="vx-btn vx-btn-ghost" data-umami-event="whatsapp-click" data-umami-event-location="cta-section">WhatsApp</a>
                            </div>
                        </div>
                    </div>
                </section>
            </AutoLinks>
        </main>
    );
}
