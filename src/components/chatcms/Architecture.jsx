'use client';

import React, { useEffect, useState } from 'react';
import { ClaudeIcon, GeminiIcon, GptIcon, Logo } from './Icons';
import { useInView, useReducedMotion } from './hooks';

const GATE = [
    ['Login und Zugriff', 'Anmeldung über OAuth. Jede Verbindung lässt sich einzeln widerrufen.'],
    ['Rechte', 'Pro Assistent und System festgelegt: lesen, entwerfen, ändern.'],
    ['Geschäftskontext', 'Ihr Tonfall, Ihre Angebote und Regeln liegen bereit. Sie müssen nichts neu erklären.'],
    ['Freigaben', 'Kritische Aktionen warten auf Ihre ausdrückliche Bestätigung.'],
    ['Protokoll', 'Wer hat wann was ausgelöst. Nachvollziehbar und durchsuchbar.'],
    ['Backup und Rollback', 'Revisionen und Sicherungen, wo das System es zulässt.'],
    ['Systemverbindungen', 'Ein Auftrag kann mehrere Systeme betreffen, zum Beispiel Website und Google-Profil.'],
    ['Automatisierung', 'Wiederkehrende Aufgaben laufen nach Regeln, mit Freigabe an den richtigen Stellen.'],
];

const TARGETS = [
    ['Website und CMS', false, ['wordpress', 'nextdotjs']],
    ['Onlineshop', false, ['shopify', 'woocommerce', 'shopware']],
    ['Google-Dienste', false, ['googlesearchconsole', 'googlemybusiness', 'googleads', 'googleanalytics']],
    ['CRM', true],
    ['ERP', true],
    ['Projekte', true],
    ['Wissensdatenbank', true],
    ['E-Mail', true],
    ['Eigene Systeme', true],
];

export default function Architecture() {
    const reduced = useReducedMotion();
    const [ref, inView] = useInView(0.25);
    const [active, setActive] = useState(0);
    const [pinned, setPinned] = useState(false);

    useEffect(() => {
        if (reduced || !inView || pinned) return undefined;
        const id = setInterval(() => setActive((a) => (a + 1) % GATE.length), 1800);
        return () => clearInterval(id);
    }, [inView, pinned, reduced]);

    return (
        <div className="cc-arch" ref={ref}>
            <div className="cc-arch-label">Ihr gewohnter Arbeitsplatz</div>
            <div className="cc-arch-row cc-arch-llm">
                <div><GptIcon size={22} /> ChatGPT</div>
                <div><ClaudeIcon size={22} /> Claude</div>
                <div><GeminiIcon size={22} /> Gemini*</div>
            </div>
            <div className="cc-wire" aria-hidden="true"><i /><i /><i /></div>

            <div className="cc-gate">
                <div className="cc-gate-h">
                    <strong>KI-Connector</strong>
                    <span>Jede Anfrage läuft durch diese Schicht, unabhängig von dem, was der KI gesagt wird.</span>
                </div>
                <div className="cc-gate-grid">
                    {GATE.map(([n], i) => (
                        <button
                            type="button"
                            key={n}
                            className={`cc-gate-tile${active === i ? ' is-on' : ''}`}
                            onMouseEnter={() => { setActive(i); setPinned(true); }}
                            onFocus={() => { setActive(i); setPinned(true); }}
                            onMouseLeave={() => setPinned(false)}
                            onClick={() => { setActive(i); setPinned(true); }}
                        >
                            <span className="cc-gate-n">{String(i + 1).padStart(2, '0')}</span>{n}
                        </button>
                    ))}
                </div>
                <p className="cc-gate-d" key={active}>{GATE[active][1]}</p>
            </div>

            <div className="cc-wire" aria-hidden="true"><i /><i /><i /></div>
            <div className="cc-arch-label">Ihre Systeme</div>
            <div className="cc-arch-targets">
                {TARGETS.map(([n, opt, icons]) => (
                    <div key={n} className={opt ? 'is-opt' : ''}>
                        {icons && <span className="cc-ticons">{icons.map((i) => <Logo key={i} name={i} size={18} />)}</span>}
                        {n}
                        {opt && <em>auf Wunsch</em>}
                    </div>
                ))}
            </div>
            <p className="cc-fine">*Welche Assistenten und Funktionen verfügbar sind, hängt von deren Schnittstellen und Ihrem Zugang ab.</p>
        </div>
    );
}
