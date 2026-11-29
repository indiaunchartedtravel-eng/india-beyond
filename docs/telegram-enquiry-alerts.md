# India Beyond enquiry alerts

The public website enquiry form is an enquiry only. It does not reserve inventory, take payment or confirm a booking.

## Telegram owner alerts

1. Create a Telegram bot using **@BotFather**.
2. Start a private chat with the bot (or add it to the private owner group and send a message).
3. Store the bot token securely. Do not commit it or paste it into website code.
4. In Vercel, open the India Beyond project settings and add these server-side environment variables:
   - `TELEGRAM_BOT_TOKEN`
   - `TELEGRAM_CHAT_ID`
5. Redeploy the preview and submit a test enquiry using your own contact details.
6. Confirm that Telegram receives the name, phone, email, destination, package, dates and trip requirements. The alert explicitly says it is **not a confirmed booking**.

The Telegram alert is not live until the environment variables are configured and a real test submission succeeds.

## Optional email and database delivery

- Email uses `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL` and `ENQUIRY_TO_EMAIL`.
- If using Supabase storage, set the server-only `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`, then run `supabase/travel-enquiries-schema.sql` in the approved project.
- Never expose the service-role key with a `NEXT_PUBLIC_` prefix.

No customer message, booking confirmation, payment or supplier commitment is triggered by this workflow.
