import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, verifyAdminToken } from "@/lib/admin-auth";

export const runtime = "nodejs";

const MAX_RECORD_BODY_BYTES = 256 * 1024;

class RequestBodyError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

async function readJsonObject(request: Request): Promise<Record<string, unknown>> {
  const contentType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (contentType !== "application/json") {
    throw new RequestBodyError("Content-Type must be application/json.", 415);
  }

  const declaredLengthHeader = request.headers.get("content-length");
  if (declaredLengthHeader !== null) {
    const declaredLength = Number(declaredLengthHeader);
    if (!Number.isFinite(declaredLength) || declaredLength < 0) {
      throw new RequestBodyError("Invalid Content-Length.", 400);
    }
    if (declaredLength > MAX_RECORD_BODY_BYTES) {
      throw new RequestBodyError("Request body is too large.", 413);
    }
  }

  const reader = request.body?.getReader();
  if (!reader) throw new RequestBodyError("A JSON request body is required.", 400);

  const decoder = new TextDecoder("utf-8", { fatal: true });
  let totalBytes = 0;
  let rawBody = "";

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > MAX_RECORD_BODY_BYTES) {
        await reader.cancel().catch(() => undefined);
        throw new RequestBodyError("Request body is too large.", 413);
      }
      rawBody += decoder.decode(value, { stream: true });
    }
    rawBody += decoder.decode();
  } catch (error) {
    if (error instanceof RequestBodyError) throw error;
    throw new RequestBodyError("Request body must be valid UTF-8 JSON.", 400);
  } finally {
    reader.releaseLock();
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    throw new RequestBodyError("Request body must contain valid JSON.", 400);
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new RequestBodyError("A JSON object is required.", 400);
  }
  return parsed as Record<string, unknown>;
}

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
function privateJson(data: unknown, init: ResponseInit = {}) {
  const headers = new Headers(init.headers);
  headers.set("Cache-Control", "private, no-store");
  return NextResponse.json(data, { ...init, headers });
}
function responseError(message: string, status = 400) {
  return privateJson({ error: message }, { status });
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
  if (!result.ok) throw new Error("Database request failed (" + result.status + "): " + body.slice(0, 500));
  return body ? JSON.parse(body) : null;
}

export async function GET(request: Request) {
  if (!authorised()) return responseError("Unauthorised", 401);
  try {
    const table = new URL(request.url).searchParams.get("table") || "";
    if (!fields[table]) return responseError("Unknown CRM module.");
    const rows = await supabase(table + "?select=*&order=created_at.desc&limit=100");
    return privateJson({ rows });
  } catch (error) {
    return responseError(error instanceof Error ? error.message : "Unable to load records.", 503);
  }
}

export async function POST(request: Request) {
  if (!authorised()) return responseError("Unauthorised", 401);
  try {
    const body = await readJsonObject(request);
    const table = typeof body.table === "string" ? body.table : "";
    const record = cleanPayload(table, body.record);
    const rows = await supabase(table + "?select=*", {
      method: "POST",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify(record),
    });
    return privateJson({ row: rows?.[0] ?? null }, { status: 201 });
  } catch (error) {
    if (error instanceof RequestBodyError) return responseError(error.message, error.status);
    return responseError(error instanceof Error ? error.message : "Unable to create record.", 400);
  }
}

export async function PATCH(request: Request) {
  if (!authorised()) return responseError("Unauthorised", 401);
  try {
    const body = await readJsonObject(request);
    const table = typeof body.table === "string" ? body.table : "";
    const id = typeof body.id === "string" ? body.id : "";
    if (!fields[table] || !id) return responseError("A valid module and record ID are required.");
    const record = cleanPayload(table, body.record, true);
    const rows = await supabase(table + "?id=eq." + encodeURIComponent(id) + "&select=*", {
      method: "PATCH",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify(record),
    });
    if (!rows?.length) return responseError("Record not found.", 404);
    return privateJson({ row: rows[0] });
  } catch (error) {
    if (error instanceof RequestBodyError) return responseError(error.message, error.status);
    return responseError(error instanceof Error ? error.message : "Unable to update record.", 400);
  }
}

export async function DELETE(request: Request) {
  if (!authorised()) return responseError("Unauthorised", 401);
  try {
    const body = await readJsonObject(request);
    const table = typeof body.table === "string" ? body.table : "";
    const id = typeof body.id === "string" ? body.id : "";
    if (!fields[table] || !id) return responseError("A valid module and record ID are required.");
    const rows = await supabase(table + "?id=eq." + encodeURIComponent(id) + "&select=id", {
      method: "DELETE",
      headers: { Prefer: "return=representation" },
    });
    if (!rows?.length) return responseError("Record not found.", 404);
    return privateJson({ deleted: true });
  } catch (error) {
    if (error instanceof RequestBodyError) return responseError(error.message, error.status);
    return responseError(error instanceof Error ? error.message : "Unable to delete record.", 400);
  }
}
