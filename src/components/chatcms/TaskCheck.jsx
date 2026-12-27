'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowIcon, CheckIcon, Logo } from './Icons';

const TASKS = [
    { k: 'page', label: 'Neue Seiten und Artikel veröffentlichen', prompt: 'Erstelle eine Seite über unsere Leistung X mit Preisen und FAQ.', gate: 'Freigabe vor Veröffentlichung' },
    { k: 'text', label: 'Texte und Überschriften ändern', prompt: 'Ändere auf der Startseite die Überschrift und kürze den ersten Absatz.', gate: 'Vorschau vor Veröffentlichung' },
    { k: 'hours', label: 'Öffnungszeiten und Kontaktdaten pflegen', prompt: 'Am 24. und 31. Dezember bleiben wir geschlossen. Trage das ein.', gate: 'Freigabe vor Veröffentlichung' },
    { k: 'shop', label: 'Produkte und Preise im Shop pflegen', prompt: 'Senke den Preis von Produkt X auf 17,90 € und aktiviere es.', gate: 'Freigabe bei Preisänderungen' },
    { k: 'report', label: 'Auswertungen aus Search Console oder Analytics', prompt: 'Welche Seiten haben im letzten Monat am meisten Besucher verloren?', gate: 'Nur lesender Zugriff' },
];

const LOGOS = { wordpress: 'wordpress', woocommerce: 'woocommerce', shopify: 'shopify', shopware: 'shopware', 'next.js': 'nextdotjs' };

const BRAND = { wordpress: '#21759B', woocommerce: '#96588A', shopify: '#5E8E3E', shopware: '#189EFF', 'next.js': '#171717' };

function Detect({ check, onNext }) {
    if (!check) {
        return (
            <div className="cp-detect-idle">
                <div className="cp-scan is-idle" aria-hidden="true"><i /><i /><i /></div>
                <p>Tragen Sie links Ihre Adresse ein. Ich erkenne das System sofort.</p>
            </div>
        );
    }
    if (check.loading) {
        return (
            <div className="cp-detect-idle">
                <div className="cp-scan" aria-hidden="true"><i /><i /><i /></div>
                <p>Ich sehe nach, womit Ihre Website gebaut ist ...</p>
            </div>
        );
    }
    const key = (check.label || '').toLowerCase();
    const brand = BRAND[key] || '#8a8a8a';
    return (
        <div className="cp-reveal" style={{ '--brand': brand }} key={`${check.label}|${check.message}`}>
            <div className="cp-reveal-art" aria-hidden="true">
                <i className="cp-glow" />
                <i className="cp-ring" /><i className="cp-ring r2" /><i className="cp-ring r3" />
                {Array.from({ length: 10 }).map((_, n) => <i key={n} className="cp-spark" style={{ '--a': `${n * 36}deg`, '--d': `${70 + (n % 3) * 14}px` }} />)}
                <span className="cp-logo"><CmsIcon label={check.label} size={72} /></span>
            </div>
            <h3 className="cp-up" style={{ '--i': 1 }}>
                {check.label ? <>{check.label} erkannt <span className="cp-tick"><CheckIcon size={14} /></span></> : 'System nicht sicher erkannt'}
            </h3>
            <p className="cp-up" style={{ '--i': 2 }}>{check.label ? check.message.replace(/^.*?erkannt\.\s*/, '') : check.message}</p>
            <button type="button" className="vx-btn vx-btn-dark cc-submit cp-up" style={{ '--i': 3 }} onClick={onNext} data-umami-event="cp-step1">
                Weiter: Aufgaben wählen <ArrowIcon />
            </button>
        </div>
    );
}

function CmsIcon({ label, size = 40 }) {
    const f = LOGOS[(label || '').toLowerCase()];
    if (f) return <Logo name={f} size={size} />;
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.6 2.6 2.6 15.4 0 18M12 3c-2.6 2.6-2.6 15.4 0 18" />
        </svg>
    );
}

export default function TaskCheck({ autoFocus = true }) {
    const [step, setStep] = useState(1);
    const [website, setWebsite] = useState('');
    const [sel, setSel] = useState(['page', 'hours']);
    const [check, setCheck] = useState(null);
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [hp, setHp] = useState('');
    const [err, setErr] = useState('');
    const [sending, setSending] = useState(false);
    const [done, setDone] = useState(false);
    const reqId = useRef(0);

    useEffect(() => {
        const v = website.trim();
        if (!/^(https?:\/\/)?[^\s/]+\.[a-z]{2,}/i.test(v)) { setCheck(null); return undefined; }
        const id = ++reqId.current;
        const t = setTimeout(async () => {
            setCheck({ loading: true });
            try {
                const r = await fetch(`/api/ki-check?url=${encodeURIComponent(v)}`);
                const j = await r.json();
                if (id === reqId.current) setCheck(j);
            } catch { if (id === reqId.current) setCheck(null); }
        }, 600);
        return () => clearTimeout(t);
    }, [website]);

    const toggle = (k) => setSel((s) => (s.includes(k) ? s.filter((x) => x !== k) : [...s, k]));
    const chosen = TASKS.filter((t) => sel.includes(t.k));
    const ready = check && !check.loading;

    const toStep2 = (e) => {
        e.preventDefault();
        if (!website.trim()) { setErr('Bitte tragen Sie Ihre Website-Adresse ein.'); return; }
        setErr(''); setStep(2);
    };
    const toStep3 = (e) => {
        e.preventDefault();
        if (!chosen.length) { setErr('Bitte wählen Sie mindestens eine Aufgabe.'); return; }
        setErr(''); setStep(3);
    };
    const submit = async (e) => {
        e.preventDefault();
        if (!/^\S+@\S+\.\S+$/.test(email)) { setErr('Bitte eine gültige E-Mail-Adresse angeben.'); return; }
        setErr(''); setSending(true);
        try {
            const r = await fetch('/api/ki-check', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ website, tasks: chosen.map((t) => t.label).join('\n'), llm: 'chatgpt', email, phone, hp, cms: check?.label || '' }),
            });
            if (!r.ok) throw new Error();
            setDone(true);
        } catch { setErr('Das hat nicht geklappt. Bitte versuchen Sie es erneut oder schreiben Sie an hallo@webseite.hamburg.'); }
        finally { setSending(false); }
    };

    if (done) {
        return (
            <div className="cc-tc cc-tc-done">
                <div className="cc-form cc-form-done cc-in">
                    <div className="cc-ok cc-ok-lg"><span><CheckIcon size={18} /></span> Anfrage ist angekommen</div>
                    <p>Ich prüfe Ihre Website und melde mich per E-Mail mit dem Chat-Plan und einer ersten Einschätzung, in der Regel binnen eines Werktags.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="cc-tc">
            <div className="cc-tc-left">
                <div className="cc-steps" aria-label={`Schritt ${step} von 3`}>
                    <span className="is-on">1</span><i className={step >= 2 ? 'is-on' : ''} />
                    <span className={step >= 2 ? 'is-on' : ''}>2</span><i className={step >= 3 ? 'is-on' : ''} />
                    <span className={step >= 3 ? 'is-on' : ''}>3</span>
                    <em>{step} / 3</em>
                </div>

                {step === 1 && (
                    <form onSubmit={(e) => e.preventDefault()} noValidate>
                        <label className="cc-f">
                            <span>Wie lautet die Adresse Ihrer Website?</span>
                            <input type="text" inputMode="url" autoComplete="url" placeholder="www.ihre-website.de" value={website} onChange={(e) => setWebsite(e.target.value)} autoFocus={autoFocus} />
                        </label>
                        {err && <p className="cc-err" role="alert">{err}</p>}
                        <p className="cc-fine">Die Erkennung startet automatisch, sobald die Adresse vollständig ist.</p>
                    </form>
                )}

                {step === 2 && (
                    <form onSubmit={toStep3} noValidate>
                        <fieldset className="cc-f cc-tasks">
                            <legend>Was möchten Sie im Chat erledigen?</legend>
                            {TASKS.map((t) => (
                                <label key={t.k} className={sel.includes(t.k) ? 'is-on' : ''}>
                                    <input type="checkbox" checked={sel.includes(t.k)} onChange={() => toggle(t.k)} />
                                    <span className="cc-box">{sel.includes(t.k) && <CheckIcon size={12} />}</span>
                                    {t.label}
                                </label>
                            ))}
                        </fieldset>
                        {err && <p className="cc-err" role="alert">{err}</p>}
                        <div className="cc-form-actions">
                            <button type="button" className="cc-link-btn" onClick={() => { setErr(''); setStep(1); }}>Zurück</button>
                            <button type="submit" className="vx-btn vx-btn-dark cc-submit" data-umami-event="cp-step2">Weiter <ArrowIcon /></button>
                        </div>
                    </form>
                )}

                {step === 3 && (
                    <form onSubmit={submit} noValidate>
                        <p className="cc-form-lead"><strong>Wohin darf ich den Plan schicken?</strong></p>
                        <label className="cc-f">
                            <span>E-Mail</span>
                            <input type="email" autoComplete="email" placeholder="name@firma.de" value={email} onChange={(e) => setEmail(e.target.value)} autoFocus />
                        </label>
                        <label className="cc-f">
                            <span>Telefon <small>(optional, für schnellen Kontakt)</small></span>
                            <input type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
                        </label>
                        <input className="cc-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={hp} onChange={(e) => setHp(e.target.value)} name="company" />
                        {err && <p className="cc-err" role="alert">{err}</p>}
                        <div className="cc-form-actions">
                            <button type="button" className="cc-link-btn" onClick={() => { setErr(''); setStep(2); }}>Zurück</button>
                            <button type="submit" className="vx-btn vx-btn-dark cc-submit" disabled={sending} data-umami-event="cp-plan-submit">{sending ? 'Wird gesendet ...' : 'Anfrage senden'} <ArrowIcon /></button>
                        </div>
                        <p className="cc-fine">Kostenlos und unverbindlich. Ihre Angaben nutze ich nur für diese Antwort. Mehr in der <Link href="/datenschutz">Datenschutzerklärung</Link>.</p>
                    </form>
                )}
            </div>

            <div className="cc-tc-right">
                {step === 1 ? (
                    <div className={`cp-detect${ready ? ' is-ready' : ''}`} aria-live="polite">
                        <Detect check={check} onNext={() => toStep2({ preventDefault() {} })} />
                    </div>
                ) : (
                    <div className="cc-plan">
                        {ready && check.label && <div className="cp-plan-cms"><CmsIcon label={check.label} size={20} /> {check.label}</div>}
                        <h3>So würden Sie es im Chat schreiben</h3>
                        <ul>
                            {chosen.map((t) => (
                                <li key={t.k} className="cc-in">
                                    <div className="cc-plan-prompt">{t.prompt}</div>
                                    <span className="cc-plan-gate">{t.gate}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
}
