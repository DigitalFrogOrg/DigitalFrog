import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowRight, FiArrowLeft, FiCheckCircle } from "react-icons/fi";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import BudgetSection from "../../components/BudgetSection";
import { caseStudies, getCaseStudy } from "../../achievements/caseStudies";
import { pageMeta } from "@/config/seo";
import { site, SITE_URL } from "@/config/site";
import cs from "@/styles/casestudy.module.css";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/case-studies/[slug]">) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return {};
  const desc = c.summary.length > 158 ? c.summary.slice(0, 155).trimEnd() + "..." : c.summary;
  return pageMeta(`/case-studies/${c.slug}`, {
    title: `${c.name} Case Study`,
    description: desc,
    image: c.cover,
    ogType: "article",
  });
}

const paragraphs = (text: string): string[] => {
  const sentences = text.split(/(?<=\.)\s+/);
  const out: string[] = [];
  for (let i = 0; i < sentences.length; i += 3) out.push(sentences.slice(i, i + 3).join(" "));
  return out;
};

export default async function CaseStudyPage({ params }: PageProps<"/case-studies/[slug]">) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();
  const idx = caseStudies.findIndex((x) => x.slug === c.slug);
  const next = caseStudies[(idx + 1) % caseStudies.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${c.name} Case Study`,
    headline: `${c.name}: ${c.services.join(", ")}`,
    description: c.summary,
    url: `${SITE_URL}/case-studies/${c.slug}`,
    image: `${SITE_URL}${c.cover}`,
    about: c.industry,
    creator: { "@type": "Organization", name: site.name, url: SITE_URL },
  };

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className={cs.hero}>
        <div className="container">
          <nav className={cs.crumbs} aria-label="Breadcrumb">
            <Link href="/achievements">Achievements</Link>
            <span>/</span>
            <span>{c.name}</span>
          </nav>
          <span className={cs.eyebrow}>Case Study</span>
          <h1 className={cs.title}>{c.name}</h1>
          <p className={cs.summary}>{c.summary}</p>
          <dl className={cs.meta}>
            {c.industry && (
              <div>
                <dt>Industry</dt>
                <dd>{c.industry}</dd>
              </div>
            )}
            <div>
              <dt>Services</dt>
              <dd>{c.services.join(" · ")}</dd>
            </div>
            {c.platform && (
              <div>
                <dt>Platform</dt>
                <dd>{c.platform}</dd>
              </div>
            )}
          </dl>
        </div>
      </section>

      <div className="container">
        <img src={c.cover} alt={`${c.name} project by Digital Frog`} className={cs.cover} />
      </div>

      <section className={cs.section}>
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-7">
              {c.challenge && (
                <>
                  <h2 className={cs.h2}>The Challenge</h2>
                  <p className={cs.body}>{c.challenge}</p>
                </>
              )}
              <h2 className={cs.h2}>What We Did</h2>
              {paragraphs(c.description).map((p, i) => (
                <p className={cs.body} key={i}>
                  {p}
                </p>
              ))}
            </div>
            <div className="col-lg-5">
              {!!c.deliverables?.length && (
                <aside className={cs.panel}>
                  <h3>What We Delivered</h3>
                  <ul>
                    {c.deliverables.map((d) => (
                      <li key={d}>
                        <FiCheckCircle /> {d}
                      </li>
                    ))}
                  </ul>
                  {!!c.tech?.length && (
                    <div className={cs.tech}>
                      {c.tech.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  )}
                </aside>
              )}
            </div>
          </div>
        </div>
      </section>

      {!!c.results?.length && (
        <section className={`${cs.section} ${cs.dark}`}>
          <div className="container">
            <h2 className={cs.h2}>The Results</h2>
            <div className={cs.results}>
              {c.results.map((r) => (
                <div key={r.label}>
                  <strong>{r.value}</strong>
                  <span>{r.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {!!c.gallery?.length && (
        <section className={cs.section}>
          <div className="container">
            <div className={cs.gallery}>
              {c.gallery.map((src) => (
                <img key={src} src={src} alt={`${c.name} screens`} />
              ))}
            </div>
          </div>
        </section>
      )}

      {c.testimonial && (
        <section className={cs.section}>
          <div className="container">
            <blockquote className={cs.quote}>
              <p>&ldquo;{c.testimonial.quote}&rdquo;</p>
              <footer>
                {c.testimonial.name}
                {c.testimonial.role && <span>, {c.testimonial.role}</span>}
              </footer>
            </blockquote>
          </div>
        </section>
      )}

      <section className={cs.section}>
        <div className="container">
          <div className={cs.cta}>
            <div>
              <h2>Have a similar project in mind?</h2>
              <p>Tell us about your goals and we&apos;ll show you how we&apos;d approach it.</p>
            </div>
            <Link href="/contact-us" className={cs.ctaBtn}>
              Start your project <FiArrowRight />
            </Link>
          </div>
          <div className={cs.pager}>
            <Link href="/achievements">
              <FiArrowLeft /> All work
            </Link>
            <Link href={`/case-studies/${next.slug}`}>
              Next: {next.name} <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <BudgetSection />
      <Footer />
    </>
  );
}
