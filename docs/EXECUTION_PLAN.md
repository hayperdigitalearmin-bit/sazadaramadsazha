# Daramadsazha — Execution Plan
Updated: 2026-12-27

## Implemented
- Bilingual Next.js marketplace and Supabase project with 12 public tables, RLS, services and quote-based products.
- Customer order submission at /order; admin order panel at /admin.
- Secure invoice database table payment_invoices with amount in minor units, currency, invoice number, customer/order/quote references, expiry and immutable snapshot.
- Service-role-only transactional SQL routines for invoice issue, customer confirmation and verified-payment recording.
- Supabase Edge Functions with JWT enforcement: admin-issue-invoice, customer-confirm-invoice, admin-verify-payment.
- Customer invoice screen at /pay; /?order_id=<uuid> rewrites to the invoice screen.
- Admin UI can issue final invoices and record manual payment reconciliation after independently checking the receiving account/provider.
- Vercel custom domain daramadsaza.ing.ng added to project; verification is pending. The challenge host returned by Vercel is _vercel.ing.ng, outside the user's subdomain zone unless ing.ng support provides a parent-level TXT record.
- Storefront CI setup-node failure fixed by removing npm cache lookup while repository has no package lockfile; latest GitHub CI and payment-standard workflows pass.
- Fresh Git-sourced Vercel preview is READY at https://daramadsazha-oxbkwlmlb-esi3729-1365.vercel.app (still protected by Vercel SSO).

## Payment lifecycle
1. Admin issues a final quote/invoice.
2. Server stores immutable amount/currency/scope and expiry.
3. Customer opens the canonical domain with order_id and sees the invoice loaded from Supabase under their own authenticated identity.
4. Customer explicitly confirms the invoice.
5. Payment attempt is created, but the order remains awaiting_payment.
6. Payment can be marked paid only by an authenticated admin after checking provider/bank/chain records and recording a provider reference plus HTTPS evidence. An automatic signed webhook/API verifier is still required for unattended settlement.

## Current payment boundary
Official ing.ng information says it displays payment details and funds move directly to the owner's bank/wallet/payment app; it is not itself a payment processor or custodian. The public Agent API documents HMAC-SHA256 webhooks, with payment.received specifically for crypto landing in an ing.ng Pay Link wallet on Pro. No generic bank/card checkout or invoice lookup by order_id has been verified for this account. Do not represent the current integration as automatic payment processing.

## Remaining
1. Domain verification requires TXT host _vercel.ing.ng. ing.ng documentation says custom DNS records/delegation need a one-time paid unlock; keep this blocked unless the owner explicitly approves the cost.
2. Confirm domain routing to Vercel and set Supabase Auth Site URL + allowed redirect URLs.
3. Select and connect an eligible payment provider with order-specific invoice creation and signed payment confirmation. Do not use any provider that does not support the merchant's real jurisdiction and legal status.
4. If using crypto, configure the chosen network/token and receiving address securely in provider settings; never put private keys in the application or chat.
5. Create the owner's account and assign admin role via a trusted database operation.
6. Restore GitHub-to-Vercel auto-deploy after granting the Vercel GitHub App repository access.
7. Run an end-to-end non-production payment test, including wrong amount, wrong currency, duplicate webhook, expired invoice, replay and refund cases.

## Guardrails
- Free-first until revenue; no paid services or upgrades without explicit approval.
- Never expose Supabase secret/service-role keys or provider credentials to browser code or Git.
- Never trust client-supplied amounts or mark an order paid from a redirect, URL parameter, screenshot or customer assertion.
- No escrow/custody is implemented; use an authorized provider if that is required.
- Do not enable live payment redirects until the destination domain, invoice resolution and provider-side payment verification are all proven.


## Latest findings and dependency handoff — 2026-12-27
1. Vercel ownership challenge is at parent-zone TXT `_vercel.ing.ng`; the current connected Cloudflare account cannot access the `ing.ng` zone. Vercel DNS also reports current A answers as misconfigured. Ask ing.ng support to add the exact TXT challenge or provide a supported delegated verification path.
2. ing.ng's $9 one-time custom-DNS unlock per name does not by itself prove access to the parent zone. Do not purchase without explicit cost approval.
3. The current public ing.ng page displays payment methods but ing.ng is not a payment processor. Its documented payment.received webhook is limited to crypto received via Pay Link on Pro.
4. Do not use NOWPayments for the IR merchant profile (Iran is excluded by its terms). Do not use CoinGate without written confirmation of eligibility under its sanctions policy.
5. BTCPay Server is the preferred technical candidate for self-hosted non-custodial crypto invoices, but production needs always-on Linux hosting and secure API/webhook configuration. No paid server is authorized or provisioned.
6. The owner must complete the ing.ng browser sign-in setup and save the session before account-specific payment methods, plan entitlement, and redirect settings can be inspected.
