# Phase 7 — Performance & Technical Optimisation
## India Uncharted
**Branch:** `india-wide-tour-catalogue-20261211`  
**Status:** Initial performance improvements committed; production measurements and build validation pending  
**Scope:** Homepage image delivery, font loading, image decoding and motion accessibility

## Implemented

### 1. Homepage hero / LCP image
- Reduced the homepage hero background image request from 2200px at quality 90 to 1600px at quality 78.
- Added an explicit high-priority image preload from the server-rendered homepage.
- Verified that the preload URL exactly matches the CSS hero image URL to avoid duplicate downloads.

### 2. Font discovery and loading
- Removed the Google Fonts CSS `@import` from the start of the global stylesheet.
- Added preconnect hints for `fonts.googleapis.com` and `fonts.gstatic.com`.
- Moved font stylesheet discovery into the document head.
- Used `display=swap` so text can render with fallback fonts while web fonts load.
- Corrected the requested font families to DM Sans and Playfair Display, which are the families actually used by the site stylesheet.

### 3. Travel-card images
- Reduced the six homepage regional image cards from 700px / quality 80 to 600px / quality 76.
- Added asynchronous image decoding to those six lazy-loaded images.
- Reduced the homepage tour-card image width from 1000px to 900px.
- Reduced the shared travel photo helper default width from 1200px to 900px and quality from 85 to 80.

### 4. Motion accessibility
- Added a `prefers-reduced-motion` CSS rule to reduce animation and transition durations and disable smooth scrolling for users who request reduced motion.
- Added a global max-width safeguard for inline images.

## Files changed
- `app/globals.css`
- `app/layout.tsx`
- `app/page.tsx`
- `app/home-client.tsx`
- `lib/visual-assets.ts`

## Source-level verification
All changes were re-fetched from the development branch and checked:
- Font `@import` removed.
- Font preconnects and `display=swap` present.
- Homepage preload and CSS hero URL match exactly.
- Six regional images remain lazy-loaded and now use async decoding.
- Tour image helper uses reduced dimensions and quality.
- Reduced-motion preference rule is present.

No GitHub Actions workflow run was returned for the inspected commit. A successful build or Lighthouse result has therefore not been established.

## Important remaining technical work

### Next.js image optimisation migration
The current configuration sets `images.unoptimized: true`, and the homepage uses CSS background images and native `img` elements rather than a consistent `next/image` pipeline. This phase intentionally did not simply remove the unoptimized setting: doing so without migrating image usage and configuring remote image sources could create inconsistent output or runtime issues.

Recommended follow-up:
1. Migrate the highest-visibility content images to `next/image` with explicit dimensions or aspect ratios.
2. Configure approved remote image patterns or move critical assets to a managed image CDN.
3. Replace non-decorative CSS background images with semantic images where practical.
4. Keep decorative backgrounds as backgrounds and ensure they do not become unnecessary LCP candidates.
5. Verify generated responsive `srcset`, modern formats, caching and fallback behaviour.

### Required release QA
1. Run `npm run build` with the project's lockfile and configured environment variables.
2. Resolve build, TypeScript and lint failures.
3. Run Lighthouse on desktop and mobile for the homepage, Rajasthan destination page, a tour page and a wellness page.
4. Record LCP, INP, CLS, TTFB, total page weight and image transfer sizes.
5. Test on a real mid-range Android device and a throttled mobile connection.
6. Check layout stability while fonts and images load.
7. Test keyboard navigation, visible focus, reduced motion and screen-reader labels.
8. Inspect console errors, failed network requests, broken links and 404s.
9. Confirm the deployed pages remain visually consistent at common mobile and desktop widths.

## Release boundary
All changes are committed to the development branch. No production deployment has been performed. Performance improvements are code-level changes only; do not describe the site as passing Core Web Vitals until real-user or Lighthouse measurements confirm it.
