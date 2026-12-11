# Phase 8 — Complete Website Quality Assurance
## India Uncharted
**Branch:** `india-wide-tour-catalogue-20261211`  
**Status:** Source-level QA completed; live-browser, build and production checks remain pending  
**Deployment:** Not performed

## Executive summary
A source review was completed across the homepage, shared navigation, contact/enquiry flow, public enquiry API, sitemap, robots rules, destination and tour directories, wellness pages, CMS fallback route, and key service/policy pages.

The review found inconsistent canonical hostnames: a number of pages declared `www.indiauncharted.com` while the site's root metadata, sitemap and other pages use `indiauncharted.com`. Those page-level URLs were standardised to the non-www canonical host.

## Fixes committed

### Canonical hostname consistency
Updated canonical and Open Graph URL values from `https://www.indiauncharted.com` to `https://indiauncharted.com` in these 18 routes:
- `/bike-tours`
- `/group-departures`
- `/why-india-uncharted`
- `/booking-policy`
- `/cancellation-policy`
- `/terms-and-conditions`
- `/one-way-taxi`
- `/corporate-travel`
- `/jaipur-to-jodhpur-taxi`
- `/jodhpur-to-jaisalmer-taxi`
- `/jaipur-to-udaipur-taxi`
- `/jaipur-to-pushkar-taxi`
- `/udaipur-to-jodhpur-taxi`
- `/outstation-taxi`
- `/tempo-traveller`
- `/transfers`
- `/sightseeing`
- `/yoga-teacher-training`

The root metadata, sitemap, and inspected destination/tour/contact pages already use the non-www host.

## Source-level QA findings

### Navigation and page structure
- Shared `SiteChrome` navigation uses Next.js links for the main destinations, tours, wellness, retreat hosting, experiences, taxi, journal and about pages.
- A custom 404 page exists and offers links back to the homepage, destinations and contact.
- The homepage has one H1, and its in-page anchors (`#home`, `#packages`, `#enquiry`) were checked against the homepage source.
- The homepage enquiry anchor exists.
- The `/wellness` legacy alias is redirected to `/goa-wellness-retreats` in Next.js configuration.

### Enquiry flow
- The contact form posts to `/api/enquiries`; that API route exists.
- The retreat-hosting form also posts to `/api/enquiries`.
- The API validates the contact name and requires at least one contact method, validates email syntax and date ranges, limits request size, sanitises fields, and uses the Supabase anon key rather than the privileged service-role key for public inserts.
- The API returns a clear unavailable response when Supabase public configuration is missing.
- Email and Telegram notifications are optional and do not determine whether a saved enquiry is reported as received.
- The forms explain that an enquiry is not a confirmed booking.

**Not performed:** no live form submission was made, because that could create a real customer enquiry. Supabase connectivity, table permissions/RLS, notification delivery and inbox receipt still need an authorised test submission.

### SEO and crawl controls
- `app/robots.ts` allows public crawling, disallows the admin area and admin API, and points to the sitemap.
- `app/sitemap.ts` includes core static pages, destination and tour data, Goa wellness programmes, blog articles and published CMS pages when Supabase is configured.
- The CMS catch-all route only serves a page when a matching published CMS record is available. Verify CMS-backed URLs against the live database before launch.
- The inspected route metadata includes canonical URLs and page-specific titles/descriptions.
- Canonical hostname inconsistencies found in the reviewed service and policy routes were corrected.

### Data and route dependencies
- Destination and tour detail routes are generated from shared travel data and return 404 for unknown slugs.
- Goa wellness programme routes are generated from the shared programme data.
- CMS routes depend on `SUPABASE_URL` and `SUPABASE_ANON_KEY`; without them, unpublished or missing CMS pages return 404.

## Remaining release blockers / manual checks

1. **Build:** run `npm install` using the committed lockfile (confirm the correct lockfile is present in the target branch), then `npm run build`. Resolve all TypeScript, Next.js and prerender errors.
2. **Environment:** confirm `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, admin credentials/session secret and any configured email/Telegram notification values in the correct Vercel environments. Never commit secrets.
3. **Database:** verify public insert RLS for `ib_enquiries`, published CMS read policies and server-only access to privileged APIs.
4. **Forms:** submit one authorised test enquiry in staging; verify the database record, CRM visibility and optional notifications, then remove test data as appropriate.
5. **Browser QA:** check the homepage, contact, tours, destinations, Goa wellness, taxi services, group departures, blog and policy pages on current Chrome/Android and desktop browsers.
6. **Mobile:** test common viewport widths, mobile navigation open/close, sticky header, horizontal overflow, form field usability and tap targets.
7. **Links and images:** crawl every sitemap URL and internal link; confirm there are no unexpected 404s, redirect loops, missing images or failed third-party assets.
8. **Performance:** run Lighthouse on mobile and desktop for representative pages; record LCP, INP, CLS, TTFB and transfer sizes. Do not claim Core Web Vitals pass without measurements.
9. **SEO:** validate rendered canonical tags, robots directives, sitemap XML, JSON-LD and social preview metadata on the deployed preview.
10. **Business/legal details:** verify public phone, email, office address, supplier claims, prices, booking policies and cancellation terms before launch.

## Verification limits
- Changes were reviewed from the GitHub development branch source.
- No successful CI workflow run was available for the reviewed changes.
- A local or remote production build was not executed.
- No browser automation, live HTTP crawl, Lighthouse run, Search Console validation or live enquiry test was performed.
- No production deployment or DNS change was made.

## Release recommendation
The canonical-host cleanup and source-level review are complete. Treat the site as **not yet production-approved** until the build, staging enquiry test, sitemap crawl and mobile/Lighthouse checks above have passed.
