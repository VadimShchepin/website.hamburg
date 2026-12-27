import React from 'react';
import Link from 'next/link';

const allServices = [
    { slug: 'webdesign', title: 'Webdesign & Entwicklung', desc: 'Schnelle, konversionsstarke Websites', price: 'Ab 1.500' },
    { slug: 'e-commerce-entwicklung', title: 'E-Commerce Entwicklung', desc: 'Shops für Shopify, Shopware & WooCommerce', price: 'Auf Anfrage' },
    { slug: 'seo', title: 'SEO & Lokale Sichtbarkeit', desc: 'Gefunden werden bei Google & Maps', price: 'Ab 1.000/Mt.' },
    { slug: 'conversion-optimierung', title: 'Conversion-Optimierung', desc: 'Mehr Anfragen aus vorhandenem Traffic', price: 'Ab 2.400' },
    { slug: 'ai-seo', title: 'AI SEO', desc: 'Sichtbar in ChatGPT & Perplexity', price: 'Sprint ab 1.500' },
    { slug: 'google-ads', title: 'Google & Local Ads', desc: 'Sofort Anfragen über bezahlte Suche', price: 'Ab 500/Mt.' },
    { slug: 'chatgpt-ads', title: 'ChatGPT Ads', desc: 'Werbung in ChatGPT, neu in Deutschland', price: 'Ab 1.000/Mt.' },
    { slug: 'website-per-chat', href: '/website-per-chat-verwalten', title: 'Website per ChatGPT verwalten', desc: 'Änderungen im Chat, mit Vorschau und Freigabe', price: 'Ab 990' },
    { slug: 'ki-integration', title: 'KI-Integration', desc: 'ChatGPT oder Claude mit Ihren Systemen verbinden', price: 'Ab 990' },
    { slug: 'softwareentwicklung', title: 'Softwareentwicklung', desc: 'Web-Apps und interne Werkzeuge', price: 'Festpreis' },
    { slug: 'website-audit', title: 'Website-Audit', desc: 'Kostenlose Analyse Ihrer Website', price: 'Kostenlos' },
];

export default function RelatedServices({ exclude }) {
    const related = allServices.filter(s => s.slug !== exclude);
    return (
        <section className="related-services section light-bg">
            <div className="container">
                <div className="section-header text-center">
                    <p className="section-kicker animate-up">Weitere Leistungen</p>
                    <h2 className="section-title animate-up">Passt auch zu Ihrem Projekt.</h2>
                </div>
                <div className="related-grid">
                    {related.map((s, i) => (
                        <Link key={s.slug} href={s.href || `/leistungen/${s.slug}`} className={`related-card animate-up delay-${(i % 3) + 1}`}>
                            <h3>{s.title}</h3>
                            <p>{s.desc}</p>
                            <span className="related-price">{s.price}</span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
