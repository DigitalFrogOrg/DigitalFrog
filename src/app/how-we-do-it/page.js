import Link from "next/link";
import * as Fi from "react-icons/fi";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FaqsSection from "../components/FaqsSection";
import BudgetSection from "../components/BudgetSection";
import { SITE_URL } from "@/config/site";
import { caseStudies } from "@/app/achievements/caseStudies";
import s from "@/styles/service.module.css";
import h from "@/styles/how.module.css";
import { principles, phases, methods, comparison, cadence, quality, aiPoints, faqs } from "./data";

const Ico = ({ name }) => {
  const C = Fi[name] || Fi.FiZap;
  return <C aria-hidden="true" />;
};

const HIGHLIGHTS = ["Free consultation & estimate", "Demo every two weeks", "Fixed price or dedicated team", "You own all code & IP"];

const ENGAGEMENT = [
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
    description: "Engineers, designers and a project lead who work as an extension of your team, scaled as you grow.",
  },
  {
    icon: "FiClock",
    heading: "Time & Materials",
    best: "Best for evolving requirements",
    description: "Flexible sprints billed for the time spent, ideal when priorities change and you want to iterate fast.",
  },
];

function Head({ eyebrow, heading, text, center = true, light = false }) {
  return (
    <div className={`${s.head} ${center ? s.center : ""}`}>
      <span className={s.eyebrow}>{eyebrow}</span>
      <h2 className={s.h2} style={light ? { color: "#fff" } : undefined} dangerouslySetInnerHTML={{ __html: heading }} />
      {text && <p className={s.lead}>{text}</p>}
    </div>
  );
}

export default function HowWeDoIt() {
  const work = ["orderpay", "classcalc", "coopers-hawk"].map((slug) => caseStudies.find((c) => c.slug === slug)).filter(Boolean);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "How We Work", item: `${SITE_URL}/how-we-do-it` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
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
                <span aria-current="page">How we work</span>
              </nav>
              <span className={s.heroEyebrow}>
                <span className={s.dot} />
                Our software development process
              </span>
              <h1 className={s.h1}>
                A Proven Process <span>From Idea to Launch and Beyond</span>
              </h1>
              <p className={s.heroText}>
                Six clear phases, two-week sprints and a working demo every step of the way. You always know what is being built,
                what it costs and what comes next.
              </p>
              <div className={s.ctas}>
                <Link href="/contact-us" className={s.btnPrimary}>
                  Start with a free consultation <Fi.FiArrowRight />
                </Link>
                <a href="#process" className={s.btnGhost}>
                  Explore the process
                </a>
              </div>
              <ul className={s.highlights}>
                {HIGHLIGHTS.map((x) => (
                  <li key={x}>
                    <Fi.FiCheck /> {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-lg-6">
              <div className={h.roadmap} aria-hidden="true">
                <div className={h.roadmapTop}>
                  <span>Project roadmap</span>
                  <em>
                    <span className={h.live} /> Sprint in progress
                  </em>
                </div>
                <ol>
                  {phases.map((p, i) => (
                    <li key={p.heading} className={i < 3 ? h.done : i === 3 ? h.now : ""}>
                      <span className={h.rmIcon}>{i < 3 ? <Fi.FiCheck /> : <Ico name={p.icon} />}</span>
                      <div>
                        <strong>{p.heading}</strong>
                        <small>{p.duration}</small>
                      </div>
                      {i === 3 && (
                        <div className={h.bar}>
                          <span />
                        </div>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className={h.principles}>
        <div className="container">
          <div className="row g-4 m-swipe">
            {principles.map((p) => (
              <div className="col-md-6 col-lg-3" key={p.heading}>
                <div className={h.principle}>
                  <span className={s.iconSm}>
                    <Ico name={p.icon} />
                  </span>
                  <div>
                    <h3>{p.heading}</h3>
                    <p>{p.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process timeline */}
      <section className={s.section} id="process">
        <div className="container">
          <Head
            eyebrow="The process"
            heading="Six Phases, <span>Zero Guesswork</span>"
            text="Every phase has a clear goal, a typical duration and deliverables you sign off before we move on."
          />
          <ol className={h.timeline}>
            {phases.map((p, i) => (
              <li key={p.heading} className={h.phase}>
                <div className={h.marker}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className={h.phaseCard}>
                  <div className={h.phaseMain}>
                    <div className={h.phaseHead}>
                      <span className={s.icon}>
                        <Ico name={p.icon} />
                      </span>
                      <div>
                        <h3>{p.heading}</h3>
                        <span className={h.duration}>
                          <Fi.FiClock /> {p.duration}
                        </span>
                      </div>
                    </div>
                    <p>{p.description}</p>
                  </div>
                  <div className={h.deliverables}>
                    <h4>What you get</h4>
                    <ul>
                      {p.deliverables.map((d) => (
                        <li key={d}>
                          <Fi.FiCheckCircle /> {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Methodologies */}
      <section className={`${s.section} ${s.dark}`}>
        <div className="container">
          <Head
            eyebrow="Delivery models"
            heading="Agile, Waterfall <span>or Hybrid</span>"
            text="We match the delivery model to your scope, budget and risk. Most clients choose Hybrid: a fixed plan and budget with Agile sprints inside it."
          />
          <div className="row g-4 m-swipe">
            {methods.map((m) => (
              <div className="col-lg-4" key={m.key}>
                <article className={`${h.method} ${m.key === "hybrid" ? h.recommended : ""}`}>
                  {m.key === "hybrid" && <span className={h.badge}>Most popular</span>}
                  <span className={s.icon}>
                    <Ico name={m.icon} />
                  </span>
                  <h3>{m.heading}</h3>
                  <span className={h.methodBest}>{m.best}</span>
                  <p>{m.description}</p>
                  <ol>
                    {m.steps.map((st) => (
                      <li key={st}>{st}</li>
                    ))}
                  </ol>
                </article>
              </div>
            ))}
          </div>

          <div className={h.tableWrap}>
            <table className={h.table}>
              <caption className="visually-hidden">Agile vs Waterfall vs Hybrid comparison</caption>
              <thead>
                <tr>
                  <th scope="col">Compare</th>
                  <th scope="col">Agile</th>
                  <th scope="col">Waterfall</th>
                  <th scope="col" className={h.hl}>
                    Hybrid
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((r) => (
                  <tr key={r.label}>
                    <th scope="row">{r.label}</th>
                    {r.values.map((v, i) => (
                      <td key={i} className={i === 2 ? h.hl : ""}>
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Cadence */}
      <section className={s.section}>
        <div className="container">
          <Head
            eyebrow="Communication"
            heading="What Working With Us <span>Looks Like</span>"
            text="A predictable rhythm of updates, demos and decisions, so you stay in control without managing the details."
          />
          <div className="row g-4 m-swipe">
            {cadence.map((c) => (
              <div className="col-md-6 col-lg-4" key={c.heading}>
                <article className={s.industry}>
                  <span className={s.iconSm}>
                    <Ico name={c.icon} />
                  </span>
                  <div>
                    <h3>{c.heading}</h3>
                    <p>{c.description}</p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality & AI */}
      <section className={`${s.section} ${s.tint}`}>
        <div className="container">
          <div className="row g-5 align-items-start">
            <div className="col-lg-7">
              <Head
                eyebrow="Quality & security"
                heading="Built Right, <span>Built to Last</span>"
                text="Engineering standards that protect your product, your users and your investment."
                center={false}
              />
              <div className="row g-3">
                {quality.map((q) => (
                  <div className="col-md-6" key={q.heading}>
                    <div className={h.qItem}>
                      <span className={s.iconSm}>
                        <Ico name={q.icon} />
                      </span>
                      <div>
                        <h3>{q.heading}</h3>
                        <p>{q.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-5">
              <aside className={h.ai}>
                <span className={h.aiTag}>
                  <Fi.FiZap /> AI-accelerated delivery
                </span>
                <h3>Faster delivery, with engineers in control</h3>
                <p>
                  As an AI-first studio we use AI tools across our own process to move faster without cutting corners. Every output is
                  reviewed by an experienced engineer or designer.
                </p>
                <ul>
                  {aiPoints.map((a) => (
                    <li key={a}>
                      <span className={s.tick}>
                        <Fi.FiCheck />
                      </span>
                      {a}
                    </li>
                  ))}
                </ul>
                <Link href="/ai-automation" className={h.aiLink}>
                  Explore AI & Automation <Fi.FiArrowRight />
                </Link>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* Engagement models */}
      <section className={s.section}>
        <div className="container">
          <Head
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
      <section className={`${s.section} ${s.tint}`}>
        <div className="container">
          <div className={s.workHead}>
            <Head eyebrow="Recent work" heading="The Process <span>in Action</span>" center={false} />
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

      {/* CTA */}
      <section className={s.section}>
        <div className="container">
          <div className={s.cta}>
            <div>
              <h2>Start with a free discovery call</h2>
              <p>
                Tell us about your idea or product. We will walk you through how we would approach it, the right delivery model and a
                realistic timeline, with no obligation.
              </p>
            </div>
            <div className={s.ctaBtns}>
              <Link href="/contact-us" className={s.btnWhite}>
                Book a free consultation <Fi.FiArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="my-4">
        <FaqsSection faqs={faqs} />
      </div>
      <BudgetSection />
      <Footer />
    </>
  );
}
