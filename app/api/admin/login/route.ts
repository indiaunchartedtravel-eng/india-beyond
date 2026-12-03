import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, createAdminToken } from "@/lib/admin-auth";

export const runtime = "nodejs";
const MAX_LOGIN_BODY_BYTES = 4 * 1024;
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;

// Best-effort per-instance throttling. A shared store is required for a global
// limit across serverless instances; this still slows repeated attempts locally.
const attempts = new Map<string, { count: number; resetAt: number }>();

function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return request.headers.get("x-real-ip") || forwarded || "unknown";
}
function isRateLimited(key: string) {
  const now = Date.now();
  for (const [entry, value] of Array.from(attempts.entries())) {
    if (value.resetAt <= now) attempts.delete(entry);
  }
  const current = attempts.get(key);
  return !!current && current.count >= MAX_ATTEMPTS && current.resetAt > now;
}
function recordFailure(key: string) {
  const now = Date.now();
  const current = attempts.get(key);
  if (!current || current.resetAt <= now) {
    if (attempts.size > 5000) attempts.clear();
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    current.count += 1;
  }
}
async function readLoginBody(request: Request): Promise<{ loginId?: unknown; password?: unknown }> {
  const contentLength = request.headers.get("content-length");
  if (contentLength && Number(contentLength) > MAX_LOGIN_BODY_BYTES) {
    throw new Error("Login request is too large.");
  }
  const reader = request.body?.getReader();
  if (!reader) throw new Error("A login request body is required.");
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (!value) continue;
    total += value.byteLength;
    if (total > MAX_LOGIN_BODY_BYTES) {
      await reader.cancel().catch(() => undefined);
      throw new Error("Login request is too large.");
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  const parsed: unknown = JSON.parse(new TextDecoder().decode(bytes));
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("A valid login request is required.");
  }
  return parsed as { loginId?: unknown; password?: unknown };
}

function digest(value: string) {
  return createHash("sha256").update(value, "utf8").digest();
}

export async function POST(request: Request) {
  const key = clientKey(request);
  if (isRateLimited(key)) {
    const current = attempts.get(key);
    const retryAfter = Math.max(1, Math.ceil(((current?.resetAt || Date.now()) - Date.now()) / 1000));
    return NextResponse.json({ error: "Too many sign-in attempts. Please try again later." }, {
      status: 429,
      headers: { "Retry-After": String(retryAfter), "Cache-Control": "no-store, max-age=0" },
    });
  }

  try {
    const expectedLoginId = (process.env.ADMIN_LOGIN_ID || "").trim().toLowerCase();
    const expectedPassword = process.env.ADMIN_PASSWORD || "";
    const sessionSecret = process.env.ADMIN_SESSION_SECRET || "";
    if (!expectedLoginId || !expectedPassword || Buffer.byteLength(sessionSecret, "utf8") < 32) {
      return NextResponse.json(
        { error: "Admin access is not configured. Contact the site administrator." },
        { status: 503, headers: { "Cache-Control": "no-store, max-age=0" } },
      );
    }

    const { loginId, password } = await readLoginBody(request);
    if (typeof loginId !== "string" || loginId.length > 254 || typeof password !== "string" || password.length > 300) {
      recordFailure(key);
      return NextResponse.json({ error: "Incorrect login details." }, { status: 401 });
    }

    const suppliedId = digest(loginId.trim().toLowerCase());
    const expectedId = digest(expectedLoginId);
    const suppliedPassword = digest(password);
    const expectedPasswordDigest = digest(expectedPassword);
    if (!timingSafeEqual(suppliedId, expectedId) || !timingSafeEqual(suppliedPassword, expectedPasswordDigest)) {
      recordFailure(key);
      return NextResponse.json({ error: "Incorrect login details." }, { status: 401 });
    }

    attempts.delete(key);
    const response = NextResponse.json({ ok: true });
    response.cookies.set(ADMIN_COOKIE, createAdminToken(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 8 * 60 * 60,
    });
    response.headers.set("Cache-Control", "no-store, max-age=0");
    return response;
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    const status = message === "Login request is too large." ? 413 : 400;
    return NextResponse.json({ error: status === 413 ? message : "Unable to sign in." }, { status });
  }
}
