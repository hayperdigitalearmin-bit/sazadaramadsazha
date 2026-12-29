# Daily revenue branch — 2026-12-29
## Project and verified status
Project: Daramadsazha Space, a bilingual digital-services marketplace/studio.
Repository: https://github.com/hayperdigitalearmin-bit/sazadaramadsazha
Current Vercel project: daramadsazha (Next.js). Latest deployment record is READY, but project `live=false`; SSO protection is enabled for all except custom domains. Attached domains returned by Vercel: `daramadsazha.vercel.app` (verified) and `daramadsaza.ing.ng` (unverified). Do not call the custom domain live or use it for checkout until DNS ownership and endpoint verification succeed.
This repository is the only one with substantial product code and a clear marketplace identity among the ten accessible repositories inspected today. The remaining repositories have generic/empty READMEs or appear to be supporting wallet/token infrastructure; they are not counted as separate active revenue products until their product, deployment and customer-facing offer are verified.

## Today's one distinct revenue branch
**Website Accessibility & Usability Snapshot** — a bounded review of a small business website's key pages and core public journey. This is separate from the previous AI Search Visibility/GEO Audit and MVP Blueprint proposals.

### Market evidence (checked 2026-12-29)
- European Commission says the European Accessibility Act covers selected products and services including e-commerce; national implementation and scope must be checked for each operator: https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/european-accessibility-act-eaa_en
- EUR-Lex explains that the EAA applies from 28 June 2025 to listed products/services, including e-commerce, and describes exceptions including microenterprises providing services. Do not infer an individual business's legal status from this summary: https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=LEGISSUM%3A4403933
- W3C WAI's tools list includes WAVE and describes it as free for online checking and browser extensions; W3C also distinguishes automated and manual evaluation: https://www.w3.org/WAI/test-evaluate/tools/list/
- WAVE says automated findings support human evaluation and do not determine accessibility by themselves: https://wave.webaim.org/help
- Competitor benchmarks: The Accessibility Company lists a $499 quick scan and $2,499 full manual audit; Accessible.org lists manual audits commonly at $1,250–$2,750; Accessima lists £2,799 for a manual small-site audit. These are provider-published prices, not directly comparable scopes: https://www.theaccessibilitycompany.com/ ; https://accessible.org/pricing/ ; https://accessima.com/pricing/
- Gap hypothesis: offer a low-cost, tightly scoped preliminary snapshot with transparent limits and a prioritized fix list, not a substitute for a certified/manual WCAG audit or legal opinion.

### Operating model
- Buyer: owner or marketing lead of a small business website, especially an online shop or lead-generation site with public forms and mobile visitors.
- Problem: basic barriers in navigation, labels, contrast, keyboard focus, headings and mobile layout can make important journeys difficult and reduce successful enquiries/orders.
- Deliverable: review of up to 3 representative public pages and 1 key journey (e.g. contact form or product discovery); automated WAVE/Lighthouse snapshot; manual keyboard-only spot-check; contrast and form-label review; 10 prioritized observations with screenshots/locations; plain-language fix checklist; 20-minute handoff.
- Explicit exclusions: no legal opinion, no claim of ADA/EAA/WCAG compliance, no certification, no VPAT/ACR, no exhaustive screen-reader audit, no testing of authenticated/payment flows, and no guarantee of reduced legal risk. Refer full conformance testing to a qualified accessibility specialist.
- Workflow: (1) intake public URL, audience, platform and key journey; (2) check whether site is in scope and obtain permission for testing; (3) run automated checks; (4) manually inspect keyboard path, focus, headings, labels and responsive layout; (5) classify issues by observed user impact; (6) produce evidence-based report with limitations; (7) optional remediation quoted separately.
- Tools: WAVE browser extension/online checker, Lighthouse, browser devtools, axe DevTools free checks where available, contrast checker, spreadsheet/report template. Start with free tools; confirm current free quotas before promising bulk scans.
- Price hypothesis only: $89–$179 equivalent for the bounded snapshot; $250–$600 equivalent for separately scoped remediation assistance. Not a published price, forecast or commitment. Validate with 5 qualified prospects and measure conversion.
- Cost/margin: low software cost if using free tools; analyst time, screenshot annotation and QA are the main costs. Scope cap protects margin. Avoid subcontracting specialist tests until client budget and partner terms are agreed.
- Risks: automated tools miss issues; legal scope varies by jurisdiction and business type; overclaiming compliance creates material trust/legal risk; only report observable findings and disclose limitations.

### Landing page copy
**Headline:** Make your website easier for more people to use.
**Subhead:** A practical accessibility and usability snapshot of your key pages, forms and navigation — with clear, prioritized fixes your team can act on.
**CTA:** Request a website snapshot.
**Trust note:** This preliminary review is not a legal compliance assessment, certification, or full manual WCAG audit. Automated checks are supplemented by limited human review.

### FAQ
1. Does this certify my site as WCAG compliant? No. This is a limited snapshot, not certification or a full conformance audit.
2. Do you test with screen readers? Not in the starter package. Full assistive-technology testing requires a qualified specialist and separate scope.
3. What is reviewed? Up to three public pages and one public user journey.
4. Do you fix the issues? The starter report provides guidance; implementation is separately scoped and approved.
5. Is this legal advice? No. Applicability of accessibility laws depends on jurisdiction, business type, size, service and exemptions; obtain qualified local advice.

### SEO metadata
- Title: Website Accessibility & Usability Snapshot | Daramadsazha
- Description: A practical review of key website pages, navigation and forms. Get prioritized accessibility and usability improvements with clear scope and limitations.
- Primary phrase: website accessibility review
- Secondary phrases: website usability audit, accessibility snapshot, keyboard navigation check, accessible forms review
- Proposed path: /services/accessibility-usability-snapshot (proposal only; do not assume route exists)

### Wallet/payment routing
Noncustodial only. No checkout or payment endpoint activated. The preferred `https://www.daramadsaza.ing.ng` destination is not verified by Vercel (the attached `daramadsaza.ing.ng` domain currently reports verified=false); do not route any payment button there. If a later offer is sold, use a verified merchant-hosted checkout or direct provider-to-provider payment after jurisdiction, merchant eligibility, taxes, refunds and endpoint checks. Never hold or move funds; never request seed phrases/private keys; a browser redirect is not payment confirmation.

## Project-specific collaborator workflow
Ranked public organizational targets:
1. **W3C WAI** — standards and evaluation guidance, not a commercial partner lead. Use its public tools/resources for methodology and training: https://www.w3.org/WAI/test-evaluate/
2. **WebAIM / WAVE** — strong tool fit; explore education/training or API only if volume later justifies it. Free WAVE options are documented by W3C: https://wave.webaim.org/
3. **Deque / axe** — relevant developer testing ecosystem; evaluate free developer tooling and official training/resources before any paid use: https://www.deque.com/axe/
4. **The Accessibility Company** — potential specialist referral/overflow partner for full manual audits; published service scope and contact route on official site: https://www.theaccessibilitycompany.com/
5. **Accessible.org** — specialist audit provider; useful benchmark or referral partner, not a substitute for our limited snapshot: https://accessible.org/services/audits/

Outreach: no emails sent. Use official contact or partner forms only; no inferred addresses. Draft inquiry:
"Hello Partnerships Team — Daramadsazha is developing a bilingual digital-services studio and a clearly limited website accessibility/usability snapshot for small businesses. We are exploring whether your training, tooling or specialist audit pathway could support referrals for cases requiring full manual WCAG testing. Could you share the appropriate partner or referral route, eligibility requirements and data-handling expectations? This is exploratory and non-binding; no existing partnership or client commitment is implied. Thank you."

## Recruitment brief
- Role: accessibility-aware frontend/UI reviewer (part-time project basis).
- Evidence: public portfolio, examples of keyboard navigation, semantic HTML, accessible forms and responsive interfaces; explain personal contribution.
- Trial: annotate a hypothetical sample page or public demo with up to 5 accessibility/usability observations; no unpaid production work on customer assets.
- Deliverables: evidence-backed issue list, severity rationale, suggested semantic fix, and retest notes.
- Rubric /100: issue accuracy 30, user impact 25, practical fixes 20, communication 15, accessibility knowledge 10.
- Collaboration: remote, milestone-based; compensation negotiable and not promised. No repository, hosting, wallet, admin or customer-data access during screening.
- Intake proposal: role, public portfolio URL, experience, availability, preferred collaboration mode, compensation expectation, contact consent. Publish privacy notice and retention/deletion process before collecting applicant data.

## Contract clause draft checklist (not binding)
Use placeholders [legal entity], [jurisdiction], [scope], [fee], [milestones], [acceptance], [IP/license], [confidentiality], [data processing], [termination], [dispute forum]. Separate service/freelance, referral/commission, NDA and IP clauses. Clarify that accessibility findings are not legal advice or certification; define testing scope, supported browsers/devices, exclusions, evidence retention, customer permission, third-party tools and liability. Qualified local legal review and explicit owner approval are required before signature or commitment.

## Daily ledger — 2026-12-29
- Verified active product: Daramadsazha Space marketplace/studio.
- Other nine repositories: not independently verified as customer-facing active products; some may be support infrastructure. Do not assign independent daily revenue branches without evidence.
- Today's unique revenue idea: Website Accessibility & Usability Snapshot.
- Market evidence: European Commission/EUR-Lex EAA scope; W3C/WAVE free evaluation tools; provider-published competitor prices above.
- Tools: free-first WAVE, Lighthouse, browser devtools, axe checks; no paid subscriptions assumed.
- Payment: noncustodial, inactive; custom domain currently unverified.
- Implementation: documentation-only branch; no production code, auth, secrets, database, pricing, payment or deployment changes.
- Collaborators: W3C WAI, WebAIM/WAVE, Deque/axe, The Accessibility Company, Accessible.org.
- Outreach: 0 sent; one tailored inquiry draft; no message ID.
- Recruitment: accessibility-aware frontend/UI reviewer brief prepared.
- Contract: clause checklist only; legal review pending.
- Blockers: verify domain ownership/DNS and live deployment; confirm jurisdiction and merchant eligibility; test public order route; establish privacy-safe intake; validate demand with five qualified prospects.


## Operational audit addendum — 2026-12-29

### GitHub and Vercel
- PR #12 remains **Draft** and open; latest head `ecf32ce5f1b8fae8cdfa798e339c48686403901b`. Seven commits, six changed files. Storefront CI and both Payment Standard Validation runs passed.
- A Vercel Preview deployment from that exact commit completed with `READY`: https://daramadsazha-awbhsfx6l-esi3729-1365.vercel.app . It is protected by Vercel SSO, so public fetches return login_required. No production deployment or alias promotion was performed.
- The current production alias still serves an older deployment. Its public `/order` route returns 404 even though `app/order/page.tsx` exists in the repository. `/admin`, `/robots.txt`, and `/sitemap.xml` also returned 404 on that production alias during this audit.
- Vercel lists `daramadsaza.ing.ng` as attached but `verified=false`; its TXT challenge is pending. `www.daramadsaza.ing.ng` was unreachable. The apex currently renders a separate payment page with WhatsApp, PayPal and a static crypto address; do not treat these as verified merchant checkout endpoints.
- Vercel preview build reached READY, with non-blocking npm warnings about an unknown `cache-dir` config, React/ReactDOM peer-version resolution (18.3.1 vs 19.1.1), and the `sharp` install script not yet approved. Investigate before standardizing dependencies; do not blindly change React versions.

### Supabase readiness and security
- Supabase project `daramadsazha` is `ACTIVE_HEALTHY`. The inspected public tables have RLS enabled. Supabase's completed security checks returned no security findings.
- Performance lint reported 14 multiple-permissive-policy warnings, one unindexed foreign key, and 19 unused indexes. These are performance findings, not a reported security vulnerability; review and consolidate only with a tested migration.
- The database currently has 11 active services and 11 categories. All 11 services use `pricing_mode=quote` with no starting price. The new accessibility snapshot appears as the 12th homepage card in this PR but is not yet in the database catalog, so it will not be selectable in the current Supabase-backed order form until a reviewed database migration/seed is applied.
- Current table counts show no orders, invoices, payment attempts, collaborator applications or profiles in the public schema snapshot. No customer data was read or modified.
- Three Edge Functions are active and require JWT verification: `admin-issue-invoice`, `admin-verify-payment`, and `customer-confirm-invoice`. The admin functions explicitly check the authenticated profile's admin role. Payment verification is manual reconciliation with provider reference plus HTTPS evidence; no automatic gateway settlement is connected.
- `customer-confirm-invoice` returns `redirect_enabled=false` and still names `https://daramadsaza.ing.ng` as the inactive payment destination. This differs from the requested `www` hostname and must not be activated until the endpoint, merchant eligibility and settlement method are independently verified.

### Production content mismatch — owner review required
- The public production homepage currently displays eight fixed-price packages in EUR, while the GitHub source homepage does not contain that package section and the Supabase service catalog is quote-only with null starting prices. This is a material content/pricing mismatch. Do not merge or publish a new storefront until the owner decides which package catalogue and prices are authoritative and the database/order form are aligned.

### Actions deliberately not taken
- No Supabase schema, data, policies, Auth settings, Edge Functions or secrets changed.
- No DNS/domain verification, payment redirect, checkout, production promotion, PR merge, public outreach or collaborator data collection performed.
- PR #12 remains Draft pending owner review of the offer copy, production pricing/content consistency and the database catalog entry.
