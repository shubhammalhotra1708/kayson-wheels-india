# K-TECH / Kayson Wheels India

First working B2B website draft. Rebuilt in this workspace from the approved first proposal, with the **Factory film layout** and **FROM OUR FLOOR. TO THE ROAD.** headline.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. `npm run build` creates `dist/`; `npm run preview` serves that build locally. A production host must rewrite application routes to `index.html`.

```sh
npm run typecheck
npm run lint
npm test
npm run build
```

React + TypeScript + Vite keeps the draft small and maintainable. React Router provides addressable range, product, manufacturing, company and enquiry views. Fonts are self-hosted through Fontsource. No external image requests or inherited application code are used.

## Content and assets

- `src/data.ts`: product families, product details, benefit copy, provisional contacts, media and exhibition toggle.
- `src/components/CompanyContent.tsx`: testing, certifications/documentation, founder and team sections. `/why-ktech` presents the product strengths.
- `src/enquiry.ts`: typed enquiry routes, query selection, validation and local export.
- `public/images/kayson/`: copied handoff assets used by the application.
- `docs/design-handoff/`: the full, preserved reference package. Its HTML is reference material, excluded from the application bundle.
- `docs/CLIENT-PENDING.md`: facts and assets needed before launch.
- `docs/CONTENT-SOURCES.md`: the latest client pointers and interim copy sources, including the 420 / 428 / 428H / 10B / 8B chain range and client-supplied trust figures.
- `docs/MEDIA-PLAN.md`: media placements, factory shoot guidance, existing image/video configuration and remaining launch priorities.

The previous repository was not used or modified.

## Deployment

Public repository: https://github.com/shubhammalhotra1708/kayson-wheels-india

Live review draft: https://kayson-wheels-india.vercel.app

Deploy to Vercel using the Vite preset and Node.js 22. The checked-in `vercel.json` builds `dist/` and rewrites application routes to `index.html`, so direct product and enquiry links work. Vercel serves existing static files before the route fallback.

The deployment remains a review draft: search indexing is disabled in both page metadata and the `X-Robots-Tag` response header. Remove both restrictions when the final public launch is approved. Enquiry delivery remains pending.

The first production deployment was published with the Vercel CLI. Automatic GitHub deployments are not connected yet: Vercel could not access the repository through its Git integration. Open [project Git settings](https://vercel.com/shubhammalhotra1708s-projects/kayson-wheels-india/settings/git), authorize the Vercel GitHub app for this repository, and connect `shubhammalhotra1708/kayson-wheels-india` with production branch `main`.

Until that connection is enabled, publish updates from this linked workspace with `vercel deploy --prod`. No environment variables are required for the current draft. `.vercel/` is local project linkage and is excluded from Git; `docs/` is excluded from CLI deployment uploads.

## Enquiry behaviour

Dealer/distributor, OEM, product and catalogue routes have distinct context. Product and catalogue links pass the selected product through URL query parameters. Business details survive internal navigation in React memory; refreshing clears them. No personal details are written to browser storage or sent over the network.

The form uses compact enquiry/product dropdowns and one requirements field across all routes. Name, business and email are required; phone and location are optional. A requirements message is required except for catalogue requests. OEM application/specification/volume details can be included in that single message.

Validation leads directly to a plain-text local download, with no separate review step. The form explicitly says nothing is sent. Email delivery is not configured. See `docs/ENQUIRY-DELIVERY.md` for the recommended Vercel/email setup and SMTP alternative.

## Future factory media

Set `media.hero.video` to an approved local MP4 path and `media.hero.isFactory` to `true`; replace `poster` with a real factory poster. Supply `mobileVideo` for the mobile crop. The component adds a working pause/play control only when footage is configured. It uses a still for reduced-motion, data-saving and mobile sessions without a mobile film, handles playback/load failure and pauses when reduced-motion is enabled. The current inverted product treatment follows the approved reference and is removed by `isFactory`.

Set `media.manufacturing.image` and `isFactory` to swap the product macro for real plant photography. Preserve the current wide composition and text-safe area. The supplied production concept is a muted inline 12–16 second loop: plant → actual production/assembly → inspection/people → finished product/dispatch.

Disable the removable February invitation with `exhibition.enabled = false`. No dates, year, venue, stand or QR destination have been invented.

## Draft metadata

The draft has page titles, description, Open Graph copy, a favicon and `noindex,nofollow`. Confirm the final domain before adding canonical/OG URLs, a sitemap and exhibition QR code; remove `noindex` only for an approved public launch. Contact links use the packaging details provisionally.
