import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, createAdminToken } from "@/lib/admin-auth";
import { JsonBodyError, readLimitedJson } from "@/lib/read-limited-json";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await readLimitedJson(request, 4 * 1024);
    const password = body.password;
    const expected = process.env.ADMIN_PASSWORD;
    const sessionSecret = process.env.ADMIN_SESSION_SECRET || "";
    if (!expected || expected.length < 16 || Buffer.byteLength(sessionSecret, "utf8") < 32) {
      return NextResponse.json(
        { error: "Admin access is not configured. Use an ADMIN_PASSWORD of at least 16 characters and a session secret of at least 32 random bytes." },
        { status: 503 },
      );
    }

    if (typeof password !== "string" || password.length > 300) {
      return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
    }
    const providedBytes = Buffer.from(password, "utf8");
    const expectedBytes = Buffer.from(expected, "utf8");
    const matches = providedBytes.length === expectedBytes.length &&
      timingSafeEqual(providedBytes, expectedBytes);
    if (!matches) return NextResponse.json({ error: "Incorrect password." }, { status: 401 });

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
    if (error instanceof JsonBodyError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json({ error: "Unable to sign in." }, { status: 400 });
  }
}
