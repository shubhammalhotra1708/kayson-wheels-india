import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import {
  pageSeo,
  renderedPaths,
  publicPaths,
  siteIndexable,
} from "../.prerender/entry-server.js";

for (const path of renderedPaths) {
  const html = await readFile(
    path === "/" ? "dist/index.html" : `dist${path}.html`,
    "utf8",
  );
  assert.equal(
    (html.match(/<h1(?:\s|>)/g) || []).length,
    1,
    `${path}: one visible H1 in initial HTML`,
  );
  assert.ok(
    html.includes("Kayson Wheels India"),
    `${path}: rendered business content`,
  );
  assert.ok(
    html.includes("kaysoncycles@gmail.com"),
    `${path}: corrected email`,
  );
  assert.ok(
    html.includes("+919915000549") && html.includes("+918968095777"),
    `${path}: both telephone links`,
  );
  assert.ok(
    !/97792|kaysonwheels@gmail|B-35A|Scroll to explore/i.test(html),
    `${path}: no superseded contact or scroll prompt`,
  );
  assert.ok(!html.includes("<!--page-head-->"), `${path}: generated metadata`);
  const seo = pageSeo(path);
  assert.ok(
    html.includes(`rel="canonical" href="${seo.canonical}"`),
    `${path}: canonical`,
  );
  const schema = JSON.parse(
    html.match(
      /<script id="page-schema" type="application\/ld\+json">([\s\S]*?)<\/script>/,
    )[1],
  );
  assert.ok(Array.isArray(schema), `${path}: parseable structured data`);
  assert.ok(
    html.includes(`name="robots" content="${seo.robots}"`),
    `${path}: correct indexing policy`,
  );
  if (path.startsWith("/range/")) {
    assert.ok(
      schema.some((item) => item["@type"] === "Product"),
      `${path}: product schema`,
    );
    assert.ok(
      schema.some((item) => item["@type"] === "FAQPage"),
      `${path}: visible buyer answers in schema`,
    );
  }
}
const sitemap = await readFile("dist/sitemap.xml", "utf8");
assert.equal((sitemap.match(/<url>/g) || []).length, publicPaths.length);
assert.ok(!sitemap.includes("/enquire") && !sitemap.includes("/404"));
const robots = await readFile("dist/robots.txt", "utf8");
assert.ok(robots.includes(siteIndexable ? "Allow: /" : "Disallow: /"));
for (const file of await readdir("dist/assets")) {
  if (!file.endsWith(".js")) continue;
  const source = await readFile(`dist/assets/${file}`, "utf8");
  assert.ok(
    !source.includes("GMAIL_APP_PASSWORD") &&
      !source.includes("smtp.gmail.com"),
    "Server email configuration must not enter browser assets",
  );
}
console.log(
  `Verified ${renderedPaths.length} rendered pages, metadata, contacts, sitemap and server/client separation.`,
);
