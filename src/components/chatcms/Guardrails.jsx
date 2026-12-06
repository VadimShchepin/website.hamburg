'use client';

import React, { useState } from 'react';
import { CheckIcon } from './Icons';

const PAIRS = [
    ['Die KI löscht etwas Wichtiges.', 'Sie erklärt zuerst die Folgen und wartet auf Ihre ausdrückliche Freigabe.'],
    ['Niemand weiß, was geändert wurde.', 'Jede Aktion steht im Protokoll, mit Zeit und Inhalt.'],
    ['Das Ergebnis gefällt Ihnen nicht.', 'Jede Änderung ist eine neue Revision. Der alte Stand lässt sich zurückholen.'],
    ['Die KI sieht mehr, als sie soll.', 'Sie legen fest, was gelesen und was geändert werden darf. Das setzt die Anbindung technisch durch.'],
];

const SCEN = {
    delete: {
        tab: 'Seite löschen',
        title: 'Seite "Notdienst Hamburg" löschen?',
        risks: ['Die Seite ist veröffentlicht und in der Navigation verlinkt.', '12 interne Links würden ins Leere zeigen.', 'Sie rankt aktuell für 3 Suchbegriffe.'],
        alt: 'Stattdessen archivieren: Die Seite verschwindet, bleibt aber wiederherstellbar.',
        log: 'Seite "Notdienst Hamburg" archiviert (Revision 7 gesichert)',
    },
    price: {
        tab: 'Preis ändern',
        title: 'Preise im Shop um 10 % erhöhen?',
        risks: ['Betrifft 48 Produkte.', 'Laufende Warenkörbe zeigen kurz noch den alten Preis.', 'Preisauszeichnung und Rabattaktionen sind betroffen.'],
        alt: 'Zuerst für 3 Produkte als Test anwenden.',
        log: 'Preise für 48 Produkte geändert (Sicherung der alten Preise angelegt)',
    },
    publish: {
        tab: 'Veröffentlichen',
        title: 'Seite "Büroreinigung" veröffentlichen?',
        risks: ['Die Seite wird öffentlich und in die Sitemap aufgenommen.', 'Google kann sie ab sofort indexieren.', 'Beschreibung und Titel sind gesetzt.'],
        alt: 'Vorher noch die Vorschau prüfen.',
        log: 'Seite "Büroreinigung" veröffentlicht (Revision 2)',
    },
};

const t = () => new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });

export default function Guardrails() {
    const [k, setK] = useState('delete');
    const [state, setState] = useState('ask'); // ask | done | denied
    const [logs, setLogs] = useState([]);
    const s = SCEN[k];

    const pick = (key) => {
        setK(key);
        setState('ask');
    };
    const approve = () => {
        setState('done');
        setLogs((l) => [{ id: Date.now(), time: t(), text: s.log, undone: false }, ...l].slice(0, 4));
    };
    const undo = (id) => setLogs((l) => l.map((x) => (x.id === id ? { ...x, undone: true } : x)));

    return (
        <div className="cc-guard">
            <ul className="cc-pairs">
                {PAIRS.map(([p, a]) => (
                    <li key={p}>
                        <span className="cc-pairs-p">{p}</span>
                        <span className="cc-pairs-a">{a}</span>
                    </li>
                ))}
            </ul>

            <div className="cc-guard-live">
                <div className="cc-tabs cc-tabs-sm" role="tablist">
                    {Object.entries(SCEN).map(([key, v]) => (
                        <button key={key} type="button" role="tab" aria-selected={k === key} className={k === key ? 'is-on' : ''} onClick={() => pick(key)}>{v.tab}</button>
                    ))}
                </div>
                <p className="cc-guard-hint">Probieren Sie es aus: So sieht die Rückfrage vor einer kritischen Aktion aus (Beispielszenarien).</p>

                <div className="cc-perm cc-dialog" key={k + state}>
                    {state === 'ask' && (
                        <>
                            <div className="cc-perm-q">{s.title}</div>
                            <ul className="cc-risks">{s.risks.map((r) => <li key={r}>{r}</li>)}</ul>
                            <p className="cc-alt-note">{s.alt}</p>
                            <div className="cc-perm-btns">
                                <span className="cc-spacer" />
                                <button type="button" className="cc-pill-btn" onClick={() => setState('denied')}>Ablehnen <kbd>Esc</kbd></button>
                                <button type="button" className="cc-pill-btn cc-dark" onClick={approve}>Freigeben <kbd>↵</kbd></button>
                            </div>
                        </>
                    )}
                    {state === 'denied' && (
                        <>
                            <div className="cc-perm-q">Abgelehnt. Es wurde nichts geändert.</div>
                            <button type="button" className="cc-link-btn" onClick={() => setState('ask')}>Nochmal ansehen</button>
                        </>
                    )}
                    {state === 'done' && (
                        <>
                            <div className="cc-ok"><span><CheckIcon size={14} /></span> Ausgeführt und protokolliert</div>
                            <button type="button" className="cc-link-btn" onClick={() => setState('ask')}>Nochmal ansehen</button>
                        </>
                    )}
                </div>

                <div className="cc-log">
                    <div className="cc-log-h">Protokoll</div>
                    {logs.length === 0 && <div className="cc-log-empty">Noch keine Aktionen.</div>}
                    {logs.map((l) => (
                        <div key={l.id} className={`cc-log-row cc-in${l.undone ? ' is-undone' : ''}`}>
                            <span className="cc-log-t">{l.time}</span>
                            <span className="cc-log-x">{l.undone ? 'Rückgängig gemacht: ' : ''}{l.text}</span>
                            {!l.undone && <button type="button" className="cc-link-btn" onClick={() => undo(l.id)}>Rückgängig</button>}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
