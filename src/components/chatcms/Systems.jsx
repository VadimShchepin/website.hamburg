'use client';

import React, { useState } from 'react';
import { CheckIcon } from './Icons';

const STD = [
    { n: 'WordPress', i: 'wordpress', d: 'Seiten, Beiträge, SEO-Felder' },
    { n: 'WooCommerce', i: 'woocommerce', d: 'Produkte, Kategorien, Angebote' },
    { n: 'Shopify', i: 'shopify', d: 'Produkte, Sammlungen, Texte' },
    { n: 'Shopware', i: 'shopware', d: 'Shop-Inhalte und Produktdaten' },
    { n: 'Next.js', i: 'nextdotjs', d: 'Eigene Websites und Anwendungen' },
    { n: 'Eigene Systeme', i: null, d: 'Alles mit Schnittstelle, vom Branchenprogramm bis zur Datenbank' },
];

const MODES = {
    bestand: {
        tab: 'Vorhandene Website',
        h: 'Anbindung an vorhandene Systeme',
        p: 'Mit den gängigen Systemen arbeite ich bereits. Für alles andere, vom Branchenprogramm bis zur eigenen Datenbank, entwickle ich eine Anbindung über deren Schnittstelle. Ein Wechsel des CMS ist nicht nötig.',
    },
    neu: {
        tab: 'Neue Website',
        h: 'KI-natives CMS für neue Websites',
        p: 'Das KI-native CMS ist von Anfang an auf die Arbeit mit KI ausgelegt: Vorschau vor jeder Änderung, Freigaben, vollständige Versionshistorie und Wiederherstellung per Zuruf.',
    },
};

export default function Systems() {
    const [mode, setMode] = useState('bestand');
    const [hover, setHover] = useState(null);
    const m = MODES[mode];
    return (
        <div className="cc-sys">
            <div className="cc-tabs cc-tabs-wide" role="tablist">
                {Object.entries(MODES).map(([k, v]) => (
                    <button key={k} type="button" role="tab" aria-selected={mode === k} className={mode === k ? 'is-on' : ''} onClick={() => setMode(k)}>
                        {v.tab}
                    </button>
                ))}
            </div>
            <div className="cc-sys-body" key={mode}>
                <div className="cc-sys-copy cc-in">
                    <h3>{m.h}</h3>
                    <p>{m.p}</p>
                    {mode === 'bestand' && (
                        <p className="cc-sys-hint">{hover ? <><strong>{hover.n}:</strong> {hover.d}</> : 'Auf ein System zeigen, um zu sehen, was angebunden wird.'}</p>
                    )}
                    {mode === 'neu' && (
                        <ul className="cc-ticks">
                            {['Vorschau und Freigabe vor jeder Veröffentlichung', 'Jede Änderung ist eine neue Revision', 'Zurück zu früheren Ständen, ohne Entwickler', 'Gebaut für ChatGPT, Claude und weitere Assistenten'].map((t) => (
                                <li key={t}><CheckIcon size={14} /> {t}</li>
                            ))}
                        </ul>
                    )}
                </div>
                <div className="cc-sys-grid">
                    {STD.map((s, i) => (
                        <button
                            type="button"
                            key={s.n}
                            className={`cc-logo cc-in${mode === 'neu' ? ' is-dim' : ''}`}
                            style={{ animationDelay: `${i * 0.06}s` }}
                            onMouseEnter={() => setHover(s)}
                            onFocus={() => setHover(s)}
                            onMouseLeave={() => setHover(null)}
                        >
                            {s.i ? <img src={`/logos/${s.i}.svg`} alt="" width={s.i === 'woocommerce' ? 72 : 32} height={s.i === 'woocommerce' ? 33 : 32} /> : <span className="cc-code">{'{ }'}</span>}
                            <span>{s.n}</span>
                        </button>
                    ))}
                    <div className={`cc-logo cc-own cc-in${mode === 'neu' ? ' is-hot' : ''}`} style={{ animationDelay: '.4s' }}>
                        <img src="/logo_blue_transparent.webp" alt="" width="34" height="34" />
                        <span><strong>KI-natives CMS</strong><em>Von Grund auf für den Chat entwickelt</em></span>
                    </div>
                </div>
            </div>
        </div>
    );
}
