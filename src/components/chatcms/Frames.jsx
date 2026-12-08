'use client';

import React, { useState } from 'react';
import ChatPlayer from './ChatPlayer';
import { CASES } from './UseCases';
import { useInView, useReducedMotion } from './hooks';

const FRAMES = [
    { key: 'seite', title: 'Eine Seite erstellen', text: 'Der Assistent legt Text, Preisstufen und FAQ als Entwurf an. Veröffentlicht wird erst nach Ihrer Freigabe.' },
    { key: 'edit', title: 'Eine Seite ändern', text: 'Sie beschreiben die Änderung. Alt und neu stehen nebeneinander, die frühere Fassung bleibt als Revision erhalten.' },
];

function Frame({ f }) {
    const c = CASES.find((x) => x.key === f.key);
    const reduced = useReducedMotion();
    const [ref, inView] = useInView(0.3);
    const [stage, setStage] = useState(0);
    return (
        <div className="cc-frame" ref={ref}>
            <div className="cc-frame-stage">
                <ChatPlayer title={c.title} script={c.script} active={inView} reduced={reduced} onStage={setStage} sidebar={false} hold={3500} />
                <c.Pane stage={stage} />
            </div>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
        </div>
    );
}

export default function Frames() {
    return (
        <div className="cc-frames">
            {FRAMES.map((f) => <Frame key={f.key} f={f} />)}
        </div>
    );
}
