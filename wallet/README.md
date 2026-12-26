# Wallet & Payment Routing Standard

## Canonical destination
The selected address is exactly:
- https://daramadsaza.ing.ng

The domain has been added to the Vercel project daramadsazha, but Vercel reports it as unverified. Its challenge currently asks for TXT at _vercel.ing.ng. ing.ng documentation says custom DNS records/delegation require a one-time paid unlock and return HTTP 402 otherwise. Do not buy or unlock this without the owner's explicit approval; do not enable live redirects until the domain resolves to this application and the invoice page has been verified on that hostname.

## ing.ng capability boundary
Official ing.ng material says it displays the payment details selected by the account owner and funds move directly to the owner's bank, wallet or payment app; ing.ng does not hold, route or process funds. Its Agent API documents HMAC-SHA256 webhooks, but the listed payment.received event is specifically for crypto arriving in an ing.ng pay-link wallet and is marked Pro. No general card/bank gateway, order-specific checkout API or invoice lookup by order_id has been established for this account.

## Implemented secure invoice lifecycle
- payment_invoices stores an immutable amount snapshot in minor units, currency, invoice number, expiry, order and customer references.
- admin-issue-invoice permits only an authenticated admin to issue a final invoice.
- customer-confirm-invoice permits only the owning customer to confirm the invoice; it does not mark the order paid.
- admin-verify-payment records a manual reconciliation only after an administrator checks the receiving account/provider independently and supplies a transaction reference plus HTTPS evidence.
- RLS lets customers read only their own invoices. Client-side writes to invoices are not permitted.
- Orders progress to paid_pending_review only after the admin verification action.

## Required payment flow
1. The server calculates the final amount and currency.
2. An admin issues the invoice from the order dashboard.
3. The customer opens https://daramadsaza.ing.ng?order_id=<order UUID>; the app rewrites this to its invoice page and loads the invoice from Supabase using the signed-in customer's identity.
4. The customer confirms the amount and scope.
5. The payment provider must create/accept a payment for this exact invoice and return a unique provider transaction reference.
6. Payment is confirmed only by a signed provider webhook or an independently checked provider/bank/chain record. The current manual admin verification path is a controlled fallback, not automated gateway confirmation.
7. Order fulfilment remains blocked until verification succeeds.

## Current limitations
- The ing.ng account's payment method details, plan entitlement, supported networks and transaction-level verification are not available to the app yet.
- The Vercel custom-domain DNS challenge is pending. The required TXT record is at _vercel.ing.ng; ing.ng says custom DNS records are a paid one-time unlock, so the current free-first setup cannot complete this step unless the owner explicitly approves that charge.
- Supabase Auth redirect/site URL configuration must include the final hostname.
- No live redirect or automatic payment webhook is enabled.

## Security
- Never expose Supabase secret/service-role keys, wallet private keys or provider API keys in browser code or Git.
- Never accept an amount supplied by the browser as authoritative.
- Never mark an order paid based on a redirect, query parameter, screenshot or customer assertion.
- Do not create escrow or hold customer funds; use a licensed provider if escrow/custody is required.


## Additional verification — 2026-12-27
- Live Vercel state for `daramadsaza.ing.ng`: `verified=false`; TXT challenge at `_vercel.ing.ng` with value `vc-domain-verify=daramadsaza.ing.ng,b3c9aacf82de76492b5a`.
- Vercel sees Cloudflare nameservers, but current A records do not match Vercel's recommended values; `misconfigured=true`. The connected Cloudflare account cannot access the `ing.ng` zone.
- ing.ng's official developer page lists a one-time $9-per-name Custom DNS unlock. This alone does not satisfy Vercel's parent-zone ownership challenge at `_vercel.ing.ng`; ing.ng support must publish the TXT record or provide a supported delegation/verification method. No purchase was made.
- The public `daramadsaza.ing.ng` page currently displays an ing.ng pay/wallet card. ing.ng is a payment-details directory, not a processor. Its documented `payment.received` webhook is for crypto received by a Pay Link wallet on Pro.
- NOWPayments excludes Iran under its terms. CoinGate also enforces sanctions restrictions; do not connect either for an Iran-registered merchant without written confirmation that the merchant is eligible.
- Preferred technical crypto alternative: self-hosted BTCPay Server with Greenfield invoice API and signed webhooks. It is non-custodial but requires always-on hosting; official starting specifications are roughly 2–4 GB RAM and 50–80 GB SSD depending on configuration. No paid server has been purchased.
- An ing.ng browser sign-in setup session has been opened for the project profile. The account owner must sign in and save the profile; no password or API key was requested in chat.
