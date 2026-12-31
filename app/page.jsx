import '../src/styles/chatcms.css';
import '../src/styles/software.css';
import Link from 'next/link';
import Image from 'next/image';
import { Geist } from 'next/font/google';
import AutoLinks from '../src/components/AutoLinks';
import Snowfall from '../src/components/Snowfall';
import FaqPanel from '../src/components/chatcms/FaqPanel';
import SiteBuilder from '../src/components/chatcms/SiteBuilder';
import ShaderBackdrop from '../src/components/shaders/ShaderBackdrop';
import { ArrowIcon } from '../src/components/chatcms/Icons';
import { Clip, Gallery } from '../src/components/chatcms/HomeWork';
import { pick } from '../src/data/work';

const sans = Geist({ subsets: ['latin'], variable: '--cp-sans', display: 'swap' });

const GOOGLE_REVIEWS = 'https://share.google/Ta1IQevSFQFxhXvvn';

// Real Google reviews
const reviews = [
    { name: 'ZumaXX', text: 'Ausgezeichneter Webentwickler! Er hat die Arbeit qualitativ hochwertig und termingerecht erledigt. Sehr zu empfehlen!' },
    { name: 'Alexey Karasev', text: 'Vadim hat super Arbeit geleistet. Er hat sehr schnell zugestimmt, sich mit mir getroffen und alles professionell umgesetzt.' },
    { name: 'steiko', text: 'Schnelle Umsetzung und kompetente, kundenorientierte Beratung! Kann ich nur empfehlen!' },
];

// Selected work for the horizontal gallery (data in src/data/work.js, shared with /referenzen).
// Hejzel sits in the hero. Numbers live in the case studies, not here.
const work = pick(['glapp', 'kinderalbum', 'blitz', 'lina', 'glsommer', 'dybeauty', 'aiseo', 'arina', 'vitrine', 'fleetwind']);

const I = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' };
const icons = {
    web: <svg width="30" height="30" viewBox="0 0 24 24" {...I} aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M3 9h18M7 14h6" /></svg>,
    seo: <svg width="30" height="30" viewBox="0 0 24 24" {...I} aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.2-4.2M8.5 12.5l2-2 1.5 1.5 2-2.5" /></svg>,
    ai: <svg width="30" height="30" viewBox="0 0 24 24" {...I} aria-hidden="true"><path d="M5 5h14a2 2 0 012 2v8a2 2 0 01-2 2h-7l-4 3v-3H5a2 2 0 01-2-2V7a2 2 0 012-2z" /><path d="M9 10h6M9 13h3" /></svg>,
    ads: <svg width="30" height="30" viewBox="0 0 24 24" {...I} aria-hidden="true"><path d="M4 19V10M10 19V5M16 19v-7M22 19H2" /></svg>,
    code: <svg width="30" height="30" viewBox="0 0 24 24" {...I} aria-hidden="true"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></svg>,
    chat: <svg width="30" height="30" viewBox="0 0 24 24" {...I} aria-hidden="true"><path d="M4 6a2 2 0 012-2h12a2 2 0 012 2v9a2 2 0 01-2 2H10l-5 4v-4a2 2 0 01-1-2V6z" /><path d="M8 9l2 2-2 2M12 13h4" /></svg>,
};

// Prices follow the canonical price list (/leistungen).
const directions = [
    { title: 'Websites und Onlineshops', desc: 'Neue Website, Relaunch oder Shop, individuell entwickelt und für Google vorbereitet.', price: 'Website ab 1.500 €', href: '/leistungen/webdesign', icon: 'web' },
    { title: 'KI-Integration und Automatisierung', desc: 'ChatGPT oder Claude mit Website, Shop und Software verbinden. Wiederkehrende Aufgaben laufen automatisch, Sie geben frei.', price: 'Website-Anbindung ab 990 €', href: '/leistungen/ki-integration', icon: 'chat' },
    { title: 'Individuelle Software', desc: 'Web-Apps, Buchungssysteme und interne Werkzeuge für Abläufe, die keine fertige Software abdeckt.', price: 'Festpreis nach Ersteinschätzung', href: '/leistungen/softwareentwicklung', icon: 'code' },
];
const marketing = [
    { title: 'SEO', desc: 'Bei Google gefunden werden, wenn Kunden in Hamburg suchen.', price: 'ab 1.000 € im Monat', href: '/leistungen/seo', icon: 'seo' },
    { title: 'AI SEO', desc: 'Empfohlen werden, wenn Kunden ChatGPT, Perplexity oder Gemini fragen.', price: 'Sprint ab 1.500 €', href: '/leistungen/ai-seo', icon: 'ai' },
    { title: 'Google Ads', desc: 'Anzeigen für Menschen, die gerade suchen. Sie sehen, was eine Anfrage kostet.', price: 'Setup ab 700 €', href: '/leistungen/google-ads', icon: 'ads' },
];

const faqItems = [
    { q: 'Was kostet eine professionelle Website?', a: 'Eine Website kostet bei mir ab 1.500 Euro (Website-Start), eine individuell gestaltete Conversion Landingpage ab 2.900 Euro, eine mehrseitige Unternehmenswebsite ab 4.500 Euro. Den finalen Festpreis erhalten Sie nach dem kostenlosen Erstgespräch schriftlich und ohne versteckte Kosten.' },
    { q: 'Wie lange dauert die Erstellung einer Website?', a: 'Der Website-Start ist in 2 bis 5 Arbeitstagen online, eine individuell gestaltete Landingpage in 2 bis 3 Wochen, eine mehrseitige Website in 4 bis 6 Wochen. Abhängig von Umfang und Ihrem Feedback-Tempo.' },
    { q: 'Was kosten KI-Integration und individuelle Software?', a: 'Die Anbindung einer bestehenden Website an ChatGPT oder Claude beginnt bei 990 Euro einmalig. Für einzelne Abläufe und eigene Software erhalten Sie nach einer kostenlosen Ersteinschätzung einen Festpreis. Integrationen über mehrere Unternehmenssysteme beginnen bei 20.000 Euro.' },
    { q: 'Wie schnell sehe ich SEO-Ergebnisse?', a: 'Erste messbare Verbesserungen typischerweise nach 4 bis 8 Wochen. Volle Wirkung nach 3 bis 6 Monaten. Sie erhalten monatliche Reports mit echten Zahlen.' },
    { q: 'Gibt es lange Vertragslaufzeiten?', a: 'Nur bei SEO. Websites sind Festpreisprojekte. Die SEO-Betreuung hat eine Mindestlaufzeit von 3 Monaten und ist danach monatlich kündbar, die Google-Ads-Betreuung ist von Anfang an monatlich kündbar. Ihre Daten, Zugänge und Ihre Website gehören Ihnen.' },
];

export const metadata = {
    title: 'Webdesign Hamburg, Software & KI | webseite.hamburg',
    description: 'Webdesign in Hamburg direkt vom Entwickler: Websites ab 1.500 €, KI-Integration und individuelle Software für Ihre Abläufe. 5,0 Sterne bei Google.',
    alternates: { canonical: 'https://webseite.hamburg' },
    openGraph: {
        siteName: 'webseite.hamburg',
        locale: 'de_DE',
        title: 'Webdesign Hamburg, Software & KI | webseite.hamburg',
        description: 'Webdesign, Softwareentwicklung und KI-Integration für Unternehmen in Hamburg, dazu SEO und Google Ads. Direkt vom Entwickler.',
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

function ServiceCard({ s }) {
    return (
        <Link href={s.href} className="hp-service" data-umami-event="home-service" data-umami-event-service={s.title}>
            <span className="hp-ico">{icons[s.icon]}</span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <span className="hp-price">{s.price}</span>
        </Link>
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
        serviceType: ['Webdesign', 'Softwareentwicklung', 'KI-Integration', 'Prozessautomatisierung', 'SEO', 'AI SEO', 'Google Ads'],
        description: 'Webdesign, Softwareentwicklung und KI-Integration für Unternehmen in Hamburg, dazu SEO und Google Ads. Direkt vom Entwickler.',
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
                    <Snowfall className="hp-snow" />
                    <div className="hp-hero-grid">
                        <div className="hp-hero-copy">
                            <h1>Webdesign, Software und <span className="sw-nb">KI-Integration</span> aus Hamburg</h1>
                            <p className="cc-lead">Ich entwickle Websites und Software für Unternehmen und verbinde bestehende Systeme mit KI. Von der Planung bis zur Betreuung arbeiten Sie direkt mit mir.</p>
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
                            <h2>Leistungen und Preise</h2>
                            <p>Drei Schwerpunkte, dazu Marketing, damit neue Kunden Sie finden.</p>
                        </div>
                        <div className="hp-main">{directions.map((d) => <ServiceCard key={d.title} s={d} />)}</div>
                        <div className="hp-services hp-marketing">{marketing.map((m) => <ServiceCard key={m.title} s={m} />)}</div>
                        <p className="cc-fine hp-price-links"><Link href="/leistungen" className="cc-link">Alle Leistungen und Preise</Link> <Link href="/leistungen/website-erstellen-lassen" className="cc-link">Website zum Festpreis: was enthalten ist</Link></p>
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
                            <p>Sie beschreiben Ihr Projekt, ich antworte innerhalb von 24 Stunden mit einer ersten Einschätzung. Den Festpreis erhalten Sie nach dem Gespräch schriftlich.</p>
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
