import { CODE_TTL, SCOPE, checkPassword, originOf, redirectAllowed, resolveClient } from "@/lib/publish/oauth";
import { escapeHtml } from "@/lib/publish/html";
import { sign } from "@/lib/publish/tokens";

// Authorization endpoint. The owner sees a small login page that names the app
// asking for access; after the publishing password it redirects back to the
// assistant with a short-lived code bound to the PKCE challenge.

type Params = {
  response_type: string;
  client_id: string;
  redirect_uri: string;
  state: string;
  code_challenge: string;
  code_challenge_method: string;
  scope: string;
  resource: string;
};

const FIELDS: (keyof Params)[] = [
  "response_type",
  "client_id",
  "redirect_uri",
  "state",
  "code_challenge",
  "code_challenge_method",
  "scope",
  "resource",
];

function read(source: URLSearchParams | FormData): Params {
  const out = {} as Params;
  for (const f of FIELDS) out[f] = String(source.get(f) ?? "");
  return out;
}

async function validate(p: Params) {
  if (p.response_type !== "code") return { error: "response_type must be code" };
  if (!p.code_challenge || p.code_challenge_method !== "S256") return { error: "PKCE with S256 is required" };
  const client = await resolveClient(p.client_id);
  if (!client) return { error: "Unknown client. Remove the connector and add it again." };
  if (!redirectAllowed(client, p.redirect_uri)) return { error: "redirect_uri is not registered for this client" };
  return { client };
}

function page(body: string, status = 200): Response {
  return new Response(
    `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>Zugriff erlauben · webseite.hamburg</title>
<style>
body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f5f5f2;color:#3a3a3a;font:16px/1.55 Inter,system-ui,sans-serif;padding:1.25rem;box-sizing:border-box}
main{width:100%;max-width:26rem;background:#fff;border:1px solid rgba(0,0,0,.12);padding:2rem}
h1{font:700 1.5rem/1.2 Goldman,Inter,system-ui,sans-serif;color:#111;margin:0 0 .75rem}
p{margin:.5rem 0}
label{display:block;margin:1.25rem 0 .35rem;font-weight:600;color:#111}
input[type=password]{width:100%;box-sizing:border-box;padding:.75rem;border:1px solid rgba(0,0,0,.3);background:#fff;font:inherit}
button{margin-top:1rem;width:100%;padding:.85rem;border:0;background:#c8102e;color:#fff;font:600 1rem Inter,system-ui,sans-serif;cursor:pointer}
.err{color:#c8102e;font-weight:600}.app{color:#111;font-weight:600}
</style></head><body><main>${body}</main></body></html>`,
    {
      status,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Frame-Options": "DENY",
        "Content-Security-Policy": "frame-ancestors 'none'; form-action 'self' https: http://localhost:* http://127.0.0.1:*",
      },
    },
  );
}

function form(p: Params, clientName: string, redirectHost: string, error?: string): Response {
  const hidden = FIELDS.map((f) => `<input type="hidden" name="${f}" value="${escapeHtml(p[f])}">`).join("");
  return page(
    `<h1>Zugriff auf die Website erlauben</h1>
<p><span class="app">${escapeHtml(clientName)}</span> (${escapeHtml(redirectHost)}) möchte Seiten und Artikel auf webseite.hamburg lesen, anlegen und veröffentlichen.</p>
${error ? `<p class="err">${escapeHtml(error)}</p>` : ""}
<form method="post" action="/oauth/authorize">${hidden}
<label for="pw">Passwort</label>
<input id="pw" type="password" name="password" autocomplete="current-password" required autofocus>
<button type="submit">Erlauben</button>
</form>`,
    error ? 401 : 200,
  );
}

export async function GET(req: Request) {
  const p = read(new URL(req.url).searchParams);
  const v = await validate(p);
  if ("error" in v) return page(`<h1>Fehler</h1><p class="err">${escapeHtml(v.error ?? "")}</p>`, 400);
  return form(p, v.client.name, new URL(p.redirect_uri).host);
}

export async function POST(req: Request) {
  const data = await req.formData();
  const p = read(data);
  const v = await validate(p);
  if ("error" in v) return page(`<h1>Fehler</h1><p class="err">${escapeHtml(v.error ?? "")}</p>`, 400);

  if (!checkPassword(String(data.get("password") ?? ""))) {
    await new Promise((r) => setTimeout(r, 800)); // slows down guessing
    return form(p, v.client.name, new URL(p.redirect_uri).host, "Falsches Passwort");
  }

  const code = sign({ typ: "code", c: p.client_id, r: p.redirect_uri, cc: p.code_challenge, scope: SCOPE }, CODE_TTL);
  const target = new URL(p.redirect_uri);
  target.searchParams.set("code", code);
  if (p.state) target.searchParams.set("state", p.state);
  target.searchParams.set("iss", originOf(req));
  return new Response(null, { status: 303, headers: { Location: target.toString(), "Cache-Control": "no-store" } });
}
