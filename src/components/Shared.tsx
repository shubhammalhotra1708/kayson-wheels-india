import { useState } from "react";
import type { ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Factory,
  Settings2,
  ShieldCheck,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { benefits, exhibition, media, products, trustFigures } from "../data";

export function Eyebrow({
  children,
  plain = false,
}: {
  children: ReactNode;
  plain?: boolean;
}) {
  return (
    <div className="eyebrow">
      {!plain && <span className="slashes" aria-hidden="true" />}
      {children}
    </div>
  );
}

export function Action({
  to,
  children,
  variant = "",
  arrow = "up",
  onClick,
}: {
  to: string;
  children: ReactNode;
  variant?: string;
  arrow?: "up" | "right";
  onClick?: () => void;
}) {
  return (
    <Link className={`button ${variant}`} to={to} onClick={onClick}>
      {children}
      {arrow === "up" ? <ArrowUpRight size={17} /> : <ArrowRight size={17} />}
    </Link>
  );
}

export function ProductCards() {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <Link
          className="product-card"
          to={`/range/${product.id}`}
          key={product.id}
        >
          <div
            className={`product-image ${product.dark ? "product-image-dark" : ""}`}
          >
            <span className="product-number">{product.number} / K-TECH</span>
            <img
              src={product.image}
              alt={product.alt}
              loading="lazy"
              width={product.dark ? 472 : 840}
              height={product.dark ? 556 : 560}
            />
          </div>
          <h3>
            {product.name}
            <ArrowUpRight size={21} />
          </h3>
          <p>{product.tagline}</p>
          <p className="product-series-label">{product.seriesLabel}</p>
          <ul className="product-series" aria-label={product.seriesLabel}>
            {product.series.map((series) => (
              <li key={series}>{series}</li>
            ))}
          </ul>
        </Link>
      ))}
    </div>
  );
}

export function Quality({ detailed = false }: { detailed?: boolean }) {
  return (
    <section className="section light quality" id="quality">
      <div className="quality-intro">
        <Eyebrow>Why K-TECH</Eyebrow>
        <h2>
          PERFORMANCE.
          <br />
          DOWN TO
          <br />
          THE <em>DETAIL.</em>
        </h2>
        <p>
          Purposeful details. A considered product range. Quality that gives
          your business confidence.
        </p>
        {!detailed && (
          <Link to="/why-ktech" className="text-link">
            Our strengths <ArrowUpRight size={16} />
          </Link>
        )}
      </div>
      <div className="benefits">
        {benefits.map(([title, copy], index) => (
          <details
            key={title}
            name="benefits"
            open={index === 0 ? true : undefined}
          >
            <summary>
              <span className="benefit-number">0{index + 1}</span>
              {title}
              <span className="benefit-toggle" aria-hidden="true" />
            </summary>
            <p>{copy}</p>
          </details>
        ))}
        {detailed && (
          <p className="fine-print">
            Talk to our team about the construction, finish and specifications
            of the chain series that suits your application.
          </p>
        )}
      </div>
    </section>
  );
}

export function ProofStrip() {
  return (
    <div className="proof-strip">
      <div>
        <Factory />
        Made in India
      </div>
      <div>
        <Settings2 />
        Precision manufactured
      </div>
      <div>
        <ShieldCheck />
        Quality checked
      </div>
    </div>
  );
}

export function ManufacturingStory() {
  return (
    <section className="section manufacturing-story" id="manufacturing">
      <div
        className={`manufacturing-visual ${media.manufacturing.isFactory ? "actual-factory" : ""}`}
      >
        <img
          src={media.manufacturing.image}
          alt={
            media.manufacturing.isFactory
              ? "Manufacturing at Kayson Wheels India"
              : "K-TECH sprocket product detail"
          }
          loading="lazy"
          width="530"
          height="575"
        />
        <span>
          {media.manufacturing.isFactory
            ? "KAYSON WHEELS INDIA / LUDHIANA"
            : "K-TECH / PRODUCT DETAIL"}
        </span>
      </div>
      <div className="manufacturing-copy">
        <Eyebrow>Kayson Wheels India</Eyebrow>
        <h2>
          THE MAKING
          <br />
          OF <em>DEPENDABLE.</em>
        </h2>
        <p>
          From our manufacturing base in Ludhiana, we combine fully automatic
          assembly with in-house testing and inspection. Powered by decades of
          experience, K-TECH serves the aftermarket in India and across the
          globe.
        </p>
        <TrustFigures />
        <Action to="/manufacturing" variant="outline">
          Inside Kayson
        </Action>
      </div>
    </section>
  );
}

export function TrustFigures() {
  return (
    <dl className="trust-figures">
      {trustFigures.map(([value, label]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Partnership() {
  const [invitationVisible, setInvitationVisible] = useState(true);
  return (
    <>
      <section className="partnership section" id="partnership">
        <div className="partnership-heading">
          <Eyebrow plain>Grow with K-TECH</Eyebrow>
          <h2>
            GOOD PRODUCTS.
            <br />
            STRONGER PARTNERSHIPS.
          </h2>
          <p>
            Serving the aftermarket globally. Building lasting relationships
            with distributors and manufacturing partners.
          </p>
        </div>
        <div className="partnership-routes">
          <Link to="/enquire?route=dealer">
            <span>
              <b>Become a distributor</b>
              <small>Range, pricing, territory & supply</small>
            </span>
            <ArrowUpRight />
          </Link>
          <Link to="/enquire?route=oem">
            <span>
              <b>Your manufacturing partner</b>
              <small>Applications, specifications & volumes</small>
            </span>
            <ArrowUpRight />
          </Link>
        </div>
      </section>
      {exhibition.enabled && invitationVisible && (
        <aside className="exhibition">
          <span className="exhibition-label">LET’S CONNECT</span>
          <p>
            {exhibition.label}{" "}
            <Link to="/enquire?route=dealer&source=exhibition">
              Arrange a business conversation <ArrowUpRight size={14} />
            </Link>
          </p>
          <button
            className="icon-button"
            aria-label="Dismiss exhibition invitation"
            onClick={() => setInvitationVisible(false)}
          >
            <X size={17} />
          </button>
        </aside>
      )}
    </>
  );
}

export function Breadcrumb({
  current,
  range = false,
}: {
  current: string;
  range?: boolean;
}) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      <span>/</span>
      {range && (
        <>
          <Link to="/range">Our range</Link>
          <span>/</span>
        </>
      )}
      <span aria-current="page">{current}</span>
    </nav>
  );
}

export function PageIntro({
  eyebrow,
  children,
  description,
}: {
  eyebrow: string;
  children: ReactNode;
  description: string;
}) {
  return (
    <div className="page-intro">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1>{children}</h1>
      <p>{description}</p>
    </div>
  );
}

export function ScrollLink() {
  return (
    <a href="#range" className="scroll-link">
      Scroll to explore <ArrowDown size={13} />
    </a>
  );
}
