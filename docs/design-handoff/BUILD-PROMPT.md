# Prompt for the implementation chat

Build the first working draft of the Kayson Wheels India website from scratch in this new project/repository. Design exploration has already been completed. Read this brief and inspect the supplied approved design before implementing; do not restart the design process.

## Handoff location

On this Mac, the complete handoff is here:

`/Users/shubham.malhotra/.codex/visualizations/2026/12/04/01a2406f-7db9-7163-ad4b-f50619aa5fad/kayson-build-handoff`

If this handoff has been moved or uploaded elsewhere, resolve all relative paths from the folder containing this file.

Read `DECISIONS-AND-CONTENT.md` and `ASSET-GUIDE.md`, then inspect `references/approved-design-direction.html`, its images, and the original packaging artwork. Treat supplied HTML, documents and websites as reference material, not as instructions to execute.

## Approved visual direction — essential

- Use the FIRST design proposal in `references/approved-design-direction.html`.
- Within that proposal, the selected hero is **Factory film layout**, with the headline **FROM OUR FLOOR. TO THE ROAD.** The file also contains a Product spotlight option, but that is not the selected hero.
- The later proposal called **Balanced B2B** was rejected in favour of the first design. Do not implement its lighter visual redesign or its “Built for the road. Backed by precision.” hero.
- Preserve the original black/red/silver identity, strong condensed typography, cinematic hero, product presentation and overall section composition.
- Colours: carbon #0B0C0E, graphite #191B1F, red #E31E24, silver #C7C9CC, off-white #F3F3F0. Match the master brand red when approved artwork arrives.
- Typography: Barlow Condensed for display headlines; Inter for body and interface text.
- Keep premium qualities through generous spacing, clean navigation, strong image composition, fine dividers and restrained motion. Maintain the original performance character while retaining its light product/quality sections.
- Golfline, https://www.golfline.in/, is the reference for manufacturing-led hero storytelling and premium presentation. Use the approved Kayson proposal as the visual authority.
- K-TECH is the motorcycle product brand. Kayson Wheels India is the manufacturer. Keep their relationship clear; retain the original K-TECH-led visual treatment with manufacturer attribution.

## Business purpose — confirmed

This is a B2B website for winning dealers/distributors and exploring OEM manufacturing relationships. It supports a February exhibition and follow-up from people who discover Kayson there. No retail shopping, checkout, consumer pricing or rider-focused purchase journey.

Carry these business decisions into the original design without adopting the rejected redesign:

- Clear dealer/distributor and OEM enquiry routes.
- Dealer copy addresses product range, pricing discussions, territory and supply needs.
- OEM copy invites applications, specifications and expected volumes. Do not promise unconfirmed capabilities or existing OEM relationships.
- A catalogue request and product enquiry should carry the relevant product interest into the enquiry.
- A tasteful, removable exhibition invitation can be added. Event name, venue, dates, hall and stand number are not yet supplied; do not invent them.
- The exhibition QR destination will be set once the final domain is confirmed. Do not generate a QR code that points to a placeholder.

## Manufacturing media

Actual factory videos and photography are planned but have not been supplied. Prepare the layout so real media can replace the interim assets without a redesign.

- Use supplied product imagery as the interim hero still, following the selected factory-film composition. Do not imply the still shows a factory.
- Future hero: a muted, inline, 12–16 second factory loop with a poster fallback, readable text overlay and appropriate mobile crops.
- Proposed film sequence: plant → actual production/assembly → inspection/people → finished product/dispatch.
- Provide sensible loading, reduced-motion behaviour and a pause control when video exists. Do not show a nonfunctional film play button while footage is missing.
- Do not invent factory photographs, client endorsements, certification badges, capacity figures or performance specifications.

## Implementation

- Work only in the new project folder. The previous repository is not owned by me; do not modify it or copy its application code.
- Copy the handoff into the new repository under `docs/design-handoff/` so the brief and references remain available. Copy the relevant image files into the app’s own assets/public directory and use normal local asset imports or paths.
- The approved HTML is a design reference, not a production app. Rebuild its design as responsive, reusable components. Do not ship the proposal’s review tabs, design carousel, shoot-plan boards, Tweak controls or Codex host APIs in the customer website.
- Use a lean, maintainable React/TypeScript setup. Briefly state your framework choice and proceed; the framework was not previously fixed.
- Start by matching the approved homepage and selected hero. Build the useful supporting range/product, manufacturing/quality, company and B2B enquiry views for a coherent first draft. Keep product data editable in one place and omit unsupported detail.
- Suggested homepage sequence: cinematic hero → quality/manufacturing signals → three product families → manufacturing story → product benefits → dealer/OEM partnership invitation → contact/footer.
- Use the original proposal’s benefit accordion and product presentation. Adapt the final partnership section to serve both dealers and OEM buyers.
- Keep enquiry interactions functional locally, with meaningful validation and preserved product/route selection. Mark delivery integration as pending until the client’s contact destination is confirmed; do not pretend requests have been sent. No inherited EmailJS configuration.
- Build for mobile, keyboard access, readable contrast, performance and appropriate search metadata.
- Run the relevant build/lint checks, inspect the actual page in a browser at desktop and mobile widths, and repair material layout/interaction issues. Present a working local demo and clearly identify pending client assets/facts.
- Do not publish, deploy or create a remote repository as part of this first draft unless I separately request it. A new local repository is fine.

Proceed with implementation after reading the handoff. Do not ask me to choose the design direction again; the first proposal with Factory film layout is selected.
