import { Factory, ScanLine, Settings2 } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Certifications,
  Founders,
  QualityTesting,
  Team,
} from "../components/CompanyContent";
import {
  Action,
  Breadcrumb,
  Eyebrow,
  ManufacturingStory,
  PageIntro,
  Partnership,
  Quality,
  TrustFigures,
} from "../components/Shared";

export function Manufacturing() {
  return (
    <>
      <div className="section page-section">
        <Breadcrumb current="Manufacturing & quality" />
        <PageIntro
          eyebrow="Manufacturing & quality"
          description="Fully automatic assembly. In-house testing. A focus on consistent quality from our manufacturing base in Ludhiana."
        >
          THE MAKING
          <br />
          OF <em>DEPENDABLE.</em>
        </PageIntro>
        <nav className="section-nav" aria-label="Manufacturing sections">
          <a href="#manufacturing-process">Manufacturing</a>
          <a href="#testing">Quality & testing</a>
          <a href="#certifications">Certifications</a>
        </nav>
        <div className="process-grid" id="manufacturing-process">
          <article>
            <Factory />
            <span>01 / OUR BASE</span>
            <h3>Made in Ludhiana.</h3>
            <p>
              Kayson Wheels India manufactures motorcycle chains and sprockets
              in Ludhiana, Punjab — the home of K-TECH.
            </p>
          </article>
          <article>
            <Settings2 />
            <span>02 / OUR APPROACH</span>
            <h3>Precision through automation.</h3>
            <p>
              Fully automatic assembly brings repeatability to the process,
              supporting the precision and consistency behind every K-TECH
              chain.
            </p>
          </article>
          <article>
            <ScanLine />
            <span>03 / OUR FOCUS</span>
            <h3>Quality checked.</h3>
            <p>
              In-house testing and inspection support our approach to quality.
              Discuss the checks relevant to your application with our team.
            </p>
          </article>
        </div>
      </div>
      <QualityTesting />
      <Certifications />
      <Quality detailed />
      <section className="section technical-conversation">
        <div>
          <Eyebrow>A technical conversation</Eyebrow>
          <h2>
            YOUR APPLICATION.
            <br />
            OUR NEXT <em>CONVERSATION.</em>
          </h2>
        </div>
        <div>
          <p>
            Exploring an OEM requirement? Share the application, specifications
            and expected volumes. We’ll discuss the scope with you.
          </p>
          <Action to="/enquire?route=oem" variant="outline">
            Discuss an OEM requirement
          </Action>
        </div>
      </section>
    </>
  );
}

export function Company() {
  return (
    <>
      <div className="section light page-section">
        <Breadcrumb current="About us" />
        <PageIntro
          eyebrow="Kayson Wheels India"
          description="The manufacturer behind K-TECH. Four decades of trust, a manufacturing base in Ludhiana and partnerships that reach across the aftermarket."
        >
          ONE MANUFACTURER.
          <br />A SHARED <em>DRIVE.</em>
        </PageIntro>
        <nav className="section-nav" aria-label="Company sections">
          <a href="#our-story">Our story</a>
          <a href="#founders">From the founders</a>
          <a href="#team">Our team</a>
        </nav>
        <div className="company-intro" id="our-story">
          <div>
            <Eyebrow>The brand. The business.</Eyebrow>
            <h2>
              K-TECH PRODUCTS.
              <br />
              KAYSON <em>EXPERTISE.</em>
            </h2>
          </div>
          <div>
            <p>
              Our journey began with bicycle components and grew through
              freewheels and chains. Today, Kayson Wheels India powers K-TECH,
              bringing that manufacturing experience to chain and sprocket
              products for business buyers.
            </p>
            <p>
              From our base in Ludhiana, we serve the aftermarket in India and
              around the world. Quality, reliability and competitive pricing
              remain at the heart of our relationships with dealers,
              distributors and manufacturing partners.
            </p>
            <Action to="/enquire?route=dealer" variant="dark">
              Start a business conversation
            </Action>
          </div>
        </div>
      </div>
      <ManufacturingStory />
      <Founders />
      <Team />
      <Partnership />
    </>
  );
}

export function WhyKtech() {
  return (
    <>
      <div className="section page-section why-intro">
        <Breadcrumb current="Why K-TECH" />
        <PageIntro
          eyebrow="Our strengths / Why K-TECH"
          description="Premium quality. Competitive pricing. Engineered to excel. The K-TECH promise brings together manufacturing experience, purposeful product details and lasting business relationships."
        >
          STRENGTH IN
          <br />
          EVERY <em>DETAIL.</em>
        </PageIntro>
        <TrustFigures />
        <Link to="/manufacturing#testing" className="text-link">
          Explore our quality & testing
        </Link>
      </div>
      <Quality detailed />
      <Partnership />
    </>
  );
}
