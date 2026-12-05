import { notFound, permanentRedirect } from 'next/navigation';
import ManagedPage, { managedMetadata } from '../../../src/components/ManagedPage';
import { findPublished } from '../../../src/lib/publish/pages';

// Articles published through the MCP connector. Hand-built articles are static
// folders next to this one and win over it.
export const revalidate = 3600;
export const dynamicParams = true;
export function generateStaticParams() {
    return [];
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const found = await findPublished('article', slug);
    if (found?.kind !== 'page') return { title: 'Nicht gefunden', robots: { index: false } };
    return managedMetadata(found.pub, `/wissen/${found.pub.slug}`);
}

export default async function ManagedArticle({ params }) {
    const { slug } = await params;
    const found = await findPublished('article', slug);
    if (!found) notFound();
    if (found.kind === 'redirect') permanentRedirect(found.to);
    return <ManagedPage pub={found.pub} content={found.content} path={`/wissen/${found.pub.slug}`} />;
}
