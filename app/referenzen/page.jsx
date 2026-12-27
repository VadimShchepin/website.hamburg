import '../../src/styles/chatcms.css';
import Link from 'next/link';
import Image from 'next/image';
import { Geist } from 'next/font/google';
import AutoLinks from '../../src/components/AutoLinks';
import ShaderBackdrop from '../../src/components/shaders/ShaderBackdrop';
import { ArrowIcon } from '../../src/components/chatcms/Icons';
import { Clip } from '../../src/components/chatcms/HomeWork';
import { pick } from '../../src/data/work';
import { BUSINESS } from '../../src/lib/schema';

const sans = Geist({ subsets: ['latin'], variable: '--cp-sans', display: 'swap' });

const DESCRIPTION = 'Websites, Shops und Apps für Unternehmen in Hamburg, mit echten Vorschauen. Blitz Hamburg von 24 auf 374 Google-Klicks im Monat, KinderAlbum von 23 auf 792.';

export const metadata = {
    title: 'Referenzen: Webdesign, SEO & Google Ads aus Hamburg',
    description: DESCRIPTION,
    alternates: { canonical: 'https://webseite.hamburg/referenzen' },
    openGraph: {
        siteName: 'webseite.hamburg',
        locale: 'de_DE',
        title: 'Referenzen: Webdesign, SEO & Google Ads aus Hamburg',
        description: DESCRIPTION,
        url: 'https://webseite.hamburg/referenzen',
        type: 'website',
    },
};

const groups = [
    {
        id: 'case-studies',
        title: 'Case Studies mit Zahlen',
        text: 'Website, Suchmaschine und Anzeigen über mehrere Monate betreut. Die Zahlen stammen aus Google Search Console und Google Ads, die Herleitung steht in der jeweiligen Case Study.',
        items: pick(['blitz', 'kinderalbum', 'glsommer', 'dybeauty']),
    },
    {
        id: 'software',
        title: 'Software',
        text: 'Anwendungen für Arbeitsabläufe, die über eine Website hinausgehen.',
        items: pick(['glapp', 'solovei']),
    },
    {
        id: 'websites',
        title: 'Websites',
        text: 'Websites für Kanzleien, Dienstleister und Selbstständige, alle live.',
        items: pick(['hejzel', 'arina', 'lina', 'gluecksmomente', 'aiseo']),
    },
    {
        id: 'studien',
        title: 'Designstudien und Eigenprojekte',
        text: 'Entwürfe ohne Auftrag und eigene Produkte. Hier probiere ich aus, was später in Kundenprojekte einfließt.',
        items: pick(['vitrine', 'fleetwind', 'manetec', 'mitkinder', 'typeexplore']),
    },
];

function Tile({ p }) {
    const ext = p.href.startsWith('http');
    const L = ext ? 'a' : Link;
    const lp = ext ? { target: '_blank', rel: 'noopener noreferrer' } : {};
    return (
        <article className="rf-tile">
            <L href={p.href} {...lp} className="hp-slide-media" tabIndex={-1} aria-hidden="true">
                {p.clip
                    ? <Clip src={`${p.clip}.mp4`} poster={`${p.clip}.webp`} w={1280} h={720} label={`${p.client}: ${p.what}`} />
                    : <Image src={p.image} alt="" width={1280} height={720} sizes="(max-width: 900px) 92vw, 580px" />}
            </L>
            <div className="hp-slide-text">
                <h3>{p.client}</h3>
                <p>{p.what}</p>
                {p.result && <p className="rf-result">{p.result}</p>}
                <L href={p.href} {...lp} className="hp-more" data-umami-event="referenzen-project" data-umami-event-client={p.client}>{p.cta} <ArrowIcon size={16} /></L>
            </div>
        </article>
    );
}

export default function ReferenzenPage() {
    const all = groups.flatMap((g) => g.items);
    const collectionJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Referenzen: Webdesign, SEO & Google Ads aus Hamburg',
        description: DESCRIPTION,
        url: 'https://webseite.hamburg/referenzen',
        publisher: BUSINESS,
        mainEntity: {
            '@type': 'ItemList',
            itemListElement: all.map((p, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: p.client,
                url: p.href.startsWith('http') ? p.href : `https://webseite.hamburg${p.href}`,
            })),
        },
    };
    const breadcrumbJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://webseite.hamburg/' },
            { '@type': 'ListItem', position: 2, name: 'Referenzen', item: 'https://webseite.hamburg/referenzen' },
        ],
    };

    return (
        <main className={`cc cp vx hp rf ${sans.variable}`}>
            <AutoLinks path="/referenzen">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }} />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

                <section className="rf-hero">
                    <div className="container">
                        <h1>Referenzen: Websites und Projekte aus Hamburg</h1>
                        <p className="cc-lead">Jede Vorschau zeigt die echte Website oder App. Bei den Case Studies stehen die Ergebnisse aus Google Search Console und Google Ads dabei.</p>
                        <div className="cc-hero-cta">
                            <Link href="/kontakt" className="vx-btn vx-btn-dark" data-umami-event="cta-click" data-umami-event-location="referenzen-hero">Projekt anfragen <ArrowIcon /></Link>
                        </div>
                    </div>
                </section>

                {groups.map((g) => (
                    <section key={g.id} id={g.id} className="cc-sec">
                        <div className="container">
                            <div className="cc-head">
                                <h2>{g.title}</h2>
                                <p>{g.text}</p>
                            </div>
                            <div className="rf-grid">
                                {g.items.map((p) => <Tile key={p.key} p={p} />)}
                            </div>
                            {g.id === 'software' && (
                                <p className="rf-more">
                                    Ohne Vorschau: <Link href="/referenzen/pest-control-saas" className="cc-link" data-umami-event="referenzen-project" data-umami-event-client="Pest Control SaaS">Pest Control SaaS</Link>, eine Software für Schädlingsbekämpfer mit Offline-App für Techniker. Sie läuft nicht öffentlich, die Case Study beschreibt den Aufbau. Ebenfalls ohne öffentliche Vorschau: der <Link href="/referenzen/website-per-chat" className="cc-link" data-umami-event="referenzen-project" data-umami-event-client="Fahrschule">Pilot mit einer Fahrschule</Link>, deren neue Kursseiten im Chat entstanden sind.
                                </p>
                            )}
                        </div>
                    </section>
                ))}

                <section className="vx-cta-section hp-cta">
                    <div className="container">
                        <div id="cta" className="vx-cta shader-host">
                            <ShaderBackdrop scene="cta" />
                            <h2>Kostenloses Erstgespräch</h2>
                            <p>Sie beschreiben Ihr Projekt, ich antworte innerhalb von 24 Stunden mit einer ersten Einschätzung. Den Festpreis erhalten Sie nach dem Gespräch schriftlich.</p>
                            <div className="vx-actions">
                                <Link href="/kontakt" className="vx-btn vx-btn-light" data-umami-event="cta-click" data-umami-event-location="referenzen-cta">Projekt anfragen</Link>
                                <a href="https://wa.me/4917632194754" target="_blank" rel="noopener noreferrer" className="vx-btn vx-btn-ghost" data-umami-event="whatsapp-click" data-umami-event-location="referenzen-cta">WhatsApp</a>
                            </div>
                        </div>
                    </div>
                </section>
            </AutoLinks>
        </main>
    );
}
