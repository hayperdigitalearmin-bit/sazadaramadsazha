# Mini-app concept package — 2026-12-27
## Product
Daramadsazan Space — «راهنمای انتخاب خدمت دیجیتال»

## Problem and audience
کاربر در میان دسته‌های خدمات دیجیتال نمی‌داند برای نیاز خود از کجا شروع کند. مخاطب اصلی صاحبان کسب‌وکار کوچک، فریلنسرها و افراد 18+ هستند.

## Research and market evidence (2026-12-27)
- Short-form video is a strong discovery format: DoubleVerify's 2026 global study published 2026-10-14 reports strong consumer response to short-form video. This supports concise discovery UX, not a claim of guaranteed conversion: https://doubleverify.com/company/newsroom/global-study-social-is-reshaping-the-path-to-purchase-as-consumers-embrace-short-form-video-and-human-influencers
- Buffer offers a free tier and a structured idea/content planning workflow; this indicates adjacent demand for simple creator/business workflows, not direct demand validation for this product: https://buffer.com/pricing
- The current Daramadsazan Space repository description supplied for this project states a Next.js digital-services marketplace with 12 main categories, subcategory templates, collaboration and contract pages. The collaboration form is a non-persistent prototype; online payments and admin identity verification are not active.
- No reliable public competitor evidence was retrieved that proves willingness to pay for this exact guided service-selection mini-app. Validate with interviews and a no-payment waitlist before investing further.

## Competitor landscape
Adjacent alternatives: service directories, freelance marketplaces and content/planning tools. Differentiate through a Persian-first guided brief, transparent scope checklist and exportable request summary. Do not claim exclusive inventory or verified providers.

## Value proposition
Turn an unclear need into a structured service brief in under five minutes; help the user identify the relevant category and questions to ask before contacting a provider.

## Age suitability
18+. Do not collect data from children. No sensitive personal data required.

## Pages and UX flow
1. Welcome and explicit privacy note.
2. Choose a goal (website, app, automation, design, media, other).
3. Guided questions with skip options.
4. Suggested category/subcategory based on deterministic rules.
5. Scope checklist and estimated complexity band (not a price quote).
6. Review and export a local brief (JSON/PDF in a later implementation).
7. Optional contact CTA linking to the existing public site; do not imply a persisted server-side lead unless implemented.

## MVP features
- Static taxonomy sourced from the repository's 12 categories.
- Rule-based question flow.
- Client-side draft state only.
- Accessible RTL interface, keyboard navigation, reduced-motion support.
- Clear statement that recommendations are guidance, not a provider match or binding offer.
- No login, tracking, payments, upload, or server persistence in MVP.

## Revenue model and suggested pricing
Free guided brief. Later, after validating demand and lawful provider operations, test a fixed-fee professionally reviewed brief or clearly disclosed lead-introduction fee. No prices should be published until costs, consumer terms, refunds and provider fulfilment are defined. No guaranteed revenue.

## Technical architecture
Next.js App Router, TypeScript, server-rendered static category taxonomy, client-side wizard state. Keep MVP stateless. No database or API required initially. If server persistence is later added: authenticated API, consent record, retention policy, deletion route and rate limits.

## Data model
Local-only draft:
- goal: enum
- categoryId: string
- answers: Record<string, string | string[]>
- createdAt: ISO timestamp
- schemaVersion: integer
No names, email, phone, address, wallet, or sensitive fields.

## API
None in MVP. Future optional POST /api/briefs must require explicit consent, validate input, rate-limit, minimize retention and provide deletion/export controls.

## Privacy, security and accessibility
- Data minimization; local-only state by default.
- No analytics cookies by default.
- Escape/render user text safely; validate enums.
- WCAG-oriented contrast, visible focus, labels, screen-reader status announcements.
- Respect prefers-reduced-motion.
- Clear privacy notice and contact details before any future server storage.

## Roadmap
1. Verify exact category taxonomy and current Next.js version.
2. Build static wizard and deterministic mapping.
3. Add unit tests for every branch and invalid answer.
4. Test mobile RTL, keyboard, screen reader and reduced motion.
5. Conduct 10–15 user interviews; record only consented, anonymized feedback.
6. Measure completion rate and category-selection clarity before any monetization.

## Success metrics
Wizard completion rate, median completion time, percentage of users who understand the next step, user-reported usefulness, accessibility defects. No conversion or revenue claim until measured.

## Risks and mitigations
- Misclassification: show rationale and allow category override.
- Implied endorsement: state no provider verification/matching.
- Consumer confusion: no binding quote or guaranteed delivery.
- Privacy: local-only MVP; no unnecessary personal data.
- Legal: review consumer, advertising, privacy and marketplace obligations in target jurisdictions before lead fees or provider introductions.

## Status and implementation boundary
This is a design/technical brief only. No application code, database, API, payment flow, provider verification or live marketplace capability is claimed as implemented.
