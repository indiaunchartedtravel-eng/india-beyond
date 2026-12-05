import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, verifyAdminToken } from "@/lib/admin-auth";

export const runtime = "nodejs";

const fields: Record<string, string[]> = {
  ib_enquiries: ["contact_name","email","phone","country","destination","centre_name","programme","arrival_date","departure_date","travellers","budget","interest","message","source","status"],
  ib_customers: ["full_name","email","phone","country","lead_source","status","preferences","notes","consent_marketing"],
  ib_tours: ["code","title","slug","destination","duration_days","duration_nights","category","description","itinerary","inclusions","exclusions","supplier_cost","operating_cost","selling_price","currency","margin_target","status","price_verified","supplier_verified"],
  ib_quotes: ["quote_number","customer_id","tour_id","status","currency","line_items","subtotal","tax","total","valid_until","terms"],
  ib_bookings: ["booking_reference","customer_id","quote_id","travel_start","travel_end","travellers","status","payment_status","total_amount","currency","supplier_confirmed","owner_approved","delivery_checklist"],
  ib_finance_entries: ["entry_type","category","description","amount","currency","booking_id","transaction_date","payment_method","reference","status"],
  ib_tasks: ["title","description","department","assigned_to","priority","status","due_at","related_customer_id","related_booking_id","requires_approval","completed_at"],
  ib_approvals: ["action_type","title","description","payload","status","requested_by","reviewed_by","reviewed_at","decision_note"],
  ib_activity_log: ["actor","action","entity_type","entity_id","details"],
};

function authorised() {
  return verifyAdminToken(cookies().get(ADMIN_COOKIE)?.value);
}
function config() {
  const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Database connection is not configured on the server.");
  return { url, key };
}
function privateJson(body: unknown, init: ResponseInit = {}) {
  return NextResponse.json(body, {
    ...init,
    headers: { ...init.headers, "Cache-Control": "no-store, max-age=0" },
  });
}

function responseError(message: string, status = 400) {
  return privateJson({ error: message }, { status });
}

const MAX_BODY_BYTES = 64 * 1024;
const READ_ONLY_TABLES = new Set(["ib_finance_entries", "ib_activity_log"]);
const APPROVAL_TABLE = "ib_approvals";

function enforceWorkflowGuards(table: string, record: Record<string, unknown>) {
  const status = typeof record.status === "string" ? record.status.toLowerCase() : "";
  if (table === "ib_bookings") {
    if (record.owner_approved === true || record.supplier_confirmed === true) {
      throw new Error("Booking approval and supplier confirmation must use the approval workflow.");
    }
    if (["confirmed", "booked", "completed"].includes(status)) {
      throw new Error("A booking cannot be confirmed or completed through general record editing.");
    }
    const paymentStatus = typeof record.payment_status === "string" ? record.payment_status.toLowerCase() : "";
    if (["paid", "partially_paid", "refunded"].includes(paymentStatus)) {
      throw new Error("Payment status must be updated only by a verified payment workflow.");
    }
  }
  if (table === "ib_tours") {
    if (record.supplier_verified === true || record.price_verified === true) {
      throw new Error("Supplier and price verification must use the approval workflow.");
    }
    if (["active", "published"].includes(status)) {
      throw new Error("A tour cannot be published through general record editing.");
    }
  }
  if (table === "ib_quotes" && ["approved", "sent", "accepted"].includes(status)) {
    throw new Error("Quote approval and sending must use the approved quote workflow.");
  }
}

class RequestBodyError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

async function readJsonBody(request: Request): Promise<Record<string, unknown>> {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    throw new RequestBodyError("Please submit a JSON request.", 415);
  }

  const declaredLength = request.headers.get("content-length");
  if (declaredLength && Number(declaredLength) > MAX_BODY_BYTES) {
    throw new RequestBodyError("The request is too large.", 413);
  }

  const reader = request.body?.getReader();
  if (!reader) throw new RequestBodyError("A request body is required.", 400);

  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (!value) continue;
    total += value.byteLength;
    if (total > MAX_BODY_BYTES) {
      await reader.cancel().catch(() => undefined);
      throw new RequestBodyError("The request is too large.", 413);
    }
    chunks.push(value);
  }

  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    throw new RequestBodyError("Please submit valid JSON.", 400);
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new RequestBodyError("A JSON object is required.", 400);
  }
  return parsed as Record<string, unknown>;
}
function cleanPayload(table: string, value: unknown, partial = false) {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("A record object is required.");
  const allowed = fields[table];
  if (!allowed) throw new Error("Unknown CRM module.");
  const input = value as Record<string, unknown>;
  const result: Record<string, unknown> = {};
  for (const [key, fieldValue] of Object.entries(input)) {
    if (allowed.includes(key)) result[key] = fieldValue;
  }
  if (!partial) {
    const required: Record<string, string[]> = {
      ib_enquiries: ["contact_name"], ib_customers: ["full_name"], ib_tours: ["title","destination"],
      ib_quotes: ["quote_number"], ib_bookings: ["booking_reference"],
      ib_finance_entries: ["entry_type","category","amount"],
      ib_tasks: ["title","department"], ib_approvals: ["action_type","title"],
      ib_activity_log: ["actor","action"],
    };
    for (const key of required[table] || []) {
      if (result[key] === undefined || result[key] === null || result[key] === "") throw new Error(key + " is required.");
    }
  }
  if (table === "ib_enquiries") {
    const name = typeof result.contact_name === "string" ? result.contact_name.trim() : "";
    const email = typeof result.email === "string" ? result.email.trim() : "";
    const phone = typeof result.phone === "string" ? result.phone.trim() : "";
    if (!partial && !name) throw new Error("Contact name is required.");
    if (!partial && !email && !phone) throw new Error("Please provide an email address or phone number.");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error("Please enter a valid email address.");
    }
    const arrival = typeof result.arrival_date === "string" ? result.arrival_date : "";
    const departure = typeof result.departure_date === "string" ? result.departure_date : "";
    const validDate = (value: string) => /^\d{4}-\d{2}-\d{2}$/.test(value)
      && !Number.isNaN(Date.parse(value + "T00:00:00.000Z"))
      && new Date(value + "T00:00:00.000Z").toISOString().slice(0, 10) === value;
    if (arrival && !validDate(arrival)) throw new Error("Please enter a valid arrival date.");
    if (departure && !validDate(departure)) throw new Error("Please enter a valid departure date.");
    if (arrival && departure && departure < arrival) {
      throw new Error("Departure date must be on or after arrival date.");
    }
  }
  if (!Object.keys(result).length) throw new Error("No recognised fields were supplied.");
  return result;
}
async function supabase(path: string, init: RequestInit = {}) {
  const { url, key } = config();
  const result = await fetch(url + "/rest/v1/" + path, {
    ...init,
    headers: {
      apikey: key,
      Authorization: "Bearer " + key,
      "Content-Type": "application/json",
      ...(init.headers || {}),
    },
    cache: "no-store",
  });
  const body = await result.text();
  if (!result.ok) {
    const error = new Error("Database operation failed.");
    (error as Error & { status?: number }).status = result.status;
    throw error;
  }
  return body ? JSON.parse(body) : null;
}

export async function GET(request: Request) {
  if (!authorised()) return responseError("Unauthorised", 401);
  try {
    const table = new URL(request.url).searchParams.get("table") || "";
    if (!fields[table]) return responseError("Unknown CRM module.");
    const rows = await supabase(table + "?select=*&order=created_at.desc&limit=100");
    return privateJson({ rows });
  } catch {
    return responseError("Unable to load records. Check the database connection and try again.", 503);
  }
}

export async function POST(request: Request) {
  if (!authorised()) return responseError("Unauthorised", 401);
  try {
    const body = await readJsonBody(request);
    const table = typeof body.table === "string" ? body.table : "";
    if (READ_ONLY_TABLES.has(table)) return responseError("This module is read-only. Use its approved workflow.", 403);
    const record = cleanPayload(table, body.record);
    try { enforceWorkflowGuards(table, record); } catch (error) {
      return responseError(error instanceof Error ? error.message : "This action requires approval.", 403);
    }
    if (table === APPROVAL_TABLE) {
      if (record.status && record.status !== "pending") return responseError("New approvals must start as pending.", 400);
      record.status = "pending";
      record.requested_by = "owner";
      delete record.reviewed_by;
      delete record.reviewed_at;
      delete record.decision_note;
    }
    const rows = await supabase(table + "?select=*", {
      method: "POST",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify(record),
    });
    return privateJson({ row: rows?.[0] ?? null }, { status: 201 });
  } catch (error) {
    return responseError(error instanceof RequestBodyError ? error.message : "Unable to create record. Check the submitted fields and database connection.", error instanceof RequestBodyError ? error.status : 400);
  }
}

export async function PATCH(request: Request) {
  if (!authorised()) return responseError("Unauthorised", 401);
  try {
    const body = await readJsonBody(request);
    const table = typeof body.table === "string" ? body.table : "";
    const id = typeof body.id === "string" ? body.id : "";
    if (!fields[table] || !id) return responseError("A valid module and record ID are required.");
    if (READ_ONLY_TABLES.has(table) || table === APPROVAL_TABLE) {
      return responseError("This module cannot be edited directly. Use its approved workflow.", 403);
    }
    const record = cleanPayload(table, body.record, true);
    try { enforceWorkflowGuards(table, record); } catch (error) {
      return responseError(error instanceof Error ? error.message : "This action requires approval.", 403);
    }
    const rows = await supabase(table + "?id=eq." + encodeURIComponent(id) + "&select=*", {
      method: "PATCH",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify(record),
    });
    if (!rows?.length) return responseError("Record not found.", 404);
    return privateJson({ row: rows[0] });
  } catch (error) {
    return responseError(error instanceof RequestBodyError ? error.message : "Unable to update record. Check the submitted fields and database connection.", error instanceof RequestBodyError ? error.status : 400);
  }
}

export async function DELETE(request: Request) {
  if (!authorised()) return responseError("Unauthorised", 401);
  try {
    const body = await readJsonBody(request);
    const table = typeof body.table === "string" ? body.table : "";
    const id = typeof body.id === "string" ? body.id : "";
    if (!fields[table] || !id) return responseError("A valid module and record ID are required.");
    if (READ_ONLY_TABLES.has(table) || table === APPROVAL_TABLE || table === "ib_bookings") {
      return responseError("This module cannot be deleted directly.", 403);
    }
    const rows = await supabase(table + "?id=eq." + encodeURIComponent(id) + "&select=id", {
      method: "DELETE",
      headers: { Prefer: "return=representation" },
    });
    if (!rows?.length) return responseError("Record not found.", 404);
    return privateJson({ deleted: true });
  } catch (error) {
    return responseError(error instanceof RequestBodyError ? error.message : "Unable to delete record. Check the database connection and try again.", error instanceof RequestBodyError ? error.status : 400);
  }
}
