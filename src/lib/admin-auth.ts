import { NextRequest } from "next/server";

export const ADMIN_COOKIE_NAME = "admin_session";
const SESSION_CONTEXT = "megdad-portfolio-admin-session-v1";

function timingSafeEqualString(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function parseCookieFromHeader(cookieHeader: string | null, name: string): string | undefined {
  if (!cookieHeader) return undefined;
  const parts = cookieHeader.split(";");
  for (const part of parts) {
    const [rawKey, ...rest] = part.split("=");
    if (rawKey?.trim() === name) {
      return rest.join("=").trim();
    }
  }
  return undefined;
}

export async function createAdminSessionToken(secret: string): Promise<string> {
  const cleanSecret = secret.trim();
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(cleanSecret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(SESSION_CONTEXT)
  );

  return Array.from(new Uint8Array(signature))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export async function isAdminAuthenticated(req: NextRequest): Promise<boolean> {
  try {
    const secret = process.env.ADMIN_SECRET?.trim();
    if (!secret) return false;

    const cookieValue =
      req.cookies?.get(ADMIN_COOKIE_NAME)?.value?.trim() ||
      parseCookieFromHeader(req.headers.get("cookie"), ADMIN_COOKIE_NAME);

    if (!cookieValue) return false;

    const expectedToken = await createAdminSessionToken(secret);
    return timingSafeEqualString(cookieValue, expectedToken);
  } catch {
    return false;
  }
}