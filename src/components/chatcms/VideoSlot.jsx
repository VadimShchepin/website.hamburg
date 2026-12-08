'use client';

import React, { useState } from 'react';
import HeroDemo from './HeroDemo';

// Set VIDEO_SRC (e.g. '/videos/website-per-chat.mp4') once the real recording exists.
const VIDEO_SRC = '';
const POSTER = '';

export default function VideoSlot() {
    const [on, setOn] = useState(false);

    if (VIDEO_SRC) {
        return (
            <div className="cc-video">
                <video src={VIDEO_SRC} poster={POSTER || undefined} controls playsInline preload="metadata" />
            </div>
        );
    }
    if (on) return <HeroDemo />;
    return (
        <button type="button" className="cc-video cc-video-mock" onClick={() => setOn(true)} aria-label="Beispielsitzung abspielen" data-umami-event="cp-video-play">
            <span className="cc-video-play"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg> Abspielen</span>
            <span className="cc-video-note">Platzhalter: Hier kommt die echte Aufnahme. Bis dahin läuft die animierte Beispielsitzung.</span>
        </button>
    );
}
