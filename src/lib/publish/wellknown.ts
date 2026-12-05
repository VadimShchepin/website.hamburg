import { CORS, authorizationServerMetadata, json, originOf, protectedResourceMetadata } from "./oauth";

// OAuth discovery documents (RFC 9728 protected resource, RFC 8414 authorization server).
// MCP clients probe the plain path and the path-suffixed one (/.well-known/<doc>/api/mcp),
// so each document has two explicit route files that re-export these handlers.
// (An optional catch-all route made Vercel's build fail with EEXIST.)

export function protectedResource(req: Request) {
  return json(protectedResourceMetadata(originOf(req)));
}

export function authorizationServer(req: Request) {
  return json(authorizationServerMetadata(originOf(req)));
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}
