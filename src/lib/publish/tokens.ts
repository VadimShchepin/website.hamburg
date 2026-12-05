import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

// Stateless signed tokens (HMAC-SHA256 over a base64url JSON payload).
// Everything the OAuth flow hands out (client ids, codes, access/refresh
// tokens, preview links) is one of these, so the server keeps no session
// table. Rotating PUBLISH_SECRET invalidates all of them at once.

export type TokenType = "client" | "code" | "access" | "refresh" | "preview";

type Payload = { typ: TokenType; exp?: number; [key: string]: unknown };

function secret(): string {
  const s = process.env.PUBLISH_SECRET;
  if (!s || s.length < 32) {
    throw new Error("PUBLISH_SECRET is missing or shorter than 32 characters");
  }
  return s;
}

const b64url = (buf: Buffer | string) => Buffer.from(buf).toString("base64url");

function mac(data: string): string {
  return createHmac("sha256", secret()).update(data).digest("base64url");
}

export function sign(payload: Payload, ttlSeconds?: number): string {
  const body: Payload = { ...payload, jti: b64url(randomBytes(9)) };
  if (ttlSeconds) body.exp = Math.floor(Date.now() / 1000) + ttlSeconds;
  const data = b64url(JSON.stringify(body));
  return `${data}.${mac(data)}`;
}

export function verify<T extends Payload = Payload>(token: string, typ: TokenType): T | null {
  const dot = token.lastIndexOf(".");
  if (dot <= 0) return null;
  const data = token.slice(0, dot);
  if (!safeEqual(token.slice(dot + 1), mac(data))) return null;
  let body: T;
  try {
    body = JSON.parse(Buffer.from(data, "base64url").toString("utf8"));
  } catch {
    return null;
  }
  if (body.typ !== typ) return null;
  if (body.exp && body.exp < Math.floor(Date.now() / 1000)) return null;
  return body;
}

export function safeEqual(a: string, b: string): boolean {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb) && a.length === b.length;
}

export function pkceS256(verifier: string): string {
  return createHash("sha256").update(verifier).digest("base64url");
}
