'use client';

import { useState } from 'react';
import Link from 'next/link';
import { SITES, EXTRAS, euro } from '../lib/websiteScope';

// Hero of the fixed price page: choose a website and extras, see the starting price.
export default function ScopePicker() {
    const [site, setSite] = useState('unternehmen');
    const [on, setOn] = useState([]);
    const s = SITES.find((x) => x.key === site);
    const picked = EXTRAS.filter((e) => on.includes(e.key));
    const once = s.price + picked.reduce((n, e) => n + (e.once || 0), 0);
    const monthly = picked.reduce((n, e) => n + (e.monthly || 0), 0);
    const open = picked.filter((e) => !e.once && !e.monthly).map((e) => e.label);
    const toggle = (k) => setOn((v) => (v.includes(k) ? v.filter((x) => x !== k) : [...v, k]));

    return (
        <div className="hl hl-panel">
            <fieldset>
                <legend>Umfang wählen</legend>
                {SITES.map((x) => (
                    <label key={x.key} className={`hl-opt${site === x.key ? ' is-on' : ''}`}>
                        <input type="radio" name="scope-site" value={x.key} checked={site === x.key} onChange={() => setSite(x.key)} />
                        <span><b>{x.label}</b><small>{x.hint}</small></span>
                        <span className="hl-price">ab {euro(x.price)}</span>
                    </label>
                ))}
            </fieldset>
            <fieldset className="hl-chips">
                <legend>Dazu, wenn Sie möchten</legend>
                {EXTRAS.map((e) => (
                    <label key={e.key} className={on.includes(e.key) ? 'is-on' : ''}>
                        <input type="checkbox" checked={on.includes(e.key)} onChange={() => toggle(e.key)} />{e.label}
                    </label>
                ))}
            </fieldset>
            <dl className="hl-sum" aria-live="polite">
                <div><dt>Einmalig</dt><dd>ab {euro(once)}</dd></div>
                <div><dt>Im Monat</dt><dd>{monthly ? `ab ${euro(monthly)}` : '0 €'}</dd></div>
                <div><dt>Dauer</dt><dd>{s.time}</dd></div>
            </dl>
            <p className="hl-note">{open.length > 0 && `${open.join(' und ')}: Preis und Dauer stehen im Angebot. `}{on.includes('ads') ? 'Domain, Hosting und Werbebudget kommen hinzu.' : 'Domain und Hosting kommen hinzu.'}</p>
            <Link href={`/kontakt?thema=website-neu&umfang=${[site, ...on].join(',')}`} className="vx-btn vx-btn-dark" data-umami-event="scope-picker" data-umami-event-site={site}>Mit dieser Auswahl anfragen</Link>
        </div>
    );
}
