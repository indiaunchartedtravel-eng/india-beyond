# India Beyond AI — owner setup checklist

This implementation adds a private dashboard, owner login ID and password, a signed eight-hour owner session, protected overview and records APIs, operating-model documentation and the SQL schema. It does not connect live accounts or payment providers.

## Before enabling access
1. Use the existing India Beyond Supabase project. Its CRM schema and owner policies are already installed; do not create a duplicate project or rerun the initial schema against live data.
2. Set `ADMIN_LOGIN_ID` to the owner's email address or unique login ID.
3. Set `ADMIN_PASSWORD` to a strong unique password.
4. Set `ADMIN_SESSION_SECRET` to at least 32 random bytes.
5. Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` as server-only Vercel environment variables. Never prefix the service key with `NEXT_PUBLIC_`.
6. Add `SUPABASE_ANON_KEY` for the public enquiry API and set `NEXT_PUBLIC_SITE_URL` to the final canonical production URL when approved.
7. Redeploy the preview and open `/admin`. The dashboard should show live table counts and the Customers, Tours, Quotations, Bookings, Accounts, Tasks and Approval Centre modules should load records through the protected admin API.

## Current limitations
- The Vercel project has the Supabase URL and anon key configured. `ADMIN_LOGIN_ID`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` and `SUPABASE_SERVICE_ROLE_KEY` must be populated before the CRM can be activated.
- The owner dashboard supports creating, listing and deleting core CRM records. Update workflows, audit events and operational automations remain follow-on work.
- AI execution tools and the remaining department workflows are subsequent build phases.
- No email, WhatsApp, payment gateway, bank, OTA, supplier or external account has been connected.
- Public travel and wellness enquiry forms use the anonymous key and the database's strict public INSERT policy.
- Owner approval gates are defined in the workflow and schema. Sensitive actions must enforce their approval gates server-side before going live.

## Security
- Keep secrets in Vercel environment variables, not source control.
- Rotate the owner password and session secret if exposed.
- The Supabase service-role key bypasses RLS, so it must remain server-only.
- Back up the database and establish retention/access policies before importing customer data.
- Test login, logout, expiry, unauthorised API access and database connectivity before entering live information.
