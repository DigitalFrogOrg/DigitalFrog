import Link from "next/link";
import * as Fi from "react-icons/fi";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PageHero from "../components/PageHero";
import BudgetSection from "../components/BudgetSection";
import { pageMeta } from "@/config/seo";
import { site, SITE_URL } from "@/config/site";
import { caseStudies } from "@/app/achievements/caseStudies";
import { phases } from "../how-we-do-it/data";
import s from "@/styles/service.module.css";
import a from "@/styles/about.module.css";

export const metadata = pageMeta("/about-us");

// Commitments only: never put unverified numbers here.
const HIGHLIGHTS = ["Strategy, design & engineering in one team", "AI where it adds real value", "Clients worldwide", "You own all code & IP"];

const STUDIO = [
  { Icon: Fi.FiCompass, heading: "Strategy", text: "Discovery & roadmap" },
  { Icon: Fi.FiPenTool, heading: "Design", text: "UX, UI & prototypes" },
  { Icon: Fi.FiCode, heading: "Engineering", text: "Mobile, web & cloud" },
  { Icon: Fi.FiCpu, heading: "AI & Automation", text: "Agents & workflows" },
];

const STORY_POINTS = [
  "Product thinking, engineering and design in one team",
  "Every project starts with a business goal, not a technology",
  "We stay after launch to measure, improve and scale",
];

const CAPABILITIES = [
  {
    Icon: Fi.FiMessageCircle,
    heading: "AI & Automation",
    href: "/ai-automation",
    text: "AI agents and workflow automation that take repetitive work off your team and answer customers around the clock.",
  },
  {
    Icon: Fi.FiCpu,
    heading: "AI & ML Development",
    href: "/ai-ml-development",
    text: "Custom models, data pipelines and intelligent features that turn your data into decisions.",
  },
  {
    Icon: Fi.FiSmartphone,
    heading: "Mobile Apps",
    href: "/native-app-development",
    text: "Native and cross-platform iOS and Android apps, from first prototype to App Store and Google Play release.",
  },
  {
    Icon: Fi.FiGlobe,
    heading: "Web Platforms",
    href: "/web-app-development",
    text: "Web apps, customer portals and SaaS products built to stay fast and secure as your user base grows.",
  },
  {
    Icon: Fi.FiPenTool,
    heading: "Product Design",
    href: "/ui-ux-design",
    text: "User research, UX flows, UI design and design systems that make complex products easy to use.",
  },
  {
    Icon: Fi.FiServer,
    heading: "DevOps & MLOps",
    href: "/devops-mlops",
    text: "CI/CD, cloud infrastructure and model deployment that keep releases predictable and systems reliable.",
  },
  {
    Icon: Fi.FiBox,
    heading: "AR & VR",
    href: "/ar-vr-development",
    text: "Immersive experiences for training, retail and product visualization on mobile and headsets.",
  },
  {
    Icon: Fi.FiLink,
    heading: "Blockchain",
    href: "/blockchain-development",
    text: "Smart contracts, wallets and decentralized apps designed with security in mind from the start.",
  },
];

const VALUES = [
  { Icon: Fi.FiCpu, heading: "AI Where It Adds Value", text: "We use AI to solve real problems, never as a gimmick. If a simpler solution works better, we say so." },
  { Icon: Fi.FiTrendingUp, heading: "Business Before Technology", text: "Every decision is tied to a goal you care about: revenue, cost, speed or customer experience." },
  { Icon: Fi.FiShield, heading: "Secure & Responsible", text: "Privacy, security and human oversight are designed in from day one, not bolted on at the end." },
  { Icon: Fi.FiZap, heading: "Ship Fast, Improve Often", text: "Short sprints, working software early and continuous improvement based on real user data." },
  { Icon: Fi.FiUsers, heading: "One Team With You", text: "Transparent communication, shared tools and a single team that owns the result with you." },
  { Icon: Fi.FiHeart, heading: "Craft & Care", text: "Accessible, well-designed interfaces and clean, maintainable code your users and developers can rely on." },
];

const GLOBAL_POINTS = [
  "A shared Slack or Teams channel with the people building your product",
  "A sprint demo and written progress report every two weeks",
  "NDA on request, and you own all code and IP",
  "Fixed price, dedicated team or time and materials",
];

function Head({ eyebrow, heading, text, center = true }) {
  return (
    <div className={`${s.head} ${center ? s.center : ""}`}>
      <span className={s.eyebrow}>{eyebrow}</span>
      <h2 className={s.h2} dangerouslySetInnerHTML={{ __html: heading }} />
      {text && <p className={s.lead}>{text}</p>}
    </div>
  );
}

function StudioVisual() {
  return (
    <div className={a.studio} aria-hidden="true">
      <div className={a.studioTop}>
        <span>One studio, end to end</span>
        <em>
          <span className={a.live} /> AI-first
        </em>
      </div>
      <div className={a.studioGrid}>
        {STUDIO.map(({ Icon, heading, text }) => (
          <div className={a.tile} key={heading}>
            <span className={a.tileIcon}>
              <Icon />
            </span>
            <strong>{heading}</strong>
            <small>{text}</small>
          </div>
        ))}
        <div className={a.core}>
          <img src="/images/favicon.png" alt="" />
        </div>
      </div>
      <div className={a.studioFoot}>
        <Fi.FiGlobe /> Building for clients worldwide
      </div>
    </div>
  );
}

export default function AboutUs() {
  const work = ["coopers-hawk", "philcoin", "classcalc"].map((slug) => caseStudies.find((c) => c.slug === slug)).filter(Boolean);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: "About Digital Frog",
      url: `${SITE_URL}/about-us`,
      about: { "@type": "Organization", name: site.name, url: SITE_URL, description: site.description, sameAs: site.socials },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "About Us", item: `${SITE_URL}/about-us` },
      ],
    },
  ];

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        crumb="About us"
        eyebrow="About Digital Frog"
        title="An AI-First <span>Product Studio</span>"
        text="We design and build mobile apps, web platforms and AI-powered automation for businesses that want to move faster than their market, with product thinking, engineering and design in one team."
        primary={{ href: "/contact-us", label: "Start a project" }}
        secondary={{ href: "/achievements", label: "See our work" }}
        highlights={HIGHLIGHTS}
      >
        <StudioVisual />
      </PageHero>

      {/* Story */}
      <section className={s.section}>
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className={s.eyebrow}>Who we are</span>
              <h2 className={s.h2}>
                A Technology Partner That <span>Starts With Your Goals</span>
              </h2>
              <p className={s.body}>
                Digital Frog is a technology partner for businesses that want to move faster than their market. We design and build
                mobile apps, web platforms and AI-powered automation, combining product thinking, engineering and design in one team.
              </p>
              <p className={s.body}>
                We started by building apps. Today we help clients put AI to work: agents that answer customers, workflows that run
                themselves and data that turns into decisions, built on software that is secure, scalable and a pleasure to use.
              </p>
              <p className={s.body}>
                Every project starts with your business goal, not a technology. We find where software and AI can save time, cut cost
                or unlock revenue, then build the simplest solution that gets you there. From a first prototype to a growing platform,
                we stay with you: launching, measuring, improving and scaling as your business grows.
              </p>
            </div>
            <div className="col-lg-6">
              <div className={a.photo}>
                <img src="/images/about-picture.webp" alt="Developer reviewing code on a tablet" loading="lazy" />
              </div>
              <ul className={`${s.points} ${s.pointsFloat}`}>
                {STORY_POINTS.map((p) => (
                  <li key={p}>
                    <span className={s.tick}>
                      <Fi.FiCheck />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className={`${s.section} ${s.tint}`}>
        <div className="container">
          <Head
            eyebrow="Why we exist"
            heading="Technology That <span>Works for People</span>"
            text="AI is changing how every business operates. We make that change practical, safe and profitable for the companies we work with."
          />
          <div className="row g-4">
            <div className="col-md-6">
              <article className={a.mv}>
                <span className={s.icon}>
                  <Fi.FiTarget aria-hidden="true" />
                </span>
                <span className={a.mvLabel}>Our mission</span>
                <p>
                  To help ambitious businesses grow faster and run smarter by turning AI and modern software into products and systems
                  that deliver measurable results.
                </p>
              </article>
            </div>
            <div className="col-md-6">
              <article className={`${a.mv} ${a.mvDark}`}>
                <span className={s.icon}>
                  <Fi.FiEye aria-hidden="true" />
                </span>
                <span className={a.mvLabel}>Our vision</span>
                <p>
                  A world where every business, not just the largest, can use AI as easily as it uses email, with Digital Frog as the
                  partner that makes it happen.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className={s.section}>
        <div className="container">
          <Head
            eyebrow="What we do"
            heading="One Partner, <span>Every Capability</span>"
            text="Strategy, design, engineering and AI under one roof, so your product never gets lost between vendors."
          />
          <div className="row g-4 m-swipe">
            {CAPABILITIES.map(({ Icon, heading, href, text }) => (
              <div className="col-md-6 col-lg-3" key={href}>
                <Link href={href} className={`${s.card} ${a.cap}`}>
                  <span className={s.icon}>
                    <Icon aria-hidden="true" />
                  </span>
                  <h3>{heading}</h3>
                  <p>{text}</p>
                  <em className={a.capMore}>
                    Learn more <Fi.FiArrowRight aria-hidden="true" />
                  </em>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={`${s.section} ${s.tint}`}>
        <div className="container">
          <Head eyebrow="Our values" heading="The Principles <span>Behind Our Work</span>" text="What guides every product we design, build and support." />
          <div className="row g-4 m-swipe">
            {VALUES.map(({ Icon, heading, text }) => (
              <div className="col-md-6 col-lg-4" key={heading}>
                <article className={s.why}>
                  <span className={s.whyNum}>
                    <Icon aria-hidden="true" />
                  </span>
                  <h3>{heading}</h3>
                  <p>{text}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className={`${s.section} ${s.dark}`}>
        <div className="container">
          <Head
            eyebrow="How we work"
            heading="Six Phases, <span>From Idea to Growth</span>"
            text="A clear, sprint-based process with a working demo every two weeks, so you always know what is being built and what comes next."
          />
          <ol className={s.steps}>
            {phases.map((p, i) => (
              <li key={p.heading} className={s.step}>
                <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.heading}</h3>
                <span className={a.duration}>
                  <Fi.FiClock aria-hidden="true" /> {p.duration}
                </span>
                <p>{p.description.split(/(?<=\.)\s/)[0]}</p>
              </li>
            ))}
          </ol>
          <div className={a.stepsCta}>
            <Link href="/how-we-do-it" className={s.btnPrimary}>
              See our full process <Fi.FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Global delivery */}
      <section className={s.section}>
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className={s.eyebrow}>Global delivery</span>
              <h2 className={s.h2}>
                Built for Teams <span>Around the World</span>
              </h2>
              <p className={s.body}>
                We work with startups and growing businesses worldwide, with a particular focus on the United States and the United
                Kingdom. A predictable rhythm of demos, reports and decisions keeps you in control wherever you are.
              </p>
              <ul className={s.points}>
                {GLOBAL_POINTS.map((p) => (
                  <li key={p}>
                    <span className={s.tick}>
                      <Fi.FiCheck />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-lg-6">
              <div className={a.map}>
                <img src="/images/worldMap.png" alt="" aria-hidden="true" loading="lazy" />
                <div className={a.mapTags}>
                  <span>
                    <Fi.FiGlobe aria-hidden="true" /> Clients worldwide
                  </span>
                  <span>
                    <Fi.FiMapPin aria-hidden="true" /> Priority markets: US &amp; UK
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent work */}
      {work.length > 0 && (
        <section className={`${s.section} ${s.tint}`}>
          <div className="container">
            <div className={s.workHead}>
              <Head eyebrow="Recent work" heading="Products We <span>Have Shipped</span>" center={false} />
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
              <h2>Have a product or process in mind?</h2>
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
        </div>
      </section>

      <BudgetSection />
      <Footer />
    </>
  );
}
