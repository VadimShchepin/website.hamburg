'use client';

import React, { useEffect, useRef, useState } from 'react';
import { CheckIcon, ExternalIcon } from './Icons';

// A scripted chat that behaves like the real app: the prompt is typed into the
// input field at the bottom (left to right), sent, answered, and approvals pop up.
//
// script items:
//   { u: 'text' }                                   user types and sends
//   { a: <JSX/>, tool: 'label', wait: ms }          assistant answer
//   { perm: { q, text }, wait: ms }                 approval card, "Einmal zulassen" gets pressed
const CHAR_MS = 13;

const Ico = ({ d, size = 18 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {d.map((p, i) => <path key={i} d={p} />)}
    </svg>
);

const SIDE = [
    ['M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z'],
    ['M8 4h9a2 2 0 0 1 2 2v11', 'M5 8h9a2 2 0 0 1 2 2v9H7a2 2 0 0 1-2-2z'],
    ['M5 5h14v14H5z', 'M9 12l2 2 4-4'],
    ['M12 4a8 8 0 1 0 8 8', 'M12 9v6M9 12h6'],
];

export function Actions() {
    return (
        <div className="cg-actions" aria-hidden="true">
            <Ico size={17} d={['M9 9h10v10H9z', 'M5 15V5h10']} />
            <Ico size={17} d={['M7 11l3-7c1.5 0 2.5 1 2.5 2.5V10H18a2 2 0 0 1 2 2.3l-1 5.5a2 2 0 0 1-2 1.7H7z', 'M3 11h4v8H3z']} />
            <Ico size={17} d={['M4 10v4h3l5 4V6L7 10z', 'M16 9a4 4 0 0 1 0 6']} />
            <Ico size={17} d={['M12 15V4', 'M8 8l4-4 4 4', 'M5 13v6h14v-6']} />
        </div>
    );
}

export default function ChatPlayer({ brand = 'chatgpt', script, active, reduced, onStage, title, sidebar = true, hold = 4500, onDone, loop = true, placeholder, connector = 'webseite.hamburg' }) {
    const [msgs, setMsgs] = useState([]);
    const [text, setText] = useState('');
    const [busy, setBusy] = useState(false);
    const [think, setThink] = useState(false);
    const [pulse, setPulse] = useState(false);
    const idRef = useRef(0);
    const cb = useRef({ onStage, onDone });
    cb.current = { onStage, onDone };

    useEffect(() => {
        const mk = (m) => ({ ...m, id: ++idRef.current });
        if (reduced) {
            setMsgs(script.map((it) => mk(it.u ? { kind: 'u', text: it.u } : it.perm ? { kind: 'perm', ...it.perm, pressed: true, gone: true } : { kind: 'a', ...it })));
            cb.current.onStage?.(script.length);
            return undefined;
        }
        if (!active) return undefined;
        let dead = false;
        const sleep = (ms) => new Promise((r, j) => setTimeout(() => (dead ? j(new Error('dead')) : r()), ms));
        (async () => {
          try {
            while (!dead) {
                setMsgs([]);
                setText('');
                cb.current.onStage?.(0);
                await sleep(500);
                for (let i = 0; i < script.length && !dead; i++) {
                    const it = script[i];
                    if (it.u) {
                        setBusy(true);
                        for (let k = 1; k <= it.u.length && !dead; k++) {
                            setText(it.u.slice(0, k));
                            await sleep(CHAR_MS);
                        }
                        await sleep(380);
                        setPulse(true);
                        await sleep(160);
                        setPulse(false);
                        setText('');
                        setBusy(false);
                        setMsgs((m) => [...m, mk({ kind: 'u', text: it.u })]);
                    } else if (it.perm) {
                        setThink(true);
                        await sleep(500);
                        setThink(false);
                        const id = idRef.current + 1;
                        setMsgs((m) => [...m, mk({ kind: 'perm', ...it.perm, pressed: false })]);
                        await sleep(1700);
                        setMsgs((m) => m.map((x) => (x.id === id ? { ...x, pressed: true } : x)));
                        await sleep(450);
                        setMsgs((m) => m.map((x) => (x.id === id ? { ...x, gone: true } : x)));
                    } else {
                        setThink(true);
                        await sleep(it.think ?? 650);
                        setThink(false);
                        setMsgs((m) => [...m, mk({ kind: 'a', ...it })]);
                        await sleep(it.wait ?? 1100);
                    }
                    cb.current.onStage?.(i + 1);
                }
                if (dead) return;
                cb.current.onDone?.();
                if (!loop) return;
                await sleep(hold);
            }
          } catch {
            /* unmounted or restarted: stop quietly */
          }
        })();
        return () => {
            dead = true;
        };
    }, [active, reduced, script, hold, loop]);

    const hasText = text.length > 0;
    const ph = placeholder || (brand === 'claude' ? 'Wie kann ich helfen?' : 'Frag ChatGPT');

    return (
        <div className={`cg cg-${brand}`} aria-hidden="true">
            <div className="cg-top">
                <span className="cg-lights"><i /><i /><i /></span>
                <span className="cg-title">{title}</span>
                <span className="cg-top-r"><Ico size={16} d={['M12 15V4', 'M8 8l4-4 4 4', 'M5 13v6h14v-6']} /></span>
            </div>
            <div className="cg-body">
                {sidebar && (
                    <div className="cg-side">
                        {SIDE.map((d, i) => (
                            <span key={i} className={i === 0 ? 'is-on' : ''}><Ico d={d} />{i === 0 && <b />}</span>
                        ))}
                    </div>
                )}
                <div className="cg-main">
                    <div className="cg-feed">
                        {msgs.map((m) => {
                            if (m.kind === 'u') return <div key={m.id} className="cg-u cc-in">{m.text}</div>;
                            if (m.kind === 'perm') {
                                if (m.gone) return <div key={m.id} className="cg-tool cc-in">{connector} verwendet</div>;
                                return (
                                    <div key={m.id} className="cg-perm cc-in">
                                        <div className="cg-perm-site"><img src="/logo_blue_transparent.webp" alt="" width="18" height="18" /> {connector}</div>
                                        <div className="cg-perm-q">{m.q}</div>
                                        <p>{m.text}</p>
                                        <div className="cg-perm-btns">
                                            <span className="cg-pill">Immer zulassen</span>
                                            <span className="cg-spacer" />
                                            <span className="cg-pill">Ablehnen <kbd>Esc</kbd></span>
                                            <span className={`cg-pill cg-dark${m.pressed ? ' is-pressed' : ''}`}>Einmal zulassen <kbd>↵</kbd></span>
                                        </div>
                                    </div>
                                );
                            }
                            return (
                                <div key={m.id} className="cg-a cc-in">
                                    {m.tool && <div className="cg-tool">{m.tool}</div>}
                                    {m.a}
                                    {m.actions !== false && <Actions />}
                                </div>
                            );
                        })}
                        {think && <div className="cg-think"><span /><span /><span /></div>}
                    </div>
                    <div className="cg-composer">
                        <div className={`cg-input${hasText ? ' has' : ''}`}>
                            {hasText ? <>{text}<i className="cc-caret" /></> : ph}
                        </div>
                        <div className="cg-bar">
                            <span className="cg-plus">+</span>
                            <span className="cg-spacer" />
                            {brand === 'chatgpt' && <span className="cg-model">Medium ⌄</span>}
                            <Ico size={18} d={['M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z', 'M5 11a7 7 0 0 0 14 0', 'M12 18v3']} />
                            <span className={`cg-send${pulse ? ' is-pulse' : ''}`}>
                                {busy || hasText ? (
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
                                ) : (
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M6 10v4M10 6v12M14 8v8M18 11v2" /></svg>
                                )}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export function PreviewCard({ name, rev, label }) {
    return (
        <div className="cg-pcard">
            <div className="cg-pcard-h">
                <img src="/logo_blue_transparent.webp" alt="" width="22" height="22" />
                <strong>{name}</strong>
                <span>{rev}</span>
            </div>
            <div className="cg-pcard-btn">{label} <ExternalIcon size={15} /></div>
        </div>
    );
}

export function Success({ title, link, items }) {
    return (
        <>
            <h4 className="cg-ok"><span><CheckIcon size={14} /></span> {title}</h4>
            {link && <p className="cg-link">{link} <ExternalIcon size={13} /></p>}
            <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
        </>
    );
}
