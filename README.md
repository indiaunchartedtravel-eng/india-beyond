# India Beyond – Travel & Wellness Marketplace

India Beyond is a Next.js 14 travel marketplace prototype for curated India journeys, private trips, local experiences, group-departure concepts and wellness travel.

## Current website routes

- `/` – homepage catalogue and travel enquiry form
- `/destinations` and `/destinations/[slug]` – destination index and destination guides
- `/tours/[slug]` – individual suggested itineraries
- `/experiences` – experience-led travel collections
- `/group-departures` – planned 2027 group-tour concepts (not confirmed departures)
- `/blog` and `/blog/[slug]` – travel guides
- `/privacy` and `/booking-terms` – draft traveller information pages

Destination and tour routes are generated from `lib/travel-data.ts`. Unknown slugs return a 404. Route copy is planning guidance; operators, schedules, permits, safety arrangements, inclusions and availability must be checked for each enquiry.

## Run locally

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Run `npm run dev` and open http://localhost:3000.
4. Run `npm run build` before proposing a release.

## Enquiry API configuration

The homepage form posts JSON to `/api/enquiries`. The route validates required fields and dates, rejects past arrival dates using India-local time, checks departure-date ordering, uses a honeypot, and limits request bodies to 16 KB.

The API can deliver through one or both of these server-side providers:

- **Resend:** `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL` and `ENQUIRY_TO_EMAIL`. Email delivery stays disabled unless all three are set; the API does not guess a sender or recipient.
- **Supabase:** `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`, with a `travel_enquiries` table matching the payload fields.

At least one complete delivery channel must be configured. Resend is used only when the API key, sender and recipient are all explicitly set; Supabase is used only when both its URL and service-role key are set. If neither complete channel is configured, the route returns HTTP 503 without routing personal data to a placeholder mailbox. If all configured delivery attempts fail, it returns HTTP 502. A successful response means at least one configured provider accepted the enquiry; it is not a booking confirmation.

Keep service-role keys and API tokens in server-side deployment environment variables only. Do not commit secrets. Use a dedicated test project and test mailbox before enabling live enquiry delivery. This branch does not send Telegram notifications.

## Catalogue editor and owner workspace

The homepage includes a **local catalogue editor preview**. Changes are held in browser state and are not persisted to a database; exporting JSON is the only way to retain those edits from that preview.

The separate owner operating-system foundation is proposed in [PR #10](https://github.com/indiaunchartedtravel-eng/india-beyond/pull/10) and is not part of this website branch. Do not treat the homepage editor as an authenticated admin system.

## Pricing, availability and booking safety

- Package cards and tour detail pages should display **Price on request** until an operator has verified the supplier price and inclusions.
- The numeric values in the homepage's source catalogue are planning/editorial data only; they are not approved customer-facing prices.
- Group departures are interest-only concepts until dates, minimum group size, operators, hotels and rates are confirmed in writing.
- An enquiry is not a reservation. No live inventory, instant booking, payment gateway, customer account or automated booking confirmation is connected in this branch.
- Do not promise permits, safari slots, retreat timetables, surf conditions, medical outcomes or specific suppliers without confirmation from the responsible provider.
- Ayurveda/Panchakarma information is descriptive only. Qualified practitioners and the actual retreat provider must confirm suitability, contraindications, therapies and treatment plans. Do not make medical cure claims.

## Before launch

- Verify that `hello@indiabeyond.in` is a monitored mailbox before publishing it.
- Review the privacy notice, booking terms, taxes, supplier agreements and cancellation wording with the owner and appropriate legal/accounting advisers.
- Configure and test enquiry providers in a non-production environment first.
- Add persistent abuse/rate limiting and operational monitoring before accepting public enquiry volume.
- Review all destination and itinerary copy with local operators before presenting any route as confirmed.
