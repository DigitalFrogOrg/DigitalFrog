// Accessible, JS-free FAQ accordion built on <details>/<summary>. Server component.
// Used by /faqs and /contact-us. Styles live in src/styles/faqs.module.css.
import { FiPlus } from "react-icons/fi";
import f from "@/styles/faqs.module.css";

export default function FaqAccordion({ items, openFirst = false }) {
  return (
    <div className={f.list}>
      {items.map((it, i) => (
        <details key={it.question} className={f.item} open={openFirst && i === 0}>
          <summary className={f.q}>
            <span>{it.question}</span>
            <span className={f.toggle} aria-hidden="true">
              <FiPlus />
            </span>
          </summary>
          <div className={f.a}>
            <p>{it.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

export const faqJsonLd = (items) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((q) => ({
    "@type": "Question",
    name: q.question,
    acceptedAnswer: { "@type": "Answer", text: q.answer },
  })),
});
