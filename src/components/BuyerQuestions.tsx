import { buyerQuestions } from "../data";
import { Action, Eyebrow } from "./Shared";

export default function BuyerQuestions({
  questions = buyerQuestions,
  productId,
}: {
  questions?: readonly (readonly [string, string])[];
  productId?: string;
}) {
  return (
    <section
      className="section light quality buyer-questions"
      aria-label="Buyer questions"
    >
      <div className="quality-intro">
        <Eyebrow>For business buyers</Eyebrow>
        <h2>
          YOUR QUESTIONS.
          <br />
          <em>ANSWERED.</em>
        </h2>
        <p>Product selection, supply and working with Kayson Wheels India.</p>
        <Action
          to={`/enquire?route=product${productId ? `&product=${productId}` : ""}`}
          variant="dark"
        >
          Talk to our team
        </Action>
      </div>
      <div className="benefits">
        {questions.map(([question, answer], index) => (
          <details key={question}>
            <summary>
              <span className="benefit-number">0{index + 1}</span>
              {question}
              <span className="benefit-toggle" aria-hidden="true" />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
