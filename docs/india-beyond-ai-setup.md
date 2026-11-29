# India Beyond AI — owner setup checklist

This first implementation adds a private dashboard, password login, signed eight-hour owner session, protected overview API, operating-model documentation and the SQL schema. It does not connect live accounts or payment providers.

## Before enabling access
1. Create a dedicated Supabase project for India Beyond.
2. Review and run `supabase/india-beyond-ai-schema.sql` in the new project's SQL editor.
3. Set `ADMIN_PASSWORD` to a strong unique password.
4. Set `ADMIN_SESSION_SECRET` to at least 32 random bytes.
5. Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` as server-only Vercel environment variables. Never prefix the service key with `NEXT_PUBLIC_`.
6. Confirm row-level security is enabled on every `ib_*` table (the supplied schema enables it and creates no public policies).
7. Configure an edge/WAF rate-limit rule for `POST /api/admin/login` before exposing the admin route publicly (for example, a small number of attempts per IP in a 15-minute window).
8. Redeploy and open `/admin`. The dashboard should show live table counts.

## Current limitations
- No database credentials have been added by this implementation.
- No customer records, bookings, quotations or accounting entries are created by the dashboard yet.
- Department pages describe their intended scope; operational CRUD screens and AI execution tools are subsequent build phases.
- No email, WhatsApp, payment gateway, bank, OTA, supplier or external account has been connected.
- The public travel enquiry form is separate and uses its existing environment configuration.
- Owner approval gates are defined in the workflow and schema; sensitive integrations must enforce those gates server-side before going live.

## Security
- Keep secrets in Vercel environment variables, not source control.
- Rotate the owner password and session secret if exposed.
- The Supabase service-role key bypasses RLS, so it must remain server-only. Never put it in client-side code or a `NEXT_PUBLIC_` variable.
- The login route compares passwords in constant time and rejects short secrets, but it does not provide persistent rate limiting; apply the edge/WAF rule above.
- Back up the database and establish retention/access policies before importing customer data.
- Test login, logout, expiry, unauthorised API access and database connectivity before entering live information.
