// Options of the price picker on /leistungen/website-erstellen-lassen. The contact form
// reads the same keys from ?umfang=, so only known options reach the message field.
// Prices must match /leistungen.
export const SITES = [
    { key: 'start', label: 'Website-Start', hint: 'Eine Seite, bewährtes Layout', price: 1500, time: '2 bis 5 Arbeitstage' },
    { key: 'landingpage', label: 'Landingpage', hint: 'Eine Seite, eigenes Design', price: 2900, time: '2 bis 3 Wochen' },
    { key: 'unternehmen', label: 'Unternehmenswebsite', hint: 'Mehrere Seiten mit CMS', price: 4500, time: '4 bis 6 Wochen' },
];
export const EXTRAS = [
    { key: 'sprache', label: 'Weitere Sprache' },
    { key: 'buchung', label: 'Buchungssystem' },
    { key: 'seo', label: 'SEO-Betreuung', monthly: 1000 },
    { key: 'ads', label: 'Google Ads', once: 700, monthly: 500 },
];
export const euro = (n) => `${String(n).replace(/\B(?=(\d{3})+$)/g, '.')} €`;

export function scopeMessage(param) {
    const keys = String(param || '').split(',');
    const site = SITES.find((s) => keys.includes(s.key));
    if (!site) return '';
    const extras = EXTRAS.filter((e) => keys.includes(e.key)).map((e) => e.label);
    return `Gewünschter Umfang: ${[site.label, ...extras].join(', ')}.\n`;
}
