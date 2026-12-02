import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, verifyAdminToken } from "@/lib/admin-auth";

export const runtime = "nodejs";
const tables = ["ib_enquiries", "ib_customers", "ib_tours", "ib_quotes", "ib_bookings", "ib_finance_entries", "ib_tasks", "ib_approvals", "ib_activity_log"];

function json(data: unknown, init?: ResponseInit) {
  const response = NextResponse.json(data, init);
  response.headers.set("Cache-Control", "private, no-store, max-age=0");
  response.headers.set("Pragma", "no-cache");
  return response;
}

async function countRows(base: string, key: string, table: string, filter = "") {
  const query = filter ? `?select=id&${filter}` : "?select=id";
  const response = await fetch(`${base}/rest/v1/${table}${query}`, {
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
  if (!verifyAdminToken(cookieStore.get(ADMIN_COOKIE)?.value)) return json({ error: "Unauthorised" }, { status: 401 });
  const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return json({ connected: false, counts: {}, message: "Database schema is installed. Add the server-only Supabase URL and service key in Vercel to activate live CRM records." });

  const [results, newEnquiries, pendingApprovals] = await Promise.all([
    Promise.all(tables.map(table => countRows(url, key, table))),
    countRows(url, key, "ib_enquiries", "status=eq.new"),
    countRows(url, key, "ib_approvals", "status=eq.pending"),
  ]);
  const counts: Record<string, number | null> = Object.fromEntries(tables.map((table, index) => [table, results[index].count]));
  counts.ib_enquiries = newEnquiries.count;
  counts.ib_approvals = pendingApprovals.count;
  const connected = [...results, newEnquiries, pendingApprovals].every(result => result.connected);
  return json({ connected, counts, message: connected ? "Database connected" : "Database connection or schema check failed" });
}
