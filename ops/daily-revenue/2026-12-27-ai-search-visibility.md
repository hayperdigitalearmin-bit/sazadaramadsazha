# Daily revenue branch — 2026-12-27
## Project registry snapshot
- Product: Daramadsazan Space, bilingual (Persian/English) digital-services marketplace and creative studio.
- Existing offer: quote-based website/app/Telegram/game/music/video/design/marketing/consulting and payment-integration service categories; existing PRs propose a larger data-driven catalog and talent/contract pages.
- Buyer groups: small businesses, founders, creators, online sellers and teams needing scoped digital delivery.
- Public URL: https://daramadsaza.ing.ng (custom domain pending verification); Vercel preview: https://daramadsazha.vercel.app (account SSO protection may apply).
- Implementation status: GitHub repository connected to Vercel project `daramadsazha`; latest deployment state READY but project reports `live: false`, and the custom domain is unverified. Main branch is behind the large catalog work in open PR #5. Existing forms are prototypes/local-only; admin authentication and live payment flow are not production-ready.
- Scope classification: only this marketplace is confirmed active by the connected Vercel workspace. Other repositories in the connected GitHub account are not treated as active projects until a distinct product, deployment or current offer is verified. Wallet/token repositories are not assumed to be businesses.
- Baseline inspected: main commit `2bd68b31c3c3f6f27ca46a68df65f49820855241`; open PR #5 and its changed files were inspected. This document-only branch does not depend on merging other PRs.

## Today's single distinct revenue branch
**AI-search visibility / Generative Engine Optimization (GEO) audit for one-location service businesses.**
This is a new, narrow service under marketing/SEO—not another generic website build, AI-video offer, or full monthly SEO retainer.

### Buyer, problem and deliverable
- Buyer: Persian- or English-speaking local service businesses with an existing website (clinics, repair services, consultants, studios, professional services), initially one location.
- Problem: pages may be crawlable but do not clearly answer high-intent buyer questions; entity details, service coverage, structured data and evidence are inconsistent, so search engines and AI answer systems may omit or misrepresent the business.
- Deliverable: a fixed-scope 5–7 page audit pack: technical crawl/indexability checklist; 10 buyer-question query set; competitor citation/coverage comparison; entity and NAP consistency review; title/meta/H1 and FAQ recommendations; JSON-LD validation notes; prioritized 30-day action plan; baseline screenshots/links. No ranking or AI citation guarantee.
- Optional implementation after customer approval: implement the agreed metadata, FAQ and valid schema on the customer's existing site; separate quote, staging preview and customer acceptance.

### Workflow
1. Intake: public URL, service area, language, top 3 services, 3 priority customer questions. Do not collect passwords.
2. Crawl public pages; inspect indexability, sitemap, robots, canonical, page titles, headings, internal links, performance and structured-data validity.
3. Build a small manual query set across ordinary search and supported AI answer surfaces; record date, prompt and observed citations. Treat outputs as snapshots, not rankings.
4. Compare 3–5 direct competitors in the same service area; identify unanswered questions, thin pages, missing proof and inconsistent entity details.
5. Deliver prioritized report with evidence links and 30-day plan; review with buyer.
6. If separately commissioned, create a staging-only implementation, request approval, and hand off changes. No production edits or guaranteed outcomes.

### Tools and cost assumptions
- Browser/manual search and Google Search Console supplied by the customer: $0 tool cost; access is read-only and customer-owned.
- Screaming Frog free tier (up to 500 URLs) or a free crawler alternative; use the free quota only.
- Schema.org validator and Google Rich Results Test: free public validators.
- PageSpeed Insights: free public test.
- Spreadsheet/report template and GitHub docs: free.
- Any paid rank tracker, SEO API, AI usage, premium crawler or stock asset is excluded unless separately approved. Free-tier limits and provider terms must be rechecked at delivery.
- Human review remains mandatory; no automated tool result is sold as proof of ranking or AI inclusion.

### Price hypothesis (not a published price)
- Starter audit: USD 79–149 equivalent for one domain, one location, up to 5 key pages, 10 buyer questions and one revision.
- Audit + implementation: separate scope-based quote; hypothesize USD 199–399 equivalent for up to 5 pages after inspection.
- Test willingness to pay with 5 qualified discovery conversations before fixing a public price. Local currency, tax, payment availability and compliance need separate review.
- Margin logic: fixed scope and templated evidence report keep labor bounded; target 2–4 hours for audit-only. Main risks are scope creep, rapidly changing AI answer outputs, third-party access limitations, and buyer expectation of guaranteed rankings.

### Landing-page copy (Persian)
**عنوان:** بفهمید مشتریان شما را در جست‌وجو و پاسخ‌های هوش مصنوعی چگونه پیدا می‌کنند.
**زیرعنوان:** یک بررسی مستند از صفحات سایت، پرسش‌های واقعی مشتریان، رقبای محلی و داده‌های ساختاریافته؛ همراه با برنامه اقدام اولویت‌بندی‌شده. بدون وعده رتبه یا نمایش تضمینی در پاسخ‌های هوش مصنوعی.
**CTA:** درخواست بررسی اولیه
**محدوده:** یک وب‌سایت، یک محدوده جغرافیایی، حداکثر پنج صفحه و ده پرسش مشتری. پیش از هر اصلاح، گزارش و هزینه جداگانه تأیید می‌شود.

### FAQ
- آیا رتبه اول گوگل یا معرفی در ChatGPT را تضمین می‌کنید؟ خیر. این گزارش وضعیت قابل مشاهده را ثبت می‌کند و اقدام‌های فنی/محتوایی را اولویت‌بندی می‌کند؛ نتیجه به عوامل بیرونی وابسته است.
- آیا رمز سایت لازم است؟ برای ممیزی خیر. برای اجرای تغییرات، دسترسی محدود و موقت فقط پس از قرارداد و تأیید جداگانه لازم است.
- آیا هزینه ابزار جداگانه دارد؟ بسته پایه فقط از ابزارهای رایگان و سهمیه رایگان استفاده می‌کند؛ هر هزینه احتمالی پیش از انجام اعلام و تأیید می‌شود.
- تحویل چه زمانی است؟ زمان دقیق پس از بررسی حجم صفحات و تأیید سفارش اعلام می‌شود؛ در این فرضیه، هدف عملیاتی ۳ تا ۵ روز کاری است، نه تعهد قطعی.
- آیا اجرای تغییرات در قیمت است؟ خیر؛ ممیزی و پیاده‌سازی دو دامنه کاری جدا هستند.
- آیا گزارش به معنی تأیید گوگل یا یک موتور هوش مصنوعی است؟ خیر؛ تحلیل مستقل و snapshot تاریخ‌دار است.

### SEO metadata
- Persian title: ممیزی سئو و دیده‌شدن در جست‌وجوی هوش مصنوعی | درآمدسازها
- English title: AI Search Visibility Audit for Local Businesses | Daramadsazan Space
- Persian description: بررسی فنی و محتوایی سایت، پرسش‌های مشتریان، رقبای محلی و داده‌های ساختاریافته؛ همراه با برنامه اقدام مستند، بدون تضمین رتبه.
- English description: A scoped, evidence-led AI search visibility and local SEO audit with competitor gaps, structured-data checks and a prioritized action plan—no ranking guarantees.
- Suggested path: `/services/marketing/ai-search-visibility/` (only after the catalog PR is merged and route conventions are confirmed).
- Keywords: ممیزی سئو محلی، دیده‌شدن در جست‌وجوی هوش مصنوعی، GEO audit, AI search visibility, local SEO audit, schema markup.

### Wallet/payment routing — safe state
- Requested preferred destination remains https://www.daramadsaza.ing.ng, but it is not an activated checkout.
- Current custom domain verification is pending; no order endpoint or live payment verification was proven in this run.
- Keep payment CTA disabled or use a clearly labelled “request a quote” form until the buyer's final quote, unique order reference, merchant eligibility and server-side provider verification are implemented and tested.
- Any future handoff must be order-specific and server-authoritative; verify amount/currency/state server-to-server. Browser redirects are not payment proof.
- Noncustodial only: the customer pays directly to a verified provider or their own wallet; the platform never holds, forwards or moves customer funds. Never request seed phrases/private keys. No endpoint activation, custody, payout or wallet transfer.

## Collaborator acquisition — separate workflow for this project
### Ranked provider/program shortlist (official sources)
1. **Supabase Solution Partner — high relevance.** The marketplace proposes client implementation services and may use Supabase for future intake/auth/data; the program explicitly welcomes agencies and consultancies. Catalog listing is stated as free; applications are reviewed and the official page says review is usually about a week. Status: application not submitted; product readiness and public portfolio are weak. Apply only after a truthful project capability summary is ready: https://supabase.com/partners
2. **Cloudflare for Startups — medium relevance.** Potential fit if the static storefront and future edge delivery are part of a qualifying startup. The official page advertises tiered credits and criteria; eligibility and current country restrictions must be checked before applying. Status: investigate only, no credits assumed: https://www.cloudflare.com/startups/
3. **Vercel for Startups — medium relevance.** Existing hosting provider, but current app reports live=false and uses a preview project; program suitability is unproven. Review current criteria and submit only if eligible: https://vercel.com/startups
4. **Canva partnerships — low/blocked for now.** Canva's help page says new brand, marketing and sponsorship programs are currently closed; Canvassador affiliate applications are also currently closed. Recheck later; do not present this as an available affiliate route: https://www.canva.com/help/canva-partnerships/ and https://www.canva.com/help/canva-affiliate-marketing-program/
5. **Figma affiliate listing — exploratory only.** A PartnerStack marketplace listing describes a referral program, but confirm current terms, geographic payout options and official affiliation before relying on it. No earnings assumed: https://market.partnerstack.com/page/figma

### Outreach status and message drafts
No emails were sent today. No verified public organizational inbox with a clearly appropriate direct partnership route was confirmed for the highest-fit Supabase/Cloudflare/Vercel program paths; use their official application pages rather than guessing email addresses. At most two messages may be sent on a future run if a verified public organizational address and clear relevance are established.

**Supabase Solution Partner application draft (non-binding):**
“We are developing Daramadsazan Space, a bilingual digital-services marketplace and delivery studio. Our intended services include scoped website, automation and integration work for small businesses and creators. We are evaluating Supabase for future project intake and client-approved application backends. We would like to understand the Solution Partner requirements, evidence expected for an early-stage applicant, and whether a small studio with a public demo and documented delivery process can apply before it has a large client portfolio. We are not claiming an existing integration or partnership. Thank you.”

**Cloudflare Startup application draft (non-binding):**
“Daramadsazan Space is an early-stage bilingual digital-services marketplace. We currently have a static storefront prototype and are evaluating Cloudflare Pages and edge services for a low-cost, secure launch. Please clarify the current startup eligibility requirements, supported jurisdictions, and which products are eligible for credits. We will not assume credits or enable paid services unless approved.”

### Designer and marketer public application brief
- Roles: (A) UI/brand designer for Persian/English service pages and conversion assets; (B) SEO/GEO content strategist for buyer-question research, on-page content and evidence-led audits.
- Evidence: portfolio links, 2–3 relevant examples, role-specific contribution, tools used, availability/time zone and references if voluntarily supplied. No identity document or sensitive data at initial application.
- Trial task: designer—one responsive hero/service-card concept using a supplied public brief; marketer—rewrite one sample service page and propose 10 buyer-intent questions with sources. Trial must be limited, non-production and clearly described; compensation for any commercial use of trial work must be agreed beforehand.
- Deliverables: editable source file, exported preview, rationale and handoff notes (designer); keyword/query map, page draft, source list and measurement plan (marketer).
- Evaluation (100): relevance 25, craft/accuracy 25, accessibility/localization 15, evidence/research quality 20, communication and handoff 15.
- Collaboration: remote, milestone-based, no repository/hosting/wallet/admin/customer-data access; use sanitized sample content.
- Compensation: negotiable and not promised; scope, rate, tax and payment method must be agreed separately before any work begins.
- Intake fields proposal: role, display name, public portfolio URL, experience summary, tools, timezone, availability, preferred collaboration mode, consent to contact, privacy notice. Build a secure backend and retention/deletion policy before collecting real submissions.

### Draft contract clause checklist (not legal advice; jurisdiction review required)
Use placeholders [legal entity/name], [jurisdiction], [scope], [milestones], [fee], [currency], [acceptance period], [IP schedule], [data categories], [termination notice], [dispute forum].
- Services/freelance: define scope, exclusions, deliverables, milestones, objective acceptance criteria, revision count, change control, invoicing, taxes, expenses, termination and handover.
- Commission: define qualified lead, attribution window, exclusions, calculation base, payment trigger, refund/chargeback treatment, reporting and audit, expiry and no guaranteed income.
- Partnership: define non-exclusive relationship unless separately agreed, responsibilities, no authority to bind the other party, brand/IP permissions, confidentiality, data boundaries, termination and dispute handling.
- NDA: define confidential information and exclusions, permitted purpose, safeguards, compelled disclosure, duration, return/deletion and no license grant.
- IP: identify pre-existing materials, commissioned deliverables, assignment or license only after agreed payment/conditions, third-party/open-source assets, moral rights where applicable, portfolio permissions and source-file handoff.
- Never accept, sign, e-sign, promise compensation/revenue share or represent a draft as binding. Qualified local counsel must review jurisdiction-specific consumer, privacy, tax, IP and contractor status issues.

## Daily ledger — 2026-12-27
| Field | Status |
|---|---|
| Project | Daramadsazan Space |
| One revenue idea | AI-search visibility / GEO audit for one-location service businesses |
| Market evidence | Upwork Nov 2026: AI SEO showed consecutive contract growth in October; AI developer led AI searches in November; AI video and creator-style UGC remain high-interest but are not today's selected branch. Fiverr 2026 guide: GEO is a newer service category; AI-related work share rose; human editing remains part of AI-video fulfillment. |
| Competitor gap | Public competitor packages commonly sell ongoing $300+/month local SEO or $1,000+/month GEO retainers; a transparent, low-commitment, evidence-only one-off audit is a testable lower-risk entry offer. Competitor prices are observations, not a market average. |
| Implementation | New documentation-only branch/PR; no production code, price, auth, schema, payment or deployment changes. |
| Tools/cost | Free crawler/validators/PageSpeed/spreadsheet; paid tools excluded. |
| Payment | Inactive; domain unverified; noncustodial direct-provider model only after verification. |
| Collaborators | Supabase Solution Partner (high), Cloudflare Startup (medium), Vercel Startup (medium), Canva programs (closed), Figma listing (unverified exploratory). |
| Outreach | 0 sent; two application drafts in this document; no inbox guessing. |
| Contracts | Draft clause checklist included; requires local legal review. |
| Blockers | Verify custom domain/DNS; resolve open PR stack; validate site build and public route; production auth, intake storage/privacy, order endpoint and payment provider verification remain absent. |

## Market evidence sources (checked 2026-12-27)
- Upwork Monthly Hiring Insights, November 2026: https://www.upwork.com/research/upwork-monthly-hiring-insights-november-2026
- Upwork Monthly Hiring Insights, October 2026: https://www.upwork.com/research/upwork-monthly-hiring-insights-october-2026
- Fiverr AI skills in demand, 2026: https://www.fiverr.com/resources/guides/business/ai-skills-in-demand
- Earn SEO local SEO/GEO package examples: https://www.earnseo.com/local-seo/
- Do It Right AI search visibility package examples: https://doitright.agency/services/ai-search-visibility/
