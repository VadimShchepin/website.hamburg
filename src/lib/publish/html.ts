import fs from "node:fs";
import path from "node:path";
import sanitizeHtml from "sanitize-html";
import { ARTICLES } from "../articles";

// Turning what the assistant sends into stored content, and serving it safely.

export const MAX_HTML_BYTES = 3 * 1024 * 1024;

export const CATEGORIES = ["WEBDESIGN", "SEO", "AI SEO", "GOOGLE ADS", "RECHT", "SICHERHEIT", "E-COMMERCE", "PERFORMANCE"] as const;

// Top-level routes of the hand-built site plus the connector's own paths.
const RESERVED = new Set([
  "api", "oauth", "well-known", "datenschutz", "faq", "impressum", "kontakt", "leistungen", "marketing-hub", "redesign",
  "referenzen", "ueber-uns", "partner", "website-per-chat-verwalten", "chatgpt-statt-cms", "website-check", "wissen", "tools", "vorschau", "medien", "sitemap", "robots", "llms",
  "llms-full", "humans", "favicon", "icon", "apple-icon", "opengraph-image", "preise", "assets", "admin", "new", "neu",
  "_next", "static",
]);

/** Slugs that hand-built pages already own (cannot be used as managed slug). */
function staticSlugs(): Set<string> {
  const out = new Set<string>(ARTICLES.map((a: { slug: string }) => a.slug));
  for (const dir of ["app/wissen", "app", "app/leistungen", "app/referenzen"]) {
    try {
      for (const e of fs.readdirSync(path.join(process.cwd(), dir), { withFileTypes: true })) {
        if (e.isDirectory()) out.add(e.name);
      }
    } catch {
      /* app/ is not part of the serverless bundle: the hardcoded lists above still apply */
    }
  }
  return out;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
}

export function slugProblem(slug: string): string | null {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 80) return `Invalid slug "${slug}": use lowercase letters, digits and dashes`;
  if (RESERVED.has(slug) || staticSlugs().has(slug)) return `Slug "${slug}" belongs to a hand-built page or a reserved path. Choose another one.`;
  return null;
}

export function isFullDocument(html: string): boolean {
  return /<html[\s>]/i.test(html) || /<!doctype html/i.test(html);
}

function decode(s: string): string {
  return s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
}

export function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function stripTags(html: string): string {
  return decode(html.replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}

export function extractTitle(html: string): string | null {
  const m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) ?? html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return m ? stripTags(m[1]) || null : null;
}

export function extractDescription(html: string): string | null {
  const m = html.match(/<meta[^>]+name=["']description["'][^>]*>/i);
  const c = m?.[0].match(/content=["']([^"']*)["']/i);
  return c ? decode(c[1]).trim() || null : null;
}

export function readTime(html: string): string {
  const words = stripTags(html).split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} Min.`;
}

// ---------- fragment sanitizing (rendered on our own origin: no scripts, no handlers) ----------

export function sanitizeFragment(html: string): { html: string; h1Demoted: boolean } {
  const h1Demoted = /<h1[\s>]/i.test(html);
  const clean = sanitizeHtml(html, {
    allowedTags: [
      "h2", "h3", "h4", "p", "ul", "ol", "li", "a", "strong", "em", "b", "i", "u", "br", "hr", "blockquote", "table", "thead",
      "tbody", "tfoot", "tr", "th", "td", "caption", "img", "figure", "figcaption", "div", "span", "section", "details",
      "summary", "code", "pre", "sup", "sub", "small", "mark", "dl", "dt", "dd", "abbr", "cite", "q", "time",
    ],
    allowedAttributes: {
      "*": ["class", "id"],
      a: ["href", "title", "target", "rel"],
      img: ["src", "alt", "width", "height", "loading", "decoding"],
      th: ["colspan", "rowspan", "scope"],
      td: ["colspan", "rowspan"],
      time: ["datetime"],
      abbr: ["title"],
    },
    allowedSchemes: ["https", "http", "mailto", "tel"],
    allowProtocolRelative: false,
    transformTags: {
      h1: "h2", // the page title is the only h1
      a: (tag, attribs) => {
        const external = /^https?:\/\//i.test(attribs.href ?? "") && !/^https?:\/\/(www\.)?webseite\.hamburg/i.test(attribs.href);
        const next = { ...attribs };
        if (external) {
          next.target = "_blank";
          next.rel = "noopener noreferrer";
        } else {
          delete next.target;
          delete next.rel;
        }
        return { tagName: tag, attribs: next };
      },
      img: (tag, attribs) => ({ tagName: tag, attribs: { loading: "lazy", decoding: "async", ...attribs } }),
    },
    // only site-relative or https image sources
    exclusiveFilter: (frame) => frame.tag === "img" && !/^(\/(?!\/)|https:\/\/)/.test(frame.attribs.src ?? ""),
  });
  return { html: clean, h1Demoted };
}

// ---------- house rules ----------

const BANNED: [RegExp, string][] = [
  [/—/g, "em dash (use a comma, colon or full stop)"],
  [/–/g, "en dash (use a comma or the word 'bis')"],
  [/[“”„‟«»]/g, "curly or typographic double quote (use a plain \" or rephrase)"],
  [/[‘’‚‛]/g, "curly single quote (use a plain ' )"],
];

/** Hard errors: house typography rules for site copy. Returns readable offences. */
export function lintCopy(label: string, text: string): string[] {
  const out: string[] = [];
  for (const [re, what] of BANNED) {
    for (const m of text.matchAll(re)) {
      const i = m.index ?? 0;
      out.push(`${label}: ${what} near "…${text.slice(Math.max(0, i - 25), i + 25).replace(/\s+/g, " ")}…"`);
      if (out.length >= 12) return out;
    }
  }
  return out;
}

/** Soft findings: the assistant should fix them, but they do not block saving. */
export function softWarnings(opts: { type: string; title: string; description: string; text: string; html: string }): string[] {
  const w: string[] = [];
  const { type, title, description, text, html } = opts;
  if (!description) w.push("No description: publishing needs one (120 to 160 characters).");
  else if (description.length < 110 || description.length > 170) w.push(`Description has ${description.length} characters; aim for 120 to 160.`);
  if (title.length > 65) w.push(`Title has ${title.length} characters; Google shows about 60.`);
  if (/\b(du|dein|deine|deinen|deinem|deiner|dir|dich)\b/i.test(text)) w.push("The site addresses readers with 'Sie'. Found du-form words.");
  if (type === "article") {
    const words = text.split(/\s+/).length;
    if (words < 600) w.push(`Only ${words} words; articles on this site run 1,200 words or more.`);
    if (!/<a\s[^>]*href=["']\/(wissen|leistungen|kontakt|referenzen)/i.test(html)) {
      w.push("No internal link to a service, article or the contact page.");
    }
    if (!/<h2[\s>]/i.test(html)) w.push("No h2 sections.");
  }
  return w;
}

// ---------- full documents (calculators, landing pages): served sandboxed, own origin-less context ----------

export function pageHeaders(opts: { preview: boolean }): Record<string, string> {
  return {
    "Content-Type": "text/html; charset=utf-8",
    "Content-Security-Policy":
      "sandbox allow-scripts allow-popups allow-popups-to-escape-sandbox allow-forms allow-modals allow-downloads allow-presentation allow-top-navigation-by-user-activation; frame-ancestors 'self'",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    ...(opts.preview
      ? { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" }
      : { "Cache-Control": "no-store", "CDN-Cache-Control": "no-store", "Vercel-CDN-Cache-Control": "no-store" }),
  };
}

export type DocMeta = { title: string; description: string; metaTitle?: string; ogImage?: string; noindex?: boolean; canonical?: string };

/** Replace title, description, Open Graph, canonical and robots tags of a full document with the stored meta. */
export function applyMeta(html: string, m: DocMeta, origin: string, url: string, forceNoindex: boolean): string {
  if (html.search(/<\/head>/i) < 0) return html;
  let out = html
    .replace(/<title[^>]*>[\s\S]*?<\/title>\s*/gi, "")
    .replace(/<meta\s+[^>]*(?:name|property)\s*=\s*["'](?:description|robots|og:[a-z:_]+|twitter:[a-z:_]+)["'][^>]*>\s*/gi, "")
    .replace(/<link\s+[^>]*rel\s*=\s*["']canonical["'][^>]*>\s*/gi, "");
  const title = escapeHtml((m.metaTitle || m.title).slice(0, 200));
  const desc = escapeHtml(m.description.slice(0, 400));
  const image = m.ogImage ? (m.ogImage.startsWith("/") ? origin + m.ogImage : m.ogImage) : "";
  const canonical = m.canonical || url;
  const tags = [
    `<title>${title}</title>`,
    desc && `<meta name="description" content="${desc}">`,
    `<link rel="canonical" href="${escapeHtml(canonical)}">`,
    forceNoindex || m.noindex ? `<meta name="robots" content="noindex, nofollow">` : "",
    `<meta property="og:type" content="website">`,
    `<meta property="og:title" content="${title}">`,
    desc && `<meta property="og:description" content="${desc}">`,
    `<meta property="og:url" content="${escapeHtml(canonical)}">`,
    image && `<meta property="og:image" content="${escapeHtml(image)}">`,
    `<meta name="twitter:card" content="${image ? "summary_large_image" : "summary"}">`,
  ].filter(Boolean);
  const at = out.search(/<\/head>/i);
  return out.slice(0, at) + tags.join("\n") + "\n" + out.slice(at);
}
