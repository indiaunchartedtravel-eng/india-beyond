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
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, signature] = parts;
  // Accept only canonical base64url token segments; reject extra or malformed segments.
  if (!/^[A-Za-z0-9_-]+$/.test(payload) || !/^[A-Za-z0-9_-]+$/.test(signature)) return false;
  const expected = createHmac("sha256", key).update(payload).digest();
  let actual: Buffer;
  try { actual = Buffer.from(signature, "base64url"); } catch { return false; }
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return data.role === "owner" && typeof data.exp === "number" && data.exp > Date.now();
  } catch { return false; }
}
