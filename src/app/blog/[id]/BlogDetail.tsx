// Article layout for /blog/[id]. Server component; only ShareLinks runs on the client.
import Link from "next/link";
import {
  FiArrowRight,
  FiCalendar,
  FiClock,
  FiUser,
  FiList,
  FiCheck,
} from "react-icons/fi";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import BudgetSection from "@/app/components/BudgetSection";
import PostCard from "../PostCard";
import ShareLinks from "./ShareLinks";
import { relatedPosts, splitPoint } from "../posts";
import { site, SITE_URL } from "@/config/site";
import s from "@/styles/service.module.css";
import b from "@/styles/blog.module.css";
import type { Post } from "../posts";

const AUTHOR = "Digital Frog Team";

export default function BlogDetail({ post }: { post: Post }) {
  const { body } = post;
  const url = `${SITE_URL}${post.href}`;
  const related = relatedPosts(post, 3);

  const toc: { id: string; label: string; sub?: boolean }[] = [
    { id: body.headingId, label: body.heading },
    ...body.sections.map((x) => ({ id: x.id, label: x.heading, sub: true })),
    ...(body.benefits.length
      ? [{ id: body.benefitsId, label: body.benefitsHeading }]
      : []),
  ].filter((x) => x.label);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      image: [`${SITE_URL}${post.image}`],
      ...(post.date
        ? { datePublished: post.date, dateModified: post.date }
        : {}),
      author: { "@type": "Organization", name: site.name, url: SITE_URL },
      publisher: {
        "@type": "Organization",
        name: site.name,
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: `${SITE_URL}${site.logo}` },
      },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      keywords: post.tags.join(", "),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blog",
          item: `${SITE_URL}/blog`,
        },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];

  return (
    <>
      <Header />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article>
        {/* Header */}
        <header className={b.articleHero}>
          <div className={`container ${s.heroInner}`}>
            <div className={b.articleHead}>
              <nav className={s.crumbs} aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span>/</span>
                <Link href="/blog">Blog</Link>
                <span>/</span>
                <span aria-current="page">{post.title}</span>
              </nav>
              {post.tags.length > 0 && (
                <div className={b.tags}>
                  {post.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              )}
              <h1 className={b.title}>{post.title}</h1>
              <div className={b.byline}>
                <span>
                  <FiUser aria-hidden="true" /> {AUTHOR}
                </span>
                <span>
                  <FiCalendar aria-hidden="true" />{" "}
                  <time dateTime={post.date || undefined}>
                    {post.dateLabel}
                  </time>
                </span>
                <span>
                  <FiClock aria-hidden="true" /> {post.readingTime} min read
                </span>
              </div>
            </div>
            <figure className={b.cover}>
              <img src={post.image} alt={post.title} />
            </figure>
          </div>
        </header>

        {/* Body */}
        <div className={b.articleWrap}>
          <div className="container">
            <div className={b.layout}>
              <aside className={b.tocCol}>
                <div className={b.tocSticky}>
                  <nav className={b.toc} aria-label="Table of contents">
                    <h2>
                      <FiList aria-hidden="true" /> On this page
                    </h2>
                    <ol>
                      {toc.map((x) => (
                        <li key={x.id} className={x.sub ? b.tocSub : ""}>
                          <a href={`#${x.id}`}>{x.label}</a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                  <ShareLinks url={url} title={post.title} />
                </div>
              </aside>

              <div className={b.prose}>
                <p className={b.lede}>{post.description}</p>

                {body.heading && <h2 id={body.headingId}>{body.heading}</h2>}
                {body.intro && <p>{body.intro}</p>}

                {body.sections.map((sec, i) => (
                  <section key={sec.id} aria-labelledby={sec.id}>
                    <h3 id={sec.id}>
                      <span className={b.stepNum}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {sec.heading}
                    </h3>
                    {sec.description && <p>{sec.description}</p>}
                    {!!sec.points?.length && (
                      <ul>
                        {sec.points.map((pt) => {
                          const { label, text } = splitPoint(pt);
                          return (
                            <li key={pt}>
                              {label ? (
                                <>
                                  <strong>{label}:</strong> {text}
                                </>
                              ) : (
                                text
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </section>
                ))}

                {body.benefits.length > 0 && (
                  <section aria-labelledby={body.benefitsId}>
                    <h2 id={body.benefitsId}>{body.benefitsHeading}</h2>
                    {body.benefitsImage && (
                      <figure className={b.inlineFig}>
                        <img
                          src={body.benefitsImage}
                          alt={body.benefitsHeading}
                          loading="lazy"
                        />
                      </figure>
                    )}
                    <div className={b.benefits}>
                      {body.benefits.map((x) => (
                        <div key={x.heading} className={b.benefit}>
                          <span className={s.tick}>
                            <FiCheck />
                          </span>
                          <div>
                            <h4>{x.heading}</h4>
                            <p>{x.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* End-of-article CTA */}
                <aside className={b.endCta}>
                  <h2>Planning something similar?</h2>
                  <p>
                    Book a free consultation with our team. We will review your
                    idea, suggest the right approach and give you a clear
                    estimate, with no obligation.
                  </p>
                  <Link href="/contact-us" className={s.btnWhite}>
                    Book a free consultation <FiArrowRight />
                  </Link>
                </aside>

                <div className={b.mobileShare}>
                  <ShareLinks url={url} title={post.title} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related */}
      {related.length > 0 && (
        <section className={`${s.section} ${s.tint}`}>
          <div className="container">
            <div className={s.workHead}>
              <div className={s.head}>
                <span className={s.eyebrow}>Keep reading</span>
                <h2 className={s.h2}>
                  Related <span>Articles</span>
                </h2>
              </div>
              <Link href="/blog" className={s.textLink}>
                View all posts <FiArrowRight />
              </Link>
            </div>
            <div className="row g-4">
              {related.map((p) => (
                <div
                  className={
                    related.length === 2 ? "col-md-6" : "col-md-6 col-lg-4"
                  }
                  key={p.id}
                >
                  <PostCard post={p} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <BudgetSection />
      <Footer />
    </>
  );
}
