# Daramadsazha — Status Report
Date: 2026-12-27

## Completed
- Main repository: https://github.com/hayperdigitalearmin-bit/sazadaramadsazha
- Supabase project: tnpxthlwdqlnpaxufbrd (eu-central-1), with 12 existing marketplace tables and RLS.
- Added payment_invoices with amount snapshot fields, invoice number, customer/order/quote references, currency, expiry and lifecycle status.
- Added service-role-only transactional database functions for issuing an invoice, customer confirmation and recording an independently checked payment.
- Deployed Supabase Edge Functions (JWT required): admin-issue-invoice, customer-confirm-invoice, admin-verify-payment.
- Added customer invoice page at /pay; root query parameter ?order_id=<uuid> is rewritten to the invoice page.
- Expanded /admin with final invoice issuance and manual payment reconciliation UI.
- Added canonical domain daramadsaza.ing.ng to Vercel project daramadsazha; Vercel returned a TXT verification challenge and verified=false. The required host is _vercel.ing.ng, which is outside the user's subdomain zone unless ing.ng support provides a parent-level record.
- Fixed Storefront CI setup-node step by removing npm cache configuration that failed because no lockfile exists in the repository. GitHub CI and payment-standard validation both pass after these changes.
- Created a fresh Vercel preview from GitHub commit b21565ed8f30cf5061711772d7e2f2d4ebd398ec; deployment READY at https://daramadsazha-oxbkwlmlb-esi3729-1365.vercel.app. Preview is still subject to the project's Vercel SSO protection.
- Canonical payment destination remains https://daramadsaza.ing.ng; live redirects remain disabled until DNS and provider verification.

## Payment flow now available in the backend
1. An authenticated admin issues a final invoice using admin-issue-invoice.
2. The database stores amount_minor, currency, scope snapshot and expiry.
3. The customer visits https://daramadsaza.ing.ng?order_id=<order UUID>, signs in and reads only their own invoice.
4. The customer confirms the amount using customer-confirm-invoice.
5. The order remains awaiting payment. No provider payment is assumed.
6. After independently verifying a transaction, an admin can record provider reference and HTTPS evidence through admin-verify-payment. This is a manual reconciliation fallback, not an automatic provider webhook.

## Verified external provider boundary
Official ing.ng documentation says it is a directory/display layer for payment details and does not process or hold funds. Its API documents signed HMAC-SHA256 webhooks; the listed payment.received event is for crypto received by the ing.ng Pay Link wallet and is marked Pro. No generic bank/card processor, order-specific checkout or per-invoice lookup was confirmed for this account. Source: https://ing.ng/agents and https://www.ing.ng/.

## Remaining blockers
1. Domain verification is blocked: Vercel requests TXT host _vercel.ing.ng with value vc-domain-verify=daramadsaza.ing.ng,b3c9aacf82de76492b5a. ing.ng documentation says custom DNS records/delegation require a one-time paid unlock and otherwise return HTTP 402. No paid unlock was purchased; explicit owner approval is required before any paid action.
2. Ensure the domain points to the Vercel app after verification; do not overwrite existing DNS records or redirect settings blindly.
3. Configure Supabase Auth Site URL and allowed redirect URLs for https://daramadsaza.ing.ng.
4. Connect an actual payment provider that supports unique invoice references and signed webhook/API verification. ing.ng alone does not provide this for generic bank/card transfers.
5. Create the owner's account and assign admin role through trusted DB operation. Do not share passwords or secret keys in chat.
6. Vercel GitHub App access is still unresolved; automatic Git deployments need repository access.

## Safety
- Live payment redirect is disabled.
- Customer confirmation does not mark an order paid.
- Browser redirect, query parameter or screenshot never marks payment successful.
- No service-role key, provider API key or wallet private key is committed or exposed.
- No paid upgrade, purchase or domain purchase was made.


## Fresh blocker verification — 2026-12-27
- Vercel API confirms `daramadsaza.ing.ng` is unverified. Project-specific ownership challenge: TXT host `_vercel.ing.ng`, value `vc-domain-verify=daramadsaza.ing.ng,b3c9aacf82de76492b5a`.
- Vercel DNS diagnostic: external nameservers `lars.ns.cloudflare.com` and `coco.ns.cloudflare.com`; existing A answers are Cloudflare IPs; recommended Vercel A/CNAME values differ; `misconfigured=true`. Connected Cloudflare account cannot read the `ing.ng` zone.
- ing.ng official developer docs list Custom DNS unlock at $9 one-time per name. That enables records for the user's name but does not grant parent-zone control over `_vercel.ing.ng`; ask ing.ng support to add the TXT challenge or document a supported delegated verification method. No purchase made.
- Public ing.ng landing page is accessible and currently displays the account's pay card. ing.ng itself only displays payment details and does not process or hold funds; its documented payment webhook is for crypto arriving in a Pay Link wallet on Pro.
- NOWPayments terms exclude Iran. CoinGate terms and support documentation enforce sanctions restrictions; do not integrate either for the current IR merchant profile absent written eligibility confirmation.
- BTCPay Server is the viable technical candidate for non-custodial crypto invoices, with Greenfield API and signed webhooks. Production requires always-on self-hosted infrastructure; official sizing starts around 2–4 GB RAM and 50–80 GB SSD depending on setup. No paid infrastructure purchased.
- TinyFish setup session for the ing.ng account was opened. Owner must sign in and click Save profile before account-specific configuration can be inspected or changed.
