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

- Confirm packaging contacts: **+91 97792 67764**, **kaysonwheels@gmail.com**, **B-35A, Phase V, Focal Point, Ludhiana 141010**. Alternate details in the old website/client draft are recorded in the handoff and have not been mixed into this draft.
- Confirm final domain and legal business details. A temporary deployment can be used for draft review.
- Review interim company/founder copy, **50 lakh+ chains sold**, **40+ years of trust** and fully automatic manufacturing wording. These client pointers are included at the user's request for the review draft; source dates still conflict, so no exact founding year is used. See `CONTENT-SOURCES.md`.
- Complete catalogue, actual fitments and product-specific specifications. The client-confirmed range now includes **420 / 428 / 428H** kits and **420 / 428 / 428H / 10B / 8B** chains. The existing chain URL is retained and its display name is now Chains, covering the additional series without assigning motorcycle fitments.
- Confirm pricing discussions, territory policy and supply arrangements. No consumer prices, guaranteed margins/availability or retail checkout appear.
- Confirm scope of prospective OEM work. No existing OEM customers, production capacities or technical capabilities are promised.
- Provide certificate documents, client logos and testimonials before adding those materials. Review all interim marketing claims before final launch.

## Enquiry delivery

- Confirm recipient, delivery service, sender setup and the final privacy notice before connecting form delivery. No EmailJS credentials/configuration were inherited. Recommended setup and SMTP alternative are in `ENQUIRY-DELIVERY.md`.
- Current interaction validates and downloads a local enquiry draft in one step. It does not transmit requests, store personal details persistently or claim successful delivery.

## Exhibition

- Confirm event name, February year, venue, dates, hall and stand.
- Current invitation only says “Let’s meet in February” and can be dismissed or disabled in `src/data.ts`.
- Confirm final domain and exhibition landing destination before generating a QR code. None has been generated.

## Release

- Confirm company/contact/product copy and media rights.
- Connect approved delivery, test received enquiries and add the approved privacy notice.
- Add final canonical/social URLs and sitemap. Remove draft `noindex,nofollow` from page metadata and the Vercel `X-Robots-Tag` header only when public launch is approved.
- Vercel SPA route fallback is configured and direct product/enquiry links are verified on the live draft. Connect the Vercel GitHub app to enable automatic deployments from `main` (see README).
