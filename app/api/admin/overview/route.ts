import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, verifyAdminToken } from "@/lib/admin-auth";

export const runtime = "nodejs";
const tables = ["ib_enquiries", "ib_customers", "ib_tours", "ib_quotes", "ib_bookings", "ib_finance_entries", "ib_tasks", "ib_approvals", "ib_activity_log", "ib_cms_pages"];

async function countRows(base: string, key: string, table: string) {
  const response = await fetch(`${base}/rest/v1/${table}?select=id`, {
    headers: { apikey: key, Authorization: `Bearer ${key}`, Prefer: "count=exact", Range: "0-0" },
    cache: "no-store",
  });
  if (!response.ok) return { count: null, connected: false };
  const range = response.headers.get("content-range");
  const count = range?.split("/")[1];
  return { count: count && count !== "*" ? Number(count) : 0, connected: true };
}

export async function GET() {
  const cookieStore = await cookies();
  if (!verifyAdminToken(cookieStore.get(ADMIN_COOKIE)?.value)) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return NextResponse.json({ connected: false, counts: {}, message: "Server-side database credentials are not configured. Add the Supabase URL and service-role key in Vercel to connect the owner workspace." });
  const results = await Promise.all(tables.map(table => countRows(url, key, table)));
  const counts = Object.fromEntries(tables.map((table, index) => [table, results[index].count]));
  const connected = results.every(result => result.connected);
  return NextResponse.json({ connected, counts, message: connected ? "Database connected" : "Database connection or schema check failed" });
}
