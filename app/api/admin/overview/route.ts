import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, verifyAdminToken } from "@/lib/admin-auth";

export const runtime = "nodejs";
const tables = ["ib_enquiries", "ib_customers", "ib_tours", "ib_quotes", "ib_bookings", "ib_finance_entries", "ib_tasks", "ib_approvals", "ib_activity_log"];

function privateJson(body: unknown, init: ResponseInit = {}) {
  return NextResponse.json(body, {
    ...init,
    headers: { ...init.headers, "Cache-Control": "no-store, max-age=0" },
  });
}

async function countRows(base: string, key: string, table: string, filter = "") {
  const query = filter ? `?select=id&${filter}` : "?select=id";
  const response = await fetch(`${base}/rest/v1/${table}${query}`, {
    headers: { apikey: key, Authorization: `Bearer ${key}`, Prefer: "count=exact", Range: "0-0" },
    cache: "no-store",
  });
  if (!response.ok) return { count: null, connected: false };
  const range = response.headers.get("content-range");
  const rawCount = range?.split("/")[1];
  if (!rawCount || rawCount === "*") return { count: null, connected: false };
  const count = Number(rawCount);
  if (!Number.isSafeInteger(count) || count < 0) return { count: null, connected: false };
  return { count, connected: true };
}

export async function GET() {
  if (!verifyAdminToken(cookies().get(ADMIN_COOKIE)?.value)) return privateJson({ error: "Unauthorised" }, { status: 401 });
  const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return privateJson({ connected: false, counts: {}, message: "Database schema is installed. Add the server-only Supabase URL and service key in Vercel to activate live CRM records." });

  const [results, newEnquiries, pendingApprovals] = await Promise.all([
    Promise.all(tables.map(table => countRows(url, key, table))),
    countRows(url, key, "ib_enquiries", "status=eq.new"),
    countRows(url, key, "ib_approvals", "status=eq.pending"),
  ]);
  const counts: Record<string, number | null> = Object.fromEntries(tables.map((table, index) => [table, results[index].count]));
  counts.ib_enquiries = newEnquiries.count;
  counts.ib_approvals = pendingApprovals.count;
  const connected = [...results, newEnquiries, pendingApprovals].every(result => result.connected);
  return privateJson({ connected, counts, message: connected ? "Database connected" : "Database connection or schema check failed" });
}
