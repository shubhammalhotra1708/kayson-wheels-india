import { useRef, useState } from "react";
import type { Dispatch, FormEvent, SetStateAction } from "react";
import { ArrowDownToLine } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { products } from "../data";
import { draftText, routeLabels, routes, validateEnquiry } from "../enquiry";
import type { EnquiryDraft, EnquiryErrors } from "../enquiry";
import { Breadcrumb, Eyebrow } from "../components/Shared";

type Props = {
  draft: EnquiryDraft;
  setDraft: Dispatch<SetStateAction<EnquiryDraft>>;
};

export default function Enquire({ draft, setDraft }: Props) {
  const [params, setParams] = useSearchParams();
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [downloaded, setDownloaded] = useState(false);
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
    setDownloaded(false);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const nextErrors = validateEnquiry(draft);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      const firstKey = Object.keys(nextErrors)[0];
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstKey}"]`)
        ?.focus();
      return;
    }
    const blob = new Blob([draftText(draft)], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "kayson-enquiry-draft.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setDownloaded(true);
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
        </aside>
        <div className="enquiry-panel">
          <form ref={formRef} onSubmit={submit} noValidate>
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
                    setDownloaded(false);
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
              <button type="submit" className="button dark">
                Download enquiry draft <ArrowDownToLine size={17} />
              </button>
            </div>
            <p className="form-note">
              Preview only: downloads a copy; nothing is sent. Email delivery
              will be connected before launch. Refreshing clears your details.
            </p>
            {downloaded && (
              <p className="download-status" role="status">
                Your draft download is ready. This enquiry has not been sent.
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
