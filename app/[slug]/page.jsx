import { notFound, permanentRedirect } from 'next/navigation';
import ManagedPage, { managedMetadata } from '../../src/components/ManagedPage';
import { findPublished } from '../../src/lib/publish/pages';

// Free-standing pages published through the MCP connector, at /<slug>.
// Every hand-built top-level route (leistungen, kontakt, ...) is a static folder and wins over this one.
export const revalidate = 3600;
export const dynamicParams = true;
export function generateStaticParams() {
    return [];
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const found = await findPublished('page', slug);
    if (found?.kind !== 'page') return { title: 'Nicht gefunden', robots: { index: false } };
    return managedMetadata(found.pub, `/${found.pub.slug}`);
}

export default async function ManagedStandalonePage({ params }) {
    const { slug } = await params;
    const found = await findPublished('page', slug);
    if (!found) notFound();
    if (found.kind === 'redirect') permanentRedirect(found.to);
    return <ManagedPage pub={found.pub} content={found.content} path={`/${found.pub.slug}`} />;
}
