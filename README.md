# K-TECH / Kayson Wheels India

First working B2B website draft. Rebuilt in this workspace from the approved first proposal, with the **Factory film layout** and **FROM OUR FLOOR. TO THE ROAD.** headline.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. `npm run build` creates `dist/`; `npm run preview` serves that build locally. The build prerenders each route to static HTML; Vercel clean URLs serve those files directly. Unknown routes use the generated 404 page.

```sh
npm run typecheck
npm run lint
npm test
npm run build
```

React + TypeScript + Vite keeps the draft small and maintainable. React Router provides addressable range, product, manufacturing, company and enquiry views. Fonts are self-hosted through Fontsource. No external image requests or inherited application code are used.

## Content and assets

- `src/data.ts`: product families, product details, benefit copy, confirmed website contacts, media and exhibition toggle.
- `src/components/CompanyContent.tsx`: testing, certifications/documentation, founder and team sections. `/why-ktech` presents the product strengths.
- `src/enquiry.ts`: typed enquiry routes, query selection, validation and email text.
- `public/images/kayson/`: copied handoff assets used by the application.
- `docs/design-handoff/`: the full, preserved reference package. Its HTML is reference material, excluded from the application bundle.
- `docs/CLIENT-PENDING.md`: facts and assets needed before launch.
- `docs/CONTENT-SOURCES.md`: the latest client pointers and interim copy sources, including the 420 / 428 / 428H / 10B / 8B chain range and client-supplied trust figures.
- `docs/MEDIA-PLAN.md`: media placements, factory shoot guidance, existing image/video configuration and remaining launch priorities.

The previous repository was not used or modified.

## Deployment

Public repository: https://github.com/shubhammalhotra1708/kayson-wheels-india

Live review draft: https://kayson-wheels-india.vercel.app

Deploy to Vercel using the Vite preset and Node.js 22. The checked-in `vercel.json` builds `dist/` and enables clean URLs. The build creates crawlable HTML for every public route and a real static 404 page; the Vercel function serves `/api/enquiry`.

Following the user’s SEO request, production content pages permit indexing. Development and Vercel preview builds remain excluded; enquiry and 404 pages have `noindex, follow`. A sitemap, robots.txt, unique page metadata, canonical/social URLs and structured business/product/FAQ data are generated with the initial HTML. This permits crawling; it does not guarantee ranking or AI citations.

The first production deployment was published with the Vercel CLI. Automatic GitHub deployments are not connected yet: Vercel could not access the repository through its Git integration. Open [project Git settings](https://vercel.com/shubhammalhotra1708s-projects/kayson-wheels-india/settings/git), authorize the Vercel GitHub app for this repository, and connect `shubhammalhotra1708/kayson-wheels-india` with production branch `main`.

Until that connection is enabled, publish updates from this linked workspace with `vercel deploy --prod`. Set `GMAIL_APP_PASSWORD` to activate email sending. `SMTP_USER` is optional and defaults to `kaysoncycles@gmail.com`. See `docs/ENQUIRY-DELIVERY.md`. `.vercel/` is local project linkage and is excluded from Git; `docs/` is excluded from CLI deployment uploads.

## Enquiry behaviour

Dealer/distributor, OEM, product and catalogue routes have distinct context. Product and catalogue links pass the selected product through URL query parameters. Business details survive internal navigation in React memory; refreshing clears them. No personal details are written to browser storage. Submitting sends them to the server for email delivery.

The form uses compact enquiry/product dropdowns and one requirements field across all routes. Name, business and email are required; phone and location are optional. A requirements message is required except for catalogue requests. OEM application/specification/volume details can be included in that single message.

The one-step Send enquiry action posts to `/api/enquiry`, which validates and sends a plain-text email to the fixed destination `kaysoncycles@gmail.com`. SMTP credentials stay on the server. Success appears only after SMTP acceptance; errors preserve the entered details and provide a prefilled email fallback. Without `GMAIL_APP_PASSWORD`, the endpoint returns unavailable and never claims a successful submission. See `docs/ENQUIRY-DELIVERY.md` for activation and final inbox verification.

## Future factory media

Set `media.hero.video` to an approved local MP4 path and `media.hero.isFactory` to `true`; replace `poster` with a real factory poster. Supply `mobileVideo` for the mobile crop. The component adds a working pause/play control only when footage is configured. It uses a still for reduced-motion, data-saving and mobile sessions without a mobile film, handles playback/load failure and pauses when reduced-motion is enabled. The current inverted product treatment follows the approved reference and is removed by `isFactory`.

Set `media.manufacturing.image` and `isFactory` to swap the product macro for real plant photography. Preserve the current wide composition and text-safe area. The supplied production concept is a muted inline 12–16 second loop: plant → actual production/assembly → inspection/people → finished product/dispatch.

Disable the removable February invitation with `exhibition.enabled = false`. No dates, year, venue, stand or QR destination have been invented.

## Search and location

`src/seo.ts` supplies per-page titles, descriptions, canonical/social URLs and structured data. `scripts/prerender.mjs` renders static HTML and generates sitemap/robots files. `scripts/verify-build.mjs` checks the initial HTML, contacts, metadata, sitemap and that SMTP configuration stays out of client assets. The build also compiles the API as Node ESM and runs `scripts/verify-api.mjs` to catch production import-resolution failures outside the frontend toolchain. See `docs/SEO-AEO.md` for query targets, applied article advice and the owner’s Search Console/Business Profile tasks.

`SITE_URL` defaults to `https://kayson-wheels-india.vercel.app`. Set it to the final origin only when that domain serves this application, then redeploy. `SITE_INDEXABLE=false` can temporarily disable indexing; Vercel previews do so automatically.

Contacts now match the original website and user confirmation: +91 99150 00549, +91 89680 95777, kaysoncycles@gmail.com, E-310, Phase IV-A, Focal Point, Ludhiana 141010. Google Maps directions use this published office address without invented coordinates. Confirm if visitor directions should use a different plant gate. The exhibition QR remains pending final domain/event details.
