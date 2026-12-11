# Phase 6 — SEO & Structured Data
## India Uncharted
**Branch:** `india-wide-tour-catalogue-20261211`  
**Status:** Core implementation committed; production validation remains pending  
**Scope:** Homepage, shared metadata, destination pages, crawl directives and structured data

## Completed in this phase

### 1. Homepage metadata
- Updated homepage description to align with the approved Phase 5 positioning.
- Set an absolute page title to prevent the shared title template from appending a second brand suffix.
- Added a consistent social preview image to Open Graph and Twitter metadata.
- Kept the canonical homepage URL and index/follow directives.

### 2. Destination metadata
- Set absolute destination titles using the destination name and India Uncharted brand.
- Reworked destination descriptions to concise, visitor-focused search snippets.
- Added Twitter large-image metadata.
- Preserved destination-specific canonical URLs and Open Graph URLs.

### 3. Structured data
- Added a stable `@id` to the existing TravelAgency entity.
- Added a WebSite schema entity linked to the TravelAgency publisher.
- The destination page already emitted TouristDestination schema; its existing BreadcrumbList schema was defined but not included in the rendered page. It is now emitted as a second JSON-LD block.
- No review, rating, award, price or aggregate-rating schema has been invented.

### 4. Crawl and sitemap audit
- `app/robots.ts` already allows public pages, disallows admin paths and references the XML sitemap.
- `app/sitemap.ts` already includes destination, tour, blog, wellness, transport and published CMS page URLs.
- The sitemap is generated dynamically and can include CMS pages from Supabase when its public environment configuration is present.
- The sitemap URL list has not yet been checked against live HTTP responses. Route existence, redirects, canonical consistency and orphan-page checks remain a release validation task.

## Files changed
- `app/page.tsx`
- `app/destinations/[slug]/page.tsx`
- `app/layout.tsx`

## Verification performed
- Re-fetched all three changed files from the development branch.
- Confirmed the homepage absolute title, revised description and social image metadata are present.
- Confirmed destination absolute titles, Twitter metadata and rendered BreadcrumbList JSON-LD are present.
- Confirmed the shared TravelAgency ID and WebSite schema are present.
- No GitHub Actions workflow run was returned for the inspected commit. This is not evidence of a successful production build.

## Remaining release checks
1. Run the project's production build and resolve any TypeScript, lint or rendering errors.
2. Test `/`, `/destinations`, `/destinations/rajasthan`, `/destinations/jaipur`, `/destinations/jodhpur` and `/destinations/jaisalmer` for HTTP 200 responses.
3. Fetch `/robots.txt` and `/sitemap.xml` from the deployed domain and validate sitemap XML, canonical URLs and every listed route.
4. Check rendered HTML (not only client-side DOM) for exactly one meaningful H1 per page and crawlable internal links.
5. Validate JSON-LD with Schema.org Validator and Google's Rich Results Test where the schema type is eligible.
6. Inspect image dimensions, file formats, lazy loading and descriptive alt text on the key landing pages.
7. Connect/verify the correct Google Search Console property, submit the sitemap and monitor indexing and enhancement reports.

## Important data verification
The shared TravelAgency schema currently contains a phone number and Jodhpur street address already present in the codebase. Confirm that these are the correct public business contact details before production publication. Do not add opening hours, map coordinates, ratings, social profiles or additional business locations without verified source information.

## Release boundary
All edits in this phase are on the development branch. No live deployment, Search Console submission or production change has been performed.
