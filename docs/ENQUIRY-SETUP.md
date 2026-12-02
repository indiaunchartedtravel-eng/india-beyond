# India Beyond enquiry setup and launch checks

The wellness and retreat enquiry forms submit to `/api/enquiries`. The API validates and sanitises the request, checks the India-local arrival/departure dates, applies a honeypot, and stores legitimate website submissions in `public.ib_enquiries`.

## Required for website enquiry capture

Set these in Vercel → Project → Settings → Environment Variables for the Preview and Production environments:

- `SUPABASE_URL`: the Supabase project URL.
- `SUPABASE_ANON_KEY`: the Supabase publishable/anon key.

The public endpoint deliberately uses the anon key and the database's INSERT-only RLS policy. Do not replace it with the service-role key. Public visitors must not be able to read or update enquiries.

Run `supabase/ib-enquiries.sql` in the Supabase SQL editor if the schema or policies need to be installed. The current production database already has the `ib_enquiries` table and website insert policy; verify before re-running schema changes.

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
7. Confirm the owner CRM can read and manage enquiries only after authenticated owner access is verified.

## Important current limitation

The repository currently contains the enquiry API and database schema, but does not contain a completed owner-facing CRM dashboard/login. Database tables and RLS policies alone do not provide a usable CRM interface. Do not treat CRM operations as launch-verified until that interface and owner authentication have been implemented and tested.
