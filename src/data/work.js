// Real projects, shared by the start page gallery and /referenzen.
// Media: clip = muted mp4 + poster (last frame) in /referenzen/home/clips/<key>,
// image = still in /referenzen/home/<key>.webp. Real screenshots only, no illustrations.
// result: one line with a measured number, only where the case study backs it up.

const C = '/referenzen/home/clips/';
const S = '/referenzen/home/';

export const projects = {
    hejzel: { client: 'Steuerberater Marek Hejzel', what: 'Kanzlei in Hamburg, Website auf Deutsch, Polnisch und Englisch', clip: `${C}hejzel`, href: 'https://stb-hejzel.de/', cta: 'Website ansehen' },
    blitz: { client: 'Blitz Hamburg', what: 'Entrümpelung und Haushaltsauflösung in Hamburg', image: `${S}blitz.webp`, href: '/referenzen/blitz-hamburg', cta: 'Case Study lesen', result: 'Organische Google-Klicks: 24 im April, 374 im September 2026' },
    lina: { client: 'Lina Wissen', what: 'Hochzeitsfotografin in der Pfalz', clip: `${C}lina`, href: 'https://www.linawissen.com/', cta: 'Website ansehen' },
    glsommer: { client: 'GL Sommer', what: 'Gartenpflege und Gartenbau in Hamburg, Website und Google Ads', clip: `${C}glsommer`, href: '/referenzen/gl-sommer', cta: 'Case Study lesen', result: 'Kosten je Kontaktaktion in Google Ads: 27,15 € (Januar bis März), 11,06 € (April bis September 2026)' },
    glapp: { client: 'GL Sommer: Angebote per Sprache', what: 'App für Büro und Baustelle, Angebotsentwurf aus dem Diktat. Demo mit Beispieldaten', image: `${S}glapp.webp`, href: '/referenzen/angebote-per-sprache', cta: 'Demo ausprobieren' },
    kinderalbum: { client: 'KinderAlbum', what: 'DSGVO-konforme Foto-Plattform für Schulen und Kitas, als Website und iOS-App', clip: `${C}kinderalbum`, href: '/referenzen/kinderalbum', cta: 'Case Study lesen', result: 'Organische Google-Klicks: 23 im Februar, 792 im September 2026' },
    dybeauty: { client: 'DYBeauty', what: 'K-Beauty-Shop auf Shopify, Produkt- und Kategorieseiten', clip: `${C}dybeauty`, href: '/referenzen/dybeauty', cta: 'Case Study lesen', result: 'Google-Impressionen: 23.353 im Februar, 56.651 im September 2026' },
    aiseo: { client: 'aiseo.hamburg', what: 'Eigenprojekt: Beratung für Sichtbarkeit in ChatGPT, Perplexity und Gemini', clip: `${C}aiseo`, href: 'https://aiseo.hamburg/', cta: 'Website ansehen' },
    arina: { client: 'Arina Hertle', what: 'Gründungsberatung auf Deutsch, Englisch und Russisch', clip: `${C}arina`, href: 'https://www.arina-hertle.de/', cta: 'Website ansehen' },
    solovei: { client: 'Solovei Beauty Co.', what: 'Beauty-Coworking in Hamburg, Website in drei Sprachen mit Raumbuchung und eigenem CMS', image: `${S}solovei.webp`, href: '/referenzen/solovei-beauty', cta: 'Case Study lesen' },
    gluecksmomente: { client: 'Glücksmomente Events', what: 'Eventplanerin Josie Eberlein aus Hamburg', image: `${S}gluecksmomente.webp`, href: '/referenzen/glucksmomente-events', cta: 'Case Study lesen' },
    vitrine: { client: 'Vitrine der Nacht', what: 'Designstudie für DYBeauty: zehn Produkte in beleuchteten Nischen', clip: `${C}vitrine`, href: 'https://dybeauty-vitrine.vercel.app/', cta: 'Interaktive Demo ansehen' },
    fleetwind: { client: 'Backstube Fleetwind', what: 'Designstudie für eine Bäckerei: Sorte wählen, Preis sehen, vorbestellen', clip: `${C}fleetwind`, href: 'https://backstube-fleetwind.vercel.app', cta: 'Interaktive Demo ansehen' },
    manetec: { client: 'Manetec', what: 'Designstudie für Schädlingsbekämpfung in Hotels und Gastronomie, mit KI-Risikoanalyse', image: `${S}manetec.webp`, href: '/referenzen/manetec', cta: 'Case Study lesen' },
    mitkinder: { client: 'mit-kinder.de', what: 'Eigenprojekt: Ausflüge und Aktivitäten für Familien auf der Karte, mit KI-Assistent', image: `${S}mitkinder.webp`, href: '/referenzen/mit-kinder', cta: 'Case Study lesen' },
    typeexplore: { client: 'TypeExplore AI', what: 'Eigenprojekt: Tipptrainer, der Übungstexte zu jedem Thema schreibt', image: `${S}typeexplore.webp`, href: '/referenzen/typeexplore-ai', cta: 'Case Study lesen' },
};

export const pick = (keys) => keys.map((key) => ({ key, ...projects[key] }));
