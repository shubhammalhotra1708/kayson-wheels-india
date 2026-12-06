# Media placement and client-pointer status

## What is already represented

The current site includes the client's Powered by brand relationship; product families and confirmed series; all five testing steps; manufacturing strengths; 50 lakh+ chains sold and 40+ years of trust; distributor and manufacturing-partner routes; global aftermarket positioning; and About Us, From the Founders and Our Team copy. The pamphlet line “Premium quality. Competitive pricing. Engineered to excel.” appears on Why K-TECH, and “Engineered to excel” is retained in the footer.

Certifications has a section and a documentation-request link, but no actual certificates have been supplied. Factory video and the team group photograph are also still absent. These are prepared placements, not completed media deliveries. All interim copy remains editable.

## Where the media will go

| Website location                                | Asset to supply                                                                         | Current readiness                                                                                                                                  |
| ----------------------------------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Homepage opening hero                           | A muted 12–16 second factory loop; a matching still poster; a separate mobile crop      | Existing player is ready. It replaces the product still behind “From our floor. To the road.”                                                      |
| Homepage / About Us, “The making of dependable” | A real plant, assembly or inspection photograph                                         | Existing image slot is ready. It replaces the repeated sprocket close-up.                                                                          |
| Manufacturing & quality page                    | Short process and testing clips, plus 3–5 photographs                                   | Proposed next addition once assets arrive. This page currently has text sections; a process film/gallery has not been wired in.                    |
| About Us, “From the founders”                   | Optional founder portrait(s), names and final message                                   | Copy exists. A portrait treatment can be added when the actual photo and names are available.                                                      |
| About Us, “Our team”                            | A wide employee group photograph                                                        | Existing optional photo slot is ready. The current typographic section remains when no photo is configured.                                        |
| Product cards and product pages                 | Clean photos of kits, chains, sprockets and packaging; ideally individual series photos | Existing product images are editable in the product data. The current supplied photos are family images, not separate photographs for each series. |
| Certifications section                          | Actual certificate PDFs and clear scans, with names and validity details                | The section exists; certificate cards/downloads can be added after the files arrive.                                                               |

## Factory shoot guidance

- Hero sequence: plant / exterior → production and automatic assembly → testing and people → finished product and dispatch. Keep it visually coherent and short enough to loop.
- Shoot landscape with a wide composition and quiet space on the left for the hero headline. Supply a separate portrait/mobile crop so the main action survives a narrow screen.
- Keep the original high-resolution files. For the website, export a compressed MP4 using H.264, without an audio track for the background loop. Aim for a few MB rather than uploading a raw camera file. Supply a JPG/WebP poster from the same footage.
- For the quality page, capture the actual breaking-load test, length measurement, case-depth check, final inspection and pre-dispatch work. Longer explanatory clips should have their own playback controls rather than run as background video.
- Photograph real employees and the actual plant. Keep faces, product markings and testing displays in focus. Capture both wide views and close details.
- For products, use consistent lighting/backgrounds, with a packaging view and a clean product view. Label the files by the actual series; do not present a family photograph as proof of a specific variant or fitment.

## How the existing slots are connected

Files can live under `public/videos/kayson/` for short clips and `public/images/kayson/` for photographs. Paths in `src/data.ts` start at `/videos/kayson/` or `/images/kayson/`, without the `public` prefix. Large process films may be better hosted on a video service rather than stored in Git.

The following is an example for when the real files have been added. These example paths are not configured in the running site:

```ts
hero: {
  poster: "/images/kayson/factory-poster.webp",
  video: "/videos/kayson/factory-hero.mp4",
  mobileVideo: "/videos/kayson/factory-hero-mobile.mp4",
  isFactory: true,
},
manufacturing: {
  image: "/images/kayson/assembly-floor.webp",
  isFactory: true,
},
team: {
  image: "/images/kayson/our-team.webp",
  alt: "The Kayson Wheels India team at the Ludhiana plant",
},
```

The hero already supports pause/play, a still fallback, reduced-motion/data-saving behaviour and load failure. Mobile sessions use the still unless a mobile film is supplied. Setting `isFactory: true` also removes the inverted product-image treatment and changes the caption appropriately.

## Remaining priorities

1. Connect real enquiry delivery and verify a received dealer/OEM request. The server endpoint and Gmail SMTP transport are implemented; the owner must add GMAIL_APP_PASSWORD to Vercel and redeploy. See ENQUIRY-DELIVERY.md.
2. Add the real factory media, group photograph and certificate documents.
3. Complete the catalogue, series-specific specifications and fitment information. The catalogue action currently prepares a request; it does not download a product catalogue.
4. Confirm final contacts, company/founder wording, exhibition name/year/dates/venue/stand, and the final domain. Generate the exhibition QR once the domain and destination are fixed.
5. Connect Vercel's GitHub integration for automatic deployments; CLI deployment currently works. Add final canonical/social URLs and search indexing for the approved launch.

## Navigation and product readability update

The manufacturing and company subsection jump menus have been removed. Pages read as a normal sequence of sections. Global animated scrolling is disabled; existing direct section URLs still work with an immediate jump. Homepage/range product cards now display series as readable labels beneath the product copy, rather than tiny text over the photographs.
