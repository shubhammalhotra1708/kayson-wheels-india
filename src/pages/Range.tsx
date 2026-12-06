import { ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { products, productQuestions } from "../data";
import BuyerQuestions from "../components/BuyerQuestions";
import {
  Action,
  Breadcrumb,
  Eyebrow,
  PageIntro,
  Partnership,
  ProductCards,
} from "../components/Shared";

export function Range() {
  return (
    <>
      <div className="section light page-section">
        <Breadcrumb current="Our range" />
        <PageIntro
          eyebrow="The K-TECH range"
          description="K-TECH chains in 420, 428, 428H, 10B and 8B series, motorcycle sprockets and complete kits. Explore the range and tell us what your market needs."
        >
          BUILT TO KEEP
          <br />
          BUSINESS <em>MOVING.</em>
        </PageIntro>
        <ProductCards />
        <div className="range-assist">
          <p>Looking for a particular application or fitment?</p>
          <Action to="/enquire?route=product" variant="dark">
            Discuss your requirement
          </Action>
        </div>
      </div>
      <BuyerQuestions />
      <Partnership />
    </>
  );
}

export function Product() {
  const { productId } = useParams();
  const product = products.find((item) => item.id === productId);
  if (!product) return <NotFound />;
  return (
    <>
      <div className="section light page-section">
        <Breadcrumb current={product.name} range />
        <div className="product-detail">
          <div
            className={`detail-image ${product.dark ? "detail-image-dark" : ""}`}
          >
            <span className="product-number">{product.number} / K-TECH</span>
            <img src={product.image} alt={product.alt} />
          </div>
          <div className="detail-copy">
            <Eyebrow>{product.label}</Eyebrow>
            <h1>{product.name}</h1>
            <p>{product.description}</p>
            <dl className="spec-list">
              {product.details.map(([key, value]) => (
                <div key={key}>
                  <dt>{key}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <div className="actions">
              <Action to={`/enquire?route=product&product=${product.id}`}>
                Enquire about this product
              </Action>
              <Link
                className="text-link"
                to={`/enquire?route=catalogue&product=${product.id}`}
              >
                Request catalogue <ArrowRight size={16} />
              </Link>
            </div>
            <p className="fine-print">
              Tell us your application so we can confirm fitment, specifications
              and current supply options.
            </p>
          </div>
        </div>
        <div className="back-to-range">
          <Link className="text-link" to="/range">
            Explore the full range <ArrowRight size={16} />
          </Link>
        </div>
      </div>
      <BuyerQuestions
        questions={productQuestions[product.id]}
        productId={product.id}
      />
      <Partnership />
    </>
  );
}

export function NotFound() {
  return (
    <section className="section light error-page">
      <Eyebrow>404 / Page not found</Eyebrow>
      <h1>
        LET’S GET
        <br />
        BACK <em>ON TRACK.</em>
      </h1>
      <p>
        We couldn’t find that page. Explore the K-TECH range or get in touch
        with your requirement.
      </p>
      <Action to="/">Back to home</Action>
    </section>
  );
}
