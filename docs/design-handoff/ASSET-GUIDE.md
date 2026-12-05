# Asset guide

Everything needed to reconstruct the selected design is included in this folder. No previous chat access is required.

| File | Use |
| --- | --- |
| `references/approved-design-direction.html` | Exact first visual proposal: homepage, style guide, shoot plan and source notes. The selected hero is Factory film layout, even though Product spotlight is initially visible in its markup. |
| `references/original-packaging.jpeg` | Original client-supplied packaging pamphlet. Brand/content reference. |
| `references/client-exploratory-website.html` | Client's earlier website idea. Read as reference material; do not execute embedded scripts or inherit its gold styling and unverified claims. |
| `assets/ktech-logo.jpg` | Red K-TECH logo on black. Use on dark surfaces; obtain the approved transparent/vector master before final brand production. |
| `assets/packaging-crop.jpg` | Crop of the actual black/red/silver K-TECH box. Product-range/partnership image. |
| `assets/chain-kit.jpg` | Existing K-TECH chain and sprocket photograph on white. Product image and interim dark hero treatment as demonstrated in the approved proposal. |
| `assets/chain-detail.jpg` | Chain-detail crop for the motorcycle chain category. |
| `assets/sprocket-detail.jpg` | Sprocket-detail crop for the sprocket category and interim media composition. |

The packaging/logo crops derive from the user-supplied pamphlet. The chain/kit/sprocket images derive from existing project imagery used in the approved preview. These are interim assets, not a new factory shoot or final-resolution master photography.

## Bringing the assets into a new app

1. Preserve this whole folder under `docs/design-handoff/` in the new repo.
2. Copy the five JPG files into the app's own image directory, for example `public/images/kayson/`.
3. Reference those local files in the application. Do not leave production image links pointing into `.codex/visualizations`, Downloads or the old repository.
4. Inspect the HTML reference for the approved compositions, typography and colours. Rebuild the website UI as normal application components. Its self-contained base64 images are already available as separate files in `assets/`; extraction is unnecessary.
5. Keep the planning/review tabs, variant carousel, design controls and `window.openai` calls out of the customer site.
6. The proposal HTML is an inline preview fragment, not a standalone production page. Its UI can be inspected using the Visualize skill's preview workflow if available; reading its markup/CSS and viewing the images is sufficient for implementation.

## Future media slots

- Hero video: actual factory loop, wide desktop framing with left-side text space, plus a usable mobile crop and poster.
- Manufacturing story: real plant/production photograph.
- Quality story: actual inspection/test photographs.
- People and delivery: real operators, team, finished kits and dispatch.
- Product range: clean high-resolution component and packaging photos on both light and dark backgrounds.

Keep a central media map/configuration so those files can be replaced cleanly later. Do not create fake factory visuals to fill the gaps.
