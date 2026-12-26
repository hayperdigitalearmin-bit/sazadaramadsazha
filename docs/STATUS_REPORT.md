# Daramadsazha — Status Report
Date: 2026-12-27

## Completed in this work session
- Confirmed GitHub repository access and updated source files on the main branch.
- Created/verified active Supabase project `daramadsazha` in `eu-central-1`.
- Built a 12-table marketplace data model: profiles, service_categories, services, products, orders, order_items, quotes, order_events, payment_attempts, collaborator_applications, coupons, campaign_attribution.
- Seeded 11 categories, 11 active services and 11 quote-based starter products.
- Enabled RLS on all 12 public tables.
- Restricted profile role changes, order status assignment and line-item pricing to trusted admin/server paths.
- Moved the admin-check helper into a non-exposed `private` schema and revoked direct execution from anonymous users.
- Supabase security advisor returned no active security findings.
- Added Supabase browser client and pinned `@supabase/supabase-js` to 2.121.0.
- Added customer registration/login and order request workflow at `/order`.
- Added authenticated admin order overview at `/admin`.
- Added Supabase URL and publishable key to Vercel Production, Preview and Development environments.
- Updated the storefront to show all 11 service categories.
- Created two Vercel preview deployments; latest build is READY.

## Current links
- GitHub: https://github.com/hayperdigitalearmin-bit/sazadaramadsazha
- Vercel project: https://vercel.com/esi3729-1365/daramadsazha
- Supabase project: https://supabase.com/dashboard/project/tnpxthlwdqlnpaxufbrd
- Latest preview: https://daramadsazha-4ddotz3tq-esi3729-1365.vercel.app

## Blockers and items not yet enabled
1. Vercel GitHub App does not currently have access to the repository. The Git-linked project creation returned `repo_no_access`. Current preview is deployed from a source snapshot, not automatically on every GitHub push.
2. Vercel project has SSO protection enabled for preview deployments. The preview may require a Vercel team login.
3. No owner account exists yet in the new Supabase Auth project. Owner must register at `/order`; then assign the admin role via a trusted database operation. Never share the password.
4. Supabase Auth site URL and allowed redirect URLs still need to be set for the final site address.
5. The canonical payment destination selected by the owner is https://daramadsaza.ing.ng. The official ing.ng documentation describes `*.ing.ng` subdomains, identity/wallet endpoints and signed webhooks; `payment.received` is listed for the Pro pay-link wallet. This does not establish a general card/bank payment gateway or prove that the supplied address can create order-specific payment links. The supplied address is also a subdomain, not an independent root domain. Checkout is deliberately not enabled. See https://www.ing.ng/agents.
6. Telegram bot token and WhatsApp Business API integration are not connected.

## Next actions
- Grant the Vercel GitHub App access to `hayperdigitalearmin-bit/sazadaramadsazha` and connect the repository in Vercel Project Settings > Git.
- Open the preview while signed in to the Vercel team and review the homepage, `/order` and `/admin`.
- Create the owner's account through `/order`, then set that account's role to `admin` securely.
- Configure Auth redirect URLs, then implement quote approval, order status management, collaborator review and file delivery.
- Verify Bamin's official payment flow before any payment button is enabled.

## Guardrails
- Free-first until revenue; no paid services or domain purchases without explicit approval.
- No payment is marked successful from a redirect or screenshot.
- No secret/service-role keys are exposed to client code or committed to Git.
- Existing Vercel SSO protection is unchanged.
