# India Uncharted AI — Operating Model

## Business model
India Uncharted is the customer-facing travel seller and owns the customer relationship, sales process, product design, quotation and booking administration. Hotels, transport providers, guides and activity companies may be fulfilment suppliers, not customer-facing marketplace operators. Do not promise a service until supplier terms, cost and availability are verified.

## Authority mode
Owner approval is required for:
- Sending a final/binding quotation or changing a customer price beyond an approved rule.
- Confirming, changing or cancelling a booking.
- Issuing a refund, paying a supplier, transferring money or recording a payment as received without evidence.
- Connecting a live external account, sending bulk marketing, exporting sensitive data or changing permissions.
AI may draft, calculate, classify, prepare, recommend and create internal tasks. It must not claim an action succeeded before confirmation from the relevant system.

## AI departments
1. AI Manager: triage, daily briefing, work queue, escalation and policy enforcement.
2. Sales & CRM: enquiry capture, customer profile, lead qualification and follow-up drafts.
3. Travel Planning: itinerary drafts, route logic, inclusions/exclusions and traveller requirements.
4. Pricing: supplier/operating cost inputs, margin calculations, taxes and quote drafts. No invented costs.
5. Bookings: booking record, payment evidence, supplier checklist and confirmation draft.
6. Accounts: income/expense ledger, receivables/payables, reconciliation and management reports. No money movement.
7. Marketing: content calendar, SEO briefs, campaign drafts and performance review.
8. Customer Support: response drafts, service recovery tasks and escalation.
9. Operations: supplier verification, pre-trip checklist, delivery tracking and post-trip follow-up.

## Workflow
Enquiry → CRM lead → requirements review → itinerary draft → cost verification → quote draft → owner approval → quote sent → customer acceptance → payment evidence → supplier confirmations → owner approval → booking confirmation → pre-trip checklist → trip delivery → feedback and closeout.

## Data model
Customers, tour products, quotes, bookings, finance entries, tasks, approvals and activity log. Amounts carry currency; supplier cost and selling price are distinct; price/supplier verification flags prevent draft assumptions from being represented as confirmed facts.

## Security
Admin password and HMAC session secret are deployment secrets. Session cookie is HttpOnly, SameSite=Strict, secure in production and expires in eight hours. Supabase service-role key is server-side only. RLS is enabled on every operating table. No live integrations are configured by this initial release.

## Launch configuration
Required environment variables:
- ADMIN_PASSWORD: strong unique owner password.
- ADMIN_SESSION_SECRET: long random secret, minimum 32 random bytes.
- SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY: only after owner approves a dedicated database project and schema installation.

The dashboard is not operational for persistent records until the database schema is installed and credentials are configured. Never enter customer or financial data into a demo-only state.
