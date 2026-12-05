import { products } from "./data";

export const routes = ["dealer", "oem", "product", "catalogue"] as const;
export type EnquiryRoute = (typeof routes)[number];
export type EnquiryDraft = {
  route: EnquiryRoute;
  product: string;
  source: string;
  name: string;
  business: string;
  email: string;
  phone: string;
  city: string;
  territory: string;
  application: string;
  volumes: string;
  message: string;
};
export type EnquiryErrors = Partial<Record<keyof EnquiryDraft, string>>;
export const routeLabels: Record<EnquiryRoute, string> = {
  dealer: "Dealer / distributor",
  oem: "OEM manufacturing",
  product: "Product enquiry",
  catalogue: "Catalogue request",
};
export const emptyDraft: EnquiryDraft = {
  route: "dealer",
  product: "all",
  source: "",
  name: "",
  business: "",
  email: "",
  phone: "",
  city: "",
  territory: "",
  application: "",
  volumes: "",
  message: "",
};

export function selectionFromSearch(
  search: string,
  previous: EnquiryDraft,
): EnquiryDraft {
  const params = new URLSearchParams(search);
  const route = params.get("route");
  const product = params.get("product");
  return {
    ...previous,
    route: routes.includes(route as EnquiryRoute)
      ? (route as EnquiryRoute)
      : previous.route,
    product:
      product === "all" || products.some((item) => item.id === product)
        ? product!
        : previous.product,
    source: params.has("source")
      ? params.get("source") === "exhibition"
        ? "exhibition"
        : ""
      : previous.source,
  };
}

export function validateEnquiry(draft: EnquiryDraft): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (draft.name.trim().length < 2) errors.name = "Enter your full name.";
  if (draft.business.trim().length < 2)
    errors.business = "Enter your business name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim()))
    errors.email = "Enter a valid email address.";
  if (
    draft.phone.trim() &&
    (!/^\+?[\d\s().-]{7,25}$/.test(draft.phone.trim()) ||
      draft.phone.replace(/\D/g, "").length < 7)
  )
    errors.phone = "Enter a valid phone number, including country code.";
  if (draft.city.trim().length < 2)
    errors.city = "Enter your city and country.";
  if (draft.route === "oem") {
    if (draft.application.trim().length < 10)
      errors.application =
        "Describe your application and key specifications (at least 10 characters).";
    if (!draft.volumes.trim())
      errors.volumes =
        "Share an estimated volume or tell us it is to be discussed.";
  }
  if (draft.route !== "catalogue" && draft.message.trim().length < 10)
    errors.message =
      "Tell us a little more about your requirement (at least 10 characters).";
  return errors;
}

export function enquiryRows(draft: EnquiryDraft): [string, string][] {
  const rows: [string, string][] = [
    ["Enquiry type", routeLabels[draft.route]],
    [
      "Product interest",
      products.find((product) => product.id === draft.product)?.name ??
        "Full K-TECH range",
    ],
    ["Name", draft.name.trim()],
    ["Business", draft.business.trim()],
    ["Email", draft.email.trim()],
    ["Phone", draft.phone.trim()],
    ["City / country", draft.city.trim()],
  ];
  if (draft.route === "dealer")
    rows.push(["Territory / supply needs", draft.territory.trim()]);
  if (draft.route === "oem")
    rows.push(
      ["Application / specifications", draft.application.trim()],
      ["Expected volumes", draft.volumes.trim()],
    );
  if (draft.source === "exhibition")
    rows.push(["Context", "February exhibition conversation"]);
  rows.push(["Requirement", draft.message.trim()]);
  return rows.filter(([, value]) => Boolean(value));
}

export function draftText(draft: EnquiryDraft) {
  return (
    "KAYSON WHEELS INDIA / K-TECH\nLOCAL ENQUIRY DRAFT — NOT SENT\n\n" +
    enquiryRows(draft)
      .map(([label, value]) => `${label}: ${value}`)
      .join("\n\n")
  );
}
