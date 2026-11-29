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
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
};

export async function POST(request: Request) {
  try {
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > 16_384) {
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
    if (enquiry.departure_date && enquiry.departure_date < enquiry.arrival_date) {
      return NextResponse.json({ error: "Departure date cannot be before arrival date." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const resendKey = process.env.RESEND_API_KEY;
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const telegramToken = process.env.TELEGRAM_BOT_TOKEN;
    const telegramChatId = process.env.TELEGRAM_CHAT_ID;
    const telegramReady = Boolean(telegramToken && telegramChatId);

    if (!resendKey && !(supabaseUrl && supabaseKey) && !telegramReady) {
      return NextResponse.json(
        { error: "The enquiry service is not connected yet. Please contact hello@indiabeyond.in directly." },
        { status: 503 }
      );
    }

    const tasks: Promise<{ channel: string; ok: boolean }>[] = [];

    if (resendKey) {
      const lines = Object.entries(enquiry)
        .filter(([, value]) => value)
        .map(([key, value]) => `<tr><th align="left" style="padding:8px;border-bottom:1px solid #eee">${key.replaceAll("_", " ")}</th><td style="padding:8px;border-bottom:1px solid #eee">${String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")}</td></tr>`)
        .join("");
      tasks.push(fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.ENQUIRY_FROM_EMAIL || "India Beyond <onboarding@resend.dev>",
          to: [process.env.ENQUIRY_TO_EMAIL || "hello@indiabeyond.in"],
          reply_to: enquiry.email,
          subject: `New travel enquiry: ${enquiry.destination}`,
          html: `<h2>New India Beyond travel enquiry</h2><table style="border-collapse:collapse;width:100%">${lines}</table>`,
        }),
      }).then(response => ({ channel: "email", ok: response.ok })));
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
      }).then(response => ({ channel: "database", ok: response.ok })));
    }

    if (telegramReady) {
      const telegramText = [
        "🔔 NEW INDIA BEYOND ENQUIRY",
        "",
        `Name: ${enquiry.name}`,
        `Phone: ${enquiry.phone}`,
        `Email: ${enquiry.email}`,
        `Country: ${enquiry.country || "Not specified"}`,
        `Destination: ${enquiry.destination}`,
        `Package: ${enquiry.package || "Not specified"}`,
        `Arrival: ${enquiry.arrival_date}`,
        `Departure: ${enquiry.departure_date || "Not specified"}`,
        `Travellers / group size: ${enquiry.adults || "Not specified"}`,
        `Children: ${enquiry.children || "Not specified"}`,
        `Accommodation: ${enquiry.accommodation || "Not specified"}`,
        `Interests / retreat type: ${enquiry.interests || "Not specified"}`,
        `Budget: ${enquiry.budget || "Not specified"}`,
        enquiry.message ? `Additional notes:\n${enquiry.message}` : "",
        "",
        "Status: New enquiry — NOT a confirmed booking.",
        `Received: ${enquiry.created_at}`,
      ].filter(Boolean).join("\n").slice(0, 3900);
      tasks.push(fetch(`https://api.telegram.org/bot${telegramToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: telegramChatId, text: telegramText, disable_web_page_preview: true }),
      }).then(response => ({ channel: "telegram", ok: response.ok })));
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
