import Link from "next/link";
import * as Fi from "react-icons/fi";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BudgetSection from "../components/BudgetSection";
import PageHero from "../components/PageHero";
import CaseStudyGrid from "./CaseStudyGrid";
import { caseStudies } from "./caseStudies";
import { pageMeta } from "@/config/seo";
import { site, SITE_URL } from "@/config/site";
import s from "@/styles/service.module.css";
import w from "@/styles/work.module.css";

export const metadata = pageMeta("/achievements");

const CAPABILITIES = [
  { icon: "FiZap", heading: "AI & Automation", text: "Agents, LLM features and workflow automation.", href: "/ai-automation" },
  { icon: "FiMonitor", heading: "Web App Development", text: "Marketing sites, portals and SaaS platforms.", href: "/web-app-development" },
  { icon: "FiSmartphone", heading: "iOS & Android Apps", text: "Native and cross-platform mobile apps.", href: "/cross-platform-app-development" },
  { icon: "FiPenTool", heading: "UI/UX Design", text: "Research, wireframes, prototypes and design systems.", href: "/ui-ux-design" },
  { icon: "FiPackage", heading: "MVP Development", text: "A focused first release to test the market.", href: "/mvp-development" },
  { icon: "FiCode", heading: "Custom Software", text: "Internal tools, integrations and back-end systems.", href: "/custom-software-development" },
];

const INDUSTRY_ICONS = {
  "Hospitality & Restaurants": "FiCoffee",
  "Marketing & Branding": "FiTrendingUp",
  Technology: "FiCpu",
  "Beverage Technology": "FiDroplet",
  "Blockchain & Fintech": "FiLink",
  "Education Technology": "FiBookOpen",
  "Payments & Hospitality Tech": "FiCreditCard",
};

const Ico = ({ name }) => {
  const C = Fi[name] || Fi.FiBriefcase;
  return <C aria-hidden="true" />;
};

function Head({ eyebrow, heading, text, center = true }) {
  return (
    <div className={`${s.head} ${center ? s.center : ""}`}>
      <span className={s.eyebrow}>{eyebrow}</span>
      <h2 className={s.h2} dangerouslySetInnerHTML={{ __html: heading }} />
      {text && <p className={s.lead}>{text}</p>}
    </div>
  );
}

export default function AchievementsPage() {
  const [featured] = caseStudies;
  const collage = caseStudies.slice(0, 3);

  // Industries served, straight from the case-study data
  const industries = Object.entries(
    caseStudies.reduce((acc, c) => {
      if (c.industry) (acc[c.industry] ||= []).push(c);
      return acc;
    }, {})
  );

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Case Studies", item: `${SITE_URL}/achievements` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Case Studies",
      url: `${SITE_URL}/achievements`,
      publisher: { "@type": "Organization", name: site.name, url: SITE_URL },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: caseStudies.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: `${c.name} Case Study`,
          url: `${SITE_URL}/case-studies/${c.slug}`,
        })),
      },
    },
  ];

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        crumb="Case studies"
        eyebrow="Our work"
        title="Products We Have <span>Designed and Built</span>"
        text="Websites, platforms and digital products for companies in hospitality, fintech, education, marketing and technology. See what each client needed and what we delivered."
        primary={{ href: "/contact-us", label: "Discuss your project" }}
        secondary={{ href: "#case-studies", label: "Browse case studies" }}
      >
        <div className={w.collage} aria-hidden="true">
          {collage.map((c, i) => (
            <figure key={c.slug} className={`${w.shot} ${w[`shot${i}`]}`}>
              <img src={c.cover} alt="" />
              <figcaption>
                <strong>{c.name}</strong>
                <span>{c.industry}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </PageHero>

      {/* Featured */}
      {featured && (
        <section className={s.section}>
          <div className="container">
            <Head eyebrow="Featured case study" heading={`${featured.name}: <span>${featured.platform} Redesign</span>`} />
            <Link href={`/case-studies/${featured.slug}`} className={w.featured}>
              <div className={w.featuredImg}>
                <img src={featured.cover} alt={`${featured.name} project`} />
              </div>
              <div className={w.featuredBody}>
                <span className={w.meta}>
                  {featured.industry} · {featured.platform}
                </span>
                <h3>{featured.name}</h3>
                <p>{featured.summary}</p>
                {featured.deliverables?.length > 0 && (
                  <ul className={s.points}>
                    {featured.deliverables.slice(0, 4).map((d) => (
                      <li key={d}>
                        <span className={s.tick}>
                          <Fi.FiCheck />
                        </span>
                        {d}
                      </li>
                    ))}
                  </ul>
                )}
                <div className={w.tags}>
                  {featured.services.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <em className={w.readMore}>
                  Read the full case study <Fi.FiArrowRight />
                </em>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* All case studies */}
      <section className={`${s.section} ${s.tint}`} id="case-studies">
        <div className="container">
          <Head
            eyebrow="All case studies"
            heading="Explore Our <span>Work</span>"
            text="Filter by the service or industry closest to your project. Each case study covers the brief, what we delivered and how we approached it."
          />
          <CaseStudyGrid studies={caseStudies} />
        </div>
      </section>

      {/* Capabilities */}
      <section className={s.section}>
        <div className="container">
          <Head
            eyebrow="What we build"
            heading="Services Behind <span>the Work</span>"
            text="Most projects combine design, engineering and strategy. Explore the services that match what you need."
          />
          <div className="row g-4">
            {CAPABILITIES.map((c) => (
              <div className="col-md-6 col-lg-4" key={c.href}>
                <Link href={c.href} className={`${s.industry} ${w.cap}`}>
                  <span className={s.iconSm}>
                    <Ico name={c.icon} />
                  </span>
                  <div>
                    <h3>{c.heading}</h3>
                    <p>{c.text}</p>
                  </div>
                  <Fi.FiArrowUpRight className={w.capArrow} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className={`${s.section} ${s.dark}`}>
        <div className="container">
          <Head
            eyebrow="Industries served"
            heading="Industries <span>We Have Worked In</span>"
            text="Every industry has its own users, rules and expectations. These are the sectors our published case studies come from."
          />
          <div className="row g-4">
            {industries.map(([name, list]) => (
              <div className="col-md-6 col-lg-4" key={name}>
                <article className={w.ind}>
                  <span className={s.iconSm}>
                    <Ico name={INDUSTRY_ICONS[name]} />
                  </span>
                  <div>
                    <h3>{name}</h3>
                    <p>
                      {list.map((c, i) => (
                        <span key={c.slug}>
                          {i > 0 && ", "}
                          <Link href={`/case-studies/${c.slug}`}>{c.name}</Link>
                        </span>
                      ))}
                    </p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={s.section}>
        <div className="container">
          <div className={s.cta}>
            <div>
              <h2>Planning a product like these?</h2>
              <p>
                Tell us what you are building. You will get a free consultation, honest advice and a clear estimate, with no
                obligation.
              </p>
            </div>
            <div className={s.ctaBtns}>
              <Link href="/contact-us" className={s.btnWhite}>
                Book a free consultation <Fi.FiArrowRight />
              </Link>
            </div>
          </div>
          <div className={s.relatedWrap}>
            <h3>Learn more</h3>
            <div className={s.related}>
              <Link href="/how-we-do-it" className={s.relatedLink}>
                How we work <Fi.FiArrowUpRight />
              </Link>
              <Link href="/about-us" className={s.relatedLink}>
                About Digital Frog <Fi.FiArrowUpRight />
              </Link>
              <Link href="/blog" className={s.relatedLink}>
                Insights & articles <Fi.FiArrowUpRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <BudgetSection />
      <Footer />
    </>
  );
}
