'use client';

import React, { useEffect, useId, useState } from 'react';
import Link from 'next/link';
import { scopeMessage } from '../../lib/websiteScope';
import { TOPICS, isEmail, isPhone, topicByKey } from '../../lib/contactTopics';
import { ArrowIcon, CheckIcon } from './Icons';

// The project form. Without `topic` the visitor picks one first; /kontakt also reads
// ?thema= and ?website= from the address. With `topic` the choice is fixed.
export default function ProjectForm({ topic: fixed, location, submitLabel = 'Anfrage senden' }) {
    const id = useId();
    const [thema, setThema] = useState(fixed || '');
    const [values, setValues] = useState({ name: '', email: '', phone: '', website: '', message: '', hp: '' });
    const [details, setDetails] = useState({});
    const [state, setState] = useState('idle'); // idle | sending | sent
    const [error, setError] = useState('');

    useEffect(() => {
        if (fixed) return;
        const q = new URLSearchParams(window.location.search);
        const website = q.get('website');
        const wanted = topicByKey(q.get('thema')) ? q.get('thema') : website ? 'website-bestehend' : '';
        if (wanted) setThema(wanted);
        if (website) setValues((v) => ({ ...v, website }));
        if (q.get('pflege') === 'chat') setDetails((d) => ({ ...d, verwaltung: 'Per ChatGPT oder Claude' }));
        const scope = scopeMessage(q.get('umfang'));
        if (scope) setValues((v) => ({ ...v, message: scope }));
        const minutes = Number(q.get('minuten'));
        const perWeek = Number(q.get('woche'));
        if (minutes > 0 && perWeek > 0) setValues((v) => ({ ...v, message: `Aufwand heute: ${perWeek} Mal pro Woche, je ${minutes} Minuten.\n` }));
    }, [fixed]);

    const topic = topicByKey(thema);
    const set = (key) => (e) => { setError(''); setValues((v) => ({ ...v, [key]: e.target.value })); };
    const setDetail = (key, value) => setDetails((d) => ({ ...d, [key]: value }));

    const submit = async (e) => {
        e.preventDefault();
        const email = values.email.trim();
        const phone = values.phone.trim();
        const problem = !topic && !values.message.trim() ? 'Bitte wählen Sie ein Thema oder beschreiben Sie kurz, worum es geht.'
            : !values.name.trim() ? 'Bitte geben Sie Ihren Namen an.'
                : !email && !phone ? 'Bitte geben Sie eine E-Mail-Adresse oder eine Telefonnummer an.'
                    : email && !isEmail(email) ? 'Bitte prüfen Sie die E-Mail-Adresse.'
                        : phone && !isPhone(phone) ? 'Bitte prüfen Sie die Telefonnummer.' : '';
        setError(problem);
        if (problem) return;
        setState('sending');
        try {
            const shown = Object.fromEntries((topic?.fields || []).filter((f) => details[f.name]).map((f) => [f.name, details[f.name]]));
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...values, thema, website: topic?.fields.some((f) => f.name === 'website') ? values.website : '', details: shown }),
            });
            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                throw new Error(res.status < 500 ? data.error : '');
            }
            window.umami?.track('form-submit', { location, thema });
            setState('sent');
        } catch (err) {
            setError(err.message && !/fetch|network|load failed/i.test(err.message) ? err.message : 'Das hat nicht geklappt. Bitte versuchen Sie es erneut oder schreiben Sie an hallo@webseite.hamburg.');
            setState('idle');
        }
    };

    if (state === 'sent') {
        return (
            <div className="cc-form cc-form-done" role="status">
                <div className="cc-ok cc-ok-lg"><span><CheckIcon size={18} /></span> Anfrage ist angekommen</div>
                <p>Danke, {values.name.trim().split(' ')[0]}. Ich melde mich innerhalb von 24 Stunden mit einer ersten Einschätzung.</p>
            </div>
        );
    }

    return (
        <form className="cc-form pf" onSubmit={submit} noValidate>
            {!fixed && (
                <fieldset className="pf-topics">
                    <legend>Thema</legend>
                    {TOPICS.map((t) => (
                        <label key={t.key} className={thema === t.key ? 'is-on' : ''}>
                            <input type="radio" name={`${id}-thema`} value={t.key} checked={thema === t.key} onChange={() => { setThema(t.key); setError(''); }} />
                            {t.label}
                        </label>
                    ))}
                </fieldset>
            )}

            <label className="cc-f">
                <span>{topic ? topic.message : 'Worum geht es?'}</span>
                <textarea rows="4" value={values.message} onChange={set('message')} maxLength={5000} />
            </label>
            {topic && (
                <>
                    {topic.fields.map((f) => f.type === 'choice' ? (
                        <fieldset key={f.name} className="pf-topics pf-choice">
                            <legend>{f.label} <small>(optional)</small></legend>
                            {f.options.map((o) => (
                                <label key={o} className={details[f.name] === o ? 'is-on' : ''}>
                                    <input type="radio" name={`${id}-${f.name}`} value={o} checked={details[f.name] === o} onChange={() => setDetail(f.name, o)} />
                                    {o}
                                </label>
                            ))}
                        </fieldset>
                    ) : (
                        <label key={f.name} className="cc-f">
                            <span>{f.label} <small>(optional)</small></span>
                            {f.name === 'website'
                                ? <input type="text" inputMode="url" autoComplete="url" placeholder={f.placeholder} value={values.website} onChange={set('website')} maxLength={300} />
                                : <input type="text" placeholder={f.placeholder} value={details[f.name] || ''} onChange={(e) => setDetail(f.name, e.target.value)} maxLength={500} />}
                        </label>
                    ))}
                </>
            )}

            <label className="cc-f">
                <span>Name</span>
                <input type="text" autoComplete="name" value={values.name} onChange={set('name')} maxLength={120} />
            </label>
            <div className="pf-two">
                <label className="cc-f">
                    <span>E-Mail</span>
                    <input type="email" autoComplete="email" placeholder="name@firma.de" value={values.email} onChange={set('email')} maxLength={200} aria-describedby={`${id}-reach`} />
                </label>
                <label className="cc-f">
                    <span>Telefon</span>
                    <input type="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} maxLength={60} aria-describedby={`${id}-reach`} />
                </label>
            </div>
            <p className="cc-fine pf-hint" id={`${id}-reach`}>E-Mail oder Telefon, eins von beiden genügt.</p>
            <input className="cc-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" name="company" value={values.hp} onChange={set('hp')} />
            {error && <p className="cc-err" role="alert">{error}</p>}
            <button type="submit" className="vx-btn vx-btn-dark cc-submit" disabled={state === 'sending'}>{state === 'sending' ? 'Wird gesendet ...' : submitLabel} <ArrowIcon /></button>
            <p className="cc-fine">Kostenlos und unverbindlich. Ihre Angaben nutze ich nur für diese Anfrage. Mehr in der <Link href="/datenschutz">Datenschutzerklärung</Link>.</p>
        </form>
    );
}
