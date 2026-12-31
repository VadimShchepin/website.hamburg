'use client';

import { useEffect, useState } from 'react';

// Small Santa hat for the logo, shown from 1 December to 6 January every year.
// The date is checked in the browser: the pages are static, a build-time check would freeze.
export const isSeason = (d) => d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6);

export default function SantaHat() {
    const [show, setShow] = useState(false);
    useEffect(() => setShow(isSeason(new Date())), []);
    if (!show) return null;
    return (
        <svg className="santa-hat" viewBox="0 0 30 26" aria-hidden="true" focusable="false">
            <path d="M4 20 8.5 9 17 2l9 4.5-3.5 2L26 20Z" fill="#D3222F" />
            <path d="M17 2l9 4.5-3.5 2L26 20h-9l-2.5-9Z" fill="#AE1824" />
            <path d="M2.5 18.5 27.5 18.5 29 22l-1.5 3h-25L1 22Z" fill="#fff" stroke="#C3CCD4" strokeWidth=".8" strokeLinejoin="round" />
            <path d="M26 4l3 1.8v3.4L26 11l-3-1.8V5.8Z" fill="#fff" stroke="#C3CCD4" strokeWidth=".8" strokeLinejoin="round" />
        </svg>
    );
}
