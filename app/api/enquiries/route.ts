import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Enquiry = {
  name?: string;
  email?: string;
  phone?: string;
  country?: string;
  destination?: string;
  date?: string;
  departure?: string;
  travellers?: string;
  children?: string;
  budget?: string;
  hotel?: string;
  interests?: string;
  message?: string;
  package?: string;
  website?: string;
};

const MAX_BODY_BYTES = 16 * 1024;
const clean = (value: unknown, max = 1000) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

class RequestBodyError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

function json(data: unknown, status = 200) {
  const response = NextResponse.json(data, { status });
  response.headers.set("Cache-Control", "no-store, max-age=0");
  return response;
}

async function readEnquiry(request: Request): Promise<Enquiry> {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    throw new RequestBodyError("Please submit the enquiry form again.", 415);
  }

  const declaredLength = request.headers.get("content-length");
  if (declaredLength && Number(declaredLength) > MAX_BODY_BYTES) {
    throw new RequestBodyError("Your enquiry is too large. Please shorten the message and try again.", 413);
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
      throw new RequestBodyError("Your enquiry is too large. Please shorten the message and try again.", 413);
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

export async function POST(request: Request) {
  let body: Enquiry;
  try {
    body = await readEnquiry(request);
  } catch (error) {
    if (error instanceof RequestBodyError) return json({ error: error.message }, error.status);
    return json({ error: "Unable to read the enquiry. Please try again." }, 400);
  }

  // Honeypot submissions receive a neutral success response without being stored.
  if (clean(body.website)) return json({ ok: true });

  const name = clean(body.name, 120);
  const email = clean(body.email, 180).toLowerCase();
  const phone = clean(body.phone, 40);
  const destination = clean(body.destination, 180);
  const arrivalDate = clean(body.date, 10);
  const departureDate = clean(body.departure, 10);

  if (!name || !email || !phone || !destination || !arrivalDate) {
    return json({ error: "Please complete all required fields." }, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: "Please enter a valid email address." }, 400);
  }
  if (!isDateOnly(arrivalDate) || arrivalDate < indiaToday()) {
    return json({ error: "Please choose a valid arrival date from today onwards." }, 400);
  }
  if (departureDate && (!isDateOnly(departureDate) || departureDate < arrivalDate)) {
    return json({ error: "Departure date must be the same as or later than arrival date." }, 400);
  }

  // Public website submissions must use the anon key and the database's strict
  // website_public_insert RLS policy. Never use the service-role key here.
  const supabaseUrl = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const supabaseKey = process.env.SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseKey) {
    return json({ error: "The enquiry service is not configured yet. Please try again later." }, 503);
  }

  const adults = clean(body.travellers, 20);
  const children = clean(body.children, 20);
  const messageParts = [
    clean(body.message, 3000),
    clean(body.hotel, 80) ? "Accommodation preference: " + clean(body.hotel, 80) : "",
  ].filter(Boolean);

  const enquiry = {
    contact_name: name,
    email,
    phone,
    country: clean(body.country, 100) || null,
    destination,
    centre_name: null,
    programme: clean(body.package, 180) || null,
    arrival_date: arrivalDate,
    departure_date: departureDate || null,
    travellers: [adults ? adults + " adults" : "", children ? children + " children" : ""].filter(Boolean).join(", ") || null,
    budget: clean(body.budget, 80) || null,
    interest: clean(body.interests, 500) || null,
    message: messageParts.join("\n\n") || null,
    source: "website",
    status: "new",
  };

  try {
    const saved = await fetch(supabaseUrl + "/rest/v1/ib_enquiries", {
      method: "POST",
      headers: {
        apikey: supabaseKey,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(enquiry),
      cache: "no-store",
    });

    if (!saved.ok) {
      return json({ error: "We could not save your enquiry just now. Please try again shortly." }, 502);
    }
  } catch {
    return json({ error: "The enquiry service is temporarily unavailable. Please try again shortly." }, 502);
  }

  return json({ ok: true, savedToCrm: true, emailNotified: false });
}
