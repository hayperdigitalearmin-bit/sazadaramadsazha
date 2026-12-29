# Deployment and QA Addendum — 2026-12-29

## Scope and safety

This note records read-only checks and one preview-only deployment performed on 2026-12-29. No production deployment, merge, DNS edit, SSO change, payment activation, customer submission, email outreach, or paid purchase was made.

## Vercel deployment comparison

- Vercel project: `daramadsazha` (Next.js, Hobby team).
- Existing latest deployment before this check: `dpl_51uuYV7R3L3HaDQ4sfTJpJsSDJ9k`, built from commit `b21565ed8f30cf5061711772d7e2f2d4ebd398ec` on `main`.
- Current GitHub `main` at inspection: `ff6263bcf4263779332e8e4365816db44b03f528`.
- A preview-only deployment was created from that exact current `main` commit: `dpl_4W4soSihf6vc2dyZyZaBEDg4jW97`.
- Vercel build completed successfully. Build output lists the routes `/`, `/admin`, `/order`, and `/pay`.
- This preview has Vercel Deployment Protection enabled. A read-only browser attempt was blocked by the Vercel SSO wall, so route-level visual QA on this preview remains blocked.
- Vercel Git deployment context currently returns no linked Git projects. The deployment includes GitHub commit metadata, but persistent Git-to-Vercel auto-deploy linkage is not verified.

## Public storefront observations

- `https://daramadsazha.vercel.app` was publicly accessible in a read-only browser check and displayed the Persian digital-services landing page.
- The page explicitly says the infrastructure is still being prepared and that real orders/payments are not currently accepted.
- On the older existing deployment, direct read-only checks of `/order`, `/pay`, and `/admin` each returned the standard Next.js 404 page. This is consistent with that deployment being behind the current GitHub `main` source.
- The homepage's order and admin links therefore must not be represented as operational on the older deployed build.
- Do not disable preview Deployment Protection just to make a preview public. Use an authenticated QA session or a deliberately configured, narrowly scoped bypass after review.

## Custom domain

- Vercel has `daramadsaza.ing.ng` attached but reports `verified=false`.
- The Vercel challenge currently requests a TXT record at `_vercel.ing.ng`. The challenge value is available in Vercel's domain settings and should be copied exactly only if the DNS operator confirms it can be published.
- `www.daramadsaza.ing.ng` currently redirects to `daramadsaza.ing.ng`; it is not a separately verified Vercel domain.
- The requested non-subdomain custom apex domain is not configured.
- Do not change DNS, nameservers, buy a custom-DNS unlock, or purchase a domain without explicit cost and ownership confirmation.

## Supabase state (aggregate only)

- Supabase project status: `ACTIVE_HEALTHY`, region `eu-central-1`, Postgres 17.
- Eleven active services and eleven active products are present.
- Current aggregate counts: zero Auth users, zero profiles, zero orders, zero invoices, and zero collaborator applications.
- All inspected public tables have RLS enabled.
- Supabase Security Advisor returned no lints at the time of inspection.
- Performance Advisor reported one unindexed foreign key on `payment_invoices.created_by`, 19 unused-index observations, and 14 multiple-permissive-policy performance warnings. With no users or order traffic yet, unused-index observations are not grounds for deletion. Review the policy warnings before any future schema optimization; do not weaken RLS.

## Payment safety

- `wallet/payment-config.json` still points to `https://daramadsaza.ing.ng`, marks destination verification as `not_verified`, and keeps `enabled_for_live_redirect=false`.
- The helper code rejects unconfirmed invoices and non-positive or unsafe amounts, sends only an order ID, and refuses live redirects while disabled.
- The receiving domain's public page is a generic payment-links directory, not a verified order-specific checkout or escrow service. Do not use its payment links or any displayed wallet address as proof of payment.
- Keep live redirects and automatic paid-state changes disabled until a merchant-eligible provider, server-side invoice lookup, signed webhook or provider verification API, refunds, and jurisdictional eligibility have been independently confirmed.

## Required next actions

1. Complete the Vercel browser sign-in setup so the protected preview can be checked without changing Deployment Protection.
2. Confirm whether the existing Vercel project should be connected to GitHub for automatic deployments. Do not assume it is linked based on historical deployment metadata.
3. Resolve the custom-domain ownership/DNS challenge through the domain provider, or choose a real apex domain under the owner's control. No paid action is approved by this note.
4. Create the owner's first Supabase Auth user privately, then perform an explicit secure admin bootstrap after the email is verified. Never expose passwords or service-role keys in chat.
5. After preview QA and admin bootstrap, test the complete order/invoice flow using test data. Do not activate a payment provider until the provider's merchant eligibility and signed verification path are confirmed.

