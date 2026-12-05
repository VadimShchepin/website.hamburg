import { CORS, json, originOf, protectedResourceMetadata } from "@/lib/publish/oauth";

// RFC 9728 metadata, served at the root and at the path-suffixed
// /.well-known/oauth-protected-resource/api/mcp that MCP clients probe first.
export function GET(req: Request) {
  return json(protectedResourceMetadata(originOf(req)));
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}
