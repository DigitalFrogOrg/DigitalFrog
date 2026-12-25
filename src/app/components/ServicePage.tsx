// Data-driven "What We Do" service page. Every service page renders through this template
// so layout, SEO markup and conversion paths stay consistent. See ar-vr-development/data.js
// for a complete data example.
import Link from "next/link";
import type { IconType } from "react-icons";
import * as Fi from "react-icons/fi";
import Header from "./Header";
import Footer from "./Footer";
import FaqsSection from "./FaqsSection";
import BudgetSection from "./BudgetSection";
import SectionHead from "./SectionHead";
import { site, SITE_URL } from "@/config/site";
import { caseStudies } from "@/app/achievements/caseStudies";
import type { FiIconName, ServicePageData, CaseStudy } from "@/types/content";
import s from "@/styles/service.module.css";

const FALLBACK_ICONS: FiIconName[] = ["FiZap", "FiLayers", "FiCpu", "FiShield", "FiTrendingUp", "FiUsers"];

function Ico({ name, i = 0 }: { name?: FiIconName; i?: number }) {
  const C: IconType = (name && Fi[name]) || Fi[FALLBACK_ICONS[i % FALLBACK_ICONS.length]];
  return <C aria-hidden="true" />;
}

// Commitments only: never put unverified numbers here.
const HIGHLIGHTS = ["Free consultation & estimate", "NDA on request", "Fixed price or dedicated team", "Clients worldwide"];

const ENGAGEMENT: { icon: FiIconName; heading: string; best: string; description: string }[] = [
  {
    icon: "FiFileText",
    heading: "Fixed Price",
    best: "Best for defined scope",
    description: "A clear scope, timeline and price agreed up front, delivered in milestones you sign off one by one.",
  },
  {
    icon: "FiUsers",
    heading: "Dedicated Team",
    best: "Best for long-term products",
    description: "Engineers, designers and a project lead who work as an extension of your team, scaled up or down as you grow.",
  },
  {
    icon: "FiClock",
    heading: "Time & Materials",
    best: "Best for evolving requirements",
    description: "Flexible sprints billed for the time spent, ideal when priorities change and you want to iterate fast.",
  },
];

function ServiceVisual({ Icon, chips, label }: { Icon: IconType; chips: string[]; label?: string }) {
  return (
    <div className={s.visual} aria-hidden="true">
      <div className={s.orbit} />
      <div className={s.core}>
        <Icon />
      </div>
      {chips.slice(0, 6).map((c, i) => (
        <span key={c} className={`${s.chip} ${s[`c${i}`]}`}>
          {c}
        </span>
      ))}
      {label && <div className={s.label}>{label}</div>}
    </div>
  );
}

export default function ServicePage({ data, Icon }: { data: ServicePageData; Icon: IconType }) {
  const d = data;
  const hero = d.hero ?? {};
  const heroTitle = hero.title || d.bannerHeading;
  const heroText = hero.text || d.intro.text;
  const work = (d.work?.length ? d.work.map((slug) => caseStudies.find((c) => c.slug === slug)) : caseStudies)
    .filter((c): c is CaseStudy => Boolean(c))
    .slice(0, 3);
  const stackGroups: { name: string | null; items: string[] }[] = d.stack.groups ?? [{ name: null, items: d.stack.items ?? [] }];
  const processHeading = d.process.heading || `Our ${d.shortName} <span>Process</span>`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: d.schemaName,
      serviceType: d.schemaName,
      url: `${SITE_URL}${d.path}`,
      description: d.intro.text,
      provider: { "@type": "Organization", name: site.name, url: SITE_URL },
      areaServed: "Worldwide",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${d.schemaName} services`,
        itemListElement: d.services.items.map((it) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: it.heading },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: d.schemaName, item: `${SITE_URL}${d.path}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: d.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className={s.hero}>
        <div className={`container ${s.heroInner}`}>
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <nav className={s.crumbs} aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span>/</span>
                <span>What we do</span>
                <span>/</span>
                <span aria-current="page">{d.shortName}</span>
              </nav>
              <span className={s.heroEyebrow}>
                <span className={s.dot} />
                {hero.eyebrow || d.schemaName}
              </span>
              <h1 className={s.h1} dangerouslySetInnerHTML={{ __html: heroTitle }} />
              <p className={s.heroText}>{heroText}</p>
              <div className={s.ctas}>
                <Link href="/contact-us" className={s.btnPrimary}>
                  Get a free consultation <Fi.FiArrowRight />
                </Link>
                <Link href="/achievements" className={s.btnGhost}>
                  See our work
                </Link>
              </div>
              <ul className={s.highlights}>
                {HIGHLIGHTS.map((h) => (
                  <li key={h}>
                    <Fi.FiCheck /> {h}
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-lg-6">
              <ServiceVisual Icon={Icon} chips={d.visualChips} label={d.visualLabel} />
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className={s.section}>
        <div className="container">
          <div className="row align-items-center g-5">
            <div className={d.intro.image ? "col-lg-6" : "col-lg-7"}>
              <span className={s.eyebrow}>Overview</span>
              <h2 className={s.h2} dangerouslySetInnerHTML={{ __html: d.intro.heading }} />
              <p className={s.body}>{d.intro.text}</p>
              {d.intro.more && <p className={s.body}>{d.intro.more}</p>}
            </div>
            <div className={d.intro.image ? "col-lg-6" : "col-lg-5"}>
              {d.intro.image && (
                <div className={s.media}>
                  <img src={d.intro.image.src} alt={d.intro.image.alt} loading="lazy" />
                </div>
              )}
              {d.intro.points && d.intro.points.length > 0 && (
                <ul className={`${s.points} ${d.intro.image ? s.pointsFloat : ""}`}>
                  {d.intro.points.map((p) => (
                    <li key={p}>
                      <span className={s.tick}>
                        <Fi.FiCheck />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Named entry offer (optional) */}
      {d.offer && (
        <section className={`${s.section} ${s.dark}`}>
          <div className="container">
            <div className={s.offer}>
              <div>
                <span className={s.offerTag}>
                  <Fi.FiStar /> Entry offer
                </span>
                <h2 className={s.h2}>{d.offer.name}</h2>
                <p className={s.lead}>{d.offer.tagline}</p>
                <dl className={s.offerMeta}>
                  <div>
                    <dt>Timeline</dt>
                    <dd>{d.offer.duration}</dd>
                  </div>
                  <div>
                    <dt>Price</dt>
                    <dd>{d.offer.price || d.offer.priceNote}</dd>
                  </div>
                </dl>
                <Link href="/contact-us" className={s.btnPrimary}>
                  {d.offer.cta || "Book now"} <Fi.FiArrowRight />
                </Link>
              </div>
              <div className={s.offerCard}>
                <h3>What&apos;s included</h3>
                <ul>
                  {d.offer.includes.map((x) => (
                    <li key={x}>
                      <span className={s.tick}>
                        <Fi.FiCheck />
                      </span>
                      {x}
                    </li>
                  ))}
                </ul>
                {d.offer.addOn && <p className={s.addOn}>{d.offer.addOn}</p>}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Services */}
      <section className={`${s.section} ${s.tint}`}>
        <div className="container">
          <SectionHead eyebrow="What we deliver" heading={d.services.heading} text={d.services.text} />
          <div className="row g-4">
            {d.services.items.map((it, i) => (
              <div className="col-md-6 col-lg-4" key={it.heading}>
                <article className={s.card}>
                  <span className={s.icon}>
                    <Ico name={it.icon} i={i} />
                  </span>
                  <h3>{it.heading}</h3>
                  <p>{it.description}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className={s.section}>
        <div className="container">
          <SectionHead eyebrow="Industries & use cases" heading={d.industries.heading} text={d.industries.text} />
          <div className="row g-4 m-swipe">
            {d.industries.items.map((it, i) => (
              <div className="col-md-6 col-lg-4" key={it.heading}>
                <article className={s.industry}>
                  <span className={s.iconSm}>
                    <Ico name={it.icon} i={i + 2} />
                  </span>
                  <div>
                    <h3>{it.heading}</h3>
                    <p>{it.description}</p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className={`${s.section} ${s.dark}`}>
        <div className="container">
          <SectionHead eyebrow="How we work" heading={processHeading} text={d.process.text} />
          <ol className={s.steps}>
            {d.process.items.map((it, i) => (
              <li key={it.heading} className={s.step}>
                <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
                <h3>{it.heading}</h3>
                <p>{it.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Tech stack */}
      <section className={s.section}>
        <div className="container">
          <SectionHead eyebrow="Tech stack" heading="Technologies <span>We Use</span>" text={d.stack.text} />
          <div className={s.stackGroups}>
            {stackGroups.map((g, gi) => (
              <div className={s.stackGroup} key={g.name || gi}>
                {g.name && <h3 className={s.stackName}>{g.name}</h3>}
                <div className={`${s.stack} ${g.name ? s.stackLeft : ""}`}>
                  {g.items.map((t) => (
                    <span className={s.stackItem} key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className={`${s.section} ${s.tint}`}>
        <div className="container">
          <SectionHead eyebrow="Why Digital Frog" heading={d.why.heading || "Why Teams <span>Choose Us</span>"} text={d.why.text} />
          <div className="row g-4 m-swipe">
            {d.why.items.map((it, i) => (
              <div className="col-md-6 col-lg-4" key={it.heading}>
                <article className={s.why}>
                  <span className={s.whyNum}>
                    <Ico name={it.icon || (["FiTarget", "FiLayers", "FiShield", "FiZap", "FiEye", "FiHeart"] as const)[i % 6]} />
                  </span>
                  <h3>{it.heading}</h3>
                  <p>{it.description}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement models */}
      <section className={s.section}>
        <div className="container">
          <SectionHead
            eyebrow="Engagement models"
            heading="Flexible Ways <span>to Work Together</span>"
            text="Pick the model that fits your stage and budget. Every engagement starts with a free consultation and a written estimate."
          />
          <div className="row g-4 m-swipe">
            {ENGAGEMENT.map((m) => (
              <div className="col-md-4" key={m.heading}>
                <article className={s.model}>
                  <span className={s.icon}>
                    <Ico name={m.icon} />
                  </span>
                  <h3>{m.heading}</h3>
                  <span className={s.best}>{m.best}</span>
                  <p>{m.description}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent work */}
      {work.length > 0 && (
        <section className={`${s.section} ${s.tint}`}>
          <div className="container">
            <div className={s.workHead}>
              <SectionHead eyebrow="Recent work" heading="Products We <span>Have Shipped</span>" center={false} />
              <Link href="/achievements" className={s.textLink}>
                View all case studies <Fi.FiArrowRight />
              </Link>
            </div>
            <div className="row g-4 m-swipe">
              {work.map((c) => (
                <div className="col-md-4" key={c.slug}>
                  <Link href={`/case-studies/${c.slug}`} className={s.work}>
                    <div className={s.workImg}>
                      <img src={c.cover} alt={`${c.name} project`} loading="lazy" />
                    </div>
                    <div className={s.workBody}>
                      <span>
                        {c.industry} · {c.platform}
                      </span>
                      <h3>{c.name}</h3>
                      <em>
                        Read case study <Fi.FiArrowRight />
                      </em>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className={s.section}>
        <div className="container">
          <div className={s.cta}>
            <div>
              <h2>{d.cta?.heading || `Ready to start your ${d.shortName} project?`}</h2>
              <p>
                {d.cta?.text ||
                  "Tell us what you are building. You will get a free consultation, honest advice and a clear estimate, with no obligation."}
              </p>
            </div>
            <div className={s.ctaBtns}>
              <Link href="/contact-us" className={s.btnWhite}>
                Book a free consultation <Fi.FiArrowRight />
              </Link>
            </div>
          </div>
          {d.related && d.related.length > 0 && (
            <div className={s.relatedWrap}>
              <h3>Related services</h3>
              <div className={s.related}>
                {d.related.map((r) => (
                  <Link key={r.href} href={r.href} className={s.relatedLink}>
                    {r.text} <Fi.FiArrowUpRight />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <div className="my-4">
        <FaqsSection faqs={d.faqs} />
      </div>
      <BudgetSection />
      <Footer />
    </>
  );
}
