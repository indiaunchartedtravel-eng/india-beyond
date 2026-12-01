# India Beyond AI — owner setup checklist

This first implementation adds a private dashboard, password login, signed eight-hour owner session, protected overview API, operating-model documentation and the SQL schema. It does not connect live accounts or payment providers.

## Before enabling access
1. Use the existing India Beyond Supabase project. Its CRM schema and owner policies are already installed; do not create a duplicate project or rerun the initial schema against live data.
3. Set `ADMIN_PASSWORD` to a strong unique password.
4. Set `ADMIN_SESSION_SECRET` to at least 32 random bytes.
5. Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` as server-only Vercel environment variables. Never prefix the service key with `NEXT_PUBLIC_`.
6. Add `SUPABASE_ANON_KEY` for the public enquiry API and set `NEXT_PUBLIC_SITE_URL` to the final canonical production URL when approved.
7. Redeploy the preview and open `/admin`. The dashboard should show live table counts and the Customers, Tours, Quotations, Bookings, Accounts, Tasks and Approval Centre modules should load records through the protected admin API.

## Current limitations
- The Vercel project currently has only `SUPABASE_URL` and `SUPABASE_ANON_KEY`. `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` and `SUPABASE_SERVICE_ROLE_KEY` are still required before the CRM can be activated.
- The owner dashboard now supports creating, listing and deleting core CRM records. Update workflows, audit events and operational automations remain follow-on work.
- AI execution tools and the remaining department workflows are subsequent build phases.
- No email, WhatsApp, payment gateway, bank, OTA, supplier or external account has been connected.
- The public travel enquiry form is separate and uses its existing environment configuration.
- Owner approval gates are defined in the workflow and schema. The current records API is protected by the signed owner session; sensitive actions must enforce their approval gates server-side before going live.

## Security
- Keep secrets in Vercel environment variables, not source control.
- Rotate the owner password and session secret if exposed.
- The Supabase service-role key bypasses RLS, so it must remain server-only.
- Back up the database and establish retention/access policies before importing customer data.
- Test login, logout, expiry, unauthorised API access and database connectivity before entering live information.
