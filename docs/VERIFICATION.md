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
