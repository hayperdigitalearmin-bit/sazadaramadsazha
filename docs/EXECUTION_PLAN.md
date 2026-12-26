# Daramadsazha — Execution Plan
Updated: 2026-12-27

## Verified implementation status
- GitHub repository: `hayperdigitalearmin-bit/sazadaramadsazha`, default branch `main`; GitHub connector has admin/push access. Source updates are committed, but Vercel's Git app cannot access the repository yet.
- Vercel project `daramadsazha` exists. Its existing project record has no linked Git repository (`repo: null`).
- Vercel's Git integration rejected linking this repository with `repo_no_access`; do not retry until the repository is granted to the Vercel GitHub App/installation.
- Two preview deployments have passed the Vercel build: latest `dpl_DvnduUq88ZhvVavHSYCmVYqmZ22B` (READY), containing the expanded 11-category homepage, customer order flow and admin route. Preview URL: `https://daramadsazha-4ddotz3tq-esi3729-1365.vercel.app`.
- Supabase project `daramadsazha` is active in `eu-central-1`: `tnpxthlwdqlnpaxufbrd`.
- Vercel environment variables `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` were added for production, preview and development. No service-role key is present in client configuration.
- Database contains 11 service categories, 11 active services and 11 quote-based starter products, plus order_items.
- RLS is enabled on all 12 public application tables. Security advisor currently returns no security findings.
- Permission checks confirm customers cannot update profile roles, set order status on insert, or set line-item prices.

## Product scope
Bilingual Persian/English marketplace with a space/galaxy visual identity. Services: websites, apps, Telegram bots and mini apps, games, music, music videos, video production, design, marketing, consulting and payment integration consulting.

## Implemented
1. Supabase schema for profiles, categories, services, products, orders, order items, quotes, order events, payment attempts, collaborator applications, coupons and campaign attribution.
2. RLS policies and restricted column privileges; admin authorization helper moved into a non-exposed `private` schema.
3. Initial service catalog and quote-based products.
4. Customer sign-up/sign-in and order request page at `/order`.
5. Admin sign-in and protected order overview at `/admin`.
6. Supabase browser client and Vercel public environment variables.
7. GitHub execution plan and project source updates.

## Remaining delivery sequence
1. Verify preview deployment build and inspect rendered pages.
2. Connect Vercel's GitHub App to this repository so future pushes deploy automatically. Current blocker: Vercel Git integration lacks repo access.
3. Have the owner create their first account through `/order`; then assign the admin role through a trusted database operation. Do not ask for or store the user's password.
4. Configure Supabase Auth site URL and allowed redirect URLs after the final domain is selected.
5. Add admin workflows for quotes, status changes, collaborator review, product management and delivery files.
6. Verify Bamin payment-link/API/webhook capabilities before enabling checkout. A redirect or screenshot is not proof of payment; use provider verification or documented manual reconciliation.
7. Add Telegram notifications, email updates, marketing analytics and automation after relevant account connections.

## Payment and domain constraints
- Free-first until revenue; do not introduce recurring paid services without explicit approval.
- Do not buy a domain or change DNS without explicit approval.
- Intended receiving address: `https://www.daramadsaza.ing.ng`. Official ing.ng docs describe `*.ing.ng` identities/wallets and signed webhooks; `payment.received` is available for the Pro pay-link wallet. This is not verified as a general card/bank gateway or order-specific checkout. The address is a subdomain, not an independent root domain. See https://www.ing.ng/agents.
- No payment is marked successful without provider-side verification or manual reconciliation.
- Never store card details or payment credentials in the app.

## Security requirements
- Never expose Supabase secret/service-role keys in browser code or Git.
- Do not allow users to change their own role or set paid order statuses/prices.
- Admin privileges are assigned only through trusted server/database operations.
- Keep production deployment protection unchanged until its effect is reviewed.

## Definition of done
- Build passes and preview pages are manually verified.
- GitHub push-to-deploy is connected.
- Auth, RLS and role boundaries are tested.
- Order creation, quote approval, verified payment and delivery work end-to-end in a non-production test.
- Customer-facing domain and payment routing are activated only after provider verification and required domain approvals.
