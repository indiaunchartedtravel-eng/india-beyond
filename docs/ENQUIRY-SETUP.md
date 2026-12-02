# India Uncharted enquiry and CRM setup

The public website forms submit to `POST /api/enquiries`. The endpoint validates the request and saves a new row in `public.ib_enquiries`.

## 1. Required website database settings

In Vercel → Project → Settings → Environment Variables, configure:

- `SUPABASE_URL`: the Supabase project URL.
- `SUPABASE_ANON_KEY`: the project's publishable/anon key.

The public enquiry endpoint deliberately uses the anon key, not the service-role key. Supabase must have the `ib_enquiries` table, INSERT permission for the `anon` role, and an RLS insert policy that permits only valid website enquiries with `source = 'website'` and `status = 'new'`.

The current database has these permissions and policy configured. Do not disable RLS or expose a service-role key in browser code.

## 2. Owner CRM settings

The private owner workspace uses server-side admin routes. Configure these as server-only Vercel environment variables:

- `SUPABASE_SERVICE_ROLE_KEY`: the Supabase service-role key. Keep it secret; never use a `NEXT_PUBLIC_` prefix and never commit its value.
- `ADMIN_PASSWORD`: a strong owner password of at least 16 characters.
- `ADMIN_SESSION_SECRET`: a random secret of at least 32 bytes.

The service-role key is required for owner CRM functions such as viewing, editing and converting enquiries. It is not required by the public enquiry form itself.

## 3. Email notifications (optional)

Email notification is optional. A saved enquiry remains saved even if the notification email cannot be sent. To enable notifications, verify a sending domain with Resend and configure:

- `RESEND_API_KEY`
- `ENQUIRY_FROM_EMAIL`: a sender address on the verified domain.
- `ENQUIRY_TO_EMAIL`: the mailbox that should receive new enquiry alerts.

After changing environment variables, create a new deployment so the application receives the updated settings.

## 4. Domain and SEO configuration

Set `NEXT_PUBLIC_SITE_URL` to the canonical website origin when the domain is chosen. For preview testing, use the approved Vercel preview origin. Update it before production launch if the final domain is different.

## 5. End-to-end test before launch

1. Submit a test enquiry through each customer-facing form.
2. Confirm the form displays success only after the API confirms the database insert.
3. Confirm a new row appears in `public.ib_enquiries` with the expected name, contact details, dates, destination, programme and source.
4. Sign in to `/admin` and confirm the owner workspace can read the enquiry.
5. Test enquiry status updates and customer conversion.
6. If email is enabled, confirm the notification arrives. Email is an alert channel, not the primary lead record.

Do not use real customer personal data for test submissions without permission. Remove clearly identified test records before launch using the approved owner workflow.
