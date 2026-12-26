# Daily Revenue Opportunity Engine

## Purpose

Produce one evidence-labeled revenue opportunity for each verified active project per day. Each idea belongs to one service category and must include a distinct offer, a matching starter design, an implementation brief, and a safe payment-integration plan. A proposal is not a launch, a price commitment, or proof of demand.

## Project eligibility

Use a private project registry as the source of truth. Each entry must identify the stable project ID, repository, owner, production URL, active status, supported regions, and payment adapter. A repository or wallet library alone does not prove that a business project is active. Initially, the storefront is the only verified website; other repositories remain out of scope until their product and deployment are confirmed.

Do not copy customer records, payment credentials, collaborator data, analytics exports, or private repository content between projects. Keep the opportunity queue private.

## Daily workflow

1. At 06:00 UTC (09:30 Iran time), select the next active project and rotate to its next service category. Persist the project/category cursor so retries do not skip or duplicate work.
2. Search connected market sources first: search trends, public customer questions, competitor offers, and project-owned analytics. Record source URL or repository path, retrieval date, and the specific observation. If those sources are unavailable, label the idea `unvalidated-hypothesis`; do not describe GitHub repository contents as market research.
3. Create at most one opportunity record per active project for the run. Check for an existing record with the same project, date, and category before writing. Recheck immediately before creation. This reduces duplicates but is not an atomic lock; overlapping runs may still race.
4. Produce the category-specific offer and design described below. Include target buyer, problem, evidence, deliverables, acceptance criteria, a pricing model marked as a hypothesis, a short landing-page description, and the next measurable result.
5. Record the proposal in the private project queue. Do not deploy, publish, contact prospects, create a binding agreement, alter production pricing, or activate a payment route from this discovery step.
6. Route incomplete evidence, inaccessible sources, duplicate conflicts, and unsupported payment regions to a blocker record. Never present missing evidence as a positive result.

## Category playbooks

Use one playbook per proposal; do not collapse every idea into a generic website package.

| Category | Opportunity lens | Starter design to include |
| --- | --- | --- |
| Websites and online stores | A buyer segment with a clear catalog, lead-generation, booking, or conversion problem | One storefront or landing-page layout with navigation, primary action, and responsive card treatment |
| Mobile applications | A repeated customer or team task where a mobile workflow adds value | One primary screen and a short onboarding-to-completion flow |
| Telegram bots | A repetitive support, intake, notification, or administration task | Conversation tree, fallback-to-human path, and one sample command/menu |
| Telegram Mini Apps | A short task users can complete inside Telegram | Mini-app home, one task flow, and empty/error states |
| Games | A specific audience and repeatable, non-gambling gameplay loop | Core loop, one screen concept, and progression that does not imply paid rewards |
| Music and songs | A defined use case for commissioned audio or a reusable sound identity | Brief, delivery format, usage/licensing questions, and audio-art direction |
| Music videos | An artist or release need that benefits from a visual narrative | Concept, shot/animation sequence, format, and rights checklist |
| Video production | A business communication need suited to promotional, explainer, or short-form video | Storyboard beats, aspect ratios, caption/alt-text plan, and source-asset needs |
| Consulting | A decision that can be improved by a bounded audit, workshop, or roadmap | Session structure, questions, tangible report, and acceptance criteria |
| Multi-channel store setup | A merchant's need to organize products or services across a chosen sales channel | Channel-specific catalog concept, order-intake flow, and fulfillment assumptions |

## Talent and partnership workflow

Use a separate record for each designer, marketer, referral partner, program, company, or individual. Start with documented prior program relationships when the project registry contains them; do not infer an endorsement or relationship from a tool name or public profile. Otherwise identify a prospective fit from verifiable public work and record the source.

The workflow is: candidate evidence → personalized non-binding invitation draft → explicit sender approval → send through a connected channel → response and fit notes → term sheet → legal review → both parties sign through an authorized process → least-privilege onboarding. Draft text should explain the specific fit and mutual benefit, name one proposed next step, and avoid guaranteed earnings, commissions, exclusivity, access, or partnership claims.

Agreement drafts must include parties, project, scope, deliverables, acceptance criteria, milestones, compensation or revenue share, invoicing, IP ownership/licensing, confidentiality, data handling, subcontracting, term/termination, dispute handling, and governing law. Unknown terms remain placeholders. Never accept terms, sign for either party, promise a revenue split, or grant repository/payment access before the required review and signatures.

The current site can download an application, personalized invitation draft, and non-binding agreement outline locally. It does not save applications, send outreach, collect signatures, or execute contracts. The available Automation tool catalog has no email, CRM, social publishing, or e-signature integration.

## Opportunity record contract

Each record must contain:

- `project_id`, repository, run date/time, selected category, and evidence status.
- Source references and observations, separated from assumptions and generated suggestions.
- Target buyer, buyer problem, offer, deliverables, exclusions, and acceptance criteria.
- A visual template description, accessibility/alt-text notes, and a short Persian landing-page draft.
- A pricing hypothesis with currency and regional eligibility explicitly marked `unverified` until reviewed.
- A payment plan that references the project's existing wallet contract without changing it.
- One measurable outcome to revisit (for example, qualified inquiries that become confirmed paid orders), its source, and a guardrail such as refunds, chargebacks, or misleading claims.
- Blockers, owner, and next state: `proposed`, `approved`, `implemented`, `measured`, or `rejected`.

Do not use views, impressions, generated copy quality, or issue creation as proof of revenue. Revisit mature outcomes after the agreed observation delay; missing analytics or immature orders remain `unknown`.

## Wallet and payment boundary

The current wallet modules require a server-calculated final amount, a persisted unique order ID, explicit customer confirmation, and a verified destination that can load the order server-side. A redirect is not payment confirmation. Do not send amounts in query parameters, trust a browser return as proof, store payment credentials in issues, or enable live payment while destination resolution and order lookup are unverified.

Before a proposed offer can accept money, confirm merchant/provider eligibility for the relevant region, supported currency, settlement and refund paths, fees, and any escrow requirements. The opportunity engine may describe an integration plan but cannot create a merchant account, hold funds, approve a transfer, or claim that a provider is supported.

## Automation design and current status

The intended first Automation is a daily, once-per-day opportunity planner in an authorized private operations repository. It should read only registered active projects, use least-privilege GitHub read tools plus a private issue-writing destination, and produce one idempotency-checked proposal per project. Separate implementation and outcome-assessment Automations should be added only when their required write scopes and analytics sources are available.

Current environment status: external market search, analytics, social publishing, outreach, image generation, e-signature, payment-provider, and production-deploy connectors are not available in the Automation tool catalog. The attempted cloud Automation creation was rejected because Copilot cloud agent is not enabled for the selected repository; no schedule is active. Do not substitute an Actions workflow or infer that a proposal has been implemented.
