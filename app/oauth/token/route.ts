import { CORS, issueTokens, json, oauthError } from "@/lib/publish/oauth";
import { pkceS256, safeEqual, verify } from "@/lib/publish/tokens";

// Token endpoint: authorization_code (with PKCE S256) and refresh_token grants.
// Public clients only (token_endpoint_auth_method "none").
export async function POST(req: Request) {
  const type = req.headers.get("content-type") ?? "";
  let p: Record<string, string>;
  if (type.includes("application/json")) {
    p = (await req.json().catch(() => ({}))) as Record<string, string>;
  } else {
    p = Object.fromEntries(new URLSearchParams(await req.text()));
  }

  if (p.grant_type === "authorization_code") {
    const code = verify<{ typ: "code"; c: string; r: string; cc: string }>(p.code ?? "", "code");
    if (!code) return oauthError("invalid_grant", "Code invalid or expired");
    if (p.client_id && p.client_id !== code.c) return oauthError("invalid_grant", "client_id mismatch");
    if (p.redirect_uri && p.redirect_uri !== code.r) return oauthError("invalid_grant", "redirect_uri mismatch");
    if (!p.code_verifier || !safeEqual(pkceS256(p.code_verifier), code.cc)) {
      return oauthError("invalid_grant", "PKCE verification failed");
    }
    return json(issueTokens(code.c));
  }

  if (p.grant_type === "refresh_token") {
    const rt = verify<{ typ: "refresh"; c: string }>(p.refresh_token ?? "", "refresh");
    if (!rt) return oauthError("invalid_grant", "Refresh token invalid or expired");
    if (p.client_id && p.client_id !== rt.c) return oauthError("invalid_grant", "client_id mismatch");
    return json(issueTokens(rt.c));
  }

  return oauthError("unsupported_grant_type", "Use authorization_code or refresh_token");
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}
