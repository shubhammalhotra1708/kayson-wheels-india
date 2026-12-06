import { describe, expect, it } from "vitest";
import {
  enquiryText,
  enquiryMailto,
  emptyDraft,
  enquiryRows,
  selectionFromSearch,
  validateEnquiry,
} from "./enquiry";

const valid = {
  ...emptyDraft,
  name: "Demo Buyer",
  business: "Demo Parts",
  email: "buyer@example.com",
  city: "Ludhiana, India",
  message: "Interested in discussing a dealer range.",
};

describe("business enquiry", () => {
  it("rejects incomplete contact details and focuses the first meaningful error", () => {
    const errors = validateEnquiry({
      ...emptyDraft,
      email: "invalid",
      phone: "letters",
    });
    expect(Object.keys(errors)[0]).toBe("name");
    expect(errors.email).toBeTruthy();
    expect(errors.phone).toBeTruthy();
    expect(errors.message).toBeTruthy();
  });
  it("uses one requirements field for OEM enquiries and leaves phone and location optional", () => {
    expect(
      validateEnquiry({ ...valid, route: "oem", phone: "", city: "" }),
    ).toEqual({});
    expect(
      validateEnquiry({ ...valid, route: "oem", message: "" }),
    ).toMatchObject({ message: expect.any(String) });
  });
  it("allows catalogue requests without an extra message or phone", () => {
    expect(
      validateEnquiry({ ...valid, route: "catalogue", message: "", phone: "" }),
    ).toEqual({});
  });
  it("carries product and enquiry route from the URL while preserving business details", () => {
    const selection = selectionFromSearch(
      "?route=catalogue&product=motorcycle-chains&source=exhibition",
      valid,
    );
    expect(selection).toMatchObject({
      route: "catalogue",
      product: "motorcycle-chains",
      business: "Demo Parts",
      source: "exhibition",
    });
    expect(
      selectionFromSearch("?route=invalid&product=unknown", selection),
    ).toEqual(selection);
  });
  it("exports the selected context and requirement for delivery to the correct team", () => {
    const draft = {
      ...valid,
      route: "catalogue" as const,
      product: "motorcycle-chains",
      source: "exhibition",
    };
    const exported = enquiryText(draft);
    expect(exported).toContain("WEBSITE ENQUIRY");
    expect(enquiryMailto(draft)).toMatch(/^mailto:kaysoncycles@gmail.com\?/);
    expect(exported).toContain("Product interest: Chains");
    expect(exported).toContain("Context: February exhibition conversation");
    expect(exported).toContain(valid.message);
    expect(enquiryRows(draft)).toContainEqual([
      "Enquiry type",
      "Catalogue request",
    ]);
  });
});
