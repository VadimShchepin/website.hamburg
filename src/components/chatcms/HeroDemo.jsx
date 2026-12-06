'use client';

import React, { useMemo, useState } from 'react';
import ChatPlayer, { PreviewCard, Success } from './ChatPlayer';
import { LLM } from './Icons';
import { useInView, useReducedMotion } from './hooks';

function SitePreview({ stage }) {
    const rev2 = stage >= 4;
    const title = rev2 ? 'Gebäudereinigung für Büros und Praxen' : 'Gebäudereinigung in Hamburg';
    return (
        <div className="cc-site">
            <div className="cc-site-nav">
                <img src="/logo_blue_transparent.webp" alt="" width="34" height="34" />
                <span>Leistungen</span><span>Referenzen</span><span>Wissen</span><span>Über uns</span>
                <b>Kontakt</b>
            </div>
            {stage < 2 ? (
                <div className="cc-skel"><i style={{ width: '70%' }} /><i style={{ width: '95%' }} /><i style={{ width: '60%' }} /><div><b /><b /><b /></div></div>
            ) : (
                <div className="cc-site-body">
                    <div className="cc-crumbs">Home / Leistungen / Gebäudereinigung</div>
                    <h3 key={title} className="cc-in">{title}</h3>
                    <p>Zuverlässige Reinigung für Gewerbeflächen in Hamburg, zu festen Zeiten und mit festen Ansprechpartnern.</p>
                    <div className="cc-site-btns"><b>Angebot anfragen</b><span>Preise ansehen</span></div>
                    <div className="cc-site-cards">
                        <div className="cc-in"><strong>Unterhaltsreinigung</strong><span>Regelmäßig, nach Plan</span></div>
                        <div className="cc-in"><strong>Glasreinigung</strong><span>Innen und außen</span></div>
                        {rev2 && <div className="cc-in cc-new"><strong>Büroreinigung</strong><span>Neu ergänzt</span></div>}
                    </div>
                </div>
            )}
        </div>
    );
}

export default function HeroDemo() {
    const reduced = useReducedMotion();
    const [ref, inView] = useInView(0.2);
    const [stage, setStage] = useState(0);
    const [llm, setLlm] = useState('chatgpt');
    const bot = LLM[llm].label;

    const script = useMemo(() => [
        { u: 'Erstelle eine Leistungsseite für unsere Gebäudereinigung und zeig mir eine Vorschau.' },
        { tool: 'webseite.hamburg verwendet', a: (<><p>Der Entwurf ist angelegt. Die Vorschau ist bereit.</p><PreviewCard name="Gebäudereinigung" rev="Revision 1 · Entwurf" label="Vorschau öffnen" /></>), wait: 1400 },
        { u: 'Ergänze die Büroreinigung und ändere die Überschrift.' },
        { tool: 'webseite.hamburg verwendet', a: (<p><strong>Die Seite ist aktualisiert.</strong> Revision 2 liegt als Entwurf bereit. Soll ich sie veröffentlichen?</p>), wait: 1200 },
        { u: 'Passt. Veröffentliche die Seite.' },
        { perm: { q: `${bot} die Verwendung von webseite.hamburg erlauben?`, text: 'Die Seite wird veröffentlicht und in die Sitemap aufgenommen.' } },
        { a: <Success title="Erfolgreich veröffentlicht" link="Gebäudereinigung · webseite.hamburg" items={['Revision 2 ist live.', 'Die Seite ist in der Sitemap.', 'Frühere Revisionen bleiben erhalten.']} />, wait: 600 },
    ], [bot]);

    const live = stage >= 6;
    const rev = stage >= 4 ? 2 : 1;

    return (
        <div className="cc-demo" ref={ref} role="img" aria-label="Animierte Beispielsitzung: Eine Seite wird im Chat erstellt, geändert und nach Freigabe veröffentlicht.">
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
                <span className="cc-demo-note">Beispielablauf, beschleunigt</span>
            </div>
            <div className="cc-demo-grid">
                <ChatPlayer key={llm} brand={llm} title="Gebäudereinigung" script={script} active={inView} reduced={reduced} onStage={setStage} />
                <div className="cc-browser" aria-hidden="true">
                    <div className="cc-browser-bar">
                        <span className="cc-lights"><i /><i /><i /></span>
                        <span className="cc-url">webseite.hamburg/gebaeudereinigung</span>
                        <span className={`cc-state${live ? ' is-live' : ''}`}>{live ? 'Live' : stage >= 2 ? `Entwurf · Revision ${rev}` : 'Leer'}</span>
                    </div>
                    <SitePreview stage={stage} />
                </div>
            </div>
        </div>
    );
}
