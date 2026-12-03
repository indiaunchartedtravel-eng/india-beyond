import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, createAdminToken } from "@/lib/admin-auth";

export const runtime = "nodejs";
const MAX_LOGIN_BODY_BYTES = 4 * 1024;

function json(data: unknown, init?: ResponseInit) {
  const response = NextResponse.json(data, init);
  response.headers.set("Cache-Control", "no-store, max-age=0");
  response.headers.set("Pragma", "no-cache");
  return response;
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
  try {
    const expectedLoginId = (process.env.ADMIN_LOGIN_ID || "").trim().toLowerCase();
    const expectedPassword = process.env.ADMIN_PASSWORD || "";
    const sessionSecret = process.env.ADMIN_SESSION_SECRET || "";
    if (!expectedLoginId || !expectedPassword || Buffer.byteLength(sessionSecret, "utf8") < 32) {
      return json(
        { error: "Admin access is not configured. Set ADMIN_LOGIN_ID, ADMIN_PASSWORD and an ADMIN_SESSION_SECRET of at least 32 bytes in the deployment environment." },
        { status: 503 },
      );
    }

    const { loginId, password } = await readLoginBody(request);
    if (typeof loginId !== "string" || loginId.length > 254 || typeof password !== "string" || password.length > 300) {
      return json({ error: "Incorrect login details." }, { status: 401 });
    }

    const suppliedId = digest(loginId.trim().toLowerCase());
    const expectedId = digest(expectedLoginId);
    const suppliedPassword = digest(password);
    const expectedPasswordDigest = digest(expectedPassword);
    if (!timingSafeEqual(suppliedId, expectedId) || !timingSafeEqual(suppliedPassword, expectedPasswordDigest)) {
      return json({ error: "Incorrect login details." }, { status: 401 });
    }

    const response = json({ ok: true });
    response.cookies.set(ADMIN_COOKIE, createAdminToken(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 8 * 60 * 60,
    });
    return response;
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    const status = message === "Login request is too large." ? 413 : 400;
    return json({ error: status === 413 ? message : "Unable to sign in." }, { status });
  }
}
