'use client';

import React, { useState } from 'react';
import useKeepInView from './useKeepInView';

export default function FaqPanel({ items }) {
    const [i, setI] = useState(0);
    const keep = useKeepInView(i);
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
    };
    return (
        <div className="cp-faq">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <div className="cp-faq-list" role="tablist" aria-orientation="vertical">
                {items.map((x, n) => (
                    <button key={x.q} type="button" role="tab" aria-selected={n === i} className={n === i ? 'is-on' : ''} style={{ order: n * 2 }} onClick={(e) => { if (n !== i) keep(e); setI(n); }}>
                        {x.q}
                    </button>
                ))}
            </div>
            <div className="cp-faq-panel" style={{ order: i * 2 + 1 }} role="tabpanel" key={i}>
                <h3>{items[i].q}</h3>
                <p>{items[i].a}</p>
            </div>
        </div>
    );
}
