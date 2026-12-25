// Shared layout for legal documents (/privacy-policy, /terms-condition). Server component.
// Renders a compact hero, a sticky table of contents on desktop (collapsible on mobile),
// the document prose and a contact box. Section content is passed in verbatim by each page.
import Link from "next/link";
import { FiMail, FiPhone, FiMapPin, FiArrowRight, FiList } from "react-icons/fi";
import Header from "./Header";
import Footer from "./Footer";
import PageHero from "./PageHero";
import BudgetSection from "./BudgetSection";
import { SITE_URL } from "@/config/site";
import l from "@/styles/legal.module.css";
import type { ReactNode } from "react";
import type { PagePath } from "@/config/seo";

const PHONE = "+1 (346) 360-8407";
const EMAIL = "info@digitalfrog.com";
const ADDRESS = "1 E Erie St Ste 525 Chicago, IL 60611";

function Toc({ sections }: { sections: LegalSection[] }) {
  return (
    <ol className={l.tocList}>
      {sections.map((sec, i) => (
        <li key={sec.id}>
          <a href={`#${sec.id}`}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            {sec.title}
          </a>
        </li>
      ))}
    </ol>
  );
}

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

/**
 * @param {string} path      route, e.g. "/privacy-policy"
 * @param {string} crumb     breadcrumb + schema name
 * @param {string} title     H1 html
 * @param {string} summary   one-sentence summary under the H1
 * @param {string} topic     used in the contact box ("this policy", "these terms")
 * @param {Array}  sections  [{ id, title, body: ReactNode }]
 */
export default function LegalDoc({
  path,
  crumb,
  title,
  summary,
  topic,
  sections,
}: {
  path: PagePath;
  crumb: string;
  title: string;
  summary: string;
  topic: string;
  sections: LegalSection[];
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: crumb, item: `${SITE_URL}${path}` },
    ],
  };

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero crumb={crumb} eyebrow="Legal" title={title} text={summary} compact />

      <section className={l.wrap}>
        <div className="container">
          <div className={l.grid}>
            <aside className={l.aside}>
              <details className={l.tocMobile}>
                <summary>
                  <FiList aria-hidden="true" /> On this page
                </summary>
                <nav aria-label="Table of contents">
                  <Toc sections={sections} />
                </nav>
              </details>
              <nav className={l.tocDesktop} aria-label="Table of contents">
                <h2>On this page</h2>
                <Toc sections={sections} />
              </nav>
            </aside>

            <article className={l.doc}>
              {sections.map((sec) => (
                <section key={sec.id} id={sec.id} className={l.part}>
                  <h2>{sec.title}</h2>
                  {sec.body}
                </section>
              ))}

              <div className={l.contact} id="contact">
                <h2>Questions about {topic}?</h2>
                <p>Get in touch and we will be happy to help.</p>
                <ul>
                  <li>
                    <FiMail aria-hidden="true" />
                    <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                  </li>
                  <li>
                    <FiPhone aria-hidden="true" />
                    <a href="tel:+13463608407">{PHONE}</a>
                  </li>
                  <li>
                    <FiMapPin aria-hidden="true" />
                    <span>{ADDRESS}</span>
                  </li>
                </ul>
                <Link href="/contact-us" className={l.contactBtn}>
                  Contact us <FiArrowRight aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <BudgetSection />
      <Footer />
    </>
  );
}
