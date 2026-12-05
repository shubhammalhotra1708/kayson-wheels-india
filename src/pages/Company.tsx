import { Factory, ScanLine, Settings2 } from "lucide-react";
import {
  Action,
  Breadcrumb,
  Eyebrow,
  ManufacturingStory,
  PageIntro,
  Partnership,
  Quality,
} from "../components/Shared";

export function Manufacturing() {
  return (
    <>
      <div className="section page-section">
        <Breadcrumb current="Manufacturing & quality" />
        <PageIntro
          eyebrow="Manufacturing & quality"
          description="Production expertise. In-house testing. A focus on consistent quality from our manufacturing base in Ludhiana."
        >
          THE MAKING
          <br />
          OF <em>DEPENDABLE.</em>
        </PageIntro>
        <div className="process-grid">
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
            <h3>Detail by detail.</h3>
            <p>
              A focus on precision manufacturing and consistent product quality
              informs the K-TECH range.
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
        <Breadcrumb current="Our company" />
        <PageIntro
          eyebrow="Kayson Wheels India"
          description="The manufacturer behind K-TECH. Based in Ludhiana, Punjab, with a focus on motorcycle chains, sprockets and business partnerships."
        >
          ONE MANUFACTURER.
          <br />A SHARED <em>DRIVE.</em>
        </PageIntro>
        <div className="company-intro">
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
              K-TECH is our motorcycle product brand. Kayson Wheels India is the
              manufacturing business behind it. Together, they bring a clear
              product proposition to dealers, distributors and prospective OEM
              buyers.
            </p>
            <p>
              Our focus is straightforward: consistent quality, competitive
              pricing and a practical conversation about what your business
              needs.
            </p>
            <Action to="/enquire?route=dealer" variant="dark">
              Start a business conversation
            </Action>
          </div>
        </div>
      </div>
      <ManufacturingStory />
      <Partnership />
    </>
  );
}
