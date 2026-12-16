import { Fragment, type ReactNode } from "react";
import { TrackedPhoneText } from "@/components/TrackedPhone";
import { business } from "@/lib/business";
import { SHOP_ORIGIN } from "@/lib/conversions";
import type { Faq } from "@/lib/seo";

const SHOP_HOST = "artisticentrances.shop";

/** Real <a> tags so GTM's Google tag linker can decorate shop URLs. */
function answerWithLinks(answer: string) {
  const nodes: ReactNode[] = [];
  const tokenRe = new RegExp(
    `(${escapeRegExp(business.phoneDisplay)}|${escapeRegExp(SHOP_HOST)})`,
    "g",
  );
  answer.split(tokenRe).forEach((part, index) => {
    if (!part) return;
    if (part === business.phoneDisplay) {
      nodes.push(<TrackedPhoneText key={`phone-${index}`} />);
      return;
    }
    if (part === SHOP_HOST) {
      nodes.push(
        <a href={SHOP_ORIGIN} key={`shop-${index}`}>
          {SHOP_HOST}
        </a>,
      );
      return;
    }
    nodes.push(<Fragment key={`text-${index}`}>{part}</Fragment>);
  });
  return nodes;
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function FaqSection({
  heading,
  intro,
  faqs,
}: {
  heading: string;
  intro: string;
  faqs: Faq[];
}) {
  return (
    <section className="faq-section" aria-labelledby="faq-heading">
      <div className="section-intro">
        <p className="eyebrow">Questions</p>
        <h2 id="faq-heading">{heading}</h2>
        <p>{intro}</p>
      </div>
      <div className="faq-list">
        {faqs.map((faq) => (
          <details key={faq.question}>
            <summary>
              <h3>{faq.question}</h3>
            </summary>
            <p>{answerWithLinks(faq.answer)}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
