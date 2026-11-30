# India Beyond Wellness enquiry setup

The Wellness forms submit an **enquiry only** to the server-side endpoint
`/api/enquiries`. A successful submission is not a reservation or booking
confirmation.

## 1. Supabase enquiry capture

1. Confirm the target Supabase project with the owner before making database changes.
2. Review and apply `supabase/ib-enquiries.sql` to that approved project.
3. Configure these server-side Vercel environment variables:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY` — use the project's public/publishable key (the `sb_publishable_...` key). This variable is used only by the public enquiry endpoint.
4. Do **not** put a service-role key in the Wellness website environment or browser code.

The API writes to `public.ib_enquiries`. The migration enables row-level
security and grants the public `anon` role INSERT only. It does not grant
public SELECT, UPDATE or DELETE. The CRM uses a separate server-only
service-role key behind its signed owner-session API.

The migration is safe to re-run: it uses `IF NOT EXISTS` for the table,
indexes and policy. If the CRM schema migration has already created
`ib_enquiries`, compare the table definition before applying this file;
both migrations are intended to describe the same columns and access rules.

## 2. Optional email notifications

Database capture works independently from email notifications. To send an
owner notification after a row has been saved, verify a sending domain with
Resend and configure all three variables:

- `RESEND_API_KEY`
- `ENQUIRY_FROM_EMAIL` — an address on the verified sending domain
- `ENQUIRY_TO_EMAIL` — the owner's confirmed receiving address

If these are absent, the API can still save the enquiry but does not send an
email. The UI must not be interpreted as proof that an email notification was
sent.

Telegram notifications are **not implemented by the current Wellness
enquiry route**. Setting Telegram variables alone will not enable alerts.

## 3. Verification checklist

After owner approval and configuration, use a test project or test records:

1. Submit one test enquiry and confirm a row appears in `public.ib_enquiries`.
2. Confirm an unauthenticated/public request cannot SELECT, UPDATE or DELETE rows.
3. Confirm invalid dates and requests larger than 16 KB are rejected.
4. If Resend is configured, confirm the notification reaches the approved inbox.
5. Confirm the CRM can read the row only through its owner-authenticated API.
6. Test all Wellness forms on mobile.

No live Supabase project or email provider is connected by this code change.
