# Free Hosting and Domain Plan

## Current facts
- The repository is a Next.js 15 application.
- Static export is configured; build output is `out/`.
- Cloudflare Pages officially supports Next.js static export with `npx next build` and output directory `out`.
- Cloudflare Pages supports custom domains, but an apex domain must be present as a Cloudflare zone with nameservers configured.
- The current `daramadsaza.ing.ng` is a free subdomain under `ing.ng`, not a separately registered root domain.
- The connected Cloudflare account did not expose a zone named `ing.ng` during the read-only check.

## No-cost path
1. Keep the application source in GitHub.
2. Connect the repository to Cloudflare Pages after the owner confirms the account and project.
3. Set build command to `npx next build`, output directory to `out`.
4. Use the generated `pages.dev` address only for preview/testing, not as the requested final non-subdomain domain.
5. Attach a custom domain only when the owner has DNS control and the provider confirms the domain can be pointed to Pages.

## Domain constraint
A free hosting plan does not automatically provide a free registered apex domain. A free third-level name such as `name.ing.ng` remains a subdomain. Avoid claiming that the current name meets the user's no-subdomain requirement. Do not buy a domain or pay for a DNS unlock without explicit approval.

## Launch gate
No production deployment or DNS change is made from this branch. Before launch, confirm domain control, build, route checks, mobile layout, form backend, admin authentication, payment destination and legal content.
