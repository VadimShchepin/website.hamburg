'use client';

import React from 'react';
import ChatPlayer, { Success } from './ChatPlayer';
import { useInView, useReducedMotion } from './hooks';

const SCRIPT = [
    { u: 'Ändere den Preis der Reinigungsleistung auf ab 89 € und zeig mir die Änderung.' },
    { tool: 'webseite.hamburg verwendet', a: <p>Der Preis steht als Entwurf auf der Seite Büroreinigung. Soll ich veröffentlichen?</p> },
    { u: 'Ja, veröffentlichen.' },
    { perm: { q: 'ChatGPT die Verwendung von webseite.hamburg erlauben?', text: 'Die Änderung an der Seite Büroreinigung wird veröffentlicht.' } },
    { a: <Success title="Erfolgreich veröffentlicht" items={['Der neue Preis ist live.', 'Die alte Fassung bleibt erhalten.']} /> },
];

export default function HeroChat() {
    const reduced = useReducedMotion();
    const [ref, inView] = useInView(0.2);
    return (
        <div className="cc-herochat" ref={ref}>
            <ChatPlayer title="Büroreinigung" script={SCRIPT} active={inView} reduced={reduced} sidebar={false} hold={3500} />
        </div>
    );
}
