import { sign, verify, safeEqual } from "./tokens";

// Minimal single-user OAuth 2.1 authorization server for the publishing
// connector. Claude and ChatGPT discover it through the protected-resource
// metadata, register themselves (dynamic client registration, or a client id
// metadata document URL), send the owner through /oauth/authorize, where they
// enters the publishing password, and then exchange the code with PKCE.

export const MCP_PATH = "/api/mcp";
export const SCOPE = "publish";
export const ACCESS_TTL = 60 * 60; // 1 hour
export const REFRESH_TTL = 60 * 60 * 24 * 90; // 90 days
export const CODE_TTL = 5 * 60;

export function originOf(req: Request): string {
  if (process.env.PUBLISH_BASE_URL) return process.env.PUBLISH_BASE_URL.replace(/\/$/, "");
  const h = req.headers;
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const proto = h.get("x-forwarded-proto") ?? (host?.startsWith("localhost") ? "http" : "https");
  if (host) return `${proto.split(",")[0]}://${host.split(",")[0]}`;
  return new URL(req.url).origin;
}

export const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers":
    "Authorization, Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version, Last-Event-ID",
  "Access-Control-Expose-Headers": "Mcp-Session-Id, WWW-Authenticate",
};

export function json(body: unknown, status = 200, extra: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...CORS, ...extra },
  });
}

export function oauthError(error: string, description: string, status = 400): Response {
  return json({ error, error_description: description }, status);
}

export function protectedResourceMetadata(origin: string) {
  return {
    resource: `${origin}${MCP_PATH}`,
    authorization_servers: [origin],
    scopes_supported: [SCOPE],
    bearer_methods_supported: ["header"],
    resource_name: "webseite.hamburg Website-Verwaltung",
  };
}

export function authorizationServerMetadata(origin: string) {
  return {
    issuer: origin,
    authorization_endpoint: `${origin}/oauth/authorize`,
    token_endpoint: `${origin}/oauth/token`,
    registration_endpoint: `${origin}/oauth/register`,
    scopes_supported: [SCOPE],
    response_types_supported: ["code"],
    grant_types_supported: ["authorization_code", "refresh_token"],
    code_challenge_methods_supported: ["S256"],
    token_endpoint_auth_methods_supported: ["none"],
    client_id_metadata_document_supported: true,
  };
}

// ---------- clients ----------

export type Client = { clientId: string; name: string; redirectUris: string[] };

export function validRedirectUri(uri: string): boolean {
  try {
    const u = new URL(uri);
    if (u.hash) return false;
    if (u.protocol === "https:") return true;
    // local clients (MCP inspector, Claude Code) use loopback redirects
    return u.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(u.hostname);
  } catch {
    return false;
  }
}

export function registerClient(name: string, redirectUris: string[]): Client {
  const clientId = sign({ typ: "client", n: name.slice(0, 80), r: redirectUris });
  return { clientId, name, redirectUris };
}

export async function resolveClient(clientId: string): Promise<Client | null> {
  // Client ID Metadata Document: the client id is an https URL that serves
  // the client's metadata (used by Claude as its "published identity").
  if (clientId.startsWith("https://")) {
    try {
      const res = await fetch(clientId, {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(5000),
        redirect: "error",
      });
      if (!res.ok) return null;
      const doc = (await res.json()) as { client_id?: string; client_name?: string; redirect_uris?: string[] };
      if (doc.client_id !== clientId || !Array.isArray(doc.redirect_uris)) return null;
      return {
        clientId,
        name: doc.client_name ?? new URL(clientId).hostname,
        redirectUris: doc.redirect_uris.filter(validRedirectUri),
      };
    } catch {
      return null;
    }
  }
  const p = verify<{ typ: "client"; n: string; r: string[] }>(clientId, "client");
  return p ? { clientId, name: p.n, redirectUris: p.r } : null;
}

export function redirectAllowed(client: Client, redirectUri: string): boolean {
  if (client.redirectUris.includes(redirectUri)) return true;
  // RFC 8252: loopback redirects may use any port
  try {
    const want = new URL(redirectUri);
    if (want.protocol !== "http:") return false;
    return client.redirectUris.some((r) => {
      const have = new URL(r);
      return have.protocol === "http:" && have.hostname === want.hostname && have.pathname === want.pathname;
    });
  } catch {
    return false;
  }
}

// ---------- password + tokens ----------

export function checkPassword(given: string): boolean {
  const expected = process.env.PUBLISH_PASSWORD;
  if (!expected) return false;
  return safeEqual(given, expected);
}

export function issueTokens(clientId: string) {
  return {
    access_token: sign({ typ: "access", c: clientId, scope: SCOPE }, ACCESS_TTL),
    token_type: "Bearer",
    expires_in: ACCESS_TTL,
    refresh_token: sign({ typ: "refresh", c: clientId }, REFRESH_TTL),
    scope: SCOPE,
  };
}

// Bearer check for the MCP endpoint: an OAuth access token, or the optional
// static PUBLISH_TOKEN for clients configured with a fixed header.
export function authenticate(req: Request): { clientId: string } | null {
  const header = req.headers.get("authorization") ?? "";
  const m = header.match(/^Bearer\s+(.+)$/i);
  if (!m) return null;
  const token = m[1].trim();
  const staticToken = process.env.PUBLISH_TOKEN;
  if (staticToken && staticToken.length >= 24 && safeEqual(token, staticToken)) return { clientId: "static-token" };
  const p = verify<{ typ: "access"; c: string }>(token, "access");
  return p ? { clientId: p.c } : null;
}

export function unauthorized(origin: string): Response {
  return json({ error: "invalid_token", error_description: "Missing or invalid access token" }, 401, {
    "WWW-Authenticate": `Bearer resource_metadata="${origin}/.well-known/oauth-protected-resource${MCP_PATH}", scope="${SCOPE}"`,
  });
}
