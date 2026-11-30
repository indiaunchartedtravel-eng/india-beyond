import { createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_COOKIE = "ib_admin_session";
const secret = () => process.env.ADMIN_SESSION_SECRET || "";
const MIN_SECRET_BYTES = 32;

export function createAdminToken() {
  const key = secret();
  if (Buffer.byteLength(key, "utf8") < MIN_SECRET_BYTES) {
    throw new Error("ADMIN_SESSION_SECRET must contain at least 32 random bytes");
  }
  const payload = Buffer.from(JSON.stringify({ role: "owner", exp: Date.now() + 8 * 60 * 60 * 1000 })).toString("base64url");
  const signature = createHmac("sha256", key).update(payload).digest("base64url");
  return payload + "." + signature;
}

export function verifyAdminToken(token?: string) {
  const key = secret();
  if (Buffer.byteLength(key, "utf8") < MIN_SECRET_BYTES || !token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, signature] = parts;
  if (!payload || !signature) return false;
  const expected = createHmac("sha256", key).update(payload).digest();
  let actual: Buffer;
  try { actual = Buffer.from(signature, "base64url"); } catch { return false; }
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return data.role === "owner" && typeof data.exp === "number" && Number.isFinite(data.exp) && data.exp > Date.now();
  } catch { return false; }
}
