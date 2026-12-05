import { applyMeta, pageHeaders } from "@/lib/publish/html";
import { originOf } from "@/lib/publish/oauth";
import { findPublished } from "@/lib/publish/pages";
import { findPub, readIndex, readRevision } from "@/lib/publish/store";
import { verify } from "@/lib/publish/tokens";

// Self-contained documents (calculators, quizzes, landing pages) published through the
// connector. Served sandboxed: scripts run, but in an opaque origin without access to
// the site's cookies or storage.
export const dynamic = "force-dynamic";

export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const url = new URL(req.url);
  const origin = originOf(req);
  const previewToken = url.searchParams.get("preview");

  if (previewToken) {
    const t = verify<{ typ: "preview"; s: string; n: number }>(previewToken, "preview");
    if (!t || t.s !== slug) return new Response("Preview link invalid or expired", { status: 403 });
    const { index } = await readIndex();
    const pub = findPub(index, slug);
    const content = pub?.type === "document" ? await readRevision(pub, t.n) : null;
    if (!pub || !content) return new Response("Not found", { status: 404 });
    const html = applyMeta(content.html, pub, origin, `${origin}/tools/${pub.slug}`, true);
    return new Response(html, { headers: pageHeaders({ preview: true }) });
  }

  const found = await findPublished("document", slug);
  if (!found) return new Response("Seite nicht gefunden", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  if (found.kind === "redirect") return Response.redirect(`${origin}${found.to}`, 308);
  const html = applyMeta(found.content.html, found.pub, origin, `${origin}/tools/${found.pub.slug}`, false);
  return new Response(html, { headers: pageHeaders({ preview: false }) });
}
