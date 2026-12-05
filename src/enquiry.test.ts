import { describe, expect, it } from "vitest";
import {
  draftText,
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
  it("requires OEM application and volume details without requiring dealer fields", () => {
    expect(validateEnquiry(valid)).toEqual({});
    expect(validateEnquiry({ ...valid, route: "oem" })).toMatchObject({
      application: expect.any(String),
      volumes: expect.any(String),
    });
    expect(
      validateEnquiry({
        ...valid,
        route: "oem",
        application: "Motorcycle drive chain application.",
        volumes: "To be discussed",
      }),
    ).toEqual({});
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
  it("exports only fields relevant to the selected route and clearly marks drafts as unsent", () => {
    const draft = {
      ...valid,
      route: "catalogue" as const,
      product: "motorcycle-chains",
      application: "Old OEM application",
      volumes: "1000",
      territory: "Old territory",
    };
    const exported = draftText(draft);
    expect(exported).toContain("LOCAL ENQUIRY DRAFT — NOT SENT");
    expect(exported).toContain("Product interest: Chains");
    expect(exported).not.toContain("Old OEM application");
    expect(exported).not.toContain("Old territory");
    expect(enquiryRows(draft)).toContainEqual([
      "Enquiry type",
      "Catalogue request",
    ]);
  });
});
