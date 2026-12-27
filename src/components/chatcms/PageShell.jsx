import '../../styles/chatcms.css';
import '../../styles/software.css';
import Link from 'next/link';
import { Geist } from 'next/font/google';
import AutoLinks from '../AutoLinks';
import Breadcrumbs from '../Breadcrumbs';
import FaqPanel from './FaqPanel';
import ProjectForm from './ProjectForm';
import { ArrowIcon } from './Icons';
import { BUSINESS } from '../../lib/schema';

const sans = Geist({ subsets: ['latin'], variable: '--cp-sans', display: 'swap' });
const SITE = 'https://webseite.hamburg';

export function pageMeta({ path, title, description, type = 'website' }) {
    const url = `${SITE}${path}`;
    return {
        title,
        description,
        alternates: { canonical: url },
        openGraph: { siteName: 'webseite.hamburg', locale: 'de_DE', title, description, url, type },
    };
}

export function Section({ id, title, text, children }) {
    return (
        <section id={id} className="cc-sec">
            <div className="container">
                <div className="cc-head">
                    <h2>{title}</h2>
                    {text && <p>{text}</p>}
                </div>
                {children}
            </div>
        </section>
    );
}

// Shared frame of the software and AI pages: hero, content sections, FAQ, form.
export default function PageShell({ path, crumb, parent = { label: 'Leistungen', href: '/leistungen' }, h1, lead, cta = 'Aufgabe beschreiben', ctaHref = '#anfrage', schema, faq, form, children }) {
    const url = `${SITE}${path}`;
    const crumbs = [{ label: 'Home', href: '/' }, ...(parent ? [parent] : []), { label: crumb }];
    const jsonLd = { '@context': 'https://schema.org', url, ...(schema['@type'] === 'Service' ? { provider: BUSINESS, areaServed: { '@type': 'Country', name: 'Deutschland' } } : {}), ...schema };
    return (
        <div className={`cc cp vx hp sw ${sans.variable}`}>
            <AutoLinks path={path}>
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
                <section className="rf-hero">
                    <div className="container">
                        <Breadcrumbs items={crumbs} />
                        <h1>{h1}</h1>
                        <p className="cc-lead">{lead}</p>
                        <div className="cc-hero-cta">
                            <Link href={ctaHref} className="vx-btn vx-btn-dark" data-umami-event="cta-click" data-umami-event-location={`${path}-hero`}>{cta} <ArrowIcon /></Link>
                        </div>
                    </div>
                </section>
                {children}
                {faq && (
                    <section className="cc-sec">
                        <div className="container">
                            <div className="cc-head"><h2>Fragen und Antworten</h2></div>
                            <FaqPanel items={faq} />
                        </div>
                    </section>
                )}
                {form && (
                    <section className="cc-sec cc-grain" id="anfrage">
                        <div className="container sw-form">
                            <div className="cc-head">
                                <h2>{form.title}</h2>
                                <p>{form.text}</p>
                            </div>
                            <ProjectForm topic={form.topic} location={path} submitLabel={form.submit} />
                        </div>
                    </section>
                )}
            </AutoLinks>
        </div>
    );
}
