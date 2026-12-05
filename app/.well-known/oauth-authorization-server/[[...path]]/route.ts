import { CORS, authorizationServerMetadata, json, originOf } from "@/lib/publish/oauth";

// RFC 8414 authorization server metadata.
export function GET(req: Request) {
  return json(authorizationServerMetadata(originOf(req)));
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}
