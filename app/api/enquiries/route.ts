import { NextResponse } from "next/server";

type Enquiry = {
  name?: string; email?: string; phone?: string; country?: string;
  destination?: string; date?: string; departure?: string; travellers?: string;
  children?: string; budget?: string; hotel?: string; interests?: string;
  message?: string; package?: string; website?: string;
};

const clean = (value: unknown, max = 1000) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const response = (body: Record<string, unknown>, status = 200) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return response({ error: "Content-Type must be application/json." }, 415);
    }

    const contentLength = Number(request.headers.get("content-length") || 0);
    if (contentLength > 16_384) return response({ error: "Request is too large." }, 413);

    // Reject cross-origin browser submissions. Same-origin requests and
    // non-browser integrations without an Origin header remain supported.
    const origin = request.headers.get("origin");
    if (origin && origin !== new URL(request.url).origin) {
      return response({ error: "Request origin not allowed." }, 403);
    }
    if (request.headers.get("sec-fetch-site") === "cross-site") {
      return response({ error: "Cross-site request not allowed." }, 403);
    }

    const raw = await request.text();
    if (raw.length > 16_384) return response({ error: "Request is too large." }, 413);
    const body = JSON.parse(raw) as Enquiry;

    // Honeypot field: silently accept bot submissions without processing them.
    if (clean(body.website)) return response({ ok: true });

    const enquiry = {
      name: clean(body.name, 120),
      email: clean(body.email, 180).toLowerCase(),
      phone: clean(body.phone, 40),
      country: clean(body.country, 100),
      destination: clean(body.destination, 180),
      package: clean(body.package, 180),
      arrival_date: clean(body.date, 10),
      departure_date: clean(body.departure, 10) || null,
      adults: clean(body.travellers, 20),
      children: clean(body.children, 20),
      budget: clean(body.budget, 80),
      accommodation: clean(body.hotel, 80),
      interests: clean(body.interests, 500),
      message: clean(body.message, 3000),
      created_at: new Date().toISOString(),
    };

    if (!enquiry.name || !enquiry.email || !enquiry.phone || !enquiry.destination || !enquiry.arrival_date) {
      return response({ error: "Please complete all required fields." }, 400);
    }
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(enquiry.email)) {
      return response({ error: "Please enter a valid email address." }, 400);
    }
    if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(enquiry.arrival_date) ||
        (enquiry.departure_date && !/^\\d{4}-\\d{2}-\\d{2}$/.test(enquiry.departure_date))) {
      return response({ error: "Please enter valid travel dates." }, 400);
    }

    const resendKey = process.env.RESEND_API_KEY;
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!resendKey && !(supabaseUrl && supabaseKey)) {
      return response(
        { error: "The enquiry service is not connected yet. Please contact hello@indiabeyond.in directly." },
        503
      );
    }

    const tasks: Promise<{ ok: boolean }>[] = [];

    if (resendKey) {
      const escapeHtml = (value: string) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
      const lines = Object.entries(enquiry)
        .filter(([, value]) => value)
        .map(([key, value]) => `<tr><th align="left" style="padding:8px;border-bottom:1px solid #eee">${escapeHtml(key.replaceAll("_", " "))}</th><td style="padding:8px;border-bottom:1px solid #eee">${escapeHtml(String(value))}</td></tr>`)
        .join("");
      tasks.push(fetch("https://api.resend.com/emails", {
        method: "POST",
        signal: AbortSignal.timeout(10_000),
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.ENQUIRY_FROM_EMAIL || "India Beyond <onboarding@resend.dev>",
          to: [process.env.ENQUIRY_TO_EMAIL || "hello@indiabeyond.in"],
          reply_to: enquiry.email,
          subject: `New travel enquiry: ${enquiry.destination.replace(/[\\r\\n]/g, " ")}`,
          html: `<h2>New India Beyond travel enquiry</h2><table style="border-collapse:collapse;width:100%">${lines}</table>`,
        }),
      }).then(response => ({ ok: response.ok })));
    }

    if (supabaseUrl && supabaseKey) {
      tasks.push(fetch(`${supabaseUrl.replace(/\\/$/, "")}/rest/v1/travel_enquiries`, {
        method: "POST",
        signal: AbortSignal.timeout(10_000),
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify(enquiry),
      }).then(response => ({ ok: response.ok })));
    }

    const results = await Promise.allSettled(tasks);
    const saved = results.some(result => result.status === "fulfilled" && result.value.ok);
    if (!saved) {
      return response({ error: "We could not deliver your enquiry just now. Please email hello@indiabeyond.in." }, 502);
    }

    return response({ ok: true });
  } catch {
    return response({ error: "Unable to process this enquiry. Please check your details and try again." }, 400);
  }
}
