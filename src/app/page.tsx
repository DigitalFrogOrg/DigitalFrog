import Header from "./components/Header";
import Footer from "./components/Footer";
import HotspotSection from "./components/HotspotSection";
import FaqsSection from "./components/FaqsSection";
import BudgetSection from "./components/BudgetSection";
// import Trustees from "./components/Trustees";
import RecentNews from "./components/RecentNews";
// Icons
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import CustomizeHeading from "./components/CustomizeHeading";
import VideoPlayer from "./components/VideoPlayer/VideoPlayer";
import Link from "next/link";
import AutomationTeaser from "./components/AutomationTeaser";
import { pageMeta } from "@/config/seo";
import { FiArrowRight } from "react-icons/fi";
import hero from "@/styles/hero.module.css";
import s from "@/styles/service.module.css";
import hm from "@/styles/home.module.css";
import * as Fi from "react-icons/fi";
import Ico from "@/app/components/Ico";
import { caseStudies } from "@/app/achievements/caseStudies";
import { phases } from "@/app/how-we-do-it/data";
import type { Route } from "next";
import type { FiIconName, Linked } from "@/types/content";


const SERVICE_GROUPS = [
  {
    icon: "FiCpu",
    heading: "AI & Automation",
    text: "AI agents, LLM apps and workflow automation that remove manual work.",
    links: [
      ["/ai-automation", "AI Agents & Automation"],
      ["/ai-ml-development", "AI & ML Development"],
      ["/ai-app-development", "AI App Development"],
      ["/devops-mlops", "DevOps & MLOps"],
    ],
  },
  {
    icon: "FiSmartphone",
    heading: "Mobile Apps",
    text: "Native and cross-platform apps your users keep coming back to.",
    links: [
      ["/ios-development", "iOS Development"],
      ["/android-development", "Android Development"],
      ["/cross-platform-app-development", "Flutter & React Native"],
      ["/mobile-game-development", "Mobile Games"],
    ],
  },
  {
    icon: "FiCode",
    heading: "Web & Software",
    text: "SaaS platforms, web apps and custom systems built to scale.",
    links: [
      ["/custom-software-development", "Custom Software & SaaS"],
      ["/web-app-development", "Web App Development"],
      ["/mvp-development", "MVP Development"],
      ["/no-code-development", "No-Code / Low-Code"],
      ["/project-rescue", "Project Rescue"],
    ],
  },
  {
    icon: "FiPenTool",
    heading: "Product Design",
    text: "Brands, websites and product UX that are easy to use and easy to buy.",
    links: [
      ["/ui-ux-design", "UI/UX Design"],
      ["/website-design", "Website Design"],
      ["/branding", "Branding & Identity"],
      ["/ai-product-design", "AI Product Design"],
    ],
  },
  {
    icon: "FiTrendingUp",
    heading: "Growth Marketing",
    text: "SEO, paid ads and lifecycle marketing that turn products into revenue.",
    links: [
      ["/ai-marketing", "AI Marketing"],
      ["/digital-marketing", "Digital Marketing"],
      ["/seo-services", "SEO & AI Search"],
      ["/ppc-management", "PPC & Paid Ads"],
    ],
  },
  {
    icon: "FiBox",
    heading: "Emerging Tech & Support",
    text: "Immersive, Web3 and the support that keeps products healthy.",
    links: [
      ["/ar-vr-development", "AR & VR"],
      ["/blockchain-development", "Blockchain"],
      ["/mobile-app-consulting", "App Consulting"],
      ["/mobile-app-support", "Support & Maintenance"],
    ],
  },
] satisfies (Linked & { links: [Route, string][] })[];

const WHY = [
  { icon: "FiZap", heading: "AI-first by default", description: "We look for where AI can cut cost or add value in every product, and we use it in our own delivery to move faster." },
  { icon: "FiLayers", heading: "One team, idea to scale", description: "Strategy, design, engineering, QA and DevOps under one roof, so nothing gets lost between vendors." },
  { icon: "FiFileText", heading: "Clear scope and pricing", description: "Written, milestone-based estimates and change requests agreed before work starts. No surprise invoices." },
  { icon: "FiPlayCircle", heading: "A demo every two weeks", description: "Short sprints with a working build you can test, so you see progress instead of status reports." },
  { icon: "FiKey", heading: "You own everything", description: "Source code, designs, accounts and IP are yours, with an NDA on request from the first conversation." },
  { icon: "FiGlobe", heading: "Built for global teams", description: "We work with clients worldwide, with overlapping hours, shared channels and transparent project boards." },
] satisfies Linked[];

const INDUSTRIES = [
  ["FiHeart", "Healthcare"], ["FiDollarSign", "Fintech & Payments"], ["FiShoppingCart", "Retail & E-commerce"],
  ["FiBookOpen", "Education"], ["FiCoffee", "Hospitality"], ["FiHome", "Real Estate"],
  ["FiTruck", "Logistics"], ["FiFilm", "Media & Entertainment"], ["FiLink", "Web3 & Blockchain"],
  ["FiBriefcase", "Professional Services"], ["FiActivity", "Fitness & Wellness"], ["FiCloud", "SaaS & Startups"],
] satisfies [FiIconName, string][];

const ENGAGEMENT = [
  { icon: "FiFileText", heading: "Fixed Price", best: "Best for defined scope", description: "A clear scope, timeline and price agreed up front, delivered in milestones you sign off one by one." },
  { icon: "FiUsers", heading: "Dedicated Team", best: "Best for long-term products", description: "Engineers, designers and a project lead working as an extension of your team, scaled as you grow." },
  { icon: "FiClock", heading: "Time & Materials", best: "Best for evolving requirements", description: "Flexible sprints billed for the time spent, ideal when priorities change and you want to iterate fast." },
] satisfies Linked[];

export const metadata = pageMeta("/");

export default function Home() {
  const faqData = [
    {
      question: "What does Digital Frog do?",
      answer:
        "Digital Frog is an AI-first product studio. We design and build mobile apps, web platforms and custom software, and we add AI agents and workflow automation that cut manual work. One team covers strategy, design, engineering, QA, launch and ongoing support.",
    },
    {
      question: "How much does it cost to build an app or AI solution?",
      answer:
        "Cost depends on scope, platforms, integrations and design complexity. After a free consultation we give you a written, milestone-based estimate, and you can choose a fixed price, a dedicated team or time and materials. Changes are always agreed in writing first.",
    },
    {
      question: "How long does a typical project take?",
      answer:
        "A focused MVP typically takes 8 to 16 weeks from discovery to launch. Larger platforms are usually released in stages. You get a timeline with milestones after discovery, and a working demo every two weeks during development.",
    },
    {
      question: "Who owns the code and intellectual property?",
      answer:
        "You do. Source code, designs, documentation and accounts are transferred to you, and we sign an NDA on request before you share any details. Repositories and cloud accounts can live in your organization from day one.",
    },
    {
      question: "How do you keep my data and product secure?",
      answer:
        "We follow secure coding practices, peer code reviews, encrypted data storage and transport, least-privilege access and dependency scanning. Privacy requirements such as GDPR, HIPAA or PCI are planned in from the start when they apply.",
    },
    {
      question: "Do you work with clients outside the US and UK?",
      answer:
        "Yes. We work with clients worldwide and set overlapping working hours for meetings and quick decisions. Shared channels, sprint demos and a transparent project board keep everyone aligned wherever you are.",
    },
  ].map((f, i) => ({ questionId: String(i + 1).padStart(2, "0"), ...f }));
  const work = ["orderpay", "classcalc", "philcoin"].map((slug) => caseStudies.find((c) => c.slug === slug)).filter((c) => c !== undefined);
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
  return (
    <>
      <Header />
      <div className="main-banner">
        <div className={hero.bg} aria-hidden="true" />
        <div className="container-fluid h-100" style={{ position: "relative", zIndex: 1 }}>
          <div className="row h-100">
            <div className="col-md-10 d-flex align-items-center">
              <div className={hero.content}>
                <span className={hero.eyebrow}>
                  <span className={hero.dot} /> AI-first product studio
                </span>
                <CustomizeHeading />
                <p className={hero.sub}>
                  We design and build mobile apps, web platforms and AI automation that help ambitious
                  businesses launch faster, run smarter and grow.
                </p>
                <div className={hero.ctas}>
                  <Link href="/contact-us" className={hero.primary}>
                    Start your project <FiArrowRight />
                  </Link>
                  <Link href="/ai-automation" className={hero.secondary}>
                    Explore AI &amp; Automation
                  </Link>
                </div>
                <ul className={hero.services}>
                  <li>AI Agents</li>
                  <li>Mobile Apps</li>
                  <li>Web Platforms</li>
                  <li>AR &amp; VR</li>
                  <li>Blockchain</li>
                  <li>DevOps &amp; MLOps</li>
                  <li>Growth Marketing</li>
                </ul>
              </div>
            </div>

            <div className="col-md-2 d-flex align-items-center justify-content-center">
              <div className="banner-numbers">
                <div className="right-banner-div">
                  <div className="banner-social">
                    <a href="https://www.linkedin.com/company/digitalfrog.co/posts/?feedView=all" target="_blank"><FaLinkedin /></a>
                    <a href="https://www.instagram.com/digitalfrog.io?igsh=MTJjejMwb2RiMWgycQ==" target="_blank"><FaInstagram /></a>
                    <a href="https://www.facebook.com/digitalfrog.io" target="_blank"><FaFacebook /></a>
                  </div>
                  <span>We Are The AI &amp; App Builders</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <VideoPlayer />

      {/* Services */}
      <section className={s.section}>
        <div className="container">
          <div className={`${s.head} ${s.center}`}>
            <span className={s.eyebrow}>What we do</span>
            <h2 className={s.h2}>
              Everything You Need to <span>Build, Launch and Grow</span>
            </h2>
            <p className={s.lead}>
              From an AI agent that answers your customers to a full SaaS platform and the marketing that grows it, one team takes you from idea to scale.
            </p>
          </div>
          <div className="row g-4">
            {SERVICE_GROUPS.map((g) => (
              <div className="col-md-6 col-lg-4" key={g.heading}>
                <article className={hm.group}>
                  <span className={s.icon}>
                    <Ico name={g.icon} />
                  </span>
                  <h3>{g.heading}</h3>
                  <p>{g.text}</p>
                  <ul>
                    {g.links.map(([href, label]) => (
                      <li key={href}>
                        <Link href={href}>
                          {label} <Fi.FiArrowUpRight />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            ))}
          </div>

          {/* Project Rescue callout */}
          <aside className={hm.rescue} aria-labelledby="rescue-heading">
            <span className={hm.rescueIcon}>
              <Fi.FiLifeBuoy aria-hidden="true" />
            </span>
            <div className={hm.rescueText}>
              <span className={hm.rescueTag}>New · Project Rescue</span>
              <h3 id="rescue-heading">Stuck project? We take it live.</h3>
              <p>
                Developer gone, deadlines missed or an AI-built prototype that won&apos;t scale? We audit it, fix it and launch it on a
                fixed quote.
              </p>
            </div>
            <div className={hm.rescueCtas}>
              <Link href="/project-rescue" className={hm.rescuePrimary}>
                Rescue my project <FiArrowRight />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <AutomationTeaser />

      {/* Why us */}
      <section className={`${s.section} ${s.tint}`}>
        <div className="container">
          <div className={`${s.head} ${s.center}`}>
            <span className={s.eyebrow}>Why Digital Frog</span>
            <h2 className={s.h2}>
              A Partner, <span>Not Just a Vendor</span>
            </h2>
            <p className={s.lead}>What founders and product leaders get when they build with us.</p>
          </div>
          <div className="row g-4 m-swipe">
            {WHY.map((w) => (
              <div className="col-md-6 col-lg-4" key={w.heading}>
                <article className={s.why}>
                  <span className={s.whyNum}>
                    <Ico name={w.icon} />
                  </span>
                  <h3>{w.heading}</h3>
                  <p>{w.description}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Process */}
      <section className={`${s.section} ${s.dark}`}>
        <div className="container">
          <div className={`${s.head} ${s.center}`}>
            <span className={s.eyebrow}>How we work</span>
            <h2 className={s.h2}>
              From Idea to Launch <span>in Six Clear Phases</span>
            </h2>
            <p className={s.lead}>Fixed milestones, two-week sprints and a working demo every step of the way.</p>
          </div>
          <ol className={s.steps}>
            {phases.map((p, i) => (
              <li key={p.heading} className={s.step}>
                <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.heading}</h3>
                <p>{p.duration}</p>
              </li>
            ))}
          </ol>
          <div className="text-center mt-5">
            <Link href="/how-we-do-it" className={s.btnPrimary}>
              See our full process <Fi.FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Recent work */}
      <section className={s.section}>
        <div className="container">
          <div className={s.workHead}>
            <div className={s.head}>
              <span className={s.eyebrow}>Recent work</span>
              <h2 className={s.h2}>
                Products We <span>Have Shipped</span>
              </h2>
            </div>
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


      {/* Industries */}
      <section className={`${s.section} ${s.tint}`}>
        <div className="container">
          <div className={`${s.head} ${s.center}`}>
            <span className={s.eyebrow}>Industries</span>
            <h2 className={s.h2}>
              Built for <span>Every Industry</span>
            </h2>
            <p className={s.lead}>Apps, platforms and AI solutions shaped around the rules, users and economics of your sector.</p>
          </div>
          <div className={hm.industries}>
            {INDUSTRIES.map(([icon, label]) => (
              <div className={hm.industry} key={label}>
                <span className={s.iconSm}>
                  <Ico name={icon} />
                </span>
                {label}
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Engagement */}
      <section className={s.section}>
        <div className="container">
          <div className={`${s.head} ${s.center}`}>
            <span className={s.eyebrow}>Engagement models</span>
            <h2 className={s.h2}>
              Flexible Ways <span>to Work Together</span>
            </h2>
            <p className={s.lead}>Every engagement starts with a free consultation and a written estimate.</p>
          </div>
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

      <RecentNews />

      {/* CTA */}
      <section className={s.section}>
        <div className="container">
          <div className={s.cta}>
            <div>
              <h2>Have an idea? Let&apos;s make it real.</h2>
              <p>Book a free consultation. You will get honest advice, a recommended approach and a clear estimate, with no obligation.</p>
            </div>
            <div className={s.ctaBtns}>
              <Link href="/contact-us" className={s.btnWhite}>
                Book a free consultation <Fi.FiArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FaqsSection faqs={faqData} />
      <BudgetSection />
      <HotspotSection />
      <Footer />
    </>
  );
}
