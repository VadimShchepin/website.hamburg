import React from 'react';
import VxCta from './VxCta';

// Closing panel on service pages and case studies: the homepage's navy
// shader CTA, with the page's own heading and text.
export default function ServiceCta({ title = 'Bereit für den nächsten Schritt?', text, primaryLabel = 'Jetzt Analyse anfordern', location = 'service-cta' }) {
    return (
        <div className="vx sp-cta-vx">
            <VxCta
                title={title}
                text={text || 'Kostenloses Erstgespräch, unverbindlich und konkret. Ich sage Ihnen ehrlich, wo das Potenzial liegt.'}
                primaryLabel={primaryLabel}
                primaryHref={/Analyse|Audit/.test(primaryLabel) ? '/kontakt?thema=website-bestehend' : '/kontakt'}
                location={location}
            />
        </div>
    );
}
