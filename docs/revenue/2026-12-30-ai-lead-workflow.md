# Daily Revenue Branch — 2026-12-30
## AI Lead Intake & Follow-up Workflow Setup

Status: proposal / documentation only. This is a new, distinct offer; it does not change the live catalog, prices, payment code, database, authentication, secrets, or production deployment.

## Project baseline
- Project: Daramadsazha Space (digital-services marketplace).
- Product: Persian/English service marketplace for websites, apps, bots, games, creative production and consulting.
- Current offer: 12 service categories are represented in the current repository proposal; the production catalog/database still needs reconciliation. The accessibility snapshot is already proposed in PR #12 and is not repeated here.
- Buyer: small service businesses, clinics, repair/trade businesses, local professional firms and small e-commerce teams that receive leads through web forms, social DMs or messaging apps but respond manually.
- Public URL: no verified public production storefront URL for this repo was established in this run. Vercel has READY preview deployments, but current preview access is protected and not a public customer URL.
- Implementation: GitHub main source + Vercel project exist; the main production deployment is older than current source. Existing preview deployments are READY but access-controlled. No production changes in this branch.

## Market evidence and gap
- Upwork's 2026 skills report reports AI integration up 178% year over year and AI chatbot development up 71%; this is marketplace hiring evidence, not a global search-volume estimate.
- Upwork's September 2026 hiring insights say AI workflow automation was the second-fastest-growing AI-related search year over year and that businesses are seeking practical integration deliverables.
- Upwork's June 2026 report describes AI Apps & Integration up 34% month over month and 33% year over year, with CRM and lead-generation work also rising.
- Competitor examples show materially higher packages: Intelia lists a workflow automation offer from $1,397 and AI agent starter from $2,297. This is a single vendor's published positioning, not a market average.
- Gap hypothesis: a tightly bounded, bilingual, small-business starter workflow with a human approval step, transparent scope, handover documentation and no mandatory paid AI subscription can serve buyers who are not ready for a multi-app enterprise automation engagement.
- Search-trend limitation: this run found current Upwork marketplace search/hiring signals, but did not obtain a reproducible Google Trends time series. Do not claim Google search-volume growth.

## Today's single revenue branch
**AI Lead Intake & Follow-up Workflow Setup** — one workflow that captures a lead, stores it, notifies a human, and prepares a polite follow-up / booking handoff. This is not a general chatbot, a website audit, or an AI-search audit.

### Operating model
- Problem: leads arrive in several channels, are copied manually, and are not consistently acknowledged or followed up.
- Deliverable: one agreed source form + one lead register + one internal notification + one human-approved follow-up template + a short operating guide + a test log.
- Exclusions: no autonomous pricing promises, no automated medical/legal/financial advice, no cold outreach, no scraping, no payment collection, no customer-data migration, no guarantee of conversion lift.
- Workflow:
  1. Map one lead source and one owner.
  2. Define minimum fields, consent text and retention window with the buyer.
  3. Capture a test lead into a buyer-owned sheet/CRM.
  4. Notify the assigned human and create a draft follow-up only.
  5. Human reviews and sends; booking is a link or manual handoff.
  6. Test duplicates, missing fields, failures and opt-out.
  7. Hand over diagram, credentials ownership checklist and rollback steps.
- Tools: n8n Community Edition self-hosted where the buyer already has suitable hosting; alternatively buyer-owned Make free plan if current quota fits; Google Forms/Sheets or buyer's existing CRM; email notification; GitHub for versioned workflow documentation. Supabase already exists in the project stack but no schema change is proposed.
- Free-cost assumption: workflow definition/software can be zero-license-cost with self-hosted n8n, but hosting, email delivery, AI APIs, domain, monitoring and support may incur costs. Start with deterministic templates and no paid AI API. Do not deploy on an unverified free host or enable a paid plan.
- Price hypothesis (not a live price): $149–$299 one-time for one simple workflow, one source, one destination and one revision; optional care hypothesis $29–$59/month for monitoring and minor fixes. Quote only after scope and region are known.
- Margin/risk: labor estimate 3–6 hours for a simple integration; margin depends on setup, testing and support time. Biggest risks are third-party API changes, email deliverability, privacy/consent, duplicate leads and hidden hosting/API costs. Cap scope and keep client-owned accounts.
- Acceptance: test cases pass, human approval remains on outbound messages, buyer owns all connected accounts, and rollback/documentation is delivered.

## Landing-page copy (draft only)
**Turn missed enquiries into a clear follow-up process.**
We connect one of your existing enquiry channels to a simple lead register and an internal alert, then prepare a follow-up message for your team to review. Start with one workflow, keep control of every customer conversation, and receive a handover guide your team can use.

**What is included**
- One enquiry source and one destination
- Lead fields and duplicate checks
- Internal notification
- Human-reviewed follow-up template
- Test checklist and handover notes

**Not included:** guaranteed sales, autonomous outbound messaging, paid API subscriptions, payment handling or legal/compliance certification.

## FAQ
**Does the system send messages automatically?** No. The initial package prepares a draft or notification; a human approves and sends.
**Do I need an AI subscription?** No. The starter can use rules and templates. AI is optional and requires a separately approved cost and data review.
**Who owns the accounts and data?** The customer. We request least-privilege access only when necessary and do not take custody of customer funds.
**Can it connect to WhatsApp or Instagram?** Only if the buyer has an approved official API/account and the scope is verified. No unofficial scraping or credential sharing.
**Is a sales increase guaranteed?** No. We deliver a tested workflow, not a guaranteed business outcome.
**How is payment handled?** Only through a verified customer-approved payment provider or invoice route after the destination and terms are confirmed. This offer does not activate a payment endpoint.

## SEO
- Title: AI Lead Intake & Follow-up Workflow Setup | Daramadsazha
- Description: Set up one practical lead-capture and human-reviewed follow-up workflow for your small business. Connect an enquiry form, lead register and team notification with clear handover.
- Primary phrase: AI lead follow-up workflow setup
- Supporting phrases: small business lead automation, CRM lead intake setup, n8n workflow implementation
- Suggested slug: /services/ai-lead-intake-follow-up
- Avoid legal-compliance, guaranteed-revenue and “fully autonomous” claims.

## Noncustodial wallet / payment routing
- No custody, escrow, pooling, forwarding, conversion or movement of customer funds.
- No seed phrases, private keys or wallet access requested.
- Keep checkout/redirect disabled until the merchant, domain, order lookup, amount/currency binding, callback and reconciliation are independently verified.
- If later enabled, customer pays directly to the merchant's verified provider/account; the service platform never controls customer wallets. On-chain receipts are manually checked against network, destination, amount, asset and confirmations before fulfilment.
- Existing project payment routing is not changed by this PR. No raw wallet addresses are copied into public offer content.

## Tools and official program shortlist
1. n8n Expert Partner waitlist — strongest product fit, but the currently published expert program is a closed pilot and lists proof requirements including at least 3 active n8n customers and selected geographies. Current project has not demonstrated these requirements; waitlist only, no claim of eligibility.
2. Make Solution Partner Program — relevant for workflow delivery agencies; application is published as free for qualifying applicants. Apply only after one or more documented customer case studies exist.
3. GitHub Services & Channel Partner Program — relevant for a developer-led service practice; application and partner guide are public. The Technology Partner form is not a fit unless a real GitHub Marketplace integration is being built.
4. Vercel for Startups — useful hosting partner channel, but current published criteria mention affiliation with an approved startup partner and funding-stage/time-window limits; eligibility not established.
5. Cloudflare for Startups — potentially useful infrastructure credits for an eligible technology product, but the current program explicitly excludes service-based businesses/consultancies and requires a public website and matching business email. Low priority until the product-company criteria are met.
6. n8n Expert Directory — potential subcontractor discovery; shortlist only after reviewing a candidate's public profile, region, language and portfolio. No repo or account access is offered.

## Collaborator acquisition workflow
- Automation developer: prove one n8n/Make workflow with retry/error handling, privacy-aware data mapping and documented rollback.
- Integration QA tester: test duplicates, timeouts, missing fields, opt-outs and handoff behavior.
- Persian/English UX writer: review consent copy, labels and follow-up templates.
- Designer: produce a simple workflow diagram and one landing-page visual.
- Marketer: create one case-study-led educational post; no unsupported performance claims.
- Screening evidence: public portfolio, 2 relevant examples, tool proficiency, security/privacy approach, references or verifiable work, and availability.
- Trial task: create a mock workflow diagram and test matrix using synthetic data only. Do not grant repository, hosting, wallet, admin or customer-data access.
- Deliverables: editable diagram, test cases, copy, implementation notes and a short demo using dummy data.
- Evaluation rubric (100): technical correctness 30, privacy/security 25, clarity/documentation 20, reliability/error handling 15, communication 10.
- Collaboration mode: remote, milestone-based, access-minimized, buyer-owned accounts. Compensation is negotiable and not promised; any paid work requires separate approval.
- Intake form proposal: role; public portfolio URL; relevant projects; tools; region/time zone; language; availability; approach to data security; synthetic trial consent. Do not request ID documents or private credentials at intake.

## Ranked collaborator / partner prospect pipeline
| Rank | Organization / route | Evidence and fit | Next step | Status |
|---|---|---|---|---|
| 1 | n8n Expert Partner | Official program directly targets agencies implementing automation; closed pilot and 3-active-customer/geography criteria currently make eligibility unproven. | Build 3 documented customer outcomes, then join waitlist. | Draft only |
| 2 | Make Solution Partner | Official free-for-qualifying-applicants program for agencies/consultants automating business processes. | Prepare portfolio and apply through official form after case study. | Draft only |
| 3 | GitHub Services & Channel | Official partner channel offers enablement and co-selling; service practice relevance. | Review program guide and apply through official channel. | Draft only |
| 4 | Vercel for Startups | Current hosting provider; startup route exists but affiliation/funding eligibility is not established. | Check eligibility in official form; no credit assumptions. | Draft only |
| 5 | Cloudflare for Startups | Current public program advertises credits but excludes service-based businesses; product-company eligibility is uncertain. | Do not apply until eligibility is verified. | Hold |

## Tailored non-binding outreach drafts (not sent)
### n8n — to partners@n8n.io (official address published in n8n Help Center)
Subject: Question about the n8n partnership path for a small-business workflow service
Hello n8n Partnerships Team,
We are developing a small-business service that implements bounded lead-intake and human-reviewed follow-up workflows using customer-owned systems. We reviewed the Expert Partner program and understand it is currently a closed pilot with experience and customer requirements. Could you point us to the most appropriate current route for a developing service practice, and confirm whether the waitlist is the correct next step before we have three active customer deployments?
We are not claiming partner status and are not requesting customer referrals at this stage.
Thank you,
Daramadsazha Space
Status: draft; not sent.

### Make — official partner application form
Application summary draft: “We are developing a bilingual small-business workflow implementation service. Initial scope is one lead source, one customer-owned destination, internal notification, human-approved follow-up and documented testing. We intend to build a small portfolio of consent-based, customer-owned implementations and would like to understand the qualification, training and partner-directory requirements.”
Status: draft; form not submitted.

## Contract / legal-review clause checklist (draft only)
- Scope and acceptance: one named source, one destination, one workflow, listed test cases and revision limit.
- Customer responsibilities: lawful authority to share data, consent notices, account ownership, timely approvals and backups.
- Data protection: purpose limitation, minimum fields, retention/deletion schedule, subprocessor list, incident notice, access revocation and no sensitive-data processing unless separately assessed.
- IP: pre-existing tools/templates remain with their owner; bespoke deliverables are licensed/assigned only as agreed in a signed schedule; open-source and third-party licenses remain applicable.
- Confidentiality/NDA: mutual confidentiality, exclusions for public/independently developed information, permitted disclosures and duration.
- Payment: price, currency, milestones, tax, refund/cancellation and dispute process left as placeholders; no automatic payment activation.
- Liability: scope limits, exclusions and caps must be drafted by qualified counsel for the governing jurisdiction.
- Freelancer/commission/partner: role, deliverables, approval gates, compensation basis, attribution, no agency authority, no exclusivity unless explicitly agreed.
- Jurisdiction: [governing law and venue — qualified legal review required].
- No signature, acceptance or binding commitment is authorized by this draft.

## Daily ledger — 2026-12-30
- Project: Daramadsazha Space.
- Today's unique branch: AI Lead Intake & Follow-up Workflow Setup.
- Evidence: Upwork 2026 demand data and current competitor published packages linked below.
- Implementation: documentation-only branch/PR; no catalog or production changes.
- Wallet: noncustodial model documented; live route remains disabled pending verification.
- Partner prospects: n8n, Make, GitHub, Vercel, Cloudflare (ranked above).
- Outreach: n8n email draft and Make form draft; none sent.
- Contracts: draft clause checklist only; no binding agreement.
- Recruitment: designer, marketer, automation developer and QA roles specified; no public form activated.
- Blockers: no verified public production storefront; Vercel preview is protected; no confirmed client case studies; no verified payment provider; no public application backend; no confirmed legal jurisdiction.

## Sources
- Upwork 2026 In-Demand Skills: https://www.upwork.com/press/releases/upworks-in-demand-skills-2026-demand-for-top-ai-skills-more-than-doubles-as-ai-is-embedded-into-everyday-work
- Upwork September 2026 hiring insights: https://www.upwork.com/research/upwork-monthly-hiring-insights-september-2026
- Upwork June 2026 hiring report: https://www.upwork.com/research/upwork-monthly-hiring-report-june-2026
- Intelia published automation pricing: https://www.inteliard.com/us/ai-automation
- n8n Expert Partners: https://n8n.io/expert-partners/
- n8n partnership FAQ: https://support.n8n.io/article/im-looking-for-a-partnership
- Make Solution Partner Program: https://www.make.com/solution-partners
- GitHub Services & Channel Partners: https://github.com/partners/service-channel-partners
- Vercel for Startups: https://vercel.com/startups
- Cloudflare for Startups: https://www.cloudflare.com/startups/


## External delivery collaborators (public organization channels only)
These are potential delivery/subcontracting counterparts, not existing partners. No contact has been made and no repository/account access is offered.

| Rank | Organization | Public evidence | Fit | Safe contact route |
|---|---|---|---|---|
| A | Makeitfuture | Listed in the n8n Service Partner Directory as a certified n8n partner; offers AI workflow automation, multi-step agents and process consulting. | Strongest for architecture review or a scoped subcontractor on complex n8n work. Their directory budget bands are above the proposed starter offer, so use only for technical escalation, not routine low-budget delivery. | Public n8n partner profile: https://experts.n8n.io/partner/makeitfuture |
| B | Seamless Automation | Listed in Make's official Partner Directory; certified, covers several regions and describes CRM/automation implementation and team training. | Relevant for Make integrations, QA and handover; English-language capability is listed. | Official Make partner contact form: https://www.make.com/partners-directory/seamless-automation |
| C | Advanced Workflows | Listed in Make's official directory as a certified partner in Poland; offers consulting, training, basic and enterprise workflow automation. | Potential implementation or review partner for a later scoped project. | Official Make partner profile: https://www.make.com/en/partners-directory/advance-workflows |
| D | Goodspeed | Listed in n8n directory as a UK-based certified Expert Partner, accepting new clients, with AI and workflow design services; published project budget bands start at $10,000. | Strong technical reference / high-end escalation only; poor fit for a low-cost starter implementation. | Official n8n partner profile: https://experts.n8n.io/partner/goodspeed |

### Tailored contact-form drafts (not submitted)
**Makeitfuture — n8n partner directory profile**
Hello Makeitfuture team,
We are developing a bilingual, small-business lead-intake and follow-up workflow offer. The first version is deliberately narrow: one enquiry source, one customer-owned lead destination, internal notification, human-approved follow-up and documented testing. Your n8n partner profile describes end-to-end workflow and AI integration work. Would you be open to discussing a limited architecture review or a future subcontracting arrangement for cases that exceed our starter scope? This is an exploratory, non-binding inquiry; we are not claiming an existing partnership or offering exclusivity.
— Daramadsazha Space

**Seamless Automation — Make partner contact form**
Hello Seamless Automation team,
We are preparing a small-business workflow service focused on reliable lead capture, CRM handoff and human-reviewed follow-up. Your Make partner profile highlights CRM integrations, process setup and customer training across multiple regions. We would like to understand whether you consider narrowly scoped implementation or QA collaborations, and what evidence or minimum project scope you require. This is an exploratory, non-binding inquiry only; no fees, delivery dates or access arrangements are proposed.
— Daramadsazha Space

### Designer and marketer sourcing
- Designer prospect profile: independent product/UI designer with a public portfolio showing bilingual RTL/LTR forms, service landing pages and accessible form states. No individual selected or contacted because no sufficiently verified public organizational contact channel was found.
- Marketer prospect profile: small B2B growth/content studio with public case studies for local-service lead generation, CRM nurture and measurable funnel reporting. No individual selected or contacted for the same verification reason.
- Developer prospect profile: n8n/Make automation agency with public case studies and customer-owned deployment practice; the named directory entries above are the first shortlist.
- QA prospect profile: independent QA/accessibility tester with evidence of API, webhook, retry and privacy testing; no individual selected without portfolio verification.
