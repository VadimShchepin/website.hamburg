'use client';

import React, { useMemo, useState } from 'react';
import ChatPlayer, { PreviewCard, Success } from './ChatPlayer';
import { LLM } from './Icons';
import { useInView, useReducedMotion } from './hooks';

const SERVICES = [
    ['Prophylaxe', 'Vorsorge, die Zeit lässt'],
    ['Zahnreinigung', 'Gründlich und schonend'],
    ['Bleaching', 'Natürlich helle Zähne'],
];
const PRICES = [
    ['Professionelle Zahnreinigung', 'ab 89 €'],
    ['Kontrolluntersuchung', 'Kassenleistung'],
    ['Prophylaxe-Paket', '149 €'],
    ['Bleaching', '290 €'],
];

function Site({ stage }) {
    const dark = stage >= 4;
    const prices = stage >= 4;
    const built = stage >= 2;
    return (
        <div className={`sb-site${dark ? ' is-dark' : ''}`}>
            <div className="sb-nav">
                <span className="sb-logo"><i />Praxis Lindner</span>
                <span className="sb-links"><span>Leistungen</span><span>Team</span>{prices && <span className="cc-in">Preise</span>}<span>Kontakt</span></span>
                <b>Termin buchen</b>
            </div>
            {stage < 1 ? (
                <div className="cc-skel"><i style={{ width: '60%' }} /><i style={{ width: '90%' }} /><i style={{ width: '50%' }} /></div>
            ) : prices ? (
                <div className="sb-page cc-in" key="preise">
                    <h3>Preise</h3>
                    <p>Transparent, vor jeder Behandlung besprochen.</p>
                    <ul className="sb-prices">
                        {PRICES.map(([a, b]) => <li key={a}><span>{a}</span><b>{b}</b></li>)}
                    </ul>
                </div>
            ) : (
                <div className="sb-page" key="start">
                    <div className="sb-hero cc-in">
                        <div>
                            <h3>Zahnmedizin, die sich Zeit nimmt.</h3>
                            <p>Ihre Praxis in Hamburg-Eppendorf. Ruhig, gründlich und mit festen Terminen.</p>
                            <div className="sb-btns"><b>Termin buchen</b><span>Leistungen</span></div>
                        </div>
                        <div className="sb-art" aria-hidden="true"><i /><i /></div>
                    </div>
                    {built && (
                        <div className="sb-cards cc-in">
                            {SERVICES.map(([a, b]) => <div key={a}><strong>{a}</strong><span>{b}</span></div>)}
                        </div>
                    )}
                    {built && <div className="sb-strip cc-in">Eppendorfer Weg 12 · Mo bis Fr 8 bis 18 Uhr · 040 123 456</div>}
                </div>
            )}
        </div>
    );
}

export default function SiteBuilder() {
    const reduced = useReducedMotion();
    const [ref, inView] = useInView(0.2);
    const [stage, setStage] = useState(0);
    const [llm, setLlm] = useState('chatgpt');
    const bot = LLM[llm].label;

    const script = useMemo(() => [
        { u: 'Baue mir eine Website für meine Zahnarztpraxis in Hamburg-Eppendorf. Ruhig, hell, mit Terminbuchung.' },
        { tool: 'webseite.hamburg verwendet', a: (<><p>Die Website ist angelegt: Startseite mit Leistungen, Kontaktzeile und Terminbuchung. Die Vorschau ist bereit.</p><PreviewCard name="Praxis Lindner" rev="Revision 1 · Entwurf" label="Vorschau öffnen" /></>), wait: 1400 },
        { u: 'Füge eine Seite Preise hinzu und mach das Grün etwas dunkler.' },
        { tool: 'webseite.hamburg verwendet', a: (<p><strong>Erledigt.</strong> Die Seite Preise ist angelegt, die Farbe ist angepasst. Soll ich die Website veröffentlichen?</p>), wait: 1200 },
        { u: 'Ja, veröffentlichen.' },
        { perm: { q: `${bot} die Verwendung von webseite.hamburg erlauben?`, text: 'Die Website mit zwei Seiten wird veröffentlicht.' } },
        { a: <Success title="Website ist live" link="praxis-lindner.de" items={['Startseite und Preise sind online.', 'Frühere Fassungen bleiben erhalten.']} />, wait: 600 },
    ], [bot]);

    const live = stage >= 6;

    return (
        <div className="cc-demo" ref={ref} role="img" aria-label="Animierte Beispielsitzung: Eine komplette Website mit zwei Seiten wird im Chat erstellt, angepasst und veröffentlicht.">
            <div className="cc-demo-bar">
                <div className="cc-seg" role="tablist" aria-label="KI-Assistent">
                    {['chatgpt', 'claude'].map((k) => {
                        const I = LLM[k].Icon;
                        return (
                            <button key={k} type="button" role="tab" aria-selected={llm === k} className={llm === k ? 'is-on' : ''} onClick={() => { setLlm(k); setStage(0); }}>
                                <I size={15} /> {LLM[k].label}
                            </button>
                        );
                    })}
                </div>
                <span className="cc-demo-note">Beispielpraxis, Ablauf beschleunigt</span>
            </div>
            <div className="cc-demo-grid">
                <ChatPlayer key={llm} brand={llm} title="Praxis Lindner" script={script} active={inView} reduced={reduced} onStage={setStage} />
                <div className="cc-browser" aria-hidden="true">
                    <div className="cc-browser-bar">
                        <span className="cc-lights"><i /><i /><i /></span>
                        <span className="cc-url">{stage >= 4 ? 'praxis-lindner.de/preise' : 'praxis-lindner.de'}</span>
                        <span className={`cc-state${live ? ' is-live' : ''}`}>{live ? 'Live' : stage >= 2 ? `Entwurf · Revision ${stage >= 4 ? 2 : 1}` : 'Leer'}</span>
                    </div>
                    <Site stage={stage} />
                </div>
            </div>
        </div>
    );
}
