'use client';

import React, { useState } from 'react';
import useKeepInView from './useKeepInView';

// Requests on the left, what happens on the right. `status` says how real each one is:
// 'live' = in use or built, 'idea' = example of a possible integration.
export default function RequestTabs({ items }) {
    const [i, setI] = useState(0);
    const keep = useKeepInView(i);
    const x = items[i];
    return (
        <div className="rt">
            <div className="cp-faq-list" role="group" aria-label="Beispielaufgaben">
                {items.map((it, n) => (
                    <button key={it.ask} type="button" aria-pressed={n === i} className={n === i ? 'is-on' : ''} style={{ order: n * 2 }} onClick={(e) => { if (n !== i) keep(e); setI(n); }}>{it.ask}</button>
                ))}
            </div>
            <div className="rt-panel" style={{ order: i * 2 + 1 }} aria-live="polite">
                <span className={`rt-status is-${x.status}`}>{x.label}</span>
                <div className="cc-plan-prompt">{x.ask}</div>
                <dl>
                    <dt>Der Assistent</dt><dd>{x.does}</dd>
                    <dt>Sie</dt><dd>{x.you}</dd>
                    <dt>Danach</dt><dd>{x.then}</dd>
                </dl>
            </div>
        </div>
    );
}
