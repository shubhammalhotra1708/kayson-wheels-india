import { useRef, useState } from "react";
import type { Dispatch, FormEvent, SetStateAction } from "react";
import { ArrowRight } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { company, products } from "../data";
import {
  enquiryMailto,
  routeLabels,
  routes,
  validateEnquiry,
} from "../enquiry";
import type { EnquiryDraft, EnquiryErrors } from "../enquiry";
import { Breadcrumb, Eyebrow } from "../components/Shared";

type Props = {
  draft: EnquiryDraft;
  setDraft: Dispatch<SetStateAction<EnquiryDraft>>;
};

export default function Enquire({ draft, setDraft }: Props) {
  const [params, setParams] = useSearchParams();
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [deliveryError, setDeliveryError] = useState("");
  const [website, setWebsite] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const title =
    draft.route === "oem" ? (
      <>
        LET’S TALK
        <br />
        <em>SPECIFICATIONS.</em>
      </>
    ) : draft.route === "catalogue" ? (
      <>
        YOUR NEXT
        <br />
        <em>PRODUCT RANGE.</em>
      </>
    ) : (
      <>
        LET’S BUILD
        <br />
        <em>WHAT’S NEXT.</em>
      </>
    );
  const description = {
    dealer:
      "Tell us about your business, territory and supply needs. Let’s discuss the right K-TECH range for your market.",
    oem: "Share your application, specifications and expected volumes to explore a manufacturing conversation with Kayson.",
    product:
      "Have a product in mind? Share your application and requirement so we can discuss the details.",
    catalogue:
      "Tell us which products interest you and prepare a catalogue request for your business.",
  }[draft.route];

  function update(key: keyof EnquiryDraft, value: string) {
    setDraft((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: undefined }));
    setStatus("idle");
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (status === "sending") return;
    const nextErrors = validateEnquiry(draft);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      const firstKey = Object.keys(nextErrors)[0];
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstKey}"]`)
        ?.focus();
      return;
    }
    setStatus("sending");
    setDeliveryError("");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...draft, website }),
        signal: AbortSignal.timeout(30_000),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.ok !== true) {
        if (result?.errors) setErrors(result.errors);
        setDeliveryError(
          typeof result?.error === "string"
            ? result.error
            : "We couldn’t send your enquiry. Please email our team directly.",
        );
        setStatus("error");
        return;
      }
      setStatus("sent");
    } catch {
      setStatus("error");
      setDeliveryError(
        "We couldn’t confirm submission. Please contact our team directly before trying again.",
      );
    }
  }

  function field(
    key: keyof EnquiryDraft,
    label: string,
    options: {
      type?: string;
      placeholder?: string;
      optional?: boolean;
      multiline?: boolean;
      wide?: boolean;
      autoComplete?: string;
    } = {},
  ) {
    const common = {
      id: key,
      name: key,
      value: draft[key],
      required: !options.optional,
      onChange: (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
      ) => update(key, event.target.value),
      "aria-invalid": Boolean(errors[key]),
      "aria-describedby": errors[key] ? `${key}-error` : undefined,
      placeholder: options.placeholder,
      maxLength: options.multiline ? 4000 : 200,
    };
    return (
      <div
        className={`field ${options.multiline || options.wide ? "field-wide" : ""}`}
      >
        <label htmlFor={key}>
          {label}
          {options.optional ? (
            <span>Optional</span>
          ) : (
            <span aria-hidden="true">*</span>
          )}
        </label>
        {options.multiline ? (
          <textarea {...common} rows={4} />
        ) : (
          <input
            {...common}
            type={options.type ?? "text"}
            autoComplete={options.autoComplete}
          />
        )}
        {errors[key] && (
          <p className="field-error" id={`${key}-error`}>
            {errors[key]}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="section light page-section enquiry-page">
      <Breadcrumb current="Business enquiry" />
      <div className="enquiry-layout">
        <aside className="enquiry-intro">
          <Eyebrow>A business conversation</Eyebrow>
          <h1>{title}</h1>
          <p>{description}</p>
          <div className="enquiry-contact">
            <a href={`mailto:${company.email}`}>{company.email}</a>
            {company.phones.map((phone) => (
              <a key={phone.telephone} href={`tel:${phone.telephone}`}>
                {phone.label}
              </a>
            ))}
            <address>
              {company.address.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
            <a href={company.mapsUrl} target="_blank" rel="noopener noreferrer">
              Get directions on Google Maps
            </a>
          </div>
        </aside>
        <div className="enquiry-panel">
          <form ref={formRef} onSubmit={submit} noValidate>
            <fieldset
              className="enquiry-fields"
              disabled={status === "sending"}
            >
              <div className="form-honeypot" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  value={website}
                  onChange={(event) => setWebsite(event.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
              <div className="fields-grid enquiry-context">
                <div className="field">
                  <label htmlFor="route">I’m interested in</label>
                  <select
                    id="route"
                    name="route"
                    value={draft.route}
                    onChange={(event) => {
                      const next = new URLSearchParams(params);
                      next.set("route", event.target.value);
                      next.set("product", draft.product);
                      setParams(next, { replace: true });
                      setErrors({});
                      setStatus("idle");
                    }}
                  >
                    {routes.map((route) => (
                      <option key={route} value={route}>
                        {routeLabels[route]}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="product">Product interest</label>
                  <select
                    id="product"
                    name="product"
                    value={draft.product}
                    onChange={(event) => {
                      update("product", event.target.value);
                      const next = new URLSearchParams(params);
                      next.set("product", event.target.value);
                      setParams(next, { replace: true });
                    }}
                  >
                    <option value="all">Full K-TECH range</option>
                    {products.map((product) => (
                      <option key={product.id} value={product.id}>
                        {product.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              {draft.source === "exhibition" && (
                <div className="source-note">
                  Regarding a conversation at the February exhibition.
                </div>
              )}
              <div className="form-divider">
                <span>YOUR BUSINESS</span>
                <span>* Required fields</span>
              </div>
              <div className="fields-grid">
                {field("name", "Full name", { autoComplete: "name" })}
                {field("business", "Business name", {
                  autoComplete: "organization",
                })}
                {field("email", "Business email", {
                  type: "email",
                  autoComplete: "email",
                  wide: true,
                })}
                {field("phone", "Phone / WhatsApp", {
                  type: "tel",
                  optional: true,
                  autoComplete: "tel",
                  placeholder: "+91",
                })}
                {field("city", "City & country", {
                  autoComplete: "address-level2",
                  optional: true,
                  placeholder: "e.g. Ludhiana, India",
                })}
                {field(
                  "message",
                  draft.route === "catalogue"
                    ? "Anything else we should know?"
                    : "Tell us about your requirement",
                  {
                    multiline: true,
                    optional: draft.route === "catalogue",
                    placeholder:
                      draft.route === "dealer"
                        ? "Product range, pricing discussions, territory or supply requirements…"
                        : draft.route === "oem"
                          ? "Application, key specifications and estimated quantities, if known…"
                          : "Products, series and estimated quantities, if known…",
                  },
                )}
              </div>
              {Object.values(errors).some(Boolean) && (
                <p role="alert" className="form-error">
                  Please check the highlighted fields.
                </p>
              )}
              <div className="form-actions">
                <button
                  type="submit"
                  className="button dark"
                  disabled={status === "sent"}
                >
                  {status === "sending"
                    ? "Sending…"
                    : status === "sent"
                      ? "Enquiry submitted"
                      : "Send enquiry"}{" "}
                  <ArrowRight size={17} />
                </button>
              </div>
            </fieldset>
            <p className="form-note" id="privacy">
              Your business details are emailed to Kayson Wheels India to
              respond to your enquiry. Please don’t include sensitive
              information. Contact {company.email} to request correction or
              deletion.
            </p>
            {status === "sent" && (
              <p className="submission-status" role="status">
                Your enquiry has been submitted to Kayson Wheels India. Thank
                you for getting in touch.
              </p>
            )}
            {status === "error" && (
              <div className="form-error" role="alert">
                <p>{deliveryError}</p>
                <a className="text-link" href={enquiryMailto(draft)}>
                  Open enquiry in your email app <ArrowRight size={16} />
                </a>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
