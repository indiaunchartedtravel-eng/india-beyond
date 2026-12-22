import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Enquiry = {
  name?: string; email?: string; phone?: string; country?: string;
  destination?: string; date?: string; departure?: string; travellers?: string;
  children?: string; budget?: string; hotel?: string; interests?: string; travellers_label?: string;
  message?: string; package?: string; centre?: string; website?: string;
};

const MAX_BODY_BYTES = 16 * 1024;
const clean = (value: unknown, max = 1000) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

class RequestBodyError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

async function readEnquiry(request: Request): Promise<Enquiry> {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    throw new RequestBodyError("Please submit the enquiry as JSON.", 415);
  }

  const declaredLength = request.headers.get("content-length");
  if (declaredLength && Number(declaredLength) > MAX_BODY_BYTES) {
    throw new RequestBodyError("The enquiry is too large. Please shorten your message.", 413);
  }

  const reader = request.body?.getReader();
  if (!reader) throw new RequestBodyError("An enquiry body is required.", 400);

  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (!value) continue;
    total += value.byteLength;
    if (total > MAX_BODY_BYTES) {
      await reader.cancel().catch(() => undefined);
      throw new RequestBodyError("The enquiry is too large. Please shorten your message.", 413);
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
    throw new RequestBodyError("Please check the enquiry details and try again.", 400);
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new RequestBodyError("A valid enquiry object is required.", 400);
  }
  return parsed as Enquiry;
}

function isDateOnly(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value + "T00:00:00.000Z");
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function indiaToday() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function escapeHtml(value: unknown) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  let body: Enquiry;
  try {
    body = await readEnquiry(request);
  } catch (error) {
    if (error instanceof RequestBodyError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json({ error: "Unable to read the enquiry. Please try again." }, { status: 400 });
  }

  // Honeypot submissions receive a neutral success response without being stored.
  if (clean(body.website)) return NextResponse.json({ ok: true });

  const enquiry = {
    contact_name: clean(body.name, 120),
    email: clean(body.email, 180).toLowerCase() || null,
    phone: clean(body.phone, 40) || null,
    country: clean(body.country, 100) || null,
    destination: clean(body.destination, 180) || null,
    centre_name: clean(body.centre, 180) || null,
    programme: clean(body.package, 180) || null,
    arrival_date: clean(body.date, 30) || null,
    departure_date: clean(body.departure, 30) || null,
    travellers: clean(body.travellers_label, 40) || (body.travellers
      ? clean(body.travellers, 20) + " adults" + (clean(body.children, 20) && clean(body.children, 20) !== "0" ? ", " + clean(body.children, 20) + " children" : "")
      : (clean(body.children, 20) && clean(body.children, 20) !== "0" ? clean(body.children, 20) + " children" : null)),
    budget: clean(body.budget, 80) || null,
    interest: clean([body.interests, body.hotel ? "Travel style: " + body.hotel : ""].filter(Boolean).join(" | "), 500) || null,
    message: clean(body.message, 3000) || null,
    source: "website",
    status: "new",
  };

  if (!enquiry.contact_name || (!enquiry.email && !enquiry.phone)) {
    return NextResponse.json(
      { error: "Please provide your name and either an email address or phone number." },
      { status: 400 },
    );
  }
  if (enquiry.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  if (enquiry.arrival_date && (!isDateOnly(enquiry.arrival_date) || enquiry.arrival_date < indiaToday())) {
    return NextResponse.json({ error: "Please choose a valid arrival date from today onwards." }, { status: 400 });
  }
  if (enquiry.departure_date && (
    !isDateOnly(enquiry.departure_date) ||
    !enquiry.arrival_date ||
    enquiry.departure_date < enquiry.arrival_date
  )) {
    return NextResponse.json({ error: "Departure must be a valid date on or after arrival." }, { status: 400 });
  }

  // Public enquiries must use the publishable/anon key so Supabase RLS remains in force.
  // Never let this public endpoint silently fall back to the privileged service-role key.
  const supabaseUrl = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const supabaseKey = process.env.SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json(
      { error: "The enquiry service is not configured yet. Please try again later." },
      { status: 503 },
    );
  }

  let saved: Response;
  try {
    saved = await fetch(supabaseUrl + "/rest/v1/ib_enquiries", {
      method: "POST",
      headers: {
        apikey: supabaseKey,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(enquiry),
      cache: "no-store",
    });
  } catch {
    return NextResponse.json(
      { error: "The enquiry service is temporarily unavailable. Please try again shortly." },
      { status: 502 },
    );
  }
  if (!saved.ok) {
    return NextResponse.json(
      { error: "We could not save your enquiry just now. Please try again shortly." },
      { status: 502 },
    );
  }

  // Email is optional. Only send when the owner has explicitly configured a verified
  // sender and recipient; a notification failure must not make a saved enquiry look lost.
  let emailNotificationSent = false;
  const resendKey = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  const to = process.env.ENQUIRY_TO_EMAIL;
  if (resendKey && from && to) {
    const rows = Object.entries(enquiry)
      .filter(([, value]) => value)
      .map(([key, value]) =>
        "<tr><th align=\"left\" style=\"padding:8px;border-bottom:1px solid #eee\">" +
        escapeHtml(key.replaceAll("_", " ")) +
        "</th><td style=\"padding:8px;border-bottom:1px solid #eee\">" +
        escapeHtml(value) +
        "</td></tr>",
      )
      .join("");
    try {
      const emailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + resendKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: enquiry.email || undefined,
          subject: "New India Uncharted enquiry: " + (enquiry.destination || "India"),
          html: "<h2>New India Uncharted enquiry</h2><table style=\"border-collapse:collapse;width:100%\">" + rows + "</table>",
        }),
      });
      emailNotificationSent = emailResponse.ok;
    } catch {
      emailNotificationSent = false;
    }
  }

  // Telegram is optional. A missing token/chat ID must never prevent an enquiry being saved.
  let telegramNotificationSent = false;
  const telegramToken = process.env.TELEGRAM_BOT_TOKEN;
  const telegramChatId = process.env.TELEGRAM_CHAT_ID;
  if (telegramToken && telegramChatId) {
    const telegramText = [
      "<b>New India Uncharted enquiry</b>",
      ...Object.entries(enquiry)
        .filter(([, value]) => value)
        .map(([key, value]) => "<b>" + escapeHtml(key.replaceAll("_", " ")) + ":</b> " + escapeHtml(value)),
    ].join("\n");
    try {
      const telegramResponse = await fetch("https://api.telegram.org/bot" + telegramToken + "/sendMessage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: telegramChatId, text: telegramText, parse_mode: "HTML", disable_web_page_preview: true }),
        cache: "no-store",
      });
      telegramNotificationSent = telegramResponse.ok;
    } catch {
      telegramNotificationSent = false;
    }
  }

  return NextResponse.json({ ok: true, emailNotificationSent, telegramNotificationSent });
}
