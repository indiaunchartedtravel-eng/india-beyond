# India Uncharted – Travel & Wellness Portal

India Uncharted is a Next.js 15.5 application for India tour discovery, private itineraries, group departures, local experiences and wellness retreats. The site includes individual destination and tour pages, a Goa wellness programme area, a retreat discovery directory across India, a retreat-hosting enquiry page, a travel journal and an owner-only CRM/CMS workspace.

## Run locally

1. Install Node.js 20.9 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and add the required values.
4. Run `npm run dev` and open http://localhost:3000.
5. Run `npm run build` before deployment.

## Environment variables

- `SUPABASE_URL` and `SUPABASE_ANON_KEY`: public website enquiry submissions and published CMS page reads.
- `SUPABASE_SERVICE_ROLE_KEY`: required by the server-only owner CRM/CMS APIs. Store as a sensitive Vercel variable; never add it to client-side code or commit it.
- `ADMIN_LOGIN_ID`, `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET`: owner email/login, password and signed session cookie. The login ID and password must match the values configured for the owner workspace. Keep all three as sensitive server-side variables; the password must be at least 16 characters and the session secret at least 32 bytes.
- `ENQUIRY_TO_EMAIL`: inbox for new enquiry notifications.
- `RESEND_API_KEY` and `ENQUIRY_FROM_EMAIL`: optional Resend email delivery. The sender address must be verified with the email provider.
- `NEXT_PUBLIC_SITE_URL`: public canonical site URL, currently `https://indiauncharted.com`.

## Current booking model

The site is enquiry-first. A submitted website enquiry is stored in Supabase when the public database settings are configured. The enquiry is not a confirmed reservation. The team must confirm supplier availability, dates, room category, itinerary, total price, inclusions, payment terms and cancellation terms in writing.

Live inventory, instant booking, online payment collection, customer accounts and supplier logins are not enabled. Retreat and centre directory entries are discovery listings, not paid endorsements or clinical certifications.

## Owner CRM and CMS

The owner workspace is available at `/admin`. Its CRM modules cover enquiries, customers, tours, quotes, bookings, finance entries, tasks, approvals and activity history. The CMS stores page content and SEO fields; only pages marked as published are readable on the public website. The owner APIs require `SUPABASE_SERVICE_ROLE_KEY`, which must remain server-side.

## SEO and legacy URLs

The canonical host is `https://indiauncharted.com`. The sitemap includes destination pages, tour pages, wellness destinations, programmes, blog articles and published CMS pages. The robots file excludes the owner workspace and admin APIs. Known older package URLs are permanently redirected to their matching India Uncharted itinerary pages; keep the redirect map updated whenever a legacy URL is replaced.

## Important publishing checks

- Prices are planning examples or price-on-request until confirmed with suppliers for the traveller's dates and group size.
- Hotel availability, transport, guides, permits, safaris, desert activities, yoga schedules and retreat services must be confirmed before being described as bookable.
- Ayurveda and Panchakarma services must be assessed and provided by appropriately qualified practitioners. Do not promise cures, guaranteed detoxification or medical outcomes.
- Verify every retreat provider's current operations, exact location, services, qualifications, price and cancellation terms before confirming a booking.
- Review legal policies, tax treatment, supplier agreements and customer terms before accepting payments.
