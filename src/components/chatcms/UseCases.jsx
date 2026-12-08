'use client';

import React, { useEffect, useMemo, useState } from 'react';
import ChatPlayer, { Success } from './ChatPlayer';
import { CheckIcon } from './Icons';
import { useInView, useReducedMotion } from './hooks';

/* ---------- result panes: the real thing the chat is working on ---------- */

function PaneSeite({ stage }) {
    return (
        <div className="cc-pane">
            <div className="cc-pane-h"><img src="/logo_blue_transparent.webp" alt="" width="20" height="20" /> webseite.hamburg/bueroreinigung <span className={`cc-state${stage >= 4 ? ' is-live' : ''}`}>{stage >= 4 ? 'Live' : 'Entwurf'}</span></div>
            {stage < 2 ? <div className="cc-skel"><i style={{ width: '60%' }} /><i style={{ width: '90%' }} /><div><b /><b /><b /></div></div> : (
                <div className="cc-pane-b cc-in">
                    <h4>Büroreinigung in Hamburg</h4>
                    <p>Regelmäßige Reinigung für Büros und Praxen, zu festen Zeiten.</p>
                    <div className="cc-mini-prices"><span>Wöchentlich</span><span>Täglich</span><span>Einmalig</span></div>
                    <div className="cc-mini-faq">FAQ: 4 Fragen, mit Schema-Markup</div>
                </div>
            )}
        </div>
    );
}


function PaneEdit({ stage }) {
    const done = stage >= 4;
    return (
        <div className="cc-pane">
            <div className="cc-pane-h"><img src="/logo_blue_transparent.webp" alt="" width="20" height="20" /> webseite.hamburg/bueroreinigung <span className={`cc-state${done ? ' is-live' : ''}`}>{done ? 'Live, Revision 3' : 'Live, Revision 2'}</span></div>
            <div className="cc-pane-b">
                <h4>Büroreinigung in Hamburg</h4>
                <div className={`cc-diff-block${stage >= 2 ? ' is-old' : ''}`}><span>Bisher</span><p>Regelmäßige Reinigung für Büros und Praxen, zu festen Zeiten.</p></div>
                {stage >= 2 && <div className="cc-diff-block is-new cc-in"><span>Neu</span><p>Regelmäßige Reinigung für Büros und Praxen, zu festen Zeiten. <mark>Auch am Wochenende und mit Notdienst bei Wasserschäden.</mark></p></div>}
                {stage >= 2 && <div className="cc-diff-block is-new cc-in"><span>Titel neu</span><p><mark>Büroreinigung Hamburg: auch am Wochenende</mark></p></div>}
            </div>
        </div>
    );
}

function PaneGsc({ stage }) {
    const rows = [
        ['/leistungen/webdesign', 4200, '1,1 %', 'Webdesign Hamburg: Websites ab 2.490 €'],
        ['/wissen/webdesign-kosten', 3100, '2,4 %', 'Was kostet eine Website? Preise 2026'],
        ['/leistungen/seo', 1900, '5,6 %', null],
        ['/ueber-uns', 800, '4,9 %', null],
    ];
    return (
        <div className="cc-pane">
            <div className="cc-pane-h"><img src="/logos/googlesearchconsole.svg" alt="" width="20" height="20" /> Search Console · Seiten <span className="cc-state">Beispieldaten</span></div>
            <div className="cc-pane-b">
                <div className="cc-table-h"><span>Seite</span><span>Impressionen</span><span>CTR</span></div>
                {stage >= 2 && rows.map(([p, imp, ctr, t], i) => (
                    <div key={p} className={`cc-row cc-in${t ? ' is-flag' : ''}`} style={{ animationDelay: `${i * 0.1}s` }}>
                        <span className="cc-row-p">{p}</span>
                        <span><i className="cc-bar" style={{ '--w': `${(imp / 4200) * 100}%` }} /></span>
                        <span>{ctr}</span>
                        {t && stage >= 4 && <span className="cc-row-new cc-in">{t}</span>}
                    </div>
                ))}
            </div>
        </div>
    );
}

function PaneGbp({ stage }) {
    const done = stage >= 6;
    return (
        <div className="cc-pane">
            <div className="cc-pane-h"><img src="/logos/googlemybusiness.svg" alt="" width="20" height="20" /> Öffnungszeiten <span className="cc-state">Beispiel</span></div>
            <div className="cc-pane-b cc-two">
                {['Website', 'Google-Unternehmensprofil'].map((n) => (
                    <div key={n} className={`cc-hours${stage >= 2 ? ' cc-in' : ''}${done ? ' is-done' : ''}`}>
                        <div className="cc-hours-h">{n}</div>
                        <div className="cc-hours-r"><span>Do 24. Dezember</span><b>{stage >= 2 ? '9:00 bis 12:00' : 'geschlossen'}</b></div>
                        <div className="cc-hours-s">{done ? <><CheckIcon size={13} /> Übernommen</> : stage >= 2 ? 'Wartet auf Freigabe' : 'Aktueller Stand'}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

const PRODUCTS = [
    { k: 'toner', n: 'Anua Heartleaf 77% Soothing Toner, 250 ml', p: '19,90 €', p2: '17,90 €', s: 'Aktiv', inv: '48 auf Lager' },
    { k: 'essence', n: 'COSRX Advanced Snail 96 Mucin Power Essence, 100 ml', p: '22,90 €', s: 'Aktiv', inv: '31 auf Lager' },
    { k: 'sun', n: 'Beauty of Joseon Relief Sun SPF 50+, 50 ml', p: '17,90 €', s: 'Aktiv', inv: '64 auf Lager' },
];

function Bottle() {
    return (
        <svg width="22" height="28" viewBox="0 0 22 28" fill="none" stroke="#9a9a9a" strokeWidth="1.4" aria-hidden="true">
            <rect x="7" y="1.5" width="8" height="4" rx="1" /><path d="M6 8c0-1.5 1-2.5 2.5-2.5h5C15 5.5 16 6.5 16 8v16.5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z" /><path d="M6 14h10" />
        </svg>
    );
}

function PaneShop({ stage }) {
    const priced = stage >= 6;
    return (
        <div className="cc-pane">
            <div className="cc-pane-h"><img src="/logos/shopify.svg" alt="" width="20" height="20" /> Produkte · Beispielshop Kosmetik <span className="cc-state">Beispieldaten</span></div>
            <div className="cc-pane-b cc-shop">
                {stage >= 4 && (
                    <div className="cc-prow cc-in cc-new">
                        <span className="cc-thumb"><Bottle /><i>2</i></span>
                        <span className="cc-prow-n"><strong>Bundle: Reinigung und Pflege</strong><em>Cleansing Oil + Heartleaf Toner</em></span>
                        <span className="cc-badge">{priced ? 'Aktiv' : 'Entwurf'}</span>
                        <span className="cc-prow-p">{priced ? <><s>44,80 €</s> 38,52 €</> : <><s>44,80 €</s> 40,32 €</>}</span>
                    </div>
                )}
                {stage >= 2 && (
                    <div className="cc-prow cc-in cc-new">
                        <span className="cc-thumb"><Bottle /></span>
                        <span className="cc-prow-n"><strong>Anua Heartleaf Pore Control Cleansing Oil, 200 ml</strong><em>Beschreibung, SEO-Titel und Tags ergänzt</em></span>
                        <span className="cc-badge">{priced ? 'Aktiv' : 'Entwurf'}</span>
                        <span className="cc-prow-p">24,90 €</span>
                    </div>
                )}
                {PRODUCTS.map((p) => (
                    <div key={p.k} className={`cc-prow${p.k === 'toner' && priced ? ' cc-changed' : ''}`}>
                        <span className="cc-thumb"><Bottle /></span>
                        <span className="cc-prow-n"><strong>{p.n}</strong><em>{p.inv}</em></span>
                        <span className="cc-badge is-ok">{p.s}</span>
                        <span className="cc-prow-p">{p.k === 'toner' && priced ? <><s>{p.p}</s> {p.p2}</> : p.p}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

function PaneAds({ stage }) {
    const rows = [['Notdienst Hamburg', 38], ['Entrümpelung Altona', 27], ['Haushaltsauflösung', 14], ['Marke', 6]];
    const up = stage >= 6;
    return (
        <div className="cc-pane">
            <div className="cc-pane-h"><img src="/logos/googleads.svg" alt="" width="20" height="20" /> Kampagnen, letzte 30 Tage <span className="cc-state">Beispieldaten</span></div>
            <div className="cc-pane-b">
                <div className="cc-table-h"><span>Kampagne</span><span>Anfragen</span><span>Budget/Tag</span></div>
                {stage >= 2 && rows.map(([n, v], i) => (
                    <div key={n} className={`cc-row cc-in${i === 0 && up ? ' is-flag' : ''}`} style={{ animationDelay: `${i * 0.1}s` }}>
                        <span className="cc-row-p">{n}</span>
                        <span className="cc-inline"><i className="cc-bar" style={{ '--w': `${(v / 38) * 100}%` }} /><b>{v}</b></span>
                        <span>{i === 0 ? (up ? <><s>50 €</s> 60 €</> : '50 €') : '20 €'}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ---------- scripts ---------- */

export const CASES = [
    {
        key: 'seite', tab: 'Seite erstellen', icon: '/logo_blue_transparent.webp', title: 'Büroreinigung', Pane: PaneSeite,
        script: [
            { u: 'Erstelle eine Leistungsseite für Büroreinigung mit FAQ.' },
            { tool: 'webseite.hamburg verwendet', a: <p>Der Entwurf ist angelegt: Text, Preisstufen und vier FAQ-Einträge mit Schema-Markup. Soll ich veröffentlichen?</p> },
            { u: 'Ja, veröffentlichen.' },
            { perm: { q: 'ChatGPT die Verwendung von webseite.hamburg erlauben?', text: 'Die Seite wird veröffentlicht und in die Sitemap aufgenommen.' } },
            { a: <Success title="Erfolgreich veröffentlicht" items={['Die Seite ist live.', 'Sie steht in der Sitemap.']} /> },
        ],
    },
    {
        key: 'edit', tab: 'Seite ändern', icon: '/logo_blue_transparent.webp', title: 'Büroreinigung', Pane: PaneEdit,
        script: [
            { u: 'Ergänze auf der Seite Büroreinigung, dass wir auch am Wochenende und im Notdienst arbeiten. Passe den Titel an.' },
            { tool: 'webseite.hamburg verwendet', a: <p>Ich habe einen Absatz ergänzt und den Titel angepasst. Beides liegt als Entwurf bereit. Soll ich veröffentlichen?</p> },
            { u: 'Ja.' },
            { perm: { q: 'ChatGPT die Verwendung von webseite.hamburg erlauben?', text: 'Die Änderungen an der Seite Büroreinigung werden veröffentlicht (Revision 3).' } },
            { a: <Success title="Erfolgreich veröffentlicht" items={['Revision 3 ist live.', 'Revision 2 bleibt erhalten und lässt sich wiederherstellen.']} /> },
        ],
    },
    {
        key: 'shop', tab: 'Produkte im Shop', icon: '/logos/shopify.svg', title: 'Shopify-Produkte', Pane: PaneShop,
        script: [
            { u: 'Lege ein neues Produkt an: Anua Heartleaf Pore Control Cleansing Oil, 200 ml, 24,90 €. Als Entwurf.' },
            { tool: 'Shopify verwendet', a: <p>Das Produkt ist als Entwurf angelegt, mit Beschreibung, SEO-Titel und Tags.</p> },
            { u: 'Erstelle ein Bundle aus dem Öl und dem Heartleaf Toner, 10 % günstiger.' },
            { tool: 'Shopify verwendet', a: <p>Das Bundle ist angelegt: 40,32 € statt 44,80 €. Ich habe es als Entwurf gelassen.</p> },
            { u: 'Senke den Preis vom Toner auf 17,90 € und aktiviere beide Produkte.' },
            { perm: { q: 'ChatGPT die Änderungen im Shopify-Shop erlauben?', text: 'Ein Preis wird geändert, zwei Produkte werden aktiviert. Das Bundle wird neu berechnet.' } },
            { a: <Success title="Erledigt" items={['Toner kostet jetzt 17,90 €.', 'Bundle neu berechnet: 38,52 €.', 'Beide Produkte sind aktiv.']} /> },
        ],
    },
    {
        key: 'gsc', tab: 'Search Console', icon: '/logos/googlesearchconsole.svg', title: 'SEO-Auswertung', Pane: PaneGsc,
        script: [
            { u: 'Welche Seiten haben viele Impressionen, aber wenig Klicks?' },
            { tool: 'Search Console verwendet', a: <p>Zwei Seiten fallen auf: <strong>Webdesign</strong> und <strong>Webdesign-Kosten</strong> haben zusammen über 7.000 Impressionen bei einer CTR unter 3 %.</p> },
            { u: 'Schlage bessere Titel vor und lege sie als Entwurf an.' },
            { tool: 'webseite.hamburg verwendet', a: <p>Zwei neue Titel liegen als Entwurf bereit. Live ändert sich erst etwas nach Ihrer Freigabe.</p> },
        ],
    },
    {
        key: 'gbp', tab: 'Google-Profil', icon: '/logos/googlemybusiness.svg', title: 'Öffnungszeiten', Pane: PaneGbp,
        script: [
            { u: 'Am 24. Dezember ist von 9 bis 12 Uhr geöffnet. Aktualisiere Website und Google-Profil.' },
            { tool: 'webseite.hamburg und Google-Profil verwendet', a: <p>Beide Änderungen sind vorbereitet. Soll ich sie übernehmen?</p> },
            { u: 'Ja, bitte.' },
            { perm: { q: 'ChatGPT die Änderung an Website und Google-Unternehmensprofil erlauben?', text: 'Die Öffnungszeiten für den 24. Dezember werden an beiden Stellen geändert.' } },
            { a: <Success title="Übernommen" items={['Website aktualisiert.', 'Google-Unternehmensprofil aktualisiert.']} /> },
        ],
    },
    {
        key: 'ads', tab: 'Google Ads', icon: '/logos/googleads.svg', title: 'Kampagnen', Pane: PaneAds,
        script: [
            { u: 'Welche Kampagnen haben in den letzten 30 Tagen die meisten Anfragen gebracht?' },
            { tool: 'Google Ads verwendet', a: <p><strong>Notdienst Hamburg</strong> liegt vorn mit 38 Anfragen, danach Entrümpelung Altona mit 27.</p> },
            { u: 'Erhöhe das Tagesbudget der besten Kampagne auf 60 €.' },
            { perm: { q: 'ChatGPT die Budgetänderung in Google Ads erlauben?', text: 'Das Tagesbudget von Notdienst Hamburg steigt von 50 € auf 60 €.' } },
            { a: <Success title="Budget angepasst" items={['Notdienst Hamburg: 60 € pro Tag.']} /> },
        ],
    },
];

export default function UseCases() {
    const reduced = useReducedMotion();
    const [ref, inView] = useInView(0.3);
    const [i, setI] = useState(0);
    const [auto, setAuto] = useState(true);
    const [stage, setStage] = useState(0);
    const c = CASES[i];
    const script = useMemo(() => c.script, [c]);

    // Move on to the next tab when a script has run through.
    const next = () => {
        if (auto && !reduced) setTimeout(() => setI((x) => (x + 1) % CASES.length), 2600);
    };
    useEffect(() => setStage(0), [i]);

    return (
        <div className="cc-uc" ref={ref}>
            <div className="cc-tabs" role="tablist">
                {CASES.map((x, n) => (
                    <button
                        key={x.key}
                        type="button"
                        role="tab"
                        aria-selected={n === i}
                        className={n === i ? 'is-on' : ''}
                        onClick={() => { setI(n); setAuto(false); }}
                    >
                        <img src={x.icon} alt="" width="16" height="16" />
                        {x.tab}
                        {n === i && <i className="cc-prog" style={{ width: `${Math.min(100, (stage / script.length) * 100)}%` }} />}
                    </button>
                ))}
            </div>
            <div className="cc-uc-stage">
                <ChatPlayer key={c.key} title={c.title} script={script} active={inView} reduced={reduced} onStage={setStage} onDone={next} loop={!auto} sidebar={false} hold={3500} />
                <c.Pane stage={stage} />
            </div>
            <p className="cc-fine">Beispieldaten zur Veranschaulichung. Welche Aufgaben möglich sind, hängt von den eingerichteten Schnittstellen ab.</p>
        </div>
    );
}
