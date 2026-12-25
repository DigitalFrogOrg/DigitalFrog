import Link from "next/link";
import * as Fi from "react-icons/fi";
import Ico from "@/app/components/Ico";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BudgetSection from "../components/BudgetSection";
import PageHero from "../components/PageHero";
import { posts } from "./posts";
import PostCard, { PostMeta as Meta } from "./PostCard";
import { pageMeta, pages } from "@/config/seo";
import { site, SITE_URL } from "@/config/site";
import s from "@/styles/service.module.css";
import b from "@/styles/blog.module.css";
import type { Linked } from "@/types/content";

// Fallback until a "/blog" entry exists in config/seo.js
const BLOG_META = {
  title: "Blog: App, AI & Software Development Insights",
  description:
    "Practical guides on app development, AI integration and software delivery from the Digital Frog team, written for founders, CTOs and product leaders.",
};

export const metadata = pageMeta("/blog", pages["/blog"] ? {} : BLOG_META);

const TOPICS = [
  { label: "AI & Automation", href: "/ai-automation", icon: "FiZap" },
  { label: "AI App Development", href: "/ai-app-development", icon: "FiCpu" },
  { label: "Mobile Apps", href: "/native-app-development", icon: "FiSmartphone" },
  { label: "Web Apps", href: "/web-app-development", icon: "FiMonitor" },
  { label: "AR/VR", href: "/ar-vr-development", icon: "FiBox" },
  { label: "UI/UX Design", href: "/ui-ux-design", icon: "FiPenTool" },
  { label: "MVP Development", href: "/mvp-development", icon: "FiPackage" },
  { label: "Custom Software", href: "/custom-software-development", icon: "FiCode" },
] satisfies Linked[];

export default function BlogIndex() {
  const [featured, ...rest] = posts;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      name: `${site.name} Blog`,
      url: `${SITE_URL}/blog`,
      publisher: { "@type": "Organization", name: site.name, url: SITE_URL },
      blogPost: posts.map((p) => ({
        "@type": "BlogPosting",
        headline: p.title,
        url: `${SITE_URL}${p.href}`,
        ...(p.date ? { datePublished: p.date } : {}),
        image: `${SITE_URL}${p.image}`,
      })),
    },
  ];

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        crumb="Blog"
        eyebrow="Insights"
        title="Notes on Building <span>Apps, AI and Software</span>"
        text="Practical guides from our product team on app development, AI integration and emerging platforms, written for founders, CTOs and product leaders."
        primary={{ href: "#articles", label: "Read the articles" }}
        secondary={{ href: "/contact-us", label: "Talk to our team" }}
      />

      {/* Featured */}
      {featured && (
        <section className={s.section}>
          <div className="container">
            <span className={s.eyebrow}>Featured article</span>
            <Link href={featured.href} className={b.featured}>
              <div className={b.featuredImg}>
                <img src={featured.image} alt={featured.title} />
              </div>
              <div className={b.featuredBody}>
                <Meta post={featured} />
                <h2>{featured.title}</h2>
                <p>{featured.excerpt}</p>
                <div className={b.tags}>
                  {featured.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <em className={b.readMore}>
                  Read article <Fi.FiArrowRight />
                </em>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Topics */}
      <section className={b.topicsBand}>
        <div className="container">
          <div className={b.topics}>
            <span className={b.topicsLabel}>Topics we write about</span>
            <div className={b.topicList}>
              {TOPICS.map((t) => (
                <Link key={t.href} href={t.href} className={b.topic}>
                  <Ico name={t.icon} fallback="FiTag" /> {t.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* All posts */}
      <section className={`${s.section} ${s.tint}`} id="articles">
        <div className="container">
          <div className={`${s.head} ${s.center}`}>
            <span className={s.eyebrow}>All articles</span>
            <h2 className={s.h2}>
              Latest <span>Articles</span>
            </h2>
            <p className={s.lead}>Step-by-step guides and explainers for teams planning their next product.</p>
          </div>
          <div className="row g-4">
            {(rest.length ? rest : posts).map((p) => (
              <div className={rest.length === 2 ? "col-md-6" : "col-md-6 col-lg-4"} key={p.id}>
                <PostCard post={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter-style CTA */}
      <section className={s.section}>
        <div className="container">
          <div className={b.newsletter}>
            <span className={b.nlIcon}>
              <Fi.FiMail aria-hidden="true" />
            </span>
            <div className={b.nlText}>
              <h2>Have a question these articles don&rsquo;t answer?</h2>
              <p>
                Ask our team directly. Tell us about your product, platform or AI idea and we will reply with practical advice and,
                if it helps, a free estimate.
              </p>
            </div>
            <Link href="/contact-us" className={s.btnPrimary}>
              Ask our team <Fi.FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <BudgetSection />
      <Footer />
    </>
  );
}
