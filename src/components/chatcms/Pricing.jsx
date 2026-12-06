import React from 'react';
import Link from 'next/link';
import { CheckIcon } from './Icons';

const TIERS = [
    {
        k: 'bestand',
        name: 'Bestehende Website anbinden',
        price: 'ab 990 €',
        unit: 'einmalig',
        text: 'Ihr ChatGPT oder Claude arbeitet mit Ihrem vorhandenen System.',
        items: ['Prüfung der Schnittstellen', 'Rechte und Freigaben eingerichtet', 'Protokoll und Wiederherstellung, wo möglich', 'Einweisung in den Chat-Ablauf'],
        cta: 'Anbindung prüfen lassen',
    },
    {
        k: 'neu',
        name: 'Neue KI-native Website',
        price: 'ab 5.000 €',
        unit: 'einmalig',
        text: 'Website und Verwaltung aus einem Guss, von Anfang an für den Chat gebaut.',
        items: ['Eigenes KI-CMS mit Vorschau und Freigabe', 'Vollständige Versionshistorie', 'Design, Texte und SEO-Grundlage', 'Anbindung Ihres Assistenten'],
        cta: 'Neue Website besprechen',
        hot: true,
    },
    {
        k: 'ent',
        name: 'Individuelle Unternehmensintegration',
        price: 'ab 20.000 €',
        unit: 'nach Aufwand',
        text: 'Mehrere Systeme, eigene Funktionen und interne Abläufe in einem Zugang.',
        items: ['CRM, ERP, Projekte und Wissensdatenbank', 'Erweiterte Sicherheits- und Rechtekonzepte', 'Individuelle Funktionen und Automatisierung', 'Dutzende Stunden Konzeption und Umsetzung'],
        cta: 'Projekt anfragen',
    },
];

export default function Pricing() {
    return (
        <>
            <div className="cc-price-grid">
                {TIERS.map((t) => (
                    <div key={t.k} className={`cc-tier${t.hot ? ' is-hot' : ''}`}>
                        <h3>{t.name}</h3>
                        <div className="cc-tier-price"><b>{t.price}</b><span>{t.unit}</span></div>
                        <p>{t.text}</p>
                        <ul>
                            {t.items.map((i) => <li key={i}><CheckIcon size={13} /> {i}</li>)}
                        </ul>
                        <Link href="#check" className={`vx-btn${t.hot ? ' vx-btn-dark' : ''}`} data-umami-event={`ki-cms-tier-${t.k}`}>{t.cta}</Link>
                    </div>
                ))}
            </div>
            <p className="cc-fine cc-fine-c">
                Einrichtung einmalig, kein Pflicht-Abo. Hosting, Wartung und erweiterte Backups lassen sich separat vereinbaren. Kosten für KI-Assistenten und Drittanbieter kommen hinzu. Verbindlich wird der Preis nach der kostenlosen Ersteinschätzung.
            </p>
        </>
    );
}
