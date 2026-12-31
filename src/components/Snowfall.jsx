'use client';

import { useEffect, useRef } from 'react';
import { isSeason } from './SantaHat';

// Light snowfall behind the homepage hero, 1 December to 6 January (see SantaHat).
// Off with reduced motion, paused when out of view or in a hidden tab.
export default function Snowfall({ className }) {
    const ref = useRef(null);

    useEffect(() => {
        const canvas = ref.current;
        const ctx = canvas?.getContext('2d');
        if (!canvas || !ctx || !isSeason(new Date())) return undefined;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

        let width = 0;
        let height = 0;
        let frame = 0;
        let last = 0;
        let visible = false;
        let flakes = [];

        const resize = () => {
            const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
            width = canvas.clientWidth;
            height = canvas.clientHeight;
            canvas.width = width * ratio;
            canvas.height = height * ratio;
            ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
            ctx.fillStyle = '#8FA9C4';
            const count = Math.round(Math.min(60, Math.max(24, width / 24)));
            while (flakes.length < count) {
                const size = Math.random();
                flakes.push({ x: Math.random(), y: Math.random(), r: 1 + size * 1.8, speed: 12 + size * 20, sway: Math.random() * 6.3, alpha: 0.25 + size * 0.35 });
            }
            flakes.length = count;
        };

        const draw = (now) => {
            const dt = Math.min(0.05, (now - last) / 1000);
            last = now;
            ctx.clearRect(0, 0, width, height);
            for (const f of flakes) {
                f.y += (f.speed * dt) / height;
                f.sway += dt * 0.5;
                if (f.y > 1) { f.y = 0; f.x = Math.random(); }
                // fade in at the top, melt away towards the bottom
                ctx.globalAlpha = f.alpha * Math.max(0, Math.min(1, (1 - f.y) * 4, f.y * 12));
                ctx.beginPath();
                ctx.arc(f.x * width + Math.sin(f.sway) * 14, f.y * height, f.r, 0, 6.3);
                ctx.fill();
            }
            frame = requestAnimationFrame(draw);
        };

        const update = () => {
            const run = visible && !document.hidden;
            if (run && !frame) { last = performance.now(); frame = requestAnimationFrame(draw); }
            if (!run && frame) { cancelAnimationFrame(frame); frame = 0; }
        };

        const sizes = new ResizeObserver(resize);
        const views = new IntersectionObserver((entries) => { visible = entries[entries.length - 1].isIntersecting; update(); });
        resize();
        sizes.observe(canvas);
        views.observe(canvas);
        document.addEventListener('visibilitychange', update);
        return () => {
            cancelAnimationFrame(frame);
            sizes.disconnect();
            views.disconnect();
            document.removeEventListener('visibilitychange', update);
        };
    }, []);

    return <canvas ref={ref} className={className} aria-hidden="true" />;
}
