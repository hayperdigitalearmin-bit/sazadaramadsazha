# Daramadsazha — Verified Project Status
Date: 2026-12-29

## Executive status

The project has a working bilingual storefront foundation, a connected Supabase backend, customer order intake, invoice lifecycle, and a manual payment-reconciliation path. It is **not yet ready for public customer launch or automatic payment collection**. The blockers are public-domain access, first administrator bootstrap, and a verified payment provider.

## Verified infrastructure

- GitHub repository: https://github.com/hayperdigitalearmin-bit/sazadaramadsazha
- CI fix PR #6 was merged. The main-branch Storefront CI run completed successfully; npm install and npm run build both passed.
- Invoice-link safety PR #13 was merged after its GitHub Actions build passed. The admin panel no longer displays the ing.ng profile URL as a customer invoice link; it warns the operator not to send an invoice until the public domain is verified.
- Vercel project: daramadsazha; latest deployment is READY, but the project reports live=false, deployment target is not production, and SSO protection is enabled for all non-custom domains.
- Vercel Git deployment context returned no linked projects. Automatic Git-to-Vercel deployment is therefore not verified, even though prior deployment records contain GitHub commit metadata.
- Supabase project daramadsazha is ACTIVE_HEALTHY in eu-central-1.
- Supabase has 13 public tables, all with RLS enabled, six migrations, and three active JWT-protected Edge Functions: admin-issue-invoice, customer-confirm-invoice, and admin-verify-payment.
- Vercel already has NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY configured for production, preview and development. No service-role key was exposed in the browser variables.
- The database currently contains 11 active service categories, 11 active services and 11 active custom-brief products.
- The order page supports customer signup/sign-in and authenticated order submission. The admin page supports final invoice issuance and manual payment reconciliation. The payment page reads the server-issued invoice and requires customer confirmation.
- Database inspection found zero Auth users, zero profiles, zero orders and zero storage buckets. No administrator account exists yet. The profile table defaults new users to the customer role; the authenticated client cannot update the role column.

## Payment safety

- The invoice lifecycle is implemented: admin issues invoice, customer confirms invoice, and an administrator can record a payment only after independently checking transaction reference and HTTPS evidence.
- Customer confirmation deliberately returns redirect_enabled: false. No provider checkout or signed payment webhook has been connected.
- The ing.ng payment page is a payment-details directory, not a payment processor or escrow service; its public description says funds move directly to the chosen bank/app/wallet and are not held or routed by ing.ng. Its documented payment.received webhook is for crypto arriving at a Pay Link wallet and is marked Pro. This does not establish a general bank/card processor or per-invoice reconciliation API.
- Do not mark an order paid based on a browser redirect, customer screenshot, or self-reported receipt.
- The admin panel now explicitly warns not to send invoice links until the public storefront is reachable.

## Domain and public access blocker

- daramadsaza.ing.ng is a subdomain under ing.ng, not an independently registered apex domain. This does not meet the owner's stated preference for a non-subdomain custom domain.
- Vercel has the hostname added but reports it as unverified. The current challenge is TXT host _vercel.ing.ng with value vc-domain-verify=daramadsaza.ing.ng,b3c9aacf82de76492b5a.
- The Vercel challenge is at the parent ing.ng zone, not under the user's daramadsaza.ing.ng subdomain. Do not change DNS, nameservers, or buy an unlock unless ing.ng support confirms in writing that the exact parent-level TXT record can be published for this Vercel verification.
- Official ing.ng docs describe custom DNS records/delegation as a one-time paid unlock per name. The owner has not approved any paid purchase.
- The Vercel vercel.app hostnames are subject to SSO protection. Do not disable SSO or expose a preview publicly without explicit approval.

## Next actions requiring owner participation

1. Decide on a real custom apex domain (not a hosted subdomain) and obtain control of its DNS. No purchase should be made without explicit approval.
2. Connect the GitHub repository in Vercel Settings → Git, or otherwise verify the current Git deployment integration. Do not change production settings without review.
3. Create the owner's first Supabase Auth user. The database currently has no users or admin profile. Keep the password private; never paste it into ChatGPT.
4. After the owner confirms the account email and explicitly approves admin assignment, promote that account through a trusted database operation. Never grant admin from the public signup form.
5. Choose a payment provider that is contractually available for the merchant's actual jurisdiction and supports unique invoice references plus signed server-to-server verification. Do not integrate a provider based only on marketing claims.
6. Only after the public domain and admin account are ready, test signup, order creation, invoice issuance, customer confirmation, payment verification, and delivery end-to-end.
7. Create a private storage bucket and least-privilege upload/download policies when customer file upload and delivery are implemented.

## Official references

- ing.ng agent/API and DNS documentation: https://www.ing.ng/agents
- ing.ng product description and payment model: https://www.ing.ng/
- Vercel custom-domain setup and verification: https://vercel.com/docs/domains/set-up-custom-domain
- Vercel domain ownership verification: https://vercel.com/docs/domains/working-with-domains/claim-domain-ownership

## Safety rules retained

- No paid upgrade, domain purchase, DNS change, provider signup, or money transfer was made.
- No passwords, service-role keys, private wallet keys or provider secrets were requested or committed.
- Payment redirects and automatic paid-state transitions remain disabled until a provider is verified.
