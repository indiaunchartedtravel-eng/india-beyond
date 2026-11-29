# India Beyond: enquiries, privacy analytics and security setup

## Enquiry form
The website uses the server-side endpoint at `/api/enquiries`.

1. Create a Resend account and verify a sending domain you control.
2. Add `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL`, and `ENQUIRY_TO_EMAIL` in Vercel → Project → Settings → Environment Variables.
3. For database storage, create a Supabase project and run `supabase/travel-enquiries.sql`.
4. Add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to Vercel. Keep the service-role key private and server-side only.
5. Redeploy after setting environment variables.

The enquiry endpoint validates JSON content type, request size, same-origin browser requests, required fields, email format and travel-date format. It includes a honeypot field and escapes user content before placing it in email HTML.

## Anonymous visitor analytics
The website asks visitors to choose whether to allow optional analytics. Tracking starts only after they select **Allow analytics**. If they select **Only necessary**, no analytics event is sent.

With consent, the system records page path, referring website origin, a random session identifier, and approximate country/city where Vercel provides it. It does not intentionally collect visitor names, email addresses, phone numbers or IP addresses. Session identifiers are stored in session storage and are not designed to identify a person across visits.

To enable storage:
1. Open the Supabase SQL editor and run `supabase/website-analytics.sql`.
2. Configure `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (the same private server-side credentials used for enquiries).
3. Redeploy the website.

## Telegram alerts
Telegram alerts are optional and only report visits to high-intent tour and destination pages. They contain the page path, approximate location (if available), and referring website origin. They do not include visitor contact details or IP addresses.

1. Create a Telegram bot using the official BotFather account.
2. Create a private Telegram chat/group for administrator alerts and add the bot.
3. Obtain the bot token and chat ID through Telegram's official bot setup flow.
4. Add `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` as server-side Vercel environment variables. Never expose the bot token in browser code or commit it to GitHub.
5. Redeploy after adding the values.

No Telegram alert will be sent until these private environment variables are configured.

## Security headers
The Next.js configuration adds baseline browser security headers: content-type sniffing protection, clickjacking protection, a restrictive referrer policy, disabled unused browser permissions, HTTPS strict transport security, and cross-origin opener isolation.

These measures reduce common risks but do not make any website completely hack-proof. Keep dependencies updated, protect GitHub/Vercel/Supabase accounts with strong unique passwords and two-factor authentication, and never commit API keys.

## WhatsApp contact
Optionally set `NEXT_PUBLIC_WHATSAPP_NUMBER` to the international number using digits only (no plus sign or spaces).

## Testing checklist
- Submit a test enquiry and confirm configured delivery.
- Test the analytics banner with both choices; verify no event is sent for **Only necessary**.
- Verify consented page visits appear in Supabase.
- Verify a tour/destination visit sends a Telegram alert only after the Telegram environment variables are configured.
- Test on mobile and desktop.
