import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, verifyAdminToken } from "@/lib/admin-auth";
import { JsonBodyError, readLimitedJson } from "@/lib/read-limited-json";

export const runtime = "nodejs";

const fields: Record<string, string[]> = {
  ib_cms_pages: ["title","slug","page_type","excerpt","content","seo_title","seo_description","status"],
  ib_enquiries: ["contact_name","email","phone","country","destination","centre_name","programme","arrival_date","departure_date","travellers","budget","interest","message","source","status","customer_id"],
  ib_customers: ["full_name","email","phone","country","lead_source","status","preferences","notes","consent_marketing"],
  ib_tours: ["code","title","slug","destination","duration_days","duration_nights","category","description","itinerary","inclusions","exclusions","supplier_cost","operating_cost","selling_price","currency","margin_target","status","price_verified","supplier_verified"],
  ib_quotes: ["quote_number","customer_id","tour_id","status","currency","line_items","subtotal","tax","total","valid_until","terms"],
  ib_bookings: ["booking_reference","customer_id","quote_id","travel_start","travel_end","travellers","status","payment_status","total_amount","currency","supplier_confirmed","owner_approved","delivery_checklist"],
  ib_finance_entries: ["entry_type","category","description","amount","currency","booking_id","transaction_date","payment_method","reference","status"],
  ib_tasks: ["title","description","department","assigned_to","priority","status","due_at","related_customer_id","related_booking_id","requires_approval","completed_at"],
  ib_approvals: ["action_type","title","description","payload","status","requested_by","reviewed_by","reviewed_at","decision_note"],
  ib_activity_log: ["actor","action","entity_type","entity_id","details"],
};

async function authorised() {
  const cookieStore = await cookies();
  return verifyAdminToken(cookieStore.get(ADMIN_COOKIE)?.value);
}
function config() {
  const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Database connection is not configured on the server.");
  return { url, key };
}
function responseError(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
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
      ib_cms_pages: ["title","slug","page_type","status"], ib_enquiries: ["contact_name"], ib_customers: ["full_name"], ib_tours: ["title","destination"],
      ib_quotes: ["quote_number"], ib_bookings: ["booking_reference"],
      ib_finance_entries: ["entry_type","category","amount"],
      ib_tasks: ["title","department"], ib_approvals: ["action_type","title"],
      ib_activity_log: ["actor","action"],
    };
    for (const key of required[table] || []) {
      if (result[key] === undefined || result[key] === null || result[key] === "") throw new Error(key + " is required.");
    }
  }
  if (table === "ib_bookings" && result.status !== undefined &&
      ["confirmed", "cancelled", "completed"].includes(String(result.status).toLowerCase())) {
    throw new Error("Booking confirmation, cancellation and completion require a separate owner approval workflow. This record cannot be moved to that status directly.");
  }
  if (table === "ib_cms_pages") {
    if (result.status !== undefined && !["draft", "published", "archived"].includes(String(result.status))) {
      throw new Error("Page status must be draft, published or archived.");
    }
    if (result.slug !== undefined && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(String(result.slug))) {
      throw new Error("Use a URL slug with lowercase letters, numbers and single hyphens only.");
    }
    if (result.page_type !== undefined && !/^[a-z][a-z0-9_-]{1,39}$/.test(String(result.page_type))) {
      throw new Error("Page type must be a short lowercase identifier.");
    }
    if (result.content !== undefined && typeof result.content === "string" && result.content.trim().startsWith("[")) {
      let blocks: unknown;
      try { blocks = JSON.parse(result.content); } catch { throw new Error("Page content must be valid JSON when using structured blocks."); }
      if (!Array.isArray(blocks)) throw new Error("Structured page content must be a JSON array.");
      if (blocks.length > 100) throw new Error("A page can contain up to 100 content blocks.");
      const allowed = new Set(["heading", "paragraph", "image", "button", "list"]);
      for (const block of blocks) {
        if (!block || typeof block !== "object" || !allowed.has(String((block as {type?:unknown}).type))) throw new Error("Each content block must be a heading, paragraph, image, button or list.");
        const item = block as {type:string;text?:unknown;url?:unknown;items?:unknown;alt?:unknown};
        if (["heading","paragraph","button"].includes(item.type) && (typeof item.text !== "string" || !item.text.trim())) throw new Error("Text is required for heading, paragraph and button blocks.");
        if (["image","button"].includes(item.type)) {
          if (typeof item.url !== "string") throw new Error("Image and button blocks need a URL.");
          const url = item.url;
          if (!(url.startsWith("/") && !url.startsWith("//"))) {
            let parsed: URL;
            try { parsed = new URL(url); } catch { throw new Error("Use a valid relative path or http/https URL in content blocks."); }
            if (!["http:","https:"].includes(parsed.protocol)) throw new Error("Content block URLs must use http or https.");
          }
        }
        if (item.type === "list" && (!Array.isArray(item.items) || item.items.length > 50 || item.items.some(x => typeof x !== "string"))) throw new Error("List blocks need an array of up to 50 text items.");
      }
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
  if (!(await authorised())) return responseError("Unauthorised", 401);
  try {
    const table = new URL(request.url).searchParams.get("table") || "";
    if (!fields[table]) return responseError("Unknown CRM module.");
    const pageType = new URL(request.url).searchParams.get("page_type");
    const cmsTypes = ["destination", "experience", "blog_article", "tour_package"];
    if (pageType && (table !== "ib_cms_pages" || !cmsTypes.includes(pageType))) return responseError("Invalid CMS content type.");
    const filter = pageType ? "&page_type=eq." + encodeURIComponent(pageType) : "";
    const rows = await supabase(table + "?select=*&order=created_at.desc&limit=100" + filter);
    return NextResponse.json({ rows });
  } catch (error) {
    return responseError(error instanceof Error ? error.message : "Unable to load records.", 503);
  }
}

export async function POST(request: Request) {
  if (!(await authorised())) return responseError("Unauthorised", 401);
  try {
    const body = await readLimitedJson(request, 256 * 1024);
    const table = typeof body.table === "string" ? body.table : "";
    const record = cleanPayload(table, body.record);
    const rows = await supabase(table + "?select=*", {
      method: "POST",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify(record),
    });
    return NextResponse.json({ row: rows?.[0] ?? null }, { status: 201 });
  } catch (error) {
    if (error instanceof JsonBodyError) return responseError(error.message, error.status);
    return responseError(error instanceof Error ? error.message : "Unable to create record.", 400);
  }
}

export async function PATCH(request: Request) {
  if (!(await authorised())) return responseError("Unauthorised", 401);
  try {
    const body = await readLimitedJson(request, 256 * 1024);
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
    return NextResponse.json({ row: rows[0] });
  } catch (error) {
    if (error instanceof JsonBodyError) return responseError(error.message, error.status);
    return responseError(error instanceof Error ? error.message : "Unable to update record.", 400);
  }
}

export async function DELETE(request: Request) {
  if (!(await authorised())) return responseError("Unauthorised", 401);
  try {
    const body = await readLimitedJson(request, 256 * 1024);
    const table = typeof body.table === "string" ? body.table : "";
    const id = typeof body.id === "string" ? body.id : "";
    if (!fields[table] || !id) return responseError("A valid module and record ID are required.");
    if (!["ib_cms_pages", "ib_tasks"].includes(table)) {
      return responseError("This record is protected from deletion. Update its status or keep the audit history instead.", 403);
    }
    const rows = await supabase(table + "?id=eq." + encodeURIComponent(id) + "&select=id", {
      method: "DELETE",
      headers: { Prefer: "return=representation" },
    });
    if (!rows?.length) return responseError("Record not found.", 404);
    return NextResponse.json({ deleted: true });
  } catch (error) {
    if (error instanceof JsonBodyError) return responseError(error.message, error.status);
    return responseError(error instanceof Error ? error.message : "Unable to delete record.", 400);
  }
}
