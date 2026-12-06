# Search and answer-engine work — 6 December 2026

## Implemented

- Full initial HTML for the homepage, range, product, company, manufacturing and strengths pages. React hydrates the same content for navigation and interactions; crawlers do not need JavaScript to discover the products or business details.
- Unique, descriptive titles and descriptions; query-free canonical URLs; Open Graph and social cards per page. The selected cinematic headline and black/red/silver design are preserved.
- Production content pages permit indexing in response to the user’s request. Development and Vercel previews are excluded. Enquiry and 404 pages use `noindex, follow`; unknown URLs have a real static 404 page rather than a homepage fallback.
- `sitemap.xml`, `robots.txt` and a configurable `SITE_URL`, currently the actual Vercel production origin. The build verifies generated HTML, contact consistency, canonical/indexing policy, structured data and that SMTP settings do not enter browser assets.
- Consistent business name, two phones, email and address in visible contact areas and Organization structured data. Maps directions use the original website’s published office address; no opening hours, coordinates or plant pin are invented.
- Product and breadcrumb structured data on existing product pages. Buyer FAQ structured data comes from the same data as the visible answers. No prices, reviews, ratings, accreditations, customer lists or availability promises are fabricated. Structured data does not guarantee a Google rich result or AI citation.
- Clear manufacturing/location copy and B2B enquiry links. Buyer questions cover product series, manufacturer selection, distributor supply, OEM discussions and fitment confirmation. No separate blog or duplicate city landing pages were added.

## Query focus

These are intent targets, not measured keyword-volume or ranking claims:

| Page          | Buyer intent                                                           |
| ------------- | ---------------------------------------------------------------------- |
| Home          | motorcycle chain manufacturer in Ludhiana / India; K-TECH manufacturer |
| Range         | chain and sprocket kit manufacturer; dealer/distributor product range  |
| Chains        | 420, 428, 428H chain manufacturer; 10B and 8B chain enquiries          |
| Kits          | 420 / 428 / 428H chain sprocket kit supply                             |
| Sprockets     | front and rear motorcycle sprocket manufacturer in India               |
| Manufacturing | chain manufacturing, testing and inspection                            |
| Company       | Kayson Wheels India contact, Ludhiana address and directions           |

For “best chain manufacturers in India/Ludhiana”, the content helps buyers compare specifications, testing and supply terms. It does not assert an unsupported ranking or describe Kayson as objectively “the best”. Future technical specifications, real factory evidence and verified business references will make those pages more useful.

## Applying the supplied article

Read: [Edward Sturm — AI SEO/GEO/AEO: How to Get Shown in LLMs in 2026](https://edwardsturm.com/articles/ai-seo-geo-aeo-get-shown-llms-2026/).

Applied the relevant principles: focus on buyer enquiries, use specific product/location language, put clear answers in relevant existing pages and link those pages to products and enquiries. The next round should use actual Search Console queries and qualified enquiries to refine content.

Not carried out: purchased press-release distribution, social posting, invented positive reviews/awards, competitor listicles, network inspection of private AI conversations, or fabricated proof. The article is marketing advice, not evidence that a tactic guarantees citations or rankings.

## Owner actions that still matter

1. **Final domain.** Ideally connect the existing business domain to this Vercel project so the established brand address serves the new site. Do not point it away from the original site until the new site and email receipt are ready. Once connected, set `SITE_URL` to the actual preferred HTTPS origin and redeploy. The canonical URLs, social URLs, schema and sitemap will follow that origin. The original site and its DNS have not been modified.
2. **Search Console and Bing Webmaster Tools.** Verify ownership, submit the new sitemap and inspect the principal pages. If migrating, preserve old URL value through relevant permanent redirects and check for duplicate indexing/old URLs. Search rankings and AI citations take time and cannot be guaranteed by this code change.
3. **Google Business Profile.** Verify the legitimate company profile and align its website, phone numbers, name and address. Confirm whether E-310 is also the correct visitor/plant address and supply a verified place pin if available. The site’s address-based Maps link is not a claim that a profile has been verified.
4. **Evidence and conversion.** Supply real factory/test videos, product specifications, catalogue, team/founder details and legitimate certificates. After email setup, track qualified dealer/OEM enquiries. Factory video transcripts and accurate YouTube titles/descriptions can support the existing product pages when media is ready.
5. **Measurement.** Connect an approved analytics account if desired; use Search Console queries and AI referral sources to decide future changes. No analytics ID, external tracker or new service account was invented or installed.
