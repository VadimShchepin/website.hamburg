import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { buildServer } from "@/lib/publish/mcp";
import { CORS, authenticate, originOf, unauthorized } from "@/lib/publish/oauth";

// Remote MCP endpoint of the publishing connector (Streamable HTTP, stateless:
// a fresh server and transport per request, JSON responses instead of SSE).
export const maxDuration = 60;

async function handle(req: Request): Promise<Response> {
  const origin = originOf(req);
  const auth = authenticate(req);
  if (!auth) return unauthorized(origin);

  const server = buildServer(origin);
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });
  await server.connect(transport);
  const res = await transport.handleRequest(req, {
    authInfo: { token: "", clientId: auth.clientId, scopes: ["publish"] },
  });
  const headers = new Headers(res.headers);
  for (const [k, v] of Object.entries(CORS)) headers.set(k, v);
  return new Response(res.body, { status: res.status, headers });
}

export const GET = handle;
export const POST = handle;
export const DELETE = handle;

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}
