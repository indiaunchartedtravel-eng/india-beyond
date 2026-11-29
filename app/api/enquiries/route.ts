import { NextResponse } from "next/server";

type Enquiry = {
  name?: string; email?: string; phone?: string; country?: string;
  destination?: string; date?: string; departure?: string; travellers?: string;
  children?: string; budget?: string; hotel?: string; interests?: string;
  message?: string; package?: string; website?: string;
};

const clean = (value: unknown, max = 1000) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const isValidDateOnly = (value: string) => {
  if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
};
const MAX_ENQUIRY_BYTES = 16_384;

async function readLimitedBody(request: Request): Promise<string | null> {
  const reader = request.body?.getReader();
  if (!reader) return "";

  const decoder = new TextDecoder("utf-8", { fatal: true });
  let totalBytes = 0;
  let rawBody = "";

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      totalBytes += value.byteLength;
      if (totalBytes > MAX_ENQUIRY_BYTES) {
        await reader.cancel();
        return null;
      }

      rawBody += decoder.decode(value, { stream: true });
    }

    return rawBody + decoder.decode();
  } finally {
    reader.releaseLock();
  }
}

const indiaToday = () => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const value = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return [value("year"), value("month"), value("day")].join("-");
};

export async function POST(request: Request) {
  try {
    const declaredLength = Number(request.headers.get("content-length"));
    if (Number.isFinite(declaredLength) && declaredLength > MAX_ENQUIRY_BYTES) {
      return NextResponse.json({ error: "Your enquiry is too large. Please shorten your message and try again." }, { status: 413 });
    }
    const rawBody = await readLimitedBody(request);
    if (rawBody === null) {
      return NextResponse.json({ error: "Your enquiry is too large. Please shorten your message and try again." }, { status: 413 });
    }
    const body = JSON.parse(rawBody) as Enquiry;
    // Honeypot field: silently accept bot submissions without processing them.
    if (clean(body.website)) return NextResponse.json({ ok: true });

    const enquiry = {
      name: clean(body.name, 120),
      email: clean(body.email, 180).toLowerCase(),
      phone: clean(body.phone, 40),
      country: clean(body.country, 100),
      destination: clean(body.destination, 180),
      package: clean(body.package, 180),
      arrival_date: clean(body.date, 30),
      departure_date: clean(body.departure, 30) || null,
      adults: clean(body.travellers, 20),
      children: clean(body.children, 20),
      budget: clean(body.budget, 80),
      accommodation: clean(body.hotel, 80),
      interests: clean(body.interests, 500),
      message: clean(body.message, 3000),
      created_at: new Date().toISOString(),
    };

    if (!enquiry.name || !enquiry.email || !enquiry.phone || !enquiry.destination || !enquiry.arrival_date) {
      return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });
    }
    if (!isValidDateOnly(enquiry.arrival_date) || (enquiry.departure_date && !isValidDateOnly(enquiry.departure_date))) {
      return NextResponse.json({ error: "Please enter valid arrival and departure dates." }, { status: 400 });
    }
    if (enquiry.arrival_date < indiaToday()) {
      return NextResponse.json({ error: "Arrival date cannot be in the past." }, { status: 400 });
    }
    if (enquiry.departure_date && enquiry.departure_date < enquiry.arrival_date) {
      return NextResponse.json({ error: "Departure date cannot be before arrival date." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const resendKey = process.env.RESEND_API_KEY;
    const resendFrom = process.env.ENQUIRY_FROM_EMAIL?.trim();
    const resendTo = process.env.ENQUIRY_TO_EMAIL?.trim();
    const supabaseUrl = process.env.SUPABASE_URL?.trim();
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const emailConfigured = Boolean(resendKey && resendFrom && resendTo);
    const databaseConfigured = Boolean(supabaseUrl && supabaseKey);

    if (!emailConfigured && !databaseConfigured) {
      return NextResponse.json(
        { error: "The enquiry service is not fully configured yet. Please try again later." },
        { status: 503 }
      );
    }

    const tasks: Promise<{ channel: string; ok: boolean }>[] = [];

    if (resendKey && resendFrom && resendTo) {
      const lines = Object.entries(enquiry)
        .filter(([, value]) => value)
        .map(([key, value]) => `<tr><th align="left" style="padding:8px;border-bottom:1px solid #eee">${key.replaceAll("_", " ")}</th><td style="padding:8px;border-bottom:1px solid #eee">${String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")}</td></tr>`)
        .join("");
      tasks.push(fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: resendFrom,
          to: [resendTo],
          reply_to: enquiry.email,
          subject: `New travel enquiry: ${enquiry.destination}`,
          html: `<h2>New India Beyond travel enquiry</h2><table style="border-collapse:collapse;width:100%">${lines}</table>`,
        }),
      }).then(async response => ({ channel: "email", ok: response.ok })));
    }

    if (supabaseUrl && supabaseKey) {
      tasks.push(fetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/travel_enquiries`, {
        method: "POST",
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify(enquiry),
      }).then(async response => ({ channel: "database", ok: response.ok })));
    }

    const results = await Promise.allSettled(tasks);
    const saved = results.some(result => result.status === "fulfilled" && result.value.ok);
    if (!saved) {
      return NextResponse.json({ error: "We could not deliver your enquiry just now. Please email hello@indiabeyond.in." }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unable to process this enquiry. Please check your details and try again." }, { status: 400 });
  }
}
