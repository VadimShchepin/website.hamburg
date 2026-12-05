import { createHash, randomBytes } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { BlobPreconditionFailedError, get, put } from "@vercel/blob";

// Pages published through the MCP connector live in a private Vercel Blob store:
//   publish/index.json                    metadata of every page (one file, ETag-guarded)
//   publish/pages/<slug>/r<n>-<rand>.json one immutable file per revision
//   publish/assets/<name>-<rand>.<ext>    uploaded images and files
// Nothing is ever deleted: "delete" archives, every edit is a new revision.
// Without BLOB_READ_WRITE_TOKEN (local dev only) the same layout is kept in .publish-data/.

export type PubType = "article" | "page" | "document";
export type PubStatus = "draft" | "published" | "archived";

export type Faq = { q: string; a: string };
/** What a revision holds: sanitized HTML fragment (article/page) or a full document, plus optional FAQ items. */
export type Content = { html: string; faq?: Faq[] };

export type Revision = { n: number; at: string; note?: string; size: number; file: string };

export type Publication = {
  slug: string;
  type: PubType;
  title: string;
  description: string;
  category?: string; // articles: label shown on the card and above the title
  readTime?: string; // articles: '12 Min.' of the latest revision
  heroImage?: string;
  heroAlt?: string;
  status: PubStatus;
  latest: number;
  published: number | null;
  createdAt: string;
  updatedAt: string;
  firstPublishedAt: string | null;
  publishedAt: string | null; // last publish, used as dateModified
  revisions: Revision[];
  metaTitle?: string;
  ogImage?: string;
  noindex?: boolean;
  canonical?: string;
  redirects?: string[]; // former slugs, they redirect to the current URL
};

type Index = { items: Publication[] };

const INDEX = "publish/index.json";
const LOCAL_DIR = path.join(process.cwd(), ".publish-data");
const useBlob = () => !!process.env.BLOB_READ_WRITE_TOKEN;

export function storageMode(): "blob" | "local" {
  return useBlob() ? "blob" : "local";
}

type Stored = { bytes: Buffer; etag: string; contentType: string };

const etagOf = (b: Buffer) => `"${createHash("sha1").update(b).digest("hex")}"`;

async function getObject(pathname: string, fresh = false): Promise<Stored | null> {
  if (useBlob()) {
    const res = await get(pathname, { access: "private", useCache: !fresh });
    if (!res || res.statusCode !== 200) return null;
    // reads can return a weak ETag (W/"..."), put's ifMatch only accepts the strong form
    return {
      bytes: Buffer.from(await new Response(res.stream).arrayBuffer()),
      etag: res.blob.etag.replace(/^W\//, ""),
      contentType: res.blob.contentType,
    };
  }
  try {
    const bytes = await readFile(path.join(LOCAL_DIR, pathname));
    let contentType = "application/octet-stream";
    try {
      contentType = (await readFile(path.join(LOCAL_DIR, pathname + ".type"), "utf8")).trim();
    } catch {}
    return { bytes, etag: etagOf(bytes), contentType };
  } catch {
    return null;
  }
}

async function putObject(
  pathname: string,
  body: Buffer | string | ArrayBuffer,
  contentType: string,
  opts: { suffix?: boolean; ifMatch?: string | null; maxAge?: number },
): Promise<string> {
  const buf = typeof body === "string" ? Buffer.from(body) : Buffer.from(body as ArrayBuffer);
  if (useBlob()) {
    const res = await put(pathname, buf, {
      access: "private",
      contentType,
      addRandomSuffix: !!opts.suffix,
      cacheControlMaxAge: opts.maxAge ?? 60,
      ...(opts.suffix ? {} : opts.ifMatch ? { allowOverwrite: true, ifMatch: opts.ifMatch } : { allowOverwrite: false }),
    });
    return res.pathname;
  }
  let target = pathname;
  if (opts.suffix) {
    const dot = pathname.lastIndexOf(".");
    const tag = randomBytes(4).toString("hex");
    target = dot > pathname.lastIndexOf("/") ? `${pathname.slice(0, dot)}-${tag}${pathname.slice(dot)}` : `${pathname}-${tag}`;
  }
  const file = path.join(LOCAL_DIR, target);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, buf);
  await writeFile(file + ".type", contentType);
  return target;
}

export async function readIndex(): Promise<{ index: Index; etag: string | null }> {
  const res = await getObject(INDEX, true);
  if (!res) return { index: { items: [] }, etag: null };
  return { index: JSON.parse(res.bytes.toString("utf8")) as Index, etag: res.etag };
}

/** Read-modify-write of the index with optimistic locking; retried on conflict. */
export async function updateIndex<T>(fn: (index: Index) => T | Promise<T>): Promise<T> {
  for (let attempt = 0; attempt < 4; attempt++) {
    const { index, etag } = await readIndex();
    const result = await fn(index);
    try {
      await putObject(INDEX, JSON.stringify(index, null, 1), "application/json", { ifMatch: etag });
      return result;
    } catch (err) {
      const conflict =
        err instanceof BlobPreconditionFailedError || (!etag && err instanceof Error && /already exists/i.test(err.message));
      if (!conflict || attempt === 3) throw err;
    }
  }
  throw new Error("unreachable");
}

// Revision files get a random suffix, so a retried or concurrent write can never
// replace a file another revision points to. Returns the pathname to store.
export async function writeRevision(slug: string, n: number, content: Content): Promise<{ file: string; size: number }> {
  const body = JSON.stringify(content);
  const file = await putObject(`publish/pages/${slug}/r${n}.json`, body, "application/json", {
    suffix: true,
    maxAge: 60 * 60 * 24 * 365,
  });
  return { file, size: Buffer.byteLength(body) };
}

export async function readRevision(p: Publication, n: number): Promise<Content | null> {
  const rev = p.revisions.find((r) => r.n === n);
  if (!rev) return null;
  const res = await getObject(rev.file);
  return res ? (JSON.parse(res.bytes.toString("utf8")) as Content) : null;
}

export async function writeAsset(name: string, body: ArrayBuffer, contentType: string): Promise<string> {
  const pathname = await putObject(`publish/assets/${name}`, body, contentType, { suffix: true, maxAge: 60 * 60 * 24 * 365 });
  return pathname.slice("publish/assets/".length);
}

export async function readAsset(name: string): Promise<Stored | null> {
  if (!/^[\w.-]+$/.test(name)) return null;
  return getObject(`publish/assets/${name}`);
}

export function findPub(index: Index, slug: string): Publication | undefined {
  return index.items.find((p) => p.slug === slug);
}

export function urlPath(p: Pick<Publication, "type" | "slug">): string {
  return p.type === "article" ? `/wissen/${p.slug}` : p.type === "document" ? `/tools/${p.slug}` : `/${p.slug}`;
}
