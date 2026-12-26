# Daramadsazha — Execution Plan
Updated: 2026-12-27

## Verified baseline
- GitHub repository: hayperdigitalearmin-bit/sazadaramadsazha (public; connected account has admin/push access).
- Default branch: main.
- Vercel project: daramadsazha (Next.js); latest deployment state: READY.
- Supabase account connection is available, but no Supabase projects are currently listed.
- package.json currently lists Next.js, React, React DOM, TypeScript and type packages. No Supabase client, payment SDK, CRM SDK or upload SDK is currently declared.
- The README is currently only a short project title; this plan is the operational handoff.

## Product scope
A bilingual Persian/English service marketplace with a space/galaxy visual identity. Service categories include website and app development, Telegram bots and mini apps, games, music, music videos, video production and consulting. Include collaborator onboarding for designers and marketers, plus country-aware payment instructions.

## Delivery sequence
1. Stabilize repository and deployment: verify Vercel Git integration, build command, environment-variable handling and preview/production separation.
2. Data foundation: create a Supabase project only after selecting the user's organization and confirming any quoted non-zero cost. Define customers, services, products, orders, order_events, collaborators, quotes, payment_attempts, coupons and campaign_attribution.
3. Security: enable RLS on every exposed table; customer access is limited to their own records; admin operations use server-side authorization. Never expose service-role/secret keys in browser code.
4. Storefront: bilingual catalog, product/service detail pages, quote request, customer account, accessible responsive UI and SEO metadata.
5. Order workflow: draft -> quote_pending -> awaiting_customer_approval -> awaiting_payment -> paid_pending_review -> in_progress -> review -> delivered -> closed; include cancelled/refunded states where appropriate.
6. Payment adapter: after customer approves the final quote, create a payment instruction/link using the verified provider method. The configured Bamin destination is https://www.daramadsaza.ing.ng, but do not treat a redirect or screenshot as proof of payment. Require provider-side verification/webhook or a documented manual reconciliation process before marking an order paid.
7. Admin and collaborators: role-based admin dashboard, designer/marketer applications, task assignment, delivery files, audit trail and contract workflow.
8. Growth: campaign attribution, coupon/referral codes, content calendar, analytics and weekly revenue reporting.
9. Automation: order notifications, abandoned-quote follow-up, status updates and twice-daily marketing review. Outbound messages and paid campaigns require appropriate account authorization and budget approval.

## Payment and domain constraints
- Free-first until revenue; do not introduce recurring paid services without explicit approval.
- Do not buy a domain, change DNS, or publish to a new independent domain without explicit approval.
- Bamin destination above is a requested destination, not a verified payment gateway. Confirm its payment-link/API/webhook capabilities before enabling checkout.
- Do not store card data or payment credentials in this application.

## Integration inventory
- Existing: GitHub, Vercel, Cloudflare, Supabase connector, Gmail, Google Calendar, Canva, Figma, TinyFish and Supermetrics are available/connected in the user's ChatGPT workspace as previously reported.
- Supabase project itself: not found at the latest check.
- Payment provider: pending verification.
- Telegram bot: pending bot token and webhook setup; never commit tokens to Git.
- Booking and e-signature integrations are optional and should only be connected if the user chooses to use them.

## Definition of done
- Build passes and preview deployment is verified.
- Database schema and RLS policies are tested.
- Order creation, quote approval, payment verification and delivery are tested end-to-end in a non-production/test flow.
- Admin routes are protected; secrets are server-only.
- No payment is marked successful based only on a browser redirect.
- Customer-facing domain and payment routing are activated only after explicit domain/DNS approval and provider verification.
