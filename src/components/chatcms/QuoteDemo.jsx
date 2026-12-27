'use client';

import React, { useEffect, useRef, useState } from 'react';
import { CheckIcon } from './Icons';
import { useReducedMotion } from './hooks';

// Replays the quote flow of the GL Sommer app with the app's demo data. The visitor
// starts it, then settles the one position that has no price.
const DICTATION = 'Angebot für Garten Hoffmann. Alten Rasen abtragen und entsorgen, 120 Quadratmeter. Doppelstabmattenzaun, eins zwanzig hoch, 45 Meter. Hecke schneiden, 18 Meter. Und wir brauchen ein Halteverbot vor dem Haus.';
const ROWS = [
    { title: 'Alten Rasen abtragen und entsorgen', qty: 120, unit: 'm²', price: 8.5 },
    { title: 'Doppelstabmattenzaun 1,20 m liefern und montieren', qty: 45, unit: 'lfm', price: 65 },
    { title: 'Heckenschnitt', qty: 18, unit: 'lfm', price: 7.5 },
    { title: 'Halteverbot einrichten', qty: 1, unit: 'pauschal', price: null },
];
const eur = (n) => n.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
const parse = (v) => {
    // German notation only: 1250 / 1.250 / 1.250,50. Anything ambiguous (12.50) counts as missing.
    const s = v.replace(/[\s€]/g, '');
    if (!/^(\d{1,3}(\.\d{3})+|\d+)(,\d{1,2})?$/.test(s)) return null;
    const n = Number(s.replace(/\./g, '').replace(',', '.'));
    return n > 0 && n < 100000 ? n : null;
};

export default function QuoteDemo() {
    const reduced = useReducedMotion();
    const [phase, setPhase] = useState('idle'); // idle | speaking | draft
    const [n, setN] = useState(0);
    const [price, setPrice] = useState('');
    const [dropped, setDropped] = useState(false);
    const timer = useRef(null);
    useEffect(() => () => clearInterval(timer.current), []);

    const start = () => {
        clearInterval(timer.current);
        setPrice('');
        setDropped(false);
        window.umami?.track('quote-demo-start');
        if (reduced) { setN(DICTATION.length); setPhase('draft'); return; }
        setPhase('speaking');
        setN(0);
        let i = 0;
        timer.current = setInterval(() => {
            i += 2;
            setN(i);
            if (i >= DICTATION.length) {
                clearInterval(timer.current);
                timer.current = setTimeout(() => setPhase('draft'), 500);
            }
        }, 40);
    };

    const draft = phase === 'draft';
    const typed = parse(price);
    const rows = ROWS.filter((r) => r.price !== null || !dropped).map((r) => (r.price === null ? { ...r, price: typed, open: true } : r));
    const net = draft ? rows.reduce((sum, r) => sum + (r.price ? r.qty * r.price : 0), 0) : 0;
    const vat = Math.round(net * 19) / 100;
    const ready = draft && rows.every((r) => r.price);

    return (
        <div className="qd">
            <div className="qd-left">
                <h3>Diktat</h3>
                <p className="qd-text" aria-live="off">
                    {phase === 'idle' ? <span className="qd-ph">Hier erscheint der gesprochene Text.</span> : DICTATION.slice(0, n)}
                    {phase === 'speaking' && <i className="cc-caret" aria-hidden="true" />}
                </p>
                <button type="button" className="vx-btn vx-btn-dark" onClick={start} disabled={phase === 'speaking'}>
                    {phase === 'idle' ? 'Beispieldiktat abspielen' : phase === 'speaking' ? 'Diktat läuft' : 'Noch einmal abspielen'}
                </button>
                <p className="cc-fine">Nachgestellter Ablauf mit den Beispieldaten der App. Kunde und Preise sind erfunden.</p>
            </div>
            <div className="qd-doc">
                <div className="qd-doc-h">
                    <h3>Angebotsentwurf</h3>
                    <span className={`qd-state${ready ? ' is-ok' : ''}`} role="status">{!draft ? 'Wartet auf Diktat' : ready ? 'Bereit für das PDF' : 'Preis fehlt, PDF gesperrt'}</span>
                </div>
                <ul>
                    {(draft ? rows : ROWS).map((r) => (
                        <li key={r.title} className={draft ? 'cc-in' : 'is-empty'}>
                            <div>
                                <strong>{r.title}</strong>
                                <span>{r.qty} {r.unit}{r.price ? `, ${eur(r.price)} ${r.open ? 'von Hand' : 'aus der Preisliste'}` : ''}</span>
                            </div>
                            {draft && r.open ? (
                                <div className="qd-open">
                                    <label><span>Preis eingeben</span><input type="text" inputMode="decimal" placeholder="Preis fehlt" value={price} onChange={(e) => setPrice(e.target.value)} maxLength={10} /></label>
                                    <button type="button" className="cc-link-btn" onClick={() => setDropped(true)}>Position streichen</button>
                                </div>
                            ) : <b>{eur(r.qty * (r.price || 0))}</b>}
                        </li>
                    ))}
                </ul>
                <div className="qd-sum">
                    <span>Netto <b>{eur(net)}</b></span>
                    <span>19 % MwSt. <b>{eur(vat)}</b></span>
                    <span className="is-total">{ready || !draft ? 'Gesamt' : 'Vorläufig'} <b>{eur(net + vat)}</b></span>
                </div>
                <p className="qd-foot">{ready ? <><CheckIcon size={14} /> Alle Positionen haben Menge und Preis.</> : 'Ohne Preis lässt die App weder PDF noch Versand zu.'}</p>
            </div>
        </div>
    );
}
