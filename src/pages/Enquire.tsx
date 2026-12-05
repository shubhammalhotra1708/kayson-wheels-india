import { useRef, useState } from "react";
import type { Dispatch, FormEvent, SetStateAction } from "react";
import { ArrowDownToLine, ArrowRight, Check, ChevronLeft } from "lucide-react";
import { useLocation, useSearchParams } from "react-router-dom";
import { products } from "../data";
import {
  draftText,
  emptyDraft,
  enquiryRows,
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
  const location = useLocation();
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [reviewKey, setReviewKey] = useState<string | null>(null);
  const reviewing = reviewKey === location.key;
  const [downloaded, setDownloaded] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const reviewRef = useRef<HTMLDivElement>(null);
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
    setReviewKey(location.key);
    requestAnimationFrame(() => reviewRef.current?.focus());
  }

  function download() {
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
      <div className={`field ${options.multiline ? "field-wide" : ""}`}>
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
          <div className="enquiry-note">
            <span className="status-dot" />
            <div>
              <b>First working draft</b>
              <p>
                Prepare and download your enquiry locally. Delivery integration
                is pending confirmation of Kayson’s contact destination. Nothing
                is sent from this form.
              </p>
            </div>
          </div>
          <p className="draft-note">
            Your details stay in memory while this page is open. Refreshing
            clears the draft.
          </p>
        </aside>
        <div className="enquiry-panel">
          {!reviewing ? (
            <form ref={formRef} onSubmit={submit} noValidate>
              <fieldset className="route-fieldset">
                <legend>I’m interested in</legend>
                <div className="route-options">
                  {routes.map((route) => (
                    <label
                      key={route}
                      className={draft.route === route ? "selected" : ""}
                    >
                      <input
                        type="radio"
                        name="route"
                        value={route}
                        checked={draft.route === route}
                        onChange={() => {
                          const next = new URLSearchParams(params);
                          next.set("route", route);
                          next.set("product", draft.product);
                          setParams(next, { replace: true });
                          setErrors({});
                        }}
                      />
                      <span>{routeLabels[route]}</span>
                      {draft.route === route && <Check size={15} />}
                    </label>
                  ))}
                </div>
              </fieldset>
              {draft.source === "exhibition" && (
                <div className="source-note">
                  Regarding a conversation at the February exhibition.
                </div>
              )}
              <div className="field product-select">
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
                })}
                {field("phone", "Phone / WhatsApp", {
                  type: "tel",
                  optional: true,
                  autoComplete: "tel",
                  placeholder: "+91",
                })}
                {field("city", "City & country", {
                  autoComplete: "address-level2",
                  placeholder: "e.g. Ludhiana, India",
                })}
                {draft.route === "dealer" &&
                  field("territory", "Territory / supply needs", {
                    optional: true,
                    placeholder: "Market served, products, quantities",
                  })}
                {draft.route === "oem" && (
                  <>
                    {field("volumes", "Expected volumes", {
                      placeholder: "e.g. estimated units / month",
                    })}
                    {field("application", "Application & specifications", {
                      multiline: true,
                      placeholder:
                        "Application, dimensions, drawings available, or other key requirements…",
                    })}
                  </>
                )}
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
                        : "Share the details that will help us understand your business needs…",
                  },
                )}
              </div>
              {Object.values(errors).some(Boolean) && (
                <p role="alert" className="form-error">
                  Please check the highlighted fields before reviewing your
                  enquiry.
                </p>
              )}
              <div className="form-actions">
                <button type="submit" className="button dark">
                  Review enquiry <ArrowRight size={17} />
                </button>
                <span>Local draft · nothing is sent</span>
              </div>
            </form>
          ) : (
            <div className="enquiry-review" ref={reviewRef} tabIndex={-1}>
              <Eyebrow>Your enquiry draft</Eyebrow>
              <h2>
                READY FOR
                <br />
                <em>YOUR REVIEW.</em>
              </h2>
              <p className="review-notice" role="status">
                Nothing has been sent. Download a copy of your enquiry while
                delivery integration is pending.
              </p>
              <dl className="review-list">
                {enquiryRows(draft).map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="actions">
                <button className="button dark" onClick={download}>
                  Download draft <ArrowDownToLine size={16} />
                </button>
                <button
                  className="text-link"
                  onClick={() => {
                    setReviewKey(null);
                    requestAnimationFrame(() =>
                      formRef.current
                        ?.querySelector<HTMLInputElement>('[name="name"]')
                        ?.focus(),
                    );
                  }}
                >
                  <ChevronLeft size={15} />
                  Edit enquiry
                </button>
              </div>
              {downloaded && (
                <p className="download-status" role="status">
                  Your draft download is ready. This enquiry has not been sent.
                </p>
              )}
              <button
                className="clear-draft"
                onClick={() => {
                  setDraft({
                    ...emptyDraft,
                    route: draft.route,
                    product: draft.product,
                  });
                  setReviewKey(null);
                  setDownloaded(false);
                }}
              >
                Clear personal details and start again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
