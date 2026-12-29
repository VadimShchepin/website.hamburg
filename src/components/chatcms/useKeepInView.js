import { useLayoutEffect, useRef } from 'react';

// Phones: the answer sits under its question, so closing one further up moves the page.
// Remember where the tapped button was and put it back there.
export default function useKeepInView(selected) {
    const tapped = useRef(null);
    useLayoutEffect(() => {
        if (!tapped.current) return;
        const { el, top } = tapped.current;
        tapped.current = null;
        const moved = el.getBoundingClientRect().top - top;
        if (Math.abs(moved) > 1) window.scrollBy({ top: moved, behavior: 'instant' });
    }, [selected]);
    return (e) => { tapped.current = { el: e.currentTarget, top: e.currentTarget.getBoundingClientRect().top }; };
}
