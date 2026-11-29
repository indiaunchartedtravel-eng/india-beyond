import { NextResponse } from "next/server";

const json = (body: Record<string, unknown>, status = 200) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  try {
    if (!(request.headers.get("content-type") || "").includes("application/json")) {
      return json({ error: "Unsupported content type." }, 415);
    }
    if (Number(request.headers.get("content-length") || 0) > 2048) {
      return json({ error: "Request too large." }, 413);
    }
    if (request.headers.get("sec-fetch-site") === "cross-site") {
      return json({ error: "Cross-site request not allowed." }, 403);
    }
    const origin = request.headers.get("origin");
    if (origin && origin !== new URL(request.url).origin) return json({ error: "Origin not allowed." }, 403);

    const body = await request.json() as {
      consent?: boolean; path?: string; referrer?: string; session?: string;
    };
    if (body.consent !== true) return json({ error: "Analytics consent is required." }, 403);
    const path = typeof body.path === "string" ? body.path.slice(0, 180) : "";
    if (!path.startsWith("/") || path.startsWith("//") || path.includes("?") || path.includes("#")) {
      return json({ error: "Invalid page path." }, 400);
    }
    const session = typeof body.session === "string" && /^[a-f0-9-]{20,40}$/i.test(body.session)
      ? body.session : null;
    const referrer = typeof body.referrer === "string" ? body.referrer.slice(0, 200) : null;
    const country = request.headers.get("x-vercel-ip-country")?.slice(0, 2) || null;
    const city = request.headers.get("x-vercel-ip-city")?.slice(0, 80) || null;

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (supabaseUrl && supabaseKey) {
      const stored = await fetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/website_analytics`, {
        method: "POST",
        signal: AbortSignal.timeout(5000),
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal"
        },
        body: JSON.stringify({
          page_path: path,
          referrer_origin: referrer,
          session_id: session,
          country_code: country,
          city,
          visited_at: new Date().toISOString()
        })
      });
      if (!stored.ok) return json({ error: "Analytics storage is unavailable." }, 503);
    }

    // Telegram alerts are optional. They report only high-intent page visits,
    // never a visitor's name, email, phone number, IP address or full referrer.
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    if (botToken && chatId && /^\/(tours|destinations)\//.test(path)) {
      const text = [
        "India Beyond: high-intent page visit",
        `Page: ${path}`,
        `Location: ${[city, country].filter(Boolean).join(", ") || "Not available"}`,
        `Referrer: ${referrer || "Direct / unavailable"}`
      ].join("\n");
      await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        signal: AbortSignal.timeout(5000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true })
      }).catch(() => undefined);
    }

    return json({ ok: true });
  } catch {
    return json({ error: "Unable to record analytics." }, 400);
  }
}
