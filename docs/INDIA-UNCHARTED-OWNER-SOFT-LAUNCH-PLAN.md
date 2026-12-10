# India Uncharted — Owner-Only Soft Launch Plan

Last updated: 10 December 2026

## Confirmed product decisions

- Public website for travellers; private CRM and operating dashboard for the owner only in the first release.
- No staff accounts, travel-agent portal, or customer self-service account system in this release.
- Enquiry-first sales: receive an enquiry, review requirements, prepare an itinerary and quotation, obtain owner approval, then confirm the booking manually.
- Premium positioning; prices and margins must be validated against actual supplier costs before publication.
- English-first website, with future language expansion kept in mind.
- INR is the base currency. Any USD, GBP, or EUR amounts are indicative conversions only.
- Soft launch first. Keep production unchanged until the owner explicitly approves the production launch.

## Release scope

### Public website
- Homepage, destination directory and detail pages, tour catalogue and itinerary pages.
- Experiences, complete wellness packages, private transport and transfer information.
- About, contact, FAQs, booking and cancellation policies.
- Clear enquiry calls to action and consistent brand/navigation.
- Technical SEO: metadata, canonical URLs, sitemap, robots rules, structured data, mobile usability and internal links.

### Owner workspace
- Owner-only login and secure session handling.
- Enquiry inbox and follow-up status.
- Customer records and enquiry-to-customer conversion.
- Tour catalogue with internal cost and public selling-price fields.
- Quotations with line items, validity, terms and approval status.
- Booking records with travel dates, traveller count and payment status.
- Finance entries, tasks and owner approvals.
- Owner overview counts and basic operational reporting.

### Manual operating controls for soft launch
- No automatic booking confirmation.
- No automatic payment collection or refunds.
- No automatic supplier commitments.
- No customer quotation sent without owner review.
- Preserve booking and financial audit history; restrict destructive deletion.

## Work sequence

1. Baseline audit: verify current preview, repository branch, open pull requests, routes, owner dashboard, enquiry API and deployment configuration.
2. Resolve the release branch and consolidate only the changes required for India Uncharted.
3. Complete and verify public enquiry capture and owner visibility.
4. Complete owner-only CRM record workflows and relationships.
5. Complete quotation and booking workflow with approval gates.
6. Validate public pages, page metadata, internal links, mobile layout and enquiry calls to action.
7. Configure a separate staging database and preview-only credentials.
8. Run soft-launch tests using test enquiries and test records.
9. Review issues and obtain explicit owner approval before any production deployment.

## Current known risks / dependencies

- A separate staging Supabase project has not yet been approved. Do not run test writes against the existing production-like database.
- The development preview has previously been deployed as READY, but READY does not prove that enquiry persistence or CRM actions work end-to-end.
- The owner dashboard includes department screens that are still informational placeholders; the owner-only release should prioritise the actual CRM modules rather than staff/department workflows.
- Preview environment variables and secure admin credentials need to be configured without exposing secrets in source control or chat.
- Email notifications depend on a verified sender and configured provider credentials; saved enquiry success must remain independent of optional email delivery.
- There are multiple open pull requests and parallel branches. Review and select changes deliberately; do not merge unrelated marketplace or multi-user functionality into this owner-only release.

## Acceptance checks before soft launch

- All intended public routes load on desktop and mobile.
- No accidental 404s, broken internal links, or incorrect canonical URLs.
- Enquiry form validates name plus email or phone, dates and message limits.
- A test enquiry is saved once and appears in the owner inbox.
- Optional notification failure does not lose a saved enquiry.
- Owner login, logout, session expiry and unauthorised API rejection work.
- Owner can create, view and update customers, tours, quotations, bookings, tasks and finance records.
- Relationships between enquiry, customer, quote and booking are consistent.
- Sensitive actions remain approval-controlled and destructive actions preserve audit history.
- Preview uses a separate staging database; no production customer data is used for testing.
- Owner reviews the soft-launch checklist before any public production release.

## Today's work focus

- Establish this release scope and protect the live website.
- Audit current GitHub branches, open pull requests and Vercel preview.
- Identify the first concrete end-to-end blocker in the enquiry-to-owner-CRM workflow.
- Keep staging database creation and production launch as explicit owner-approval gates.
