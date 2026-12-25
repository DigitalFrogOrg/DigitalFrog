// /contact-us — server page. Metadata is exported from ./layout.js (pageMeta("/contact-us")).
import Link from "next/link";
import * as Fi from "react-icons/fi";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BudgetSection from "../components/BudgetSection";
import PageHero from "../components/PageHero";
import FaqAccordion, { faqJsonLd } from "../components/FaqAccordion";
import ContactForm from "./ContactForm";
import { links } from "./data";
import { nextSteps, trust, serviceLinks, contactFaqs } from "./content";
import { SITE_URL } from "@/config/site";
import s from "@/styles/service.module.css";
import c from "@/styles/contact.module.css";

const SOCIAL = {
  linkedin: { Icon: Fi.FiLinkedin, label: "LinkedIn" },
  facebook: { Icon: Fi.FiFacebook, label: "Facebook" },
  insta: { Icon: Fi.FiInstagram, label: "Instagram" },
};

const Ico = ({ name }) => {
  const C = Fi[name] || Fi.FiZap;
  return <C aria-hidden="true" />;
};

export default function ContactUs() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Contact Us", item: `${SITE_URL}/contact-us` },
      ],
    },
    faqJsonLd(contactFaqs),
  ];

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        compact
        crumb="Contact us"
        eyebrow="Free consultation & estimate"
        title="Let's Build <span>Something Great</span>"
        text="Tell us what you are building, whether it is a new product, an AI feature or a live app that needs help. We review every inquiry personally and reply as soon as we can."
      />

      {/* Form + aside */}
      <section className={`${s.section} ${c.main}`}>
        <div className="container">
          <div className="row g-5 align-items-start">
            <div className="col-lg-7">
              <ContactForm />
            </div>
            <div className="col-lg-5">
              <aside className={c.aside}>
                <div className={c.next}>
                  <span className={s.eyebrow}>What happens next</span>
                  <ol className={c.timeline}>
                    {nextSteps.map((st, i) => (
                      <li key={st.heading}>
                        <span className={c.stepNum}>{i + 1}</span>
                        <div>
                          <h3>{st.heading}</h3>
                          <p>{st.description}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className={c.direct}>
                  <h3>Prefer to reach us directly?</h3>
                  <a href="tel:+13463608407" className={c.directRow}>
                    <span className={s.iconSm}>
                      <Fi.FiPhone aria-hidden="true" />
                    </span>
                    <span>
                      <small>Call us</small>
                      +1 (346) 360-8407
                    </span>
                  </a>
                  <a href="mailto:info@digitalfrog.com" className={c.directRow}>
                    <span className={s.iconSm}>
                      <Fi.FiMail aria-hidden="true" />
                    </span>
                    <span>
                      <small>Email us</small>
                      info@digitalfrog.com
                    </span>
                  </a>
                  <div className={c.socials}>
                    <small>Follow us</small>
                    <ul>
                      {links.map((l) => {
                        const soc = SOCIAL[l.imgUrl];
                        if (!soc) return null;
                        return (
                          <li key={l.link}>
                            <a href={l.link} target="_blank" rel="noopener noreferrer" aria-label={`Digital Frog on ${soc.label}`}>
                              <soc.Icon aria-hidden="true" />
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>

                <ul className={`${s.points} ${c.trust}`}>
                  {trust.map((t) => (
                    <li key={t}>
                      <span className={s.tick}>
                        <Fi.FiCheck aria-hidden="true" />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className={`${s.section} ${s.tint}`}>
        <div className="container">
          <div className={`${s.head} ${s.center}`}>
            <span className={s.eyebrow}>Explore services</span>
            <h2 className={s.h2}>
              Prefer to Talk About <span>a Specific Service?</span>
            </h2>
            <p className={s.lead}>See how we approach each type of project, then come back and tell us about yours.</p>
          </div>
          <div className="row g-3">
            {serviceLinks.map((sv) => (
              <div className="col-sm-6 col-lg-4" key={sv.href}>
                <Link href={sv.href} className={c.service}>
                  <span className={s.iconSm}>
                    <Ico name={sv.icon} />
                  </span>
                  <span className={c.serviceBody}>
                    <strong>{sv.name}</strong>
                    <small>{sv.text}</small>
                  </span>
                  <Fi.FiArrowUpRight className={c.serviceArrow} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={s.section}>
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-4">
              <span className={s.eyebrow}>Before you write</span>
              <h2 className={s.h2}>
                Common <span>Questions</span>
              </h2>
              <p className={s.lead}>Quick answers about getting started. For more, see the full FAQ.</p>
              <Link href="/faqs" className={s.textLink} style={{ marginTop: 18 }}>
                Read all FAQs <Fi.FiArrowRight aria-hidden="true" />
              </Link>
            </div>
            <div className="col-lg-8">
              <FaqAccordion items={contactFaqs} openFirst />
            </div>
          </div>
        </div>
      </section>

      <BudgetSection />
      <Footer />
    </>
  );
}
