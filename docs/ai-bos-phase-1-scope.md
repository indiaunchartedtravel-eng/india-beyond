# AI-BOS Phase 1 — Portfolio control centre

## Owner-approved scope
- Build on the existing private India Beyond owner workspace.
- India Beyond is the first pilot business.
- Show the six owner-selected businesses in one portfolio overview.
- Keep the current CRM, booking, quotation, finance, task and approval modules scoped to the existing India Beyond pilot.

## Businesses in the rollout plan
1. India Beyond — active pilot.
2. Nalanda / Alpa Viram Retreat — planned.
3. India Uncharted — planned.
4. Lazy Camel Jaisalmer — planned.
5. Yogine India — planned.
6. Host a Retreat — planned.

## Important data boundary
The current CRM schema does not yet include a business/tenant identifier on each operating record. Therefore, the portfolio cards are rollout visibility only. They do not switch the active CRM dataset and must not be presented as six live connected workspaces. Before onboarding a second business, design and migrate a tenant/business ownership model, add server-side authorization and test cross-business isolation. Do not copy customer or financial data between businesses.

## Owner approval policy
The owner approval model remains mandatory for sending binding quotations, confirming/cancelling bookings, refunds, payments, external account connections, bulk marketing, permission changes and sensitive exports. AI may draft, calculate from verified inputs, recommend and create internal tasks. It may not claim an external action completed without confirmation from that system.

## Deployment policy
- Work only on the dedicated branch `india-bos-phase-1-command-centre`.
- Vercel preview deployments are permitted.
- Do not merge this branch or deploy to production without explicit owner approval.
- Preview readiness is not a substitute for functional, security or accessibility testing.
