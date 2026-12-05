import { FileCheck2 } from "lucide-react";
import { founderMessage, media, qualityChecks } from "../data";
import { Action, Eyebrow } from "./Shared";

export function QualityTesting() {
  return (
    <section className="section light testing-section" id="testing">
      <div className="section-top">
        <div>
          <Eyebrow>Quality & testing</Eyebrow>
          <h2>
            CHECKED AT
            <br />
            EVERY <em>STEP.</em>
          </h2>
        </div>
        <p className="section-description">
          Our in-house testing and inspection bring discipline to the process,
          from chain strength and dimensions to the final checks before
          dispatch.
        </p>
      </div>
      <ol className="testing-list">
        {qualityChecks.map(([title, copy], index) => (
          <li key={title}>
            <span className="testing-number" aria-hidden="true">
              0{index + 1}
            </span>
            <h3>{title}</h3>
            <p>{copy}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Certifications() {
  return (
    <section className="section documentation-section" id="certifications">
      <div>
        <Eyebrow>Certifications</Eyebrow>
        <h2>
          CONFIDENCE.
          <br />
          IN THE <em>DETAIL.</em>
        </h2>
      </div>
      <div className="documentation-copy">
        <FileCheck2 size={32} aria-hidden="true" />
        <h3>Quality documentation for your business.</h3>
        <p>
          Our quality approach combines in-house testing, inspection and a focus
          on national and international product requirements. Speak to our team
          about the certifications and quality documentation relevant to your
          product or supply enquiry.
        </p>
        <Action to="/enquire?route=product" variant="outline">
          Request quality documentation
        </Action>
      </div>
    </section>
  );
}

export function Founders() {
  return (
    <section className="section light founder-section" id="founders">
      <div>
        <Eyebrow>From the founders</Eyebrow>
        <h2>
          BUILT ON TRUST.
          <br />
          DRIVEN BY <em>QUALITY.</em>
        </h2>
      </div>
      <div className="founder-copy">
        {founderMessage.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <span>KAYSON WHEELS INDIA</span>
      </div>
    </section>
  );
}

export function Team() {
  return (
    <section className="section team-section" id="team">
      <div className="section-top">
        <div>
          <Eyebrow>Our team</Eyebrow>
          <h2>
            THE PEOPLE
            <br />
            BEHIND <em>PRECISION.</em>
          </h2>
        </div>
        <p className="section-description">
          Experience, care and a shared commitment to quality. Our people bring
          the K-TECH promise to life, from manufacturing and inspection to
          packing and dispatch.
        </p>
      </div>
      {media.team && (
        <img
          className="team-photo"
          src={media.team.image}
          alt={media.team.alt}
          loading="lazy"
        />
      )}
      <div className="team-principles" aria-label="Our team’s focus">
        <span>Craft in every component.</span>
        <span>Care in every check.</span>
        <span>Pride in every dispatch.</span>
      </div>
    </section>
  );
}
