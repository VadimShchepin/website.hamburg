'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowIcon, CheckIcon, LLM } from './Icons';

const CHIPS = ['Neue Seiten und Blogartikel veröffentlichen', 'Texte und SEO-Titel überarbeiten', 'Öffnungszeiten und Angebote pflegen', 'Produkte im Shop pflegen', 'Auswertungen aus Search Console oder Ads'];
const LLMS = [['chatgpt', 'ChatGPT'], ['claude', 'Claude'], ['gemini', 'Gemini'], ['other', 'Anderer / weiß ich nicht']];

export default function LeadForm() {
    const [step, setStep] = useState(1);
    const [website, setWebsite] = useState('');
    const [tasks, setTasks] = useState('');
    const [llm, setLlm] = useState('chatgpt');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [hp, setHp] = useState('');
    const [check, setCheck] = useState(null); // null | {loading} | result
    const [err, setErr] = useState('');
    const [sending, setSending] = useState(false);
    const [done, setDone] = useState(false);
    const reqId = useRef(0);

    // Quick CMS check as soon as the address looks complete.
    useEffect(() => {
        const v = website.trim();
        if (!/^(https?:\/\/)?[^\s/]+\.[a-z]{2,}/i.test(v)) {
            setCheck(null);
            return undefined;
        }
        const id = ++reqId.current;
        const timer = setTimeout(async () => {
            setCheck({ loading: true });
            try {
                const r = await fetch(`/api/ki-check?url=${encodeURIComponent(v)}`);
                const j = await r.json();
                if (id === reqId.current) setCheck(j);
            } catch {
                if (id === reqId.current) setCheck(null);
            }
        }, 700);
        return () => clearTimeout(timer);
    }, [website]);

    const addChip = (c) => setTasks((t) => (t.includes(c) ? t : t ? `${t}\n${c}` : c));

    const next = (e) => {
        e.preventDefault();
        if (!website.trim() || !tasks.trim()) {
            setErr('Bitte Website-Adresse und mindestens eine Aufgabe angeben.');
            return;
        }
        setErr('');
        setStep(2);
    };

    const submit = async (e) => {
        e.preventDefault();
        if (!/^\S+@\S+\.\S+$/.test(email)) {
            setErr('Bitte eine gültige E-Mail-Adresse angeben.');
            return;
        }
        setErr('');
        setSending(true);
        try {
            const r = await fetch('/api/ki-check', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ website, tasks, llm, email, phone, hp, cms: check?.label || '' }),
            });
            if (!r.ok) throw new Error();
            setDone(true);
        } catch {
            setErr('Das hat nicht geklappt. Bitte versuchen Sie es erneut oder schreiben Sie an hallo@webseite.hamburg.');
        } finally {
            setSending(false);
        }
    };

    if (done) {
        return (
            <div className="cc-form cc-form-done cc-in">
                <div className="cc-ok cc-ok-lg"><span><CheckIcon size={18} /></span> Anfrage ist angekommen</div>
                <p>Ich sehe mir Ihre Website an und melde mich per E-Mail mit einer ersten Einschätzung, in der Regel innerhalb eines Werktags.</p>
            </div>
        );
    }

    return (
        <div className="cc-form">
            <div className="cc-steps" aria-label={`Schritt ${step} von 2`}>
                <span className={step >= 1 ? 'is-on' : ''}>1</span>
                <i className={step >= 2 ? 'is-on' : ''} />
                <span className={step >= 2 ? 'is-on' : ''}>2</span>
                <em>{step} / 2</em>
            </div>

            {step === 1 ? (
                <form onSubmit={next} noValidate>
                    <label className="cc-f">
                        <span>Ihre Website</span>
                        <input type="text" inputMode="url" autoComplete="url" placeholder="www.ihre-website.de" value={website} onChange={(e) => setWebsite(e.target.value)} />
                    </label>
                    {check && (
                        <div className={`cc-check cc-in${check.loading ? ' is-loading' : ''}`} aria-live="polite">
                            {check.loading ? 'Ich sehe kurz nach, womit Ihre Website gebaut ist ...' : check.message}
                        </div>
                    )}
                    <label className="cc-f">
                        <span>Welche Aufgaben sollen im Chat laufen?</span>
                        <textarea rows="4" placeholder="Zum Beispiel: Öffnungszeiten ändern, neue Seiten anlegen, Produkttexte überarbeiten" value={tasks} onChange={(e) => setTasks(e.target.value)} />
                    </label>
                    <div className="cc-chips">
                        {CHIPS.map((c) => <button type="button" key={c} onClick={() => addChip(c)}>+ {c}</button>)}
                    </div>
                    <fieldset className="cc-f cc-llms">
                        <legend>Mit welchem Assistenten arbeiten Sie?</legend>
                        {LLMS.map(([k, label]) => {
                            const I = LLM[k]?.Icon;
                            return (
                                <label key={k} className={llm === k ? 'is-on' : ''}>
                                    <input type="radio" name="llm" value={k} checked={llm === k} onChange={() => setLlm(k)} />
                                    {I ? <I size={18} /> : <span className="cc-q">?</span>} {label}
                                </label>
                            );
                        })}
                    </fieldset>
                    {err && <p className="cc-err" role="alert">{err}</p>}
                    <button type="submit" className="vx-btn vx-btn-dark cc-submit" data-umami-event="ki-cms-form-step1">Weiter <ArrowIcon /></button>
                </form>
            ) : (
                <form onSubmit={submit} noValidate>
                    <p className="cc-form-lead"><strong>Fast geschafft.</strong> Wohin darf ich die Einschätzung schicken?</p>
                    <label className="cc-f">
                        <span>E-Mail</span>
                        <input type="email" autoComplete="email" placeholder="name@firma.de" value={email} onChange={(e) => setEmail(e.target.value)} autoFocus />
                    </label>
                    <label className="cc-f">
                        <span>Telefon <small>(optional, falls ein kurzer Anruf einfacher ist)</small></span>
                        <input type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
                    </label>
                    <input className="cc-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={hp} onChange={(e) => setHp(e.target.value)} name="company" />
                    <p className="cc-free"><CheckIcon size={14} /> Kostenlos und unverbindlich</p>
                    {err && <p className="cc-err" role="alert">{err}</p>}
                    <div className="cc-form-actions">
                        <button type="button" className="cc-link-btn" onClick={() => setStep(1)}>Zurück</button>
                        <button type="submit" className="vx-btn vx-btn-dark cc-submit" disabled={sending} data-umami-event="ki-cms-form-submit">{sending ? 'Wird gesendet ...' : 'Kostenlose Einschätzung anfordern'}</button>
                    </div>
                    <p className="cc-fine">Ihre Angaben nutze ich nur für diese Antwort. Mehr in der <Link href="/datenschutz">Datenschutzerklärung</Link>.</p>
                </form>
            )}
        </div>
    );
}
