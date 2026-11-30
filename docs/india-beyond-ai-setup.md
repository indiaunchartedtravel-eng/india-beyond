# India Beyond AI — owner setup checklist

This branch provides the private owner dashboard, signed eight-hour session, protected CRM records API, dashboard counts and the initial Supabase schema. It does not connect live accounts or payment providers.

## Before enabling access

1. Confirm with the owner which Supabase project is approved for India Beyond. Do not create or modify a project without that approval.
2. Review and apply `supabase/india-beyond-ai-schema.sql` to the approved project. The script creates `ib_enquiries` plus the eight CRM tables, enables RLS, and grants the public website INSERT-only access to `ib_enquiries`. It does not grant public read, update or delete access.
3. Set `ADMIN_PASSWORD` to a strong unique password.
4. Set `ADMIN_SESSION_SECRET` to at least 32 random bytes.
5. Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` as server-only Vercel environment variables for the CRM branch. Never prefix the service key with `NEXT_PUBLIC_`.
6. Keep the wellness website's `SUPABASE_ANON_KEY` as a publishable key for the public form's INSERT-only policy. Do not use it for CRM reads or management.
7. After owner approval, test login, logout, expiry, unauthorised API access, enquiry insertion and dashboard counts before importing customer or financial data.

## Website Enquiries data flow

- The public wellness form posts to `/api/enquiries` and targets `public.ib_enquiries`.
- The public `anon` role is granted INSERT only and has one RLS policy that checks for a name plus email or phone.
- The public role has no SELECT, UPDATE or DELETE policy. It cannot read submissions.
- The private CRM module reads and manages enquiries through `/api/admin/records`, which verifies the signed owner session and uses the server-only service-role key.
- The owner overview count includes `ib_enquiries`. A missing table or missing server credentials must show as disconnected rather than a successful zero count.
- A submitted form is an enquiry only. It does not reserve or confirm a booking.

## Current limitations

- This PR changes repository code only. No Supabase project was connected or modified, and no live credentials were added.
- The CRM branch still needs `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` configured in its Vercel environment.
- The public enquiry route needs an owner-approved Supabase project with the schema applied. Email and Telegram notifications are separate optional integrations and are not enabled by this schema.
- The owner workspace supports basic record listing, creation, editing and deletion. AI department execution and operational automations remain follow-on work.
- Approval records exist, but server-side enforcement of approval gates for booking confirmation, quotation sending and financial actions still needs to be completed before those workflows are enabled.
- No email, WhatsApp, payment gateway, bank, OTA, supplier or external account is connected.

## Security

- Keep secrets in Vercel environment variables, not source control.
- Rotate the owner password and session secret if exposed.
- The Supabase service-role key bypasses RLS, so it must remain server-only and be used only after the signed owner-session check.
- Do not add public SELECT, UPDATE or DELETE policies to CRM tables.
- Back up the database and establish retention/access policies before importing customer data.
- Test login, logout, expiry, unauthorised API access, public INSERT-only behaviour and owner-only CRM access before entering live information.
