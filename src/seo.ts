import {
  buyerQuestions,
  company,
  media,
  products,
  productQuestions,
} from "./data";

export const siteUrl =
  import.meta.env.VITE_SITE_URL || "https://kayson-wheels-india.vercel.app";
export const siteIndexable = import.meta.env.VITE_INDEXABLE !== "false";

const pages: Record<
  string,
  { title: string; description: string; name: string }
> = {
  "/": {
    title: "Motorcycle Chain Manufacturer in Ludhiana, India | K-TECH",
    description:
      "Kayson Wheels India manufactures K-TECH chains and sprocket kits in Ludhiana. Explore 420, 428, 428H, 10B and 8B chains for B2B supply enquiries.",
    name: "Home",
  },
  "/range": {
    title: "Chains & Sprocket Kits Manufacturer, India | K-TECH",
    description:
      "Explore K-TECH 420, 428, 428H, 10B and 8B chains, chain sprocket kits and front/rear motorcycle sprockets. Enquire about dealer and distributor supply.",
    name: "Our range",
  },
  "/manufacturing": {
    title: "Chain Manufacturing & Quality Testing | Kayson Wheels India",
    description:
      "Explore Kayson Wheels India's Ludhiana chain manufacturing approach: automatic assembly, breaking-load testing, chain-length checks and inspection.",
    name: "Manufacturing & quality",
  },
  "/company": {
    title: "Kayson Wheels India | Chain Manufacturer in Ludhiana",
    description:
      "Meet Kayson Wheels India, the manufacturer behind K-TECH. Find our Ludhiana address, phone numbers, email and directions to Focal Point.",
    name: "About us",
  },
  "/why-ktech": {
    title: "Why K-TECH Chains? Product Strengths | Kayson Wheels India",
    description:
      "Explore K-TECH chain construction: pre-tensioning, high tensile strength, four-side riveting and grease lubrication. Discuss your business requirements.",
    name: "Why K-TECH",
  },
  "/enquire": {
    title: "Contact Kayson Wheels India | Dealer & OEM Enquiries",
    description:
      "Contact Kayson Wheels India in Ludhiana for K-TECH dealer, distributor, product and OEM manufacturing enquiries. Email kaysoncycles@gmail.com.",
    name: "Business enquiry",
  },
};

const productTitles: Record<string, string> = {
  "chain-sprocket-kits": "420, 428 & 428H Chain Sprocket Kits | K-TECH India",
  "motorcycle-chains": "Chain Manufacturer | 420, 428, 428H, 10B & 8B | K-TECH",
  "motorcycle-sprockets": "Motorcycle Sprockets Manufacturer in India | K-TECH",
};

export const publicPaths = [
  ...Object.keys(pages).filter((path) => path !== "/enquire"),
  ...products.map((product) => `/range/${product.id}`),
];
export const renderedPaths = [...publicPaths, "/enquire", "/404"];

export function pageSeo(pathname: string) {
  const path = pathname.replace(/\/$/, "") || "/";
  const product = products.find((item) => path === `/range/${item.id}`);
  const page = product
    ? {
        title: productTitles[product.id],
        description: `${product.name} by Kayson Wheels India, Ludhiana. ${product.label}. Contact our team for specifications, fitment and wholesale supply enquiries.`,
        name: product.name,
      }
    : pages[path];
  const exists = Boolean(page);
  const canonical = new URL(exists ? path : "/404", siteUrl).href;
  const organizationId = `${siteUrl}/#organization`;
  const image = new URL(product?.image ?? media.hero.poster, siteUrl).href;
  const address = {
    "@type": "PostalAddress",
    streetAddress: company.address[0],
    addressLocality: "Ludhiana",
    addressRegion: "Punjab",
    postalCode: "141010",
    addressCountry: "IN",
  };
  const structuredData: Record<string, unknown>[] = exists
    ? [
        {
          "@context": "https://schema.org",
          "@type": "Organization",
          "@id": organizationId,
          name: company.name,
          url: siteUrl,
          logo: new URL(media.logo, siteUrl).href,
          description:
            "Manufacturer of K-TECH chains and sprocket kits in Ludhiana, Punjab, India.",
          email: company.email,
          telephone: company.phones.map((phone) => phone.telephone),
          address,
          contactPoint: company.phones.map((phone) => ({
            "@type": "ContactPoint",
            telephone: phone.telephone,
            contactType: "sales",
            email: company.email,
          })),
          location: {
            "@type": "Place",
            name: "Kayson Wheels India office",
            address,
            hasMap: company.mapsUrl,
          },
          brand: { "@type": "Brand", name: "K-TECH" },
        },
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": `${siteUrl}/#website`,
          url: siteUrl,
          name: "K-TECH / Kayson Wheels India",
          publisher: { "@id": organizationId },
        },
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${canonical}#webpage`,
          url: canonical,
          name: page.title,
          description: page.description,
          isPartOf: { "@id": `${siteUrl}/#website` },
          about: { "@id": organizationId },
        },
      ]
    : [];
  if (exists && path !== "/") {
    const crumbs = [
      { name: "Home", path: "/" },
      ...(product ? [{ name: "Our range", path: "/range" }] : []),
      { name: page.name, path },
    ];
    structuredData.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: new URL(item.path, siteUrl).href,
      })),
    });
  }
  if (product) {
    structuredData.push({
      "@context": "https://schema.org",
      "@type": "Product",
      "@id": `${canonical}#product`,
      name: `K-TECH ${product.name}`,
      description: product.description,
      image,
      url: canonical,
      brand: { "@type": "Brand", name: "K-TECH" },
      manufacturer: { "@id": organizationId },
      additionalProperty: {
        "@type": "PropertyValue",
        name: product.seriesLabel,
        value: product.label,
      },
    });
  }
  const questions = product
    ? productQuestions[product.id]
    : path === "/range"
      ? buyerQuestions
      : [];
  if (questions.length)
    structuredData.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: questions.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    });
  return {
    title: page?.title ?? "Page not found | K-TECH",
    description:
      page?.description ??
      "This page could not be found. Explore K-TECH chains and sprockets or contact Kayson Wheels India.",
    canonical,
    image,
    exists,
    structuredData,
    robots:
      siteIndexable && exists && path !== "/enquire"
        ? "index, follow, max-image-preview:large"
        : "noindex, follow",
  };
}
