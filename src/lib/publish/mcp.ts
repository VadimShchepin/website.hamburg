import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { SITE_CONTEXT } from "./context";
import {
  CATEGORIES,
  MAX_HTML_BYTES,
  extractDescription,
  extractTitle,
  isFullDocument,
  lintCopy,
  readTime,
  sanitizeFragment,
  slugProblem,
  slugify,
  softWarnings,
  stripTags,
} from "./html";
import {
  findPub,
  readIndex,
  readRevision,
  storageMode,
  updateIndex,
  urlPath,
  writeAsset,
  writeRevision,
  type Content,
  type Faq,
  type PubType,
  type Publication,
} from "./store";
import { sign } from "./tokens";

// The publishing connector: tools Claude / ChatGPT call to read, write, preview and
// publish pages on webseite.hamburg. One server instance per request (stateless
// HTTP), so nothing here may rely on in-memory state.

const TYPES = ["article", "page", "document"] as const;
const TYPE_HELP =
  "article = guide on /wissen/<slug> in the site's article layout; page = free-standing page on /<slug> in the site chrome; " +
  "document = complete self-contained HTML document on /tools/<slug> (calculator, quiz, interactive tool), sandboxed.";
const CATEGORY_HELP = `Article label: ${CATEGORIES.join(", ")}`;
const PREVIEW_TTL = 60 * 60 * 24 * 7;
const MAX_ASSET_BYTES = 10 * 1024 * 1024;

type Result = { content: { type: "text"; text: string }[]; isError?: boolean };

const ok = (data: unknown): Result => ({
  content: [{ type: "text", text: typeof data === "string" ? data : JSON.stringify(data, null, 2) }],
});
const fail = (message: string): Result => ({ content: [{ type: "text", text: message }], isError: true });

function guard<A>(fn: (args: A) => Promise<Result>) {
  return async (args: A): Promise<Result> => {
    try {
      return await fn(args);
    } catch (err) {
      console.error("[publish-mcp]", err);
      return fail(`Error: ${err instanceof Error ? err.message : String(err)}`);
    }
  };
}

/** Make a change visible: drop the cached pages that could show it. */
function refresh(p: Pick<Publication, "type" | "slug" | "redirects">) {
  try {
    for (const slug of [p.slug, ...(p.redirects ?? [])]) revalidatePath(urlPath({ type: p.type, slug }));
    revalidatePath("/wissen");
    revalidatePath("/sitemap.xml");
  } catch {
    /* outside a Next request (tests): nothing is cached */
  }
}

const faqSchema = z
  .array(z.object({ q: z.string().min(3).max(300), a: z.string().min(10).max(2000) }))
  .max(10)
  .describe("FAQ items, plain text. Rendered as accordion with FAQPage schema. Replaces the page's FAQ; [] removes it.");

type Prepared = { content: Content; title: string; description: string; warnings: string[] };

// Normalizes incoming HTML: sanitizes fragments, enforces the house typography, derives title/description.
function prepare(a: {
  type: PubType;
  html: string;
  title?: string;
  description?: string;
  faq?: Faq[];
  fallbackTitle?: string;
  fallbackDescription?: string;
}): Prepared {
  const { type, html } = a;
  if (!html.trim()) throw new Error("html is empty");
  if (Buffer.byteLength(html) > MAX_HTML_BYTES) throw new Error("html is larger than 3 MB; move images to upload_asset");
  const full = isFullDocument(html);
  if (type === "document" && !full) throw new Error("type document needs a complete HTML document (<!DOCTYPE html>…). For body-only content use type article or page.");
  if (type !== "document" && full) throw new Error("type article/page takes a body fragment without <html>, <head>, <h1> or layout. For a self-contained page use type document.");

  const title = a.title?.trim() || extractTitle(html) || a.fallbackTitle;
  if (!title) throw new Error("No title: pass title, or include an <h1> in the html");
  const description = a.description?.trim() ?? (type === "document" ? extractDescription(html) : null) ?? a.fallbackDescription ?? "";

  const warnings: string[] = [];
  if (type === "document") {
    return { content: { html }, title, description, warnings: [...softWarnings({ type, title, description, text: "", html })] };
  }

  const { html: clean, h1Demoted } = sanitizeFragment(html);
  if (h1Demoted) warnings.push("An <h1> in the body was turned into <h2>: the layout renders the title as h1.");
  if (!stripTags(clean)) throw new Error("html is empty after sanitizing");

  const errors = [
    ...lintCopy("title", title),
    ...lintCopy("description", description),
    ...lintCopy("html", stripTags(clean)),
    ...(a.faq ?? []).flatMap((f, i) => [...lintCopy(`faq ${i + 1} question`, f.q), ...lintCopy(`faq ${i + 1} answer`, f.a)]),
  ];
  if (errors.length) {
    throw new Error(`Not saved. House typography rules (no em/en dashes, no curly quotes):\n- ${errors.join("\n- ")}\nFix these and send again.`);
  }
  const text = stripTags(clean) + " " + (a.faq ?? []).map((f) => `${f.q} ${f.a}`).join(" ");
  warnings.push(...softWarnings({ type, title, description, text, html: clean }));
  const content: Content = { html: clean };
  if (a.faq?.length) content.faq = a.faq;
  return { content, title, description, warnings };
}

export function buildServer(origin: string): McpServer {
  const server = new McpServer(
    { name: "webseite-hamburg", version: "1.0.0" },
    {
      instructions:
        "Publishing connector for webseite.hamburg (Webdesign, SEO and Google Ads agency, Hamburg). Call get_site_context before writing anything. " +
        "Create pages as drafts, show the preview link, and publish only when the user explicitly asks to. " +
        "Hand-built pages (home, services, cases, older articles) are code and cannot be changed here.",
    },
  );

  const liveUrl = (p: Pick<Publication, "type" | "slug">) => `${origin}${urlPath(p)}`;
  const previewUrl = (p: Pick<Publication, "type" | "slug">, n: number) => {
    const token = encodeURIComponent(sign({ typ: "preview", s: p.slug, n }, PREVIEW_TTL));
    return p.type === "document" ? `${origin}/tools/${p.slug}?preview=${token}` : `${origin}/vorschau?t=${token}`;
  };

  const summary = (p: Publication) => ({
    slug: p.slug,
    type: p.type,
    title: p.title,
    description: p.description,
    category: p.category ?? null,
    status: p.status,
    latest_revision: p.latest,
    published_revision: p.published,
    has_unpublished_changes: p.status === "published" && p.published !== p.latest,
    url: p.status === "published" ? liveUrl(p) : null,
    future_url: liveUrl(p),
    updated_at: p.updatedAt,
    meta: {
      meta_title: p.metaTitle ?? null,
      og_image: p.ogImage ?? null,
      noindex: !!p.noindex,
      canonical: p.canonical ?? null,
      hero_image: p.heroImage ?? null,
    },
    former_urls: (p.redirects ?? []).map((r) => liveUrl({ type: p.type, slug: r })),
  });

  // ---------- read ----------

  server.registerTool(
    "get_site_context",
    {
      title: "Get site context",
      description: "Brand, voice, page types, HTML rules and publishing workflow of webseite.hamburg. Call this first, before writing or changing any content.",
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    guard(async () => ok(`${SITE_CONTEXT}\n\nSite: ${origin}\nStorage: ${storageMode()}`)),
  );

  server.registerTool(
    "list_content",
    {
      title: "List content",
      description: "List the pages managed through this connector (not the hand-built ones). Optional text search, type and status filter.",
      inputSchema: {
        query: z.string().optional().describe("Case-insensitive search in slug, title and description"),
        type: z.enum(TYPES).optional(),
        status: z.enum(["draft", "published", "archived", "all"]).optional().describe("Default: all except archived"),
      },
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    guard(async ({ query, status, type }: { query?: string; status?: string; type?: PubType }) => {
      const { index } = await readIndex();
      const q = query?.toLowerCase();
      const items = index.items
        .filter((p) => (status === "all" ? true : status ? p.status === status : p.status !== "archived"))
        .filter((p) => !type || p.type === type)
        .filter((p) => !q || `${p.slug} ${p.title} ${p.description}`.toLowerCase().includes(q))
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
        .map(summary);
      return ok({ count: items.length, items });
    }),
  );

  server.registerTool(
    "get_content",
    {
      title: "Get content",
      description: "Get one page with its HTML source and FAQ (latest revision by default), to edit it and send it back with update_content.",
      inputSchema: { slug: z.string(), revision: z.number().int().positive().optional().describe("Default: the latest") },
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    guard(async ({ slug, revision }: { slug: string; revision?: number }) => {
      const { index } = await readIndex();
      const p = findPub(index, slug);
      if (!p) return fail(`No page with slug "${slug}". Use list_content.`);
      const n = revision ?? p.latest;
      const content = await readRevision(p, n);
      if (!content) return fail(`Revision ${n} of "${slug}" not found`);
      return ok({ ...summary(p), revision: n, html: content.html, faq: content.faq ?? [] });
    }),
  );

  server.registerTool(
    "list_revisions",
    {
      title: "List revisions",
      description: "History of a page: every saved revision with date and note, and which one is live.",
      inputSchema: { slug: z.string() },
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    guard(async ({ slug }: { slug: string }) => {
      const { index } = await readIndex();
      const p = findPub(index, slug);
      if (!p) return fail(`No page with slug "${slug}"`);
      return ok({
        slug,
        published_revision: p.published,
        revisions: [...p.revisions].reverse().map(({ file: _file, ...r }) => ({ ...r, live: r.n === p.published })),
      });
    }),
  );

  server.registerTool(
    "get_preview",
    {
      title: "Get preview link",
      description: "Private preview link (valid 7 days, not indexed) for a revision, published or not. Default: latest revision.",
      inputSchema: { slug: z.string(), revision: z.number().int().positive().optional() },
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    guard(async ({ slug, revision }: { slug: string; revision?: number }) => {
      const { index } = await readIndex();
      const p = findPub(index, slug);
      if (!p) return fail(`No page with slug "${slug}"`);
      const n = revision ?? p.latest;
      if (!p.revisions.some((r) => r.n === n)) return fail(`Revision ${n} does not exist`);
      return ok({ slug, revision: n, preview_url: previewUrl(p, n) });
    }),
  );

  // ---------- write ----------

  server.registerTool(
    "create_draft",
    {
      title: "Create draft",
      description:
        "Create a new page as an unpublished draft and return a preview link. For article and page, html is the BODY fragment only (layout, h1, byline and call to action are added). " +
        "For document, html is a complete HTML document. Rejected if the text contains em/en dashes or curly quotes. Does not publish.",
      inputSchema: {
        html: z.string().describe("Body fragment (article/page) or complete document (document)"),
        type: z.enum(TYPES).optional().describe(`${TYPE_HELP} Default: article`),
        title: z.string().optional().describe("Default: the first <h1> or <title>"),
        description: z.string().optional().describe("120 to 160 characters for search results and link previews"),
        slug: z.string().optional().describe("URL part, lowercase-with-dashes; default from the title"),
        category: z.enum(CATEGORIES).optional().describe(CATEGORY_HELP),
        faq: faqSchema.optional(),
        hero_image: z.string().max(400).optional().describe("Article hero image: /medien/… from upload_asset"),
        hero_alt: z.string().max(300).optional(),
        note: z.string().optional().describe("Short note for the revision history"),
      },
      annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false },
    },
    guard(
      async (a: {
        html: string;
        type?: PubType;
        title?: string;
        description?: string;
        slug?: string;
        category?: string;
        faq?: Faq[];
        hero_image?: string;
        hero_alt?: string;
        note?: string;
      }) => {
        const type = a.type ?? "article";
        const imageProblem = checkImage(a.hero_image, "hero_image");
        if (imageProblem) return fail(imageProblem);
        const prep = prepare({ type, html: a.html, title: a.title, description: a.description, faq: a.faq });
        const base = a.slug ? a.slug.trim().toLowerCase() : slugify(prep.title);
        const problem = slugProblem(base);
        if (problem) return fail(problem);

        const pub = await updateIndex(async (index) => {
          const taken = (s: string) => index.items.some((p) => p.slug === s || p.redirects?.includes(s));
          let slug = base;
          for (let i = 2; taken(slug); i++) {
            if (a.slug) throw new Error(`Slug "${base}" is taken. Use update_content to change that page, or choose another slug.`);
            slug = `${base}-${i}`;
            const again = slugProblem(slug);
            if (again) throw new Error(again);
          }
          const { file, size } = await writeRevision(slug, 1, prep.content);
          const now = new Date().toISOString();
          const p: Publication = {
            slug,
            type,
            title: prep.title,
            description: prep.description,
            ...(type === "article" ? { category: a.category ?? "WEBDESIGN", readTime: readTime(prep.content.html) } : {}),
            ...(a.hero_image ? { heroImage: a.hero_image, heroAlt: a.hero_alt } : {}),
            status: "draft",
            latest: 1,
            published: null,
            createdAt: now,
            updatedAt: now,
            firstPublishedAt: null,
            publishedAt: null,
            revisions: [{ n: 1, at: now, note: a.note ?? "created", size, file }],
          };
          index.items.push(p);
          return p;
        });
        return ok({
          ...summary(pub),
          preview_url: previewUrl(pub, 1),
          read_time: pub.type === "document" ? null : readTime(prep.content.html),
          warnings: prep.warnings,
          next: "Show the preview link and fix the warnings. Publish with publish_content only after the user confirms.",
        });
      },
    ),
  );

  server.registerTool(
    "update_content",
    {
      title: "Update content",
      description:
        "Change a page. New html (the complete new body, not a diff) or a new faq creates a new revision. If the page is live, the change goes live only after " +
        "publish_content, unless publish is true. Title, description, category and hero image change without a new revision.",
      inputSchema: {
        slug: z.string(),
        html: z.string().optional().describe("Complete new body or document"),
        faq: faqSchema.optional(),
        title: z.string().optional(),
        description: z.string().optional(),
        type: z.enum(["article", "page"]).optional().describe("Switch between article and page (not for documents)"),
        category: z.enum(CATEGORIES).optional(),
        hero_image: z.string().max(400).optional().describe("/medien/… ; empty string removes it"),
        hero_alt: z.string().max(300).optional(),
        note: z.string().optional().describe("Short note for the revision history"),
        base_revision: z.number().int().optional().describe("Revision the edit is based on (from get_content); refused if the page changed since"),
        publish: z.boolean().optional().describe("Publish right away. Only if the user asked to publish."),
      },
      annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false },
    },
    guard(
      async (a: {
        slug: string;
        html?: string;
        faq?: Faq[];
        title?: string;
        description?: string;
        type?: "article" | "page";
        category?: string;
        hero_image?: string;
        hero_alt?: string;
        note?: string;
        base_revision?: number;
        publish?: boolean;
      }) => {
        const imageProblem = a.hero_image ? checkImage(a.hero_image, "hero_image") : null;
        if (imageProblem) return fail(imageProblem);
        let warnings: string[] = [];
        const pub = await updateIndex(async (index) => {
          const p = findPub(index, a.slug);
          if (!p) throw new Error(`No page with slug "${a.slug}"`);
          if (a.base_revision && a.base_revision !== p.latest) {
            throw new Error(`Page changed since revision ${a.base_revision} (latest is ${p.latest}). Reload with get_content.`);
          }
          if (a.type && (p.type === "document" || a.type !== p.type)) {
            if (p.type === "document") throw new Error("A document cannot change its type");
            if (p.status === "published") throw new Error("Unpublish the page before switching between article and page (the URL changes)");
            const problem = slugProblem(p.slug);
            if (problem && a.type === "page") throw new Error(problem);
            p.type = a.type;
          }
          const now = new Date().toISOString();
          if (a.html !== undefined || a.faq !== undefined) {
            const current = await readRevision(p, p.latest);
            const html = a.html ?? current?.html ?? "";
            const faq = a.faq !== undefined ? a.faq : current?.faq;
            const prep = prepare({
              type: p.type,
              html,
              title: a.title ?? p.title,
              description: a.description ?? p.description,
              faq,
              fallbackTitle: p.title,
              fallbackDescription: p.description,
            });
            warnings = prep.warnings;
            const n = Math.max(...p.revisions.map((r) => r.n)) + 1;
            const { file, size } = await writeRevision(p.slug, n, prep.content);
            p.revisions.push({ n, at: now, note: a.note ?? "updated", size, file });
            p.latest = n;
            if (p.type !== "document") p.readTime = readTime(prep.content.html);
            p.title = prep.title;
            if (a.description !== undefined) p.description = a.description.trim();
          } else {
            if (a.title) {
              const e = lintCopy("title", a.title);
              if (e.length) throw new Error(e.join("\n"));
              p.title = a.title.trim();
            }
            if (a.description !== undefined) {
              const e = lintCopy("description", a.description);
              if (e.length) throw new Error(e.join("\n"));
              p.description = a.description.trim();
            }
          }
          if (a.category) p.category = a.category;
          if (a.hero_image !== undefined) p.heroImage = a.hero_image || undefined;
          if (a.hero_alt !== undefined) p.heroAlt = a.hero_alt || undefined;
          if (a.publish) markPublished(p, p.latest, now);
          p.updatedAt = now;
          return p;
        });
        if (pub.status === "published") refresh(pub);
        return ok({
          ...summary(pub),
          preview_url: previewUrl(pub, pub.latest),
          warnings,
          ...(pub.status === "published" && pub.published !== pub.latest
            ? { note: "The live page still shows the older revision. Call publish_content when the user confirms." }
            : {}),
        });
      },
    ),
  );

  server.registerTool(
    "publish_content",
    {
      title: "Publish",
      description:
        "Make a page live (latest revision by default, or a given one), add it to the sitemap and, for articles, to the /wissen overview. " +
        "Only when the user explicitly asked to publish. Refused while the description is missing.",
      inputSchema: { slug: z.string(), revision: z.number().int().positive().optional() },
      annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    },
    guard(async ({ slug, revision }: { slug: string; revision?: number }) => {
      const pub = await updateIndex((index) => {
        const p = findPub(index, slug);
        if (!p) throw new Error(`No page with slug "${slug}"`);
        const n = revision ?? p.latest;
        if (!p.revisions.some((r) => r.n === n)) throw new Error(`Revision ${n} does not exist`);
        if (!p.description.trim()) throw new Error("Add a description first (update_content or set_content_meta): 120 to 160 characters.");
        markPublished(p, n, new Date().toISOString());
        return p;
      });
      refresh(pub);
      return ok({ ...summary(pub), url: liveUrl(pub) });
    }),
  );

  server.registerTool(
    "unpublish_content",
    {
      title: "Unpublish",
      description: "Take a page offline (back to draft). Content and history are kept; publish_content brings it back.",
      inputSchema: { slug: z.string() },
      annotations: { readOnlyHint: false, destructiveHint: true, idempotentHint: true, openWorldHint: true },
    },
    guard(async ({ slug }: { slug: string }) => {
      const pub = await updateIndex((index) => {
        const p = findPub(index, slug);
        if (!p) throw new Error(`No page with slug "${slug}"`);
        p.status = "draft";
        p.published = null;
        p.updatedAt = new Date().toISOString();
        return p;
      });
      refresh(pub);
      return ok(summary(pub));
    }),
  );

  server.registerTool(
    "archive_content",
    {
      title: "Archive (delete)",
      description: "Delete a page from the site: takes it offline and hides it from lists. Nothing is erased; publish_content restores it.",
      inputSchema: { slug: z.string() },
      annotations: { readOnlyHint: false, destructiveHint: true, idempotentHint: true, openWorldHint: true },
    },
    guard(async ({ slug }: { slug: string }) => {
      const pub = await updateIndex((index) => {
        const p = findPub(index, slug);
        if (!p) throw new Error(`No page with slug "${slug}"`);
        p.status = "archived";
        p.published = null;
        p.updatedAt = new Date().toISOString();
        return p;
      });
      refresh(pub);
      return ok(summary(pub));
    }),
  );

  server.registerTool(
    "set_content_meta",
    {
      title: "Change URL and search/share meta of a page",
      description:
        "Change how a page appears in Google and when shared, and its URL, without touching the content: new_slug (the old URL keeps working and redirects with 308), " +
        "meta_title (browser tab and Google title, under 60 characters), description (120 to 160 characters), og_image (share picture, /medien/… or https), " +
        "noindex (hide from Google), canonical (https URL). Takes effect immediately on a published page. Only pass what should change; empty string clears meta_title, og_image or canonical.",
      inputSchema: {
        slug: z.string(),
        new_slug: z.string().optional(),
        meta_title: z.string().max(200).optional(),
        description: z.string().max(400).optional(),
        og_image: z.string().max(400).optional(),
        noindex: z.boolean().optional(),
        canonical: z.string().max(500).optional(),
      },
      annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    },
    guard(
      async (a: { slug: string; new_slug?: string; meta_title?: string; description?: string; og_image?: string; noindex?: boolean; canonical?: string }) => {
        const imageProblem = a.og_image ? checkImage(a.og_image, "og_image") : null;
        if (imageProblem) return fail(imageProblem);
        if (a.canonical && !/^https:\/\/\S+$/.test(a.canonical)) return fail("canonical must be an https:// URL");
        const errors = [...lintCopy("meta_title", a.meta_title ?? ""), ...lintCopy("description", a.description ?? "")];
        if (errors.length) return fail(`Not saved:\n- ${errors.join("\n- ")}`);
        const newSlug = a.new_slug?.trim().toLowerCase();
        if (newSlug) {
          const problem = slugProblem(newSlug);
          if (problem) return fail(problem);
        }
        let previous: string[] = [];
        const pub = await updateIndex((index) => {
          const p = findPub(index, a.slug);
          if (!p) throw new Error(`No page with slug "${a.slug}"`);
          if (newSlug && newSlug !== p.slug) {
            if (index.items.some((o) => o !== p && (o.slug === newSlug || o.redirects?.includes(newSlug)))) {
              throw new Error(`Slug "${newSlug}" is already used by another page`);
            }
            previous = [p.slug];
            p.redirects = [...new Set([...(p.redirects ?? []).filter((r) => r !== newSlug), p.slug])];
            p.slug = newSlug;
          }
          if (a.meta_title !== undefined) p.metaTitle = a.meta_title || undefined;
          if (a.description !== undefined) p.description = a.description.trim();
          if (a.og_image !== undefined) p.ogImage = a.og_image || undefined;
          if (a.noindex !== undefined) p.noindex = a.noindex || undefined;
          if (a.canonical !== undefined) p.canonical = a.canonical || undefined;
          p.updatedAt = new Date().toISOString();
          return p;
        });
        refresh({ ...pub, redirects: [...(pub.redirects ?? []), ...previous] });
        return ok({ ...summary(pub), note: pub.status === "published" ? "Live now." : "The page is not published yet; this applies once it is." });
      },
    ),
  );

  server.registerTool(
    "restore_revision",
    {
      title: "Restore revision",
      description:
        "Undo changes: copy an older revision as the new latest revision. With publish true it also goes live (only if the user asked); otherwise call publish_content afterwards.",
      inputSchema: { slug: z.string(), revision: z.number().int().positive(), publish: z.boolean().optional() },
      annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false },
    },
    guard(async ({ slug, revision, publish }: { slug: string; revision: number; publish?: boolean }) => {
      const current = findPub((await readIndex()).index, slug);
      if (!current) return fail(`No page with slug "${slug}"`);
      const content = await readRevision(current, revision);
      if (!content) return fail(`Revision ${revision} of "${slug}" not found`);
      const pub = await updateIndex(async (index) => {
        const p = findPub(index, slug);
        if (!p) throw new Error(`No page with slug "${slug}"`);
        const now = new Date().toISOString();
        const n = Math.max(...p.revisions.map((r) => r.n)) + 1;
        const { file, size } = await writeRevision(slug, n, content);
        p.revisions.push({ n, at: now, note: `restored revision ${revision}`, size, file });
        p.latest = n;
        if (publish) markPublished(p, n, now);
        p.updatedAt = now;
        return p;
      });
      if (pub.status === "published") refresh(pub);
      return ok({ ...summary(pub), preview_url: previewUrl(pub, pub.latest) });
    }),
  );

  server.registerTool(
    "upload_asset",
    {
      title: "Upload image or file",
      description:
        "Upload an image (or PDF) to use in pages. Pass either base64 data or a public https source URL. Returns the site URL (/medien/…) for <img src>, hero_image or og_image. Max 10 MB. Use real images only.",
      inputSchema: {
        filename: z.string().describe("e.g. hero.webp"),
        data_base64: z.string().optional(),
        source_url: z.string().url().optional(),
      },
      annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true },
    },
    guard(async ({ filename, data_base64, source_url }: { filename: string; data_base64?: string; source_url?: string }) => {
      let body: ArrayBuffer;
      let contentType = guessType(filename);
      if (data_base64) {
        const buf = Buffer.from(data_base64.replace(/^data:[^,]+,/, ""), "base64");
        body = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer;
      } else if (source_url) {
        const u = new URL(source_url);
        if (u.protocol !== "https:") return fail("source_url must be https");
        const res = await fetch(u, { signal: AbortSignal.timeout(15000) });
        if (!res.ok) return fail(`Download failed: HTTP ${res.status}`);
        contentType = res.headers.get("content-type")?.split(";")[0] || contentType;
        body = await res.arrayBuffer();
      } else {
        return fail("Pass data_base64 or source_url");
      }
      if (body.byteLength > MAX_ASSET_BYTES) return fail("File larger than 10 MB");
      if (!/^(image\/(png|jpeg|gif|webp|avif|svg\+xml)|application\/pdf)$/.test(contentType)) {
        return fail(`Unsupported file type ${contentType}`);
      }
      const clean = filename.toLowerCase().replace(/[^a-z0-9.]+/g, "-").replace(/^-+/, "").slice(-60) || "file";
      const name = await writeAsset(clean, body, contentType);
      return ok({ url: `${origin}/medien/${name}`, path: `/medien/${name}`, content_type: contentType, bytes: body.byteLength });
    }),
  );

  return server;
}

function markPublished(p: Publication, n: number, now: string) {
  p.status = "published";
  p.published = n;
  p.firstPublishedAt ??= now;
  p.publishedAt = now;
}

function checkImage(value: string | undefined, name: string): string | null {
  if (!value) return null;
  return /^(https:\/\/\S+|\/(?:medien|wissen|referenzen|leistungen)\/[\w./%~+-]+)$/.test(value)
    ? null
    : `${name} must be /medien/… (use upload_asset first), an existing site path or an https:// URL`;
}

function guessType(filename: string): string {
  const ext = filename.toLowerCase().split(".").pop();
  return (
    { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp", avif: "image/avif", svg: "image/svg+xml", pdf: "application/pdf" }[
      ext ?? ""
    ] ?? "application/octet-stream"
  );
}
