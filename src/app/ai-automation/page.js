import Link from "next/link";
import { FiArrowRight, FiClock, FiTrendingDown, FiShuffle, FiShield, FiUserCheck, FiCheckCircle, FiUnlock } from "react-icons/fi";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FaqsSection from "../components/FaqsSection";
import BudgetSection from "../components/BudgetSection";
import WorkflowVisual from "./WorkflowVisual";
import IndustryTabs from "./IndustryTabs";
import RoiCalculator from "./RoiCalculator";
import { painPoints, services, steps, industries, techStack, trustPoints, faqData } from "./data";
import { pageMeta } from "@/config/seo";
import { site, SITE_URL } from "@/config/site";
import s from "@/styles/automation.module.css";

export const metadata = pageMeta("/ai-automation");

const painIcons = [FiClock, FiTrendingDown, FiShuffle];
const trustIcons = [FiShield, FiUserCheck, FiCheckCircle, FiUnlock];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI & Business Process Automation",
    serviceType: "AI automation and AI agent development",
    url: `${SITE_URL}/ai-automation`,
    provider: { "@type": "Organization", name: site.name, url: SITE_URL },
    areaServed: "Worldwide",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "AI & Automation services",
      itemListElement: services.map((sv) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: sv.title, description: sv.text },
      })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  },
];

export default function AiAutomationPage() {
  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <main className={s.page}>
        {/* Hero */}
        <section className={s.hero}>
          <div className="container">
            <div className={s.heroGrid}>
              <div>
                <div className={s.badge}>
                  <span className={s.dot} /> AI &amp; Automation by Digital Frog
                </div>
                <h1 className={s.heroTitle}>
                  Put your busywork <span>on autopilot.</span>
                </h1>
                <p className={s.heroText}>
                  We design AI agents and automated workflows that connect your tools, answer customers and process data
                  around the clock, so your team can focus on the work that grows your business.
                </p>
                <div className={s.heroCtas}>
                  <Link href="/contact-us" className={s.btn}>
                    Book a free automation audit <FiArrowRight />
                  </Link>
                  <a href="#roi" className={s.btnGhost}>
                    Estimate your savings
                  </a>
                </div>
                <p className={s.heroNote}>Free 30-minute call · No obligation · Fixed-price quotes</p>
              </div>
              <WorkflowVisual className={s.visual} />
            </div>
            <div className={s.worksWith}>
              <span>Works with the tools you already use:</span>
              {["HubSpot", "Salesforce", "Shopify", "Google Workspace", "Microsoft 365", "Slack", "WhatsApp"].map((t) => (
                <strong key={t}>{t}</strong>
              ))}
            </div>
          </div>
        </section>

        {/* Problem */}
        <section className={s.section}>
          <div className="container">
            <div className={s.center} style={{ maxWidth: 820 }}>
              <span className={s.eyebrow}>The problem</span>
              <h2 className={s.h2}>Your team is too valuable for repetitive work</h2>
              <p className={`${s.lead} ${s.center}`}>
                Growing businesses hit the same wall: more customers means more admin. Hiring to keep up is slow and
                expensive. Automation scales instantly.
              </p>
            </div>
            <div className={s.grid3}>
              {painPoints.map((p, i) => {
                const Icon = painIcons[i];
                return (
                  <div className={s.card} key={p.title}>
                    <div className={s.icon} aria-hidden="true">
                      <Icon />
                    </div>
                    <h3 className={s.cardTitle}>{p.title}</h3>
                    <p className={s.cardText}>{p.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className={`${s.section} ${s.soft}`} id="services">
          <div className="container">
            <div className={s.center} style={{ maxWidth: 820 }}>
              <span className={s.eyebrow}>What we do</span>
              <h2 className={s.h2}>From first audit to always-on automation</h2>
              <p className={`${s.lead} ${s.center}`}>
                Start small, prove the value, then scale. Every engagement has a clear scope and a fixed price.
              </p>
            </div>
            <div className={s.grid4}>
              {services.map((sv) => (
                <div className={`${s.service} ${sv.featured ? s.featured : ""}`} key={sv.title}>
                  <span className={s.tag}>{sv.tag}</span>
                  <h3 className={s.cardTitle}>{sv.title}</h3>
                  <p className={s.cardText}>{sv.text}</p>
                  <div className={s.price}>{sv.price}</div>
                  <div className={s.priceNote}>{sv.priceNote}</div>
                  <ul className={s.points}>
                    {sv.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <Link href="/contact-us" className={s.serviceLink}>
                    Talk to us <FiArrowRight />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className={s.section}>
          <div className="container">
            <div className={s.center} style={{ maxWidth: 820 }}>
              <span className={s.eyebrow}>How it works</span>
              <h2 className={s.h2}>Live in weeks, not months</h2>
              <p className={`${s.lead} ${s.center}`}>
                A proven four-step process that de-risks every project and keeps you in control.
              </p>
            </div>
            <div className={s.steps}>
              {steps.map((st, i) => (
                <div className={s.step} key={st.title}>
                  <div className={s.stepNum}>{String(i + 1).padStart(2, "0")}</div>
                  <div className={s.stepTime}>{st.time}</div>
                  <h3 className={s.cardTitle}>{st.title}</h3>
                  <p className={s.cardText}>{st.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Industries */}
        <section className={`${s.section} ${s.soft}`}>
          <div className="container">
            <div className={s.center} style={{ maxWidth: 820 }}>
              <span className={s.eyebrow}>Use cases</span>
              <h2 className={s.h2}>Automation built for your industry</h2>
            </div>
            <IndustryTabs industries={industries} />
          </div>
        </section>

        {/* ROI */}
        <section className={s.section} id="roi">
          <div className="container">
            <div className={s.center} style={{ maxWidth: 820 }}>
              <span className={s.eyebrow}>ROI calculator</span>
              <h2 className={s.h2}>What could automation save you?</h2>
              <p className={`${s.lead} ${s.center}`}>
                Move the sliders to match your team. See how much time and money repetitive work is costing you today.
              </p>
            </div>
            <RoiCalculator />
          </div>
        </section>

        {/* Tech */}
        <section className={`${s.section} ${s.soft}`}>
          <div className="container">
            <div className={s.center} style={{ maxWidth: 820 }}>
              <span className={s.eyebrow}>Technology</span>
              <h2 className={s.h2}>The right tools for every job</h2>
              <p className={`${s.lead} ${s.center}`}>
                We are tool-agnostic: we pick the best AI models and automation platforms for your needs and budget,
                and write custom code where off-the-shelf tools fall short.
              </p>
            </div>
            <div className={s.chips}>
              {techStack.map((t) => (
                <span className={s.chip} key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Responsible AI */}
        <section className={s.section}>
          <div className="container">
            <div className={s.center} style={{ maxWidth: 820 }}>
              <span className={s.eyebrow}>Responsible AI</span>
              <h2 className={s.h2}>Safe, transparent and in your control</h2>
            </div>
            <div className={s.grid4}>
              {trustPoints.map((t, i) => {
                const Icon = trustIcons[i];
                return (
                  <div className={s.card} key={t.title}>
                    <div className={s.icon} aria-hidden="true">
                      <Icon />
                    </div>
                    <h3 className={s.cardTitle}>{t.title}</h3>
                    <p className={s.cardText}>{t.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <FaqsSection faqs={faqData} />

        {/* Final CTA */}
        <section className={s.section} style={{ paddingTop: 24 }}>
          <div className="container">
            <div className={s.cta}>
              <div>
                <h2 className={s.ctaTitle}>Find out what you can automate in 30 minutes</h2>
                <p className={s.ctaText}>
                  Book a free call. We&apos;ll review one of your processes live and show you what an automated version
                  would look like.
                </p>
              </div>
              <div className={s.ctaSide}>
                <Link href="/contact-us" className={s.btn}>
                  Book my free audit call <FiArrowRight />
                </Link>
                <small>Or email us at {site.email}</small>
              </div>
            </div>
          </div>
        </section>
      </main>

      <BudgetSection />
      <Footer />
    </>
  );
}
