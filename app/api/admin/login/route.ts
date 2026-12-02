import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, createAdminToken } from "@/lib/admin-auth";
import { JsonBodyError, readLimitedJson } from "@/lib/read-limited-json";

export const runtime = "nodejs";

function safeEqual(provided: string, expected: string) {
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  try {
    const body = await readLimitedJson(request, 4 * 1024);
    const loginId = body.loginId;
    const password = body.password;
    const expectedLoginId = process.env.ADMIN_LOGIN_ID || "";
    const expectedPassword = process.env.ADMIN_PASSWORD || "";
    const sessionSecret = process.env.ADMIN_SESSION_SECRET || "";
    if (!expectedLoginId || !expectedPassword || expectedPassword.length < 16 || Buffer.byteLength(sessionSecret, "utf8") < 32) {
      return NextResponse.json({ error: "Owner access is not configured. Contact the administrator." }, { status: 503 });
    }
    if (typeof loginId !== "string" || typeof password !== "string" || loginId.length > 320 || password.length > 300) {
      return NextResponse.json({ error: "Incorrect email or password." }, { status: 401 });
    }
    const matches = safeEqual(loginId.trim().toLowerCase(), expectedLoginId.trim().toLowerCase()) && safeEqual(password, expectedPassword);
    if (!matches) return NextResponse.json({ error: "Incorrect email or password." }, { status: 401 });

    const response = NextResponse.json({ ok: true });
    response.cookies.set(ADMIN_COOKIE, createAdminToken(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 8 * 60 * 60,
    });
    return response;
  } catch (error) {
    if (error instanceof JsonBodyError) return NextResponse.json({ error: error.message }, { status: error.status });
    return NextResponse.json({ error: "Unable to sign in." }, { status: 400 });
  }
}
