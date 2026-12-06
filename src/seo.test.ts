import { describe, expect, it } from "vitest";
import { buyerQuestions, company, productQuestions } from "./data";
import { pageSeo } from "./seo";

describe("search metadata", () => {
  it("gives product routes unique titles and query-free canonical URLs", () => {
    const chains = pageSeo("/range/motorcycle-chains");
    const kits = pageSeo("/range/chain-sprocket-kits");
    expect(chains.title).not.toBe(kits.title);
    expect(chains.canonical).toMatch(/\/range\/motorcycle-chains$/);
    expect(chains.description).toContain("10B");
    expect(pageSeo("/enquire").robots).toBe("noindex, follow");
    expect(pageSeo("/range/unknown").exists).toBe(false);
    expect(pageSeo("/range/unknown").robots).toBe("noindex, follow");
  });
  it("keeps machine-readable contacts and FAQ answers aligned with visible content", () => {
    for (const [path, questions] of [
      ["/range", buyerQuestions],
      ["/range/motorcycle-chains", productQuestions["motorcycle-chains"]],
    ] as const) {
      const schema = pageSeo(path).structuredData;
      const organization = schema.find(
        (item) => item["@type"] === "Organization",
      );
      expect(organization?.email).toBe(company.email);
      expect(organization?.telephone).toEqual([
        "+919915000549",
        "+918968095777",
      ]);
      expect(
        schema.find((item) => item["@type"] === "FAQPage")?.mainEntity,
      ).toEqual(
        questions.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      );
      expect(JSON.stringify(schema)).not.toContain("aggregateRating");
    }
  });
});
