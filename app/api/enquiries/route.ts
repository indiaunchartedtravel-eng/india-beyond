import { NextResponse } from "next/server";

type Enquiry = {
  name?: string; email?: string; phone?: string; country?: string;
  destination?: string; date?: string; departure?: string; travellers?: string;
  children?: string; budget?: string; hotel?: string; interests?: string;
  message?: string; package?: string; centre?: string; website?: string;
};
const clean = (value: unknown, max = 1000) => typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Enquiry;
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
      travellers: clean(body.travellers, 30) || null,
      budget: clean(body.budget, 80) || null,
      interest: clean(body.interests, 500) || null,
      message: clean(body.message, 3000) || null,
      source: "website",
      status: "new"
    };
    if (!enquiry.contact_name || (!enquiry.email && !enquiry.phone)) {
      return NextResponse.json({ error: "Please provide your name and either an email address or phone number." }, { status: 400 });
    }
    if (enquiry.email && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(enquiry.email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
    const useServiceRole = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);
    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json({ error: "The enquiry database is not connected yet. Please contact hello@indiabeyond.in directly." }, { status: 503 });
    }
    const response = await fetch(`${supabaseUrl.replace(/\\/$/, "")}/rest/v1/ib_enquiries`, {
      method: "POST",
      headers: { apikey: supabaseKey, ...(useServiceRole ? { Authorization: `Bearer ${supabaseKey}` } : {}), "Content-Type": "application/json", Prefer: useServiceRole ? "return=representation" : "return=minimal" },
      body: JSON.stringify(enquiry)
    });
    if (!response.ok) {
      return NextResponse.json({ error: "We could not save your enquiry just now. Please email hello@indiabeyond.in." }, { status: 502 });
    }
    const saved = useServiceRole ? await response.json() : [];
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const rows = Object.entries(enquiry).filter(([, value]) => value).map(([key, value]) => `<tr><th align="left" style="padding:8px;border-bottom:1px solid #eee">${key.replaceAll("_", " ")}</th><td style="padding:8px;border-bottom:1px solid #eee">${String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")}</td></tr>`).join("");
      await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" }, body: JSON.stringify({ from: process.env.ENQUIRY_FROM_EMAIL || "India Beyond <onboarding@resend.dev>", to: [process.env.ENQUIRY_TO_EMAIL || "hello@indiabeyond.in"], reply_to: enquiry.email || undefined, subject: `New India Beyond enquiry: ${enquiry.destination || "India"}`, html: `<h2>New India Beyond enquiry</h2><table style="border-collapse:collapse;width:100%">${rows}</table>` }) });
    }
    return NextResponse.json({ ok: true, enquiryId: saved?.[0]?.id });
  } catch {
    return NextResponse.json({ error: "Unable to process this enquiry. Please check your details and try again." }, { status: 400 });
  }
}
