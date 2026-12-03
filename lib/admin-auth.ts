import { createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_COOKIE = "ib_admin_session";
const secret = () => {
  const value = process.env.ADMIN_SESSION_SECRET || "";
  return Buffer.byteLength(value, "utf8") >= 32 ? value : "";
};

export function createAdminToken() {
  const key = secret();
  if (!key) throw new Error("ADMIN_SESSION_SECRET must contain at least 32 bytes");
  const payload = Buffer.from(JSON.stringify({ role: "owner", exp: Date.now() + 8 * 60 * 60 * 1000 })).toString("base64url");
  const signature = createHmac("sha256", key).update(payload).digest("base64url");
  return payload + "." + signature;
}

export function verifyAdminToken(token?: string) {
  const key = secret();
  if (!key || !token) return false;

  // Accept exactly the two base64url segments created by createAdminToken.
  // Reject extra segments and non-canonical characters before signature checks.
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, signature] = parts;
  if (!/^[A-Za-z0-9_-]+$/.test(payload) || !/^[A-Za-z0-9_-]{43}$/.test(signature)) {
    return false;
  }

  const expected = createHmac("sha256", key).update(payload).digest();
  const actual = Buffer.from(signature, "base64url");
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return false;

  try {
    const data: unknown = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!data || typeof data !== "object" || Array.isArray(data)) return false;
    const session = data as { role?: unknown; exp?: unknown };
    return session.role === "owner"
      && typeof session.exp === "number"
      && Number.isFinite(session.exp)
      && session.exp > Date.now();
  } catch {
    return false;
  }
}
