# India Beyond enquiry setup and launch checks

The wellness and retreat enquiry forms submit to `/api/enquiries`. The API validates and sanitises the request, checks India-local arrival/departure dates, applies a honeypot, and stores legitimate website submissions in `public.ib_enquiries`.

## Required for website enquiry capture

Set these in Vercel → Project → Settings → Environment Variables for Preview and Production:

- `SUPABASE_URL`: the Supabase project URL.
- `SUPABASE_ANON_KEY`: the Supabase publishable/anon key.

The public endpoint deliberately uses the anon key and the database's INSERT-only RLS policy. Do not replace it with the service-role key. Public visitors must not be able to read or update enquiry records.

Run `supabase/ib-enquiries.sql` in the Supabase SQL editor if the schema or policies need to be installed. Verify the existing schema and policies before re-running changes.

## Owner CRM integration dependency

The owner dashboard, login and records API are developed separately in PR #10 (`india-beyond-ai-operating-system`). They are not included in this wellness portal branch yet. PR #53 adds additional session/API hardening on top of PR #10. These branches must be integrated and preview-tested together before the CRM can be treated as part of the launch.

When integrating the CRM, configure these server-side Vercel variables:

- `ADMIN_PASSWORD`: a strong owner-only password.
- `ADMIN_SESSION_SECRET`: at least 32 bytes of cryptographically random secret.
- `SUPABASE_SERVICE_ROLE_KEY`: server-only; never expose it to browser code or a `NEXT_PUBLIC_` variable.

The service-role key bypasses RLS. Every CRM records API route must verify the signed owner session before using it. Test login, logout, unauthorised API access and owner-only record operations before entering live customer data.

## Optional email notifications

Email alerts are optional and can be configured later:

1. Verify a sending domain with Resend.
2. Add `RESEND_API_KEY`.
3. Add `ENQUIRY_FROM_EMAIL` using an address on the verified domain.
4. Add `ENQUIRY_TO_EMAIL` with the address that should receive new leads.
5. Redeploy after configuring these variables.

A successful database save remains a successful enquiry even if email notifications are not configured or temporarily fail. The API response includes `emailNotificationSent` so the client can distinguish storage from notification delivery.

## Canonical domain

Set `NEXT_PUBLIC_SITE_URL` to the final approved production origin in Vercel before launch. The sitemap, robots sitemap reference and canonical metadata use this value. Do not index a temporary preview URL as the production site.

## Dummy enquiry test checklist

After a fresh Preview deployment:

1. Submit a clearly labelled dummy enquiry through each public form.
2. Confirm one corresponding row appears in `public.ib_enquiries` with `source=website` and `status=new`.
3. Test email-only and phone-only contact details.
4. Confirm invalid email, past dates and departure-before-arrival are rejected.
5. Confirm the honeypot returns a neutral success without creating a database row.
6. Confirm anonymous users cannot select or update enquiry rows.
7. Confirm the integrated owner CRM can read and manage enquiries only after authenticated owner access is verified.

## Current launch limitation

The enquiry API and database insert path are present on the wellness portal branch. The owner CRM foundation is in a separate open PR (#10), with security hardening in PR #53. A live integrated preview and end-to-end verification are still required. Do not claim the CRM is launch-ready until these branches are integrated and tested.
