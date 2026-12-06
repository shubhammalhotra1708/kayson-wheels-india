import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";
import {
  render,
  pageSeo,
  renderedPaths,
  publicPaths,
  siteUrl,
  siteIndexable,
} from "../.prerender/entry-server.js";

const template = await readFile("dist/index.html", "utf8");
const escape = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
for (const path of renderedPaths) {
  const seo = pageSeo(path);
  const head = [
    `<title>${escape(seo.title)}</title>`,
    `<meta name="description" content="${escape(seo.description)}" />`,
    `<meta name="robots" content="${seo.robots}" />`,
    `<link rel="canonical" href="${escape(seo.canonical)}" />`,
    ...Object.entries({
      "og:title": seo.title,
      "og:description": seo.description,
      "og:url": seo.canonical,
      "og:image": seo.image,
      "og:type": "website",
      "og:site_name": "K-TECH / Kayson Wheels India",
    }).map(
      ([key, value]) => `<meta property="${key}" content="${escape(value)}" />`,
    ),
    ...Object.entries({
      "twitter:card": "summary_large_image",
      "twitter:title": seo.title,
      "twitter:description": seo.description,
      "twitter:image": seo.image,
    }).map(
      ([key, value]) => `<meta name="${key}" content="${escape(value)}" />`,
    ),
    `<script id="page-schema" type="application/ld+json">${JSON.stringify(seo.structuredData).replaceAll("<", "\\u003c")}</script>`,
  ].join("\n");
  const html = template
    .replace("<!--page-head-->", head)
    .replace('<div id="root"></div>', `<div id="root">${render(path)}</div>`);
  const file = path === "/" ? "dist/index.html" : `dist${path}.html`;
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}
const urls = publicPaths
  .map((path) => `<url><loc>${escape(new URL(path, siteUrl).href)}</loc></url>`)
  .join("\n");
await writeFile(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
await writeFile(
  "dist/robots.txt",
  siteIndexable
    ? `User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${siteUrl}/sitemap.xml\n`
    : "User-agent: *\nDisallow: /\n",
);
console.log(
  `Prerendered ${renderedPaths.length} pages; indexing ${siteIndexable ? "enabled" : "disabled"}.`,
);
