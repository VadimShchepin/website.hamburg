'use client';

import { useEffect, useRef, useState } from 'react';

export function useReducedMotion() {
    const [reduced, setReduced] = useState(false);
    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReduced(mq.matches);
        const on = () => setReduced(mq.matches);
        mq.addEventListener('change', on);
        return () => mq.removeEventListener('change', on);
    }, []);
    return reduced;
}

export function useInView(threshold = 0.3) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return undefined;
        const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold });
        io.observe(el);
        return () => io.disconnect();
    }, [threshold]);
    return [ref, inView];
}

// Types text out once when `active` turns true. Shows the full text at once if motion is reduced.
export function Typed({ text, speed = 22, instant = false, onDone }) {
    const [n, setN] = useState(instant ? text.length : 0);
    useEffect(() => {
        if (instant) {
            setN(text.length);
            return undefined;
        }
        setN(0);
        let i = 0;
        const id = setInterval(() => {
            i += 1;
            setN(i);
            if (i >= text.length) {
                clearInterval(id);
                if (onDone) onDone();
            }
        }, speed);
        return () => clearInterval(id);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [text, instant, speed]);
    return (
        <>
            {text.slice(0, n)}
            {n < text.length && <span className="cc-caret" aria-hidden="true" />}
        </>
    );
}
