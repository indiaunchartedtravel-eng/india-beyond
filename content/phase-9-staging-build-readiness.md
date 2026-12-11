# Phase 9 — Staging Build & Launch Readiness
## India Uncharted
**Branch:** `india-wide-tour-catalogue-20261211`  
**Staging target inspected:** Vercel project `india-beyond-new`  
**Production:** Not deployed or modified

## Executive summary
The Vercel preview history exposed a real build failure. The failed deployment was built from commit `0e7c6fb5c52e4fe8d99a46a250c9068126a17939` and failed compilation in `app/group-departures/page.tsx`.

The source contained literal backslash-n characters (`\\n\\n`) between the `journeyPhotos` array and the page component declaration. These characters were not valid TypeScript/TSX syntax. They have been replaced with actual line breaks and committed.

A fresh preview build was requested through Vercel, but Vercel rejected the deployment because the team's Hobby plan had reached its daily deployment API limit (more than 100 deployments; retry-after 24 hours). Therefore the syntax fix is committed but not yet build-verified.

## Fix committed
- File: `app/group-departures/page.tsx`
- Commit: `40aba473f96d01f2730b69142b4d7d6240174284`
- Change: replace the malformed literal `\\n\\n` separator after `journeyPhotos` with normal source line breaks.
- The current GitHub file was fetched again after the commit and the corrected source was confirmed.

## Vercel findings

### Two Vercel projects are linked to this GitHub repository
1. `india-beyond-new` — project ID `prj_AufAMeqvzSCvxBFiw8LgxAYy9fI7`
2. `india-uncharted` — project ID `prj_AtTQWVuTQ7r4NrvpOXW4Ak8nNNgz`

Both point to `indiaunchartedtravel-eng/india-beyond` and the same development branch. This duplication should be resolved by confirming which project is the intended long-term deployment target before launch. No project was deleted, renamed or disconnected.

### Preview build history
- Latest `india-beyond-new` deployment at time of inspection: **ERROR**.
- Failing build command: `npm run build`.
- Build log identifies a syntax error in `app/group-departures/page.tsx`: “Expected unicode escape”.
- An older preview on `india-beyond-new` is **READY**, but it was built from commit `7b7b2438abf078ae4a2de9b77c57ff2abb7cd6e5`, before the later SEO/QA commits.
- An older preview on `india-uncharted` is also **READY**, but it is likewise behind the current branch head.
- Neither older preview is evidence that the current branch is deployable.

### Deployment quota
A new preview deployment was attempted using the intended `india-beyond-new` project and latest branch commit. Vercel returned HTTP 402 `payment_required`: the team's free daily deployment API allowance (`api-deployments-free-per-day`) had been exceeded (more than 100 deployments; retry after 86,400 seconds).

No project billing, plan, or security setting was changed. A fresh build must be retried after the limit resets or after the team resolves the platform limit.

### Preview access
The `india-beyond-new` project has SSO deployment protection enabled for non-custom domains. A preview may require an authorised team session to open. No protection setting was changed.

## Preview environment variable inventory
Variable names were inspected without decrypting or exposing values.

Present on the project:
- `SUPABASE_URL` — preview, production and development
- `SUPABASE_ANON_KEY` — preview, production and development
- `SUPABASE_SERVICE_ROLE_KEY` — preview
- `ADMIN_LOGIN_ID` — preview
- `ADMIN_PASSWORD` — preview (one entry is branch-scoped to another branch)
- `ADMIN_SESSION_SECRET` — preview
- `NEXT_PUBLIC_SITE_URL` — preview

Not present in the inspected project inventory:
- `RESEND_API_KEY`
- `ENQUIRY_FROM_EMAIL`
- `ENQUIRY_TO_EMAIL`
- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`

Email and Telegram notifications are optional in the application code. Without those variables, the app may still save enquiries to Supabase, but those notification channels will not send. Confirm the intended recipient and sender before configuring them.

## Package/build configuration notes
- Framework: Next.js.
- Package script: `npm run build` → `next build`.
- Next.js dependency: `15.5.29`.
- No npm, pnpm or yarn lockfile was found at the repository root during this inspection. Vercel's build log showed npm installing dependencies without a lockfile. Add and commit a package lockfile using the team's chosen package manager to make dependency resolution reproducible.
- The project currently reports Node.js `26.x`. Confirm this runtime is intentionally selected and compatible with the deployment dependencies before launch.

## Remaining Phase 9 checks
1. Retry the Vercel preview build after the daily deployment limit resets.
2. Confirm the new deployment commit is the current development branch head and its status is **READY**.
3. Open the protected preview with an authorised team session and test key routes: homepage, contact, destinations, tours, Goa wellness, taxi services, group departures, blog and policies.
4. Verify mobile navigation, responsive layouts, forms, image loading, 404 handling and internal links.
5. Run an authorised staging enquiry test. Confirm the Supabase row, CRM visibility and any configured notifications; remove test data if appropriate.
6. Decide whether `india-beyond-new` or `india-uncharted` is the canonical Vercel project. Keep the other project untouched until that decision is confirmed.
7. Add a package lockfile and review the configured Node.js version.
8. Run Lighthouse and inspect mobile Core Web Vitals on the current successful preview.

## Release status
**Not production-approved.** The known TSX syntax issue is fixed in Git, but a new build has not yet completed because Vercel's daily deployment API limit blocked the retry. No production deployment, domain assignment, DNS change, project deletion, or protection change was made.
