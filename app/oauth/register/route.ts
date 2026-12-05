import { CORS, json, oauthError, registerClient, validRedirectUri } from "@/lib/publish/oauth";

// RFC 7591 dynamic client registration. Stateless: the client id is a signed
// token that carries the client's name and redirect URIs.
export async function POST(req: Request) {
  let body: { redirect_uris?: unknown; client_name?: unknown };
  try {
    body = await req.json();
  } catch {
    return oauthError("invalid_client_metadata", "Body must be JSON");
  }
  const uris = Array.isArray(body.redirect_uris) ? body.redirect_uris.filter((u): u is string => typeof u === "string") : [];
  if (!uris.length || uris.length > 10 || !uris.every(validRedirectUri)) {
    return oauthError("invalid_redirect_uri", "redirect_uris must be https (or http on localhost)");
  }
  const name = typeof body.client_name === "string" && body.client_name.trim() ? body.client_name.trim() : "AI-Assistent";
  const client = registerClient(name, uris);
  return json(
    {
      client_id: client.clientId,
      client_id_issued_at: Math.floor(Date.now() / 1000),
      client_name: client.name,
      redirect_uris: client.redirectUris,
      grant_types: ["authorization_code", "refresh_token"],
      response_types: ["code"],
      token_endpoint_auth_method: "none",
    },
    201,
  );
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}
