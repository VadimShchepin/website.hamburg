'use client';

import { useEffect, useRef } from 'react';

// A muted clip that plays once when it scrolls into view and then rests on its
// last frame (the poster is that same frame). Reduced motion: the still only.
export function Clip({ src, poster, w, h, label, eager = false }) {
    const ref = useRef(null);
    useEffect(() => {
        const v = ref.current;
        if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        let played = false;
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting && !played) {
                played = true;
                v.play().catch(() => {});
                io.disconnect();
            }
        }, { threshold: eager ? 0.3 : 0.6 });
        io.observe(v);
        return () => io.disconnect();
    }, [eager]);
    return (
        <video
            ref={ref}
            className="hp-clip"
            src={src}
            poster={poster}
            width={w}
            height={h}
            muted
            playsInline
            preload={eager ? 'auto' : 'none'}
            aria-label={label}
        />
    );
}

// Horizontal gallery: one project in view, the next one peeking. Scrolling stays
// with the visitor; the arrows move one slide.
export function Gallery({ children }) {
    const track = useRef(null);
    const step = (dir) => {
        const t = track.current;
        if (!t) return;
        const slide = t.querySelector('.hp-slide');
        const by = slide ? slide.getBoundingClientRect().width + 24 : t.clientWidth * 0.8;
        t.scrollBy({ left: dir * by, behavior: 'smooth' });
    };
    return (
        <div className="hp-gallery">
            <div className="hp-track" ref={track} tabIndex={0} aria-label="Ausgewählte Arbeiten, horizontal scrollbar">
                {children}
            </div>
            <div className="hp-arrows">
                <button type="button" onClick={() => step(-1)} aria-label="Vorheriges Projekt">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14.5 6 8.5 12l6 6" /></svg>
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Nächstes Projekt">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9.5 6 6 6-6 6" /></svg>
                </button>
            </div>
        </div>
    );
}
