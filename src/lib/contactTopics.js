// Topics of the project form. Shared by the form (ProjectForm.jsx) and /api/contact,
// which accepts only topics, fields and options listed here.
// Link to a preselected topic with /kontakt?thema=<key>.
const website = { name: 'website', label: 'Adresse Ihrer Website', type: 'url', placeholder: 'www.ihre-website.de' };
const systeme = { name: 'systeme', label: 'Welche Programme verwenden Sie bereits?', type: 'text', placeholder: 'z. B. Outlook, Excel, WordPress, sevdesk' };
const haeufigkeit = { name: 'haeufigkeit', label: 'Wie häufig fällt die Aufgabe an?', type: 'choice', options: ['Täglich', 'Wöchentlich', 'Monatlich', 'Unregelmäßig'] };

export const TOPICS = [
    { key: 'website-neu', label: 'Neue Website', message: 'Worum geht es auf der Website?', fields: [
        { name: 'verwaltung', label: 'Wie möchten Sie die Website später pflegen?', type: 'choice', options: ['Per ChatGPT oder Claude', 'Mit einem CMS', 'Das übernehmen Sie für mich', 'Weiß ich noch nicht'] },
    ] },
    { key: 'website-bestehend', label: 'Website kostenlos prüfen lassen', message: 'Was soll an Ihrer Website besser werden?', fields: [website] },
    { key: 'onlineshop', label: 'Onlineshop', message: 'Was verkaufen Sie, und was fehlt heute?', fields: [
        website,
        { name: 'shopsystem', label: 'Shopsystem', type: 'choice', options: ['Shopify', 'WooCommerce', 'Shopware', 'Anderes', 'Noch keins'] },
    ] },
    { key: 'ki', label: 'KI-Integration', message: 'Welche Aufgabe soll der Assistent übernehmen?', fields: [
        systeme,
        { name: 'assistent', label: 'Welchen Assistenten nutzen Sie?', type: 'choice', options: ['ChatGPT', 'Claude', 'Gemini', 'Noch keinen'] },
    ] },
    { key: 'automatisierung', label: 'Abläufe automatisieren', message: 'Welche Aufgabe möchten Sie vereinfachen?', fields: [systeme, haeufigkeit] },
    { key: 'software', label: 'Individuelle Software', message: 'Was soll die Software können?', fields: [
        { name: 'nutzer', label: 'Wer arbeitet damit?', type: 'text', placeholder: 'z. B. drei Personen im Büro, acht unterwegs' },
        systeme,
    ] },
    { key: 'marketing', label: 'SEO und Google Ads', message: 'Was möchten Sie erreichen?', fields: [website] },
    { key: 'partner', label: 'Zusammenarbeit als Partner', message: 'Wie stellen Sie sich die Zusammenarbeit vor?', fields: [
        { name: 'branche', label: 'Welche Unternehmen betreuen Sie?', type: 'text', placeholder: 'z. B. Handwerksbetriebe als IT-Dienstleister' },
    ] },
    { key: 'unsicher', label: 'Ich bin mir noch nicht sicher', message: 'Beschreiben Sie kurz Ihre Situation.', fields: [] },
];

export const topicByKey = (key) => TOPICS.find((t) => t.key === key);
export const isEmail = (v) => /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/.test(v);
export const isPhone = (v) => v.replace(/\D/g, '').length >= 5;
