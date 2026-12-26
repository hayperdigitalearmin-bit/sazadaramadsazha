# Daramadsazan Space — Project Operating System

## Product boundary
Daramadsazan Space is a digital-services marketplace and creative studio. It is separate from Telegram Hub, Telegram Mini App, AIVerse Wallet and other projects. Shared payment destination preference does not merge products or data.

## Service taxonomy
The service catalog is data-driven in `lib/catalog.ts`. Main categories and subcategories each have a dedicated static route:
- `/services/<category>/`
- `/services/<category>/<subcategory>/`

Every template describes its audience, scope and deliverables. Prices and delivery dates remain quote-based until validated.

## Daily revenue discovery
The existing daily portfolio automation is the scheduled owner of the revenue-discovery cycle. Add this product to the verified project registry and run its own independent record:
- inspect market evidence and alternatives;
- propose one non-duplicate revenue offer per active project when evidence supports it;
- label original concepts as hypotheses, not market findings;
- write a brief, buyer, MVP, pricing hypothesis, acquisition channel, KPI, costs and stop criteria;
- prepare a branch-only implementation proposal and tests;
- never merge, deploy, publish or spend without separate approval.

Suggested offer families for this marketplace: fixed-scope service packages, monthly maintenance, creative production bundles, vetted specialist matching, and B2B integration services. A revenue hypothesis is not a forecast.

## Advertising workflow
The existing daily video-ad automation owns campaign drafts. Add Daramadsazan Space as a separate brand/project:
- one campaign per daily run, with its own script, CTA, copy and visual direction;
- claims must match verified product features;
- do not claim orders, payment processing, escrow, designer availability or customer results until verified;
- store media only if it was actually generated and uploaded;
- publish externally only after explicit owner approval and a connected authorized channel.

## Designer and marketer onboarding
The current `/join` page is a front-end prototype. It does not submit or persist personal data.
Production onboarding requires:
1. server-side form endpoint and database;
2. email verification and identity/portfolio review appropriate to the role;
3. privacy notice, consent, data-retention and deletion process;
4. role-specific review queues and audit events;
5. separate customer, designer, marketer and admin permissions;
6. fraud controls and duplicate lead attribution checks.

## Contracts
`/contracts` explains agreement families and the approval workflow. Production contract generation should create drafts only, with placeholders for parties, jurisdiction, scope, deliverables, acceptance, IP/license, confidentiality, data, payment, tax, termination and dispute resolution. Send or e-sign only after explicit approval of the exact recipient and final version.

## Payment and settlement
The configured destination remains `https://www.daramadsaza.ing.ng`. Live redirect remains disabled until:
- the exact HTTPS host is reachable and certificate-valid;
- the destination accepts the unique `order_id`;
- the destination retrieves the authoritative invoice amount/currency from its own server-side order record;
- customer confirmation, idempotency, payment verification and reconciliation are tested.

The redirect is not payment confirmation. Do not collect card data, private keys or seed phrases. Do not represent a display-only payment directory as a processor or escrow. Use a regulated payment/escrow provider only after merchant-country eligibility, KYC, fees, payout, refunds, sanctions and legal terms are verified.

## Static hosting
The app is configured for Next.js static export. It can be built with `npm run build`; output is `out/`. Cloudflare Pages supports static Next.js export with build command `npx next build` and output directory `out`. Custom-domain connection requires DNS control. The current `ing.ng` name is a free subdomain, not a separately registered apex domain.

## Security and truthfulness
- Do not commit secrets, customer data or payment credentials.
- No live checkout, production login, stored registration, payout or e-signature is implied by the prototype.
- Admin route is still a placeholder; protect server-side APIs and data before launch.
- A UI, file or passing build does not prove a live service, successful payment or legal validity.
