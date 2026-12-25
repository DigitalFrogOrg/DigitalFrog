// /faqs — server page. Metadata is exported from ./layout.js (pageMeta("/faqs")).
import Link from "next/link";
import * as Fi from "react-icons/fi";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BudgetSection from "../components/BudgetSection";
import PageHero from "../components/PageHero";
import FaqAccordion, { faqJsonLd } from "../components/FaqAccordion";
import { categories, allFaqs } from "./data";
import { SITE_URL } from "@/config/site";
import s from "@/styles/service.module.css";
import f from "@/styles/faqs.module.css";

const Ico = ({ name }) => {
  const C = Fi[name] || Fi.FiHelpCircle;
  return <C aria-hidden="true" />;
};

export default function FaqsPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "FAQs", item: `${SITE_URL}/faqs` },
      ],
    },
    faqJsonLd(allFaqs),
  ];

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        compact
        crumb="FAQs"
        eyebrow="Frequently asked questions"
        title="Straight Answers <span>Before You Start</span>"
        text="How we work, what drives cost and timelines, which technologies we use, how we approach AI, and what you own at the end. If your question is not here, ask us directly."
        primary={{ href: "/contact-us", label: "Ask us a question" }}
        secondary={{ href: "/how-we-do-it", label: "See our process" }}
      />

      <section className={s.section}>
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-3">
              <nav className={f.nav} aria-label="FAQ categories">
                <span className={f.navTitle}>Categories</span>
                <ul>
                  {categories.map((c) => (
                    <li key={c.id}>
                      <a href={`#${c.id}`}>
                        <Ico name={c.icon} />
                        <span>{c.name}</span>
                        <em>{c.faqs.length}</em>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
            <div className="col-lg-9">
              {categories.map((c) => (
                <section key={c.id} id={c.id} className={f.group} aria-labelledby={`${c.id}-h`}>
                  <div className={f.groupHead}>
                    <span className={s.iconSm}>
                      <Ico name={c.icon} />
                    </span>
                    <h2 id={`${c.id}-h`}>{c.name}</h2>
                  </div>
                  <FaqAccordion items={c.faqs} />
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={`${s.section} ${s.tint}`}>
        <div className="container">
          <div className={s.cta}>
            <div>
              <h2>Still have questions?</h2>
              <p>
                Tell us about your project and we will answer them on a free consultation call, along with honest advice on approach,
                timeline and cost.
              </p>
            </div>
            <div className={f.ctaBtns}>
              <Link href="/contact-us" className={s.btnWhite}>
                Contact us <Fi.FiArrowRight aria-hidden="true" />
              </Link>
              <a href="mailto:info@digitalfrog.com" className={f.ctaLink}>
                <Fi.FiMail aria-hidden="true" /> info@digitalfrog.com
              </a>
            </div>
          </div>
        </div>
      </section>

      <BudgetSection />
      <Footer />
    </>
  );
}
