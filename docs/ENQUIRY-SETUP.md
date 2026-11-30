# India Uncharted enquiry form setup

The website now has a detailed enquiry form and a server-side endpoint at `/api/enquiries`.

## 1. Email notifications (recommended)
1. Create a Resend account and verify a sending domain you control.
2. Create an API key.
3. In Vercel → India Uncharted → Settings → Environment Variables, add:
   - `RESEND_API_KEY`
   - `ENQUIRY_FROM_EMAIL` using an address on the verified domain, for example `India Uncharted <indiaunchartedtravel@gmail.com>`
   - `ENQUIRY_TO_EMAIL` set to the address that should receive enquiries (currently intended: `indiaunchartedtravel@gmail.com`)
4. Redeploy the site after saving the variables.

## 2. Save enquiries in a database (optional but recommended)
1. Create a Supabase project.
2. Open the SQL editor and run `supabase/travel-enquiries.sql`.
3. Add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to Vercel environment variables.
4. Keep the service-role key private. Never add it to client-side code or commit the real value to GitHub.

The server API can send email, save to Supabase, or do both. It reports success if at least one configured delivery channel succeeds.

## 3. WhatsApp contact (optional)
Add `NEXT_PUBLIC_WHATSAPP_NUMBER` in Vercel using the full international number as digits only (country code + number, without plus sign or spaces). The WhatsApp link appears only when this value is configured.

## 4. Test
After deployment, submit a test enquiry using your own contact details. Confirm the email arrives and, if Supabase is connected, that a row appears in `public.travel_enquiries`. Test the form on mobile as well.

Until the Vercel environment variables are configured, the form will show a setup message and will not pretend that an enquiry has been delivered.
