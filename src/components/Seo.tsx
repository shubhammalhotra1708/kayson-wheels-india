import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { pageSeo } from "../seo";

export default function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const seo = pageSeo(pathname);
    document.title = seo.title;
    const meta = (
      attribute: "name" | "property",
      key: string,
      value: string,
    ) => {
      let element = document.head.querySelector<HTMLMetaElement>(
        `meta[${attribute}="${key}"]`,
      );
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.append(element);
      }
      element.content = value;
    };
    meta("name", "description", seo.description);
    meta("name", "robots", seo.robots);
    meta("property", "og:title", seo.title);
    meta("property", "og:description", seo.description);
    meta("property", "og:url", seo.canonical);
    meta("property", "og:image", seo.image);
    meta("property", "og:type", "website");
    meta("name", "twitter:card", "summary_large_image");
    meta("name", "twitter:title", seo.title);
    meta("name", "twitter:description", seo.description);
    meta("name", "twitter:image", seo.image);
    let canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.append(canonical);
    }
    canonical.href = seo.canonical;
    let schema = document.getElementById("page-schema");
    if (!schema) {
      schema = document.createElement("script");
      schema.id = "page-schema";
      schema.setAttribute("type", "application/ld+json");
      document.head.append(schema);
    }
    schema.textContent = JSON.stringify(seo.structuredData);
  }, [pathname]);
  return null;
}
