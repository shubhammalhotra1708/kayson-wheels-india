import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { media } from "../data";
import HeroMedia from "../components/HeroMedia";
import { QualityTesting } from "../components/CompanyContent";
import {
  Action,
  Eyebrow,
  ManufacturingStory,
  Partnership,
  ProductCards,
  ProofStrip,
  Quality,
} from "../components/Shared";

export default function Home() {
  return (
    <>
      <section className="hero">
        <HeroMedia />
        <div className="hero-content">
          <Eyebrow>The people. The process. The precision.</Eyebrow>
          <h1>
            FROM OUR FLOOR.
            <br />
            <em>TO THE ROAD.</em>
          </h1>
          <p>
            Motorcycle chains and sprocket kits, manufactured by Kayson Wheels
            India in Ludhiana, Punjab. Built for dealers, distributors and the
            aftermarket in India and around the world.
          </p>
          <div className="actions">
            <Action to="/manufacturing">Inside Kayson</Action>
            <Action to="/range" variant="outline" arrow="right">
              Explore the range
            </Action>
          </div>
        </div>
        <div className="hero-caption">
          <span>
            {media.hero.isFactory
              ? "KAYSON WHEELS INDIA / LUDHIANA"
              : "K-TECH / CHAIN & SPROCKET KIT"}
          </span>
          <small>Manufactured by Kayson Wheels India</small>
        </div>
      </section>
      <div className="hero-foot">
        <span>MADE WITH PURPOSE.</span>
        <span className="hero-foot-center">LUDHIANA, INDIA</span>
      </div>
      <ProofStrip />
      <section className="section light range-section" id="range">
        <div className="section-top">
          <div>
            <Eyebrow>The K-TECH range</Eyebrow>
            <h2>
              BUILT TO KEEP
              <br />
              YOU <em>MOVING.</em>
            </h2>
          </div>
          <Link to="/enquire?route=catalogue" className="text-link">
            Request the catalogue <ArrowUpRight size={17} />
          </Link>
        </div>
        <ProductCards />
      </section>
      <ManufacturingStory />
      <Quality />
      <QualityTesting />
      <Partnership />
    </>
  );
}
