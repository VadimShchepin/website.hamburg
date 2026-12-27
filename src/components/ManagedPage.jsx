import parse from 'html-react-parser';
import Link from 'next/link';
import ArticleLayout from './ArticleLayout';
import AutoLinks from './AutoLinks';
import Breadcrumbs from './Breadcrumbs';
import FaqSection from './FaqSection';
import SubpageToc from './SubpageToc';
import { BUSINESS } from '../lib/schema';
import { readTime } from '../lib/publish/html';

// Renders a page that was published through the MCP connector, inside the site's
// own layout. The stored HTML was sanitized when it was saved; here it becomes React
// elements (not raw innerHTML) so the article CSS (.article-content > h2 ...) and the
// keyword auto-linker treat it exactly like a hand-written article.

const SITE = 'https://webseite.hamburg';
const day = (iso) => (iso ? iso.slice(0, 10) : new Date().toISOString().slice(0, 10));

export function managedMetadata(pub, path, { preview = false } = {}) {
    const title = pub.metaTitle || pub.title;
    const image = pub.ogImage || pub.heroImage;
    const url = pub.canonical || `${SITE}${path}`;
    return {
        title,
        description: pub.description,
        alternates: { canonical: url },
        robots: preview || pub.noindex ? { index: false, follow: false } : { index: true, follow: true },
        openGraph: {
            siteName: 'webseite.hamburg',
            locale: 'de_DE',
            title,
            description: pub.description,
            url,
            type: pub.type === 'article' ? 'article' : 'website',
            ...(image ? { images: [{ url: image.startsWith('/') ? `${SITE}${image}` : image }] } : {}),
        },
    };
}

export default function ManagedPage({ pub, content, path, preview = false }) {
    const body = parse(content.html);
    const faq = content.faq?.length ? content.faq : null;
    const url = `${SITE}${path}`;

    const jsonLd = [
        pub.type === 'article' && {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: (pub.metaTitle || pub.title).slice(0, 110),
            description: pub.description,
            author: { '@type': 'Person', name: 'Vadim Shchepin', url: 'https://www.linkedin.com/in/vadim-shchepin/' },
            publisher: BUSINESS,
            datePublished: day(pub.firstPublishedAt || pub.createdAt),
            dateModified: day(pub.publishedAt || pub.updatedAt),
            url,
            inLanguage: 'de',
            mainEntityOfPage: { '@type': 'WebPage', '@id': url },
            ...(pub.heroImage ? { image: pub.heroImage.startsWith('/') ? `${SITE}${pub.heroImage}` : pub.heroImage } : {}),
        },
    ].filter(Boolean);
    const schema = !preview && !pub.noindex
        ? jsonLd.map((d, i) => (
            <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, '\\u003c') }} />
        ))
        : null;

    if (pub.type === 'article') {
        return (
            <>
                {schema}
                <ArticleLayout
                    slug={pub.slug}
                    category={pub.category || 'WISSEN'}
                    title={pub.title}
                    readTime={readTime(content.html)}
                    publishDate={day(pub.firstPublishedAt || pub.createdAt)}
                    heroImage={pub.heroImage}
                    heroAlt={pub.heroAlt}
                >
                    <AutoLinks path={path}>{body}</AutoLinks>
                </ArticleLayout>
                {faq && <FaqSection title={`Häufige Fragen: ${pub.title}`.slice(0, 90)} items={faq} />}
            </>
        );
    }

    return (
        <>
            {schema}
            <section className="subpage-hero section is-compact">
                <div className="container">
                    <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: pub.title }]} />
                    <h1 className="subpage-title animate-up">{pub.title}</h1>
                    {pub.description && <p className="subpage-intro animate-up">{pub.description}</p>}
                </div>
            </section>
            <article className="article-body section">
                <div className="container">
                    <div className="article-content animate-up">
                        <SubpageToc label="Auf dieser Seite" />
                        <AutoLinks path={path}>{body}</AutoLinks>
                    </div>
                    <aside className="article-cta animate-up">
                        <div className="cta-box bull-boundary">
                            <h3>Kostenlose Website-Analyse</h3>
                            <p>Wollen Sie wissen, wie Ihre Website abschneidet? Ich analysiere Performance, SEO und Conversion-Potenzial, kostenlos und ehrlich.</p>
                            <Link href="/kontakt?thema=website-bestehend" className="button button-primary" data-umami-event="cta-click" data-umami-event-location="managed-page-cta">Jetzt Analyse anfordern</Link>
                        </div>
                    </aside>
                </div>
            </article>
            {faq && <FaqSection title="Häufige Fragen" items={faq} />}
        </>
    );
}
