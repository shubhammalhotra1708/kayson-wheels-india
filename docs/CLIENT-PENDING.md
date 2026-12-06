# Before public launch

The implementation preserves the first approved proposal, its Factory film composition and the B2B audience. The full handoff is in `design-handoff/`.

## Assets

- Approved transparent/vector K-TECH master logo and exact master red. Current logo is the supplied JPEG crop on black.
- Real factory footage: a muted 12–16 second loop, wide desktop framing with left text space, a mobile crop and poster fallback.
- Real plant, production, inspection, people and dispatch photographs. Current hero and manufacturing images are visibly product imagery, not factory photographs.
- Employee group photograph for the Our Team section. Add it through `media.team` in `src/data.ts`; the team copy already appears without a placeholder image.
- Certificate files and their names/details. The Certifications section currently invites requests for relevant quality documentation; no named certificates or accreditation badges have been invented.
- High-resolution product and packaging photographs. Supplied box artwork contains “OEM quality” as artwork; it has not been used as certification evidence.

## Facts and commercial content

- Contacts are now confirmed from the original website and the user’s 6 December instruction: **+91 99150 00549**, **+91 89680 95777**, **kaysoncycles@gmail.com**, **E-310, Phase IV-A, Focal Point, Ludhiana 141010**. Directions use that published office address. Confirm if visitors need a different plant gate or an exact verified Maps place pin.
- Confirm final domain and legal business details. A temporary deployment can be used for draft review.
- Review interim company/founder copy, **50 lakh+ chains sold**, **40+ years of trust** and fully automatic manufacturing wording. These client pointers are included at the user's request for the review draft; source dates still conflict, so no exact founding year is used. See `CONTENT-SOURCES.md`.
- Complete catalogue, actual fitments and product-specific specifications. The client-confirmed range now includes **420 / 428 / 428H** kits and **420 / 428 / 428H / 10B / 8B** chains. The existing chain URL is retained and its display name is now Chains, covering the additional series without assigning motorcycle fitments.
- Confirm pricing discussions, territory policy and supply arrangements. No consumer prices, guaranteed margins/availability or retail checkout appear.
- Confirm scope of prospective OEM work. No existing OEM customers, production capacities or technical capabilities are promised.
- Provide certificate documents, client logos and testimonials before adding those materials. Review all interim marketing claims before final launch.

## Enquiry delivery

- The recipient is confirmed: **kaysoncycles@gmail.com**. The Vercel endpoint and Gmail SMTP transport are implemented. The owner must add **GMAIL_APP_PASSWORD** securely to Vercel Production and redeploy. See `ENQUIRY-DELIVERY.md`.
- Verify an actual enquiry arrives and Reply-To works after credential setup. Missing configuration returns an honest error with an email fallback; no actual inbox delivery has been claimed. A short use-of-details notice is included; the owner should review it for the business’s policies.

## Exhibition

- Confirm event name, February year, venue, dates, hall and stand.
- Current invitation only says “Let’s meet in February” and can be dismissed or disabled in `src/data.ts`.
- Confirm final domain and exhibition landing destination before generating a QR code. None has been generated.

## Release

- Confirm company/contact/product copy and media rights.
- Activate the email credentials, test received enquiries and review the privacy notice.
- Production indexing is enabled in response to the user’s SEO request. Canonical/social URLs and sitemap use the current Vercel origin. Connect the final business domain, set SITE_URL and redeploy, then verify Search Console/Bing indexing and Google Business Profile consistency.
- Public routes now have prerendered HTML and Vercel clean URLs, with a static 404 for unknown paths. Connect the Vercel GitHub app to enable automatic deployments from `main` (see README).
