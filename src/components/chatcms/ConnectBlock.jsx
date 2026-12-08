'use client';

import React, { useEffect, useState } from 'react';
import { CheckIcon, LLM } from './Icons';
import { useInView, useReducedMotion } from './hooks';

const NAME = 'webseite.hamburg';
const URLV = 'https://ihre-website.de/mcp';

export default function ConnectBlock() {
    const reduced = useReducedMotion();
    const [ref, inView] = useInView(0.3);
    const [llm, setLlm] = useState('chatgpt');
    const [n, setN] = useState(0); // typed chars of name+url
    const [phase, setPhase] = useState(0); // 0 typing, 1 pressed, 2 connected

    useEffect(() => {
        if (reduced) { setN(NAME.length + URLV.length); setPhase(2); return undefined; }
        if (!inView) return undefined;
        let dead = false;
        const timers = [];
        const run = () => {
            setN(0); setPhase(0);
            const total = NAME.length + URLV.length;
            for (let i = 1; i <= total; i++) timers.push(setTimeout(() => !dead && setN(i), 500 + i * 45));
            const end = 500 + total * 45;
            timers.push(setTimeout(() => !dead && setPhase(1), end + 500));
            timers.push(setTimeout(() => !dead && setPhase(2), end + 1100));
            timers.push(setTimeout(() => !dead && run(), end + 5500));
        };
        run();
        return () => { dead = true; timers.forEach(clearTimeout); };
    }, [inView, reduced, llm]);

    const name = NAME.slice(0, Math.min(n, NAME.length));
    const url = URLV.slice(0, Math.max(0, n - NAME.length));
    const I = LLM[llm].Icon;

    return (
        <div className="cp-connect" ref={ref}>
            <div className="cp-connect-text">
                <p className="cp-opt-h">Optional einstellbar:</p>
                <ul className="cp-opt">
                    <li>Rechte je Bereich festlegen</li>
                    <li>Freigabe vor dem Veröffentlichen verlangen</li>
                    <li>Protokoll und Wiederherstellung nutzen</li>
                </ul>
                <p className="cc-fine">Ohne diese Einstellungen funktioniert die Verbindung genauso.</p>
            </div>
            <div className="cp-connect-card">
                <div className="cc-seg" role="tablist" aria-label="KI-Assistent">
                    {['chatgpt', 'claude'].map((k) => {
                        const Ic = LLM[k].Icon;
                        return (
                            <button key={k} type="button" role="tab" aria-selected={llm === k} className={llm === k ? 'is-on' : ''} onClick={() => setLlm(k)}>
                                <Ic size={15} /> {LLM[k].label}
                            </button>
                        );
                    })}
                </div>
                <div className="cp-dialog">
                    <div className="cp-dialog-h"><I size={18} /> Neuer Connector</div>
                    <label><span>Name</span><div className="cp-field">{name}{phase === 0 && n <= NAME.length && <i className="cc-caret" />}</div></label>
                    <label><span>Adresse des Connectors</span><div className="cp-field">{url}{phase === 0 && n > NAME.length && <i className="cc-caret" />}</div></label>
                    <div className="cp-dialog-f">
                        {phase === 2 ? (
                            <span className="cp-ok cc-in"><span><CheckIcon size={13} /></span> Verbunden. Sie können sofort loslegen.</span>
                        ) : (
                            <span className={`cp-add${phase === 1 ? ' is-press' : ''}`}>Hinzufügen</span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
