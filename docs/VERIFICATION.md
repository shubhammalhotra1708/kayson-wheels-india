# Draft verification

Verified locally on 5 December 2026.

## Automated

- TypeScript and production Vite build pass.
- ESLint passes.
- Five Vitest checks cover invalid contacts, OEM-specific requirements, catalogue requests, preserved URL selections and exports containing only fields relevant to the current enquiry route.
- npm installation audit reported zero vulnerabilities.

## Browser

- Inspected the actual homepage at desktop (1280px) and mobile (390px), including the full section composition.
- Checked the homepage, range, all three product pages, company, manufacturing and enquiry routes at 320px. Fixed the OEM headline overflow; the final narrow layout fits the viewport.
- Checked product → catalogue flow: Motorcycle chains is retained as product interest.
- Checked inline validation, first-invalid-field focus, catalogue review without an optional message, retained business details when switching routes, and OEM application/volume validation and review.
- The draft download action reaches its explicit local-draft status. The in-app browser did not expose a downloaded file path through its download-event API; the export text is covered by unit tests.
- Checked radio selection with arrow keys; focus remains on the selected radio after the route changes.
- Checked mobile menu opening and Escape dismissal, keyboard accordion activation and exclusive opening, and exhibition invitation dismissal.
- No broken loaded images or application console errors observed.

Screenshots from the browser are in local `artifacts/` (ignored by Git). The app is a draft with `noindex,nofollow`; delivery integration, factory media and client facts remain pending as recorded in `CLIENT-PENDING.md`.

## Deployment

Published on 5 December 2026 to https://kayson-wheels-india.vercel.app from public repository https://github.com/shubhammalhotra1708/kayson-wheels-india.

- Vercel production build completed successfully with the committed Vite configuration.
- Unauthenticated HTTPS checks return 200 for the homepage, direct product routes and the catalogue enquiry URL with product/exhibition query parameters.
- Deployed JavaScript, CSS and product imagery return 200 with the expected content types.
- The homepage response includes `X-Robots-Tag: noindex, nofollow`.
- Browser inspection confirms the approved homepage renders, the direct motorcycle chains page loads, and the catalogue enquiry selects Motorcycle chains and preserves the exhibition context.
- GitHub repository visibility is public and `main` is the default branch. The deployment was made with the CLI; automatic Git deployment remains pending Vercel GitHub app access, as described in the README.

## Client content update — 5 December 2026

- Added the confirmed 420 / 428 / 428H kit range and 420 / 428 / 428H / 10B / 8B chain range. Existing product URLs continue to work.
- Included the client's interim trust figures, Powered by brand wording, testing sequence, product strengths, founder/team copy and global aftermarket positioning. Sources and editable copy are recorded in `CONTENT-SOURCES.md`.
- Production build, TypeScript, ESLint, Prettier and all five enquiry tests pass. The export assertion now checks the expanded chain family's visible name.
- Inspected the homepage, About Us and Why K-TECH compositions at desktop size. Checked the mobile header and the new Certifications section at 390px.
- Checked the homepage, manufacturing, company, Why K-TECH, chains and kits pages at 320px: no document, heading, product-label or trust-figure overflow.
- The mobile Certifications link closes navigation, opens the manufacturing page and scrolls to the correct section. The catalogue link from Chains retains both the catalogue route and Chains selection in the enquiry form.
- Real factory footage, the team group photo and certificate files remain pending; no substitute factory/staff images or certificate badges were added. The February invitation and B2B enquiry behaviour are preserved.

## Product readability and navigation refinement

- Moved kit/chain series and front/rear sprocket labels below the product descriptions on homepage and range cards. Series now use 14px text on contrasting labels, with normal wrapping.
- Removed the manufacturing and company subsection jump menus. Disabled animated page scrolling while preserving direct section URLs with immediate positioning.
- Inspected the product cards at desktop and 390px mobile widths. Checked homepage, range, manufacturing and company at 320px: no horizontal overflow or series labels outside the viewport.
- Confirmed all five chain codes are rendered as individual visible labels; manufacturing/company subsection menus are absent and computed page scroll behaviour is `auto`.
- Added `MEDIA-PLAN.md` to distinguish configured media slots from proposed additions and record the remaining launch priorities.

## Unboxed product series and shorter enquiry form

- Replaced the series badges with bold type and red slash separators directly below each product heading, without borders or backgrounds. Removed the redundant visible series caption. At 320px, all five chain codes fit on the same line.
- Replaced four enquiry-type radio cards with a native select. Removed the extra OEM/dealer fields and the separate review screen. The single requirements field keeps route-specific prompts, and phone/location are optional.
- Checked validation and first-invalid-field focus, a valid OEM draft with phone/location blank, and catalogue switching with retained name/product/exhibition context and an optional message. Both valid paths reach the explicit unsent-download status. Email delivery remains unconfigured; setup options are documented in `ENQUIRY-DELIVERY.md`.
- Inspected desktop and narrow mobile layouts. Verified the form and product range have no horizontal overflow at 320px; each series has zero border and a transparent background.
- TypeScript/production build, ESLint, Prettier and all five updated enquiry tests pass. Existing draft indexing restrictions and immediate section scrolling are preserved. No pages were removed.

## Contacts, email endpoint and search — 6 December 2026

- Re-read the original website’s homepage, About, Contact and Quality Policy and the supplied Edward Sturm article. Replaced provisional packaging contacts with the two confirmed phone numbers, kaysoncycles@gmail.com and E-310, Phase IV-A, Focal Point, Ludhiana. Original source labels this the office address. Added address-based Google Maps directions in the footer, About and Enquire; no coordinates or named founder were invented.
- Removed the homepage Scroll to explore link and its unused component/styles. Preserved the hero headline/composition, product series typography, branding, exhibition invitation and immediate section positioning.
- Replaced local draft downloading with the server-side Gmail SMTP endpoint and Send enquiry UI. Tested incomplete-field focus and the actual unconfigured endpoint through the browser: no success message, details retained, working prefilled mailto fallback. Product FAQ → enquiry preserves the chain family and enquiry route.
- All 14 tests pass: five enquiry/context/export tests, two metadata/schema tests and seven server boundary tests. SMTP transport is mocked: recipient/sender/Reply-To, product/exhibition context, validation, origin, honeypot, payload limits, per-instance repeat limits, missing credentials, SMTP rejection and failed delivery responses. No actual inbox receipt has been verified because the app password is absent.
- TypeScript, production build, ESLint, formatting and diff checks pass. The build prerenders and verifies ten pages, corrected contacts, one H1 per page, canonical/indexing metadata, sitemap and absence of SMTP configuration in client assets.
- The earlier global draft noindex is removed for production content pages in response to the user’s search request. Preview/dev builds and enquiry/404 indexing exclusions remain. Generated business/product/breadcrumb/FAQ data matches the visible content; no reviews, ratings or offers were invented.
- Inspected the hero at desktop width and the form, office/directions section and product FAQ at 320px. No horizontal overflow observed. Opened a buyer FAQ and tested product context; checked the prerendered production product page, its metadata and hydrated mobile menu.
- Added permanent mappings from the original website’s named HTML pages to their relevant new routes. No original website, DNS, Google Business Profile, Search Console account or previous repository was modified. Gmail app password setup and real receipt/reply checks remain with the owner, as detailed in ENQUIRY-DELIVERY.md.

### Production routing/runtime correction

The first live probe caught Vercel normalizing `.html` before custom redirects and Node ESM rejecting an extensionless shared data import. Redirect sources now match the normalized paths, the shared import uses its emitted `.js` extension, and the build compiles/runs a separate Node ESM API smoke check. This check only submits invalid data and cannot send an email. Public route HTML, contacts, sitemap/robots and the real 404 were already verified over HTTPS; API and legacy routes are rechecked after the correction.

The corrected production deployment passed HTTPS checks: legacy auto-chains/contact-us HTML URLs resolve to the appropriate product/company section, the homepage contains the corrected contacts and permits indexing, robots/sitemap return 200, and an unknown URL returns 404. The live enquiry API returns JSON 400 for an invalid email and 405 for GET, confirming the function starts correctly without sending test mail. Gmail credentials and actual inbox/reply verification remain pending.
