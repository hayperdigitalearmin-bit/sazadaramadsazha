# NOVA Project Operating System

This repository is the first implementation reference for the Daramadsazha project family. Each project must be treated as a separate business unit.

## Project isolation
- Assign every project a stable project_id, owner/admin allowlist, public landing URL, repository, hosting project, data store, payment adapter and social accounts.
- Never share customer records, payment credentials, API secrets, analytics exports or collaborator access across projects by default.
- Maintain a project registry. A repository is not automatically a live project; verify its product, deployment and owner before adding it to recurring operations.

## Daily revenue discovery
For each verified active project, research demand, competitors and customer questions. Select one non-duplicate revenue category or subcategory per day. Produce evidence, target buyer, offer, pricing hypothesis, landing-page copy, FAQ and SEO metadata. Add low-risk catalog/content changes only after inspecting the current source. Production deploys, price changes, payment logic, authentication, database schema and legal claims require a separate review.

See [Daily Revenue Opportunity Engine](DAILY-REVENUE-ENGINE.md) for the category playbooks, opportunity-record contract, payment boundary, and current automation prerequisites.

## Advertising workflow
Prepare two distinct organic campaigns per day, one morning and one evening. Adapt copy and creative to each platform. Use existing brand assets and free quotas first. Never fabricate reviews, results, scarcity, discounts or capabilities. Prevent duplicate posts and respect platform rate limits. Publish only through a connected account when the connector explicitly permits the action; otherwise leave a ready-to-approve draft. Never buy ads, boost posts or incur charges without explicit approval.

## Talent and partnership pipeline
For each project identify missing roles: designers, developers, video/music producers, marketers, sales affiliates and strategic partners. Research public professional profiles and organizations. Keep evidence, fit, public contact route, risk notes and status. Prepare role descriptions, intake criteria, outreach drafts and non-binding agreement drafts. Do not send outreach, share private information, grant repository access, promise payment/revenue share, accept terms or sign contracts without explicit approval.

## Contract checklist
Drafts should identify parties, project, scope, deliverables, milestones, acceptance criteria, fees or revenue share, invoicing, IP ownership/licensing, confidentiality, data handling, subcontracting, termination, dispute handling and governing law. Clearly label unknown details as placeholders. Legal review may be needed before signature.

## Payment safety
- Calculate order totals server-side and bind every invoice to a unique order reference.
- Display amount and currency before redirecting to a verified hosted checkout.
- Verify payment server-to-server with a signed webhook or provider verification API.
- Make settlement and fulfilment idempotent; log provider transaction ID, amount, currency and status.
- Keep secrets in hosting environment variables. Never commit secrets or trust a browser redirect as proof of payment.
- Validate merchant eligibility, country, residence, sanctions rules, supported network/token, fees and refund flow. Never bypass provider restrictions.
- The requested ing.ng URL is a destination preference, not proof of a functioning checkout. Do not route a payment button there until an actual order-specific payment flow and verification are tested.

## Admin and security
- Protect /admin with real server-side authentication and an explicit admin allowlist.
- Google OAuth may be implemented after the owner connects and configures a supported identity provider. Do not present a disabled or mock button as working login.
- Do not claim ChatGPT account login is available unless a supported OAuth product flow is configured.
- Use least-privilege access, MFA where available, audit logs, CSRF protections, rate limits and secure session cookies.
- No production credentials, private keys or customer secrets in source control.

## Daily operating record
For each project record: verified status, market evidence, revenue idea, ad drafts/posts and URLs, talent candidates, outreach approval status, contract draft status, files changed, deployment status, payment blockers and next action.
