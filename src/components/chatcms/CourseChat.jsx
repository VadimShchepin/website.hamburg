'use client';

import React, { useMemo } from 'react';
import ChatPlayer, { Success } from './ChatPlayer';
import { useInView, useReducedMotion } from './hooks';

// Retells how the driving school pages were made. Neutral wording, no client name:
// the site is still behind a password.
export default function CourseChat() {
    const reduced = useReducedMotion();
    const [ref, inView] = useInView(0.2);
    const script = useMemo(() => [
        { u: 'Lege eine Seite zur Schlüsselzahl B197 an, mit Vergleich Schaltung und Automatik und häufigen Fragen.' },
        { a: <p>Die Seite B197 liegt als Entwurf vor, mit Vergleichstabelle, Fragen und einem eigenen WhatsApp-Link. Der Menüeintrag ist vorbereitet.</p>, wait: 1500 },
        { u: 'Nimm die beiden Bilder, die ich dir geschickt habe.' },
        { a: <p>Beide Bilder sind im Entwurf eingebaut, die Alternativtexte sind angepasst. Die Vorschau ist aktualisiert.</p>, wait: 1500 },
        { u: 'Passt. Veröffentlichen.' },
        { perm: { q: 'ChatGPT die Verwendung der Website-Verwaltung erlauben?', text: 'Der freigegebene Entwurf der Seite B197 wird veröffentlicht.' } },
        { a: <Success title="Seite ist veröffentlicht" items={['B197 steht im Menü.', 'Die vorherige Fassung bleibt gespeichert.']} />, wait: 600 },
    ], []);
    return (
        <div className="sw-chat" ref={ref} role="img" aria-label="Nachgestellter Chat: Eine Seite zur Schlüsselzahl B197 wird als Entwurf angelegt, mit Bildern ergänzt, freigegeben und veröffentlicht.">
            <ChatPlayer title="Fahrschule" script={script} active={inView} reduced={reduced} connector="Website-Verwaltung" />
        </div>
    );
}
