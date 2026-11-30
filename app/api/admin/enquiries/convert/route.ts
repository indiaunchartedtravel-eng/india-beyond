import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, verifyAdminToken } from "@/lib/admin-auth";
import { JsonBodyError, readLimitedJson } from "@/lib/read-limited-json";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const cookieStore = await cookies();
  if (!verifyAdminToken(cookieStore.get(ADMIN_COOKIE)?.value)) {
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  }

  try {
    const body = await readLimitedJson(request, 8 * 1024);
    const enquiryId = typeof body.enquiryId === "string" ? body.enquiryId : "";
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(enquiryId)) {
      return NextResponse.json({ error: "A valid enquiry ID is required." }, { status: 400 });
    }

    const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) {
      return NextResponse.json({ error: "Database connection is not configured on the server." }, { status: 503 });
    }

    const result = await fetch(url + "/rest/v1/rpc/ib_convert_enquiry_to_customer", {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ p_enquiry_id: enquiryId }),
      cache: "no-store",
    });

    const responseText = await result.text();
    if (!result.ok) {
      const message = responseText.includes("two different customer records")
        ? "This enquiry matches two different customer records. Review the email and phone before converting."
        : responseText.includes("Enquiry not found")
          ? "Enquiry not found."
          : "Could not convert this enquiry. Check the record and database migration.";
      return NextResponse.json({ error: message }, { status: result.status >= 500 ? 409 : 400 });
    }

    const conversion = responseText ? JSON.parse(responseText) : null;
    return NextResponse.json({ ok: true, conversion });
  } catch (error) {
    if (error instanceof JsonBodyError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json({ error: "Unable to convert this enquiry right now." }, { status: 500 });
  }
}
