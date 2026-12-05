import { readIndex, readRevision, urlPath, type Content, type Publication, type PubType } from "./store";

// Read side used by the public routes (ISR pages, sitemap, /wissen overview).
// A storage failure must never take the hand-built site down, so reads degrade to "nothing published".

export const ORIGIN = "https://webseite.hamburg";

export async function publishedItems(type?: PubType): Promise<Publication[]> {
  try {
    const { index } = await readIndex();
    return index.items
      .filter((p) => p.status === "published" && p.published !== null && (!type || p.type === type))
      .sort((a, b) => (b.firstPublishedAt ?? "").localeCompare(a.firstPublishedAt ?? ""));
  } catch (err) {
    console.error("[publish] could not read index", err);
    return [];
  }
}

export type Found =
  | { kind: "page"; pub: Publication; content: Content }
  | { kind: "redirect"; to: string }
  | null;

/** Live revision of a published page, or a redirect target for a former slug. */
export async function findPublished(type: PubType, slug: string): Promise<Found> {
  const items = await publishedItems();
  const pub = items.find((p) => p.type === type && p.slug === slug);
  if (pub) {
    const content = await readRevision(pub, pub.published!);
    return content ? { kind: "page", pub, content } : null;
  }
  const moved = items.find((p) => p.type === type && p.redirects?.includes(slug));
  if (moved) return { kind: "redirect", to: urlOf(moved) };
  return null;
}

export const urlOf = urlPath;

export function cardOf(p: Publication) {
  return {
    slug: p.slug,
    image: p.heroImage ?? p.ogImage ?? null,
    alt: p.heroAlt ?? "",
    category: p.category ?? "WISSEN",
    title: p.title,
    excerpt: p.description,
    readTime: p.readTime ?? "",
  };
}
