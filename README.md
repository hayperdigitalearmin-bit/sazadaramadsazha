# Daramadsazha

Persian/English creative-services storefront built with Next.js.

## Current storefront

- Ten service categories with 30 concept cards for websites, stores, apps, Telegram bots and Mini Apps, games, music, video, and consulting.
- Space-inspired, responsive catalog with category filters and selectable service concepts.
- Project briefs and collaborator applications can be downloaded as local text files. They are not transmitted or stored by the site.
- Final prices, delivery dates, order intake, collaborator registration, and contract signing still require a connected backend.
- Online payment is disabled until the configured payment destination and server-side order lookup are verified. See [`wallet/README.fa.md`](wallet/README.fa.md).

## Development

```sh
npm install
npm run dev
```

Payment redirect contract tests:

```sh
node --test wallet/payment.test.mjs
```
