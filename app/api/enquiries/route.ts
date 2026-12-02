import { NextResponse } from "next/server";

type Enquiry = {
  name?: string; email?: string; phone?: string; country?: string;
  destination?: string; date?: string; departure?: string; travellers?: string;
  children?: string; budget?: string; hotel?: string; interests?: string;
  message?: string; package?: string; website?: string;
};

const clean = (value: unknown, max = 1000) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const parseDate = (value: string) => {
  if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(value)) return null;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value ? parsed : null;
};

export async function POST(request: Request) {
  try {
    if (!request.headers.get("content-type")?.includes("application/json")) {
      return NextResponse.json({ error: "Please submit the enquiry form again." }, { status: 415 });
    }
    const raw = await request.text();
    if (raw.length > 16_384) {
      return NextResponse.json({ error: "Your enquiry is too large. Please shorten the message and try again." }, { status: 413 });
    }
    const body = JSON.parse(raw) as Enquiry;

    // Honeypot: silently discard automated submissions.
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
    };

    if (!enquiry.name || !enquiry.email || !enquiry.phone || !enquiry.destination || !enquiry.arrival_date) {
      return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });
    }
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(enquiry.email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const arrival = parseDate(enquiry.arrival_date);
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);
    if (!arrival || arrival < today) {
      return NextResponse.json({ error: "Please choose a valid arrival date that is not in the past." }, { status: 400 });
    }
    if (enquiry.departure_date) {
      const departure = parseDate(enquiry.departure_date);
      if (!departure || departure < arrival) {
        return NextResponse.json({ error: "Departure date must be the same as or later than arrival date." }, { status: 400 });
      }
    }

    const resendKey = process.env.RESEND_API_KEY;
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const crmConfigured = Boolean(supabaseUrl && supabaseKey);
    if (!crmConfigured && !resendKey) {
      return NextResponse.json(
        { error: "The enquiry service is not connected yet. Please contact the travel team directly." },
        { status: 503 }
      );
    }

    const crmEnquiry = {
      contact_name: enquiry.name,
      email: enquiry.email,
      phone: enquiry.phone,
      country: enquiry.country || null,
      destination: enquiry.destination,
      centre_name: null,
      programme: enquiry.package || null,
      arrival_date: enquiry.arrival_date,
      departure_date: enquiry.departure_date,
      travellers: `${enquiry.adults} adults, ${enquiry.children} children`,
      budget: enquiry.budget || null,
      interest: enquiry.interests || null,
      message: [
        enquiry.message,
        enquiry.accommodation ? `Accommodation preference: ${enquiry.accommodation}` : "",
      ].filter(Boolean).join("\\n\\n") || null,
      source: "india-beyond-website",
      status: "new",
    };

    const escapeHtml = (value: string) =>
      value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

    const deliveries: Promise<{ channel: string; ok: boolean }>[] = [];
    if (crmConfigured) {
      deliveries.push(fetch(`${supabaseUrl!.replace(/\\/$/, "")}/rest/v1/ib_enquiries`, {
        method: "POST",
        headers: {
          apikey: supabaseKey!,
          Authorization: `Bearer ${supabaseKey!}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify(crmEnquiry),
      }).then(response => ({ channel: "crm", ok: response.ok })));
    }

    if (resendKey) {
      const rows = Object.entries(enquiry)
        .filter(([, value]) => value)
        .map(([key, value]) => `<tr><th align="left" style="padding:8px;border-bottom:1px solid #eee">${key.replaceAll("_", " ")}</th><td style="padding:8px;border-bottom:1px solid #eee">${escapeHtml(String(value))}</td></tr>`)
        .join("");
      deliveries.push(fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.ENQUIRY_FROM_EMAIL,
          to: [process.env.ENQUIRY_TO_EMAIL].filter(Boolean),
          reply_to: enquiry.email,
          subject: `New travel enquiry: ${enquiry.destination}`,
          html: `<h2>New India Beyond travel enquiry</h2><table style="border-collapse:collapse;width:100%">${rows}</table>`,
        }),
      }).then(response => ({ channel: "email", ok: response.ok })));
    }

    const results = await Promise.allSettled(deliveries);
    const outcomes = results.flatMap(result =>
      result.status === "fulfilled" ? [result.value] : []
    );
    const crmOk = outcomes.some(result => result.channel === "crm" && result.ok);
    const emailOk = outcomes.some(result => result.channel === "email" && result.ok);

    // If CRM credentials are present, do not report success unless the lead is saved there.
    if (crmConfigured ? !crmOk : !emailOk) {
      return NextResponse.json(
        { error: "We could not save your enquiry just now. Please try again shortly." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, savedToCrm: crmOk, emailNotified: emailOk });
  } catch {
    return NextResponse.json({ error: "Unable to process this enquiry. Please check your details and try again." }, { status: 400 });
  }
}
