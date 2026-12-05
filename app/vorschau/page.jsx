import { notFound } from 'next/navigation';
import ManagedPage, { managedMetadata } from '../../src/components/ManagedPage';
import { readIndex, readRevision, findPub, urlPath } from '../../src/lib/publish/store';
import { verify } from '../../src/lib/publish/tokens';

// Private preview of any revision of a connector page (signed link, 7 days, never indexed).
export const dynamic = 'force-dynamic';

async function load(searchParams) {
    const { t } = await searchParams;
    const token = typeof t === 'string' ? verify(t, 'preview') : null;
    if (!token) return null;
    const { index } = await readIndex();
    const pub = findPub(index, token.s);
    if (!pub || pub.type === 'document') return null;
    const content = await readRevision(pub, token.n);
    return content ? { pub, content } : null;
}

export async function generateMetadata({ searchParams }) {
    const found = await load(searchParams);
    if (!found) return { title: 'Vorschau', robots: { index: false, follow: false } };
    return managedMetadata(found.pub, urlPath(found.pub), { preview: true });
}

export default async function Vorschau({ searchParams }) {
    const found = await load(searchParams);
    if (!found) notFound();
    return <ManagedPage pub={found.pub} content={found.content} path={urlPath(found.pub)} preview />;
}
