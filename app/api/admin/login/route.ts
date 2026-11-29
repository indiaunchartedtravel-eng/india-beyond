import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { ADMIN_COOKIE, createAdminToken } from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const { password } = await request.json();
    const expected = process.env.ADMIN_PASSWORD;
    if (!expected || expected.length < 16 || Buffer.byteLength(process.env.ADMIN_SESSION_SECRET || "", "utf8") < 32) {
      return NextResponse.json({ error: "Admin access is not securely configured. Use an ADMIN_PASSWORD of at least 16 characters and an ADMIN_SESSION_SECRET of at least 32 bytes." }, { status: 503 });
    }
    const supplied = typeof password === "string" ? Buffer.from(password, "utf8") : Buffer.alloc(0);
    const configured = Buffer.from(expected, "utf8");
    const passwordMatches = supplied.length === configured.length && timingSafeEqual(supplied, configured);
    if (typeof password !== "string" || password.length > 300 || !passwordMatches) {
      return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
    }
    const response = NextResponse.json({ ok: true });
    response.cookies.set(ADMIN_COOKIE, createAdminToken(), {
      httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict",
      path: "/", maxAge: 8 * 60 * 60,
    });
    return response;
  } catch {
    return NextResponse.json({ error: "Unable to sign in." }, { status: 400 });
  }
}
