// Data-driven service page used by newer "What We Do" pages.
// Layout and class names mirror the existing service pages (web-app-development etc.).
import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";
import MainBanner from "./MainBanner";
import FaqsSection from "./FaqsSection";
import BudgetSection from "./BudgetSection";
import InnerCta from "./InnerCta";
import DropUsALine from "./DropUsALine";
import AppCard from "./appCard";
import { site, SITE_URL } from "@/config/site";
import s from "@/styles/service.module.css";

function ServiceVisual({ Icon, chips, label }) {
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

export default function ServicePage({ data, Icon }) {
  const d = data;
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
      <MainBanner MainBannerHeading={d.bannerHeading} />

      {/* Intro */}
      <div className="container-fluid webAppDev appMobilePadding">
        <div className="row webAppDevContainer align-items-center">
          <div className="col-md-6 d-flex align-items-start flex-column gap-4 webAppDevContainerFirst">
            <h2 className="mainHeadingMobile" dangerouslySetInnerHTML={{ __html: d.intro.heading }} />
            <p className="paragraphText col-md-11">{d.intro.text}</p>
            <DropUsALine text="Get a free consultation" />
          </div>
          <div className="col-md-6">
            <ServiceVisual Icon={Icon} chips={d.visualChips} label={d.visualLabel} />
          </div>
        </div>
      </div>

      {/* Services */}
      <div className="container highAndroid appMobilePadding">
        <h2 className="text-center mainHeadingMobile" dangerouslySetInnerHTML={{ __html: d.services.heading }} />
        <p className="text-center paragraphText">{d.services.text}</p>
        <div className="row">
          {d.services.items.map((it) => (
            <div className="col-md-6 my-2" key={it.heading}>
              <AppCard heading={it.heading} height={200} hoverEffect="effect1" description={it.description} />
            </div>
          ))}
        </div>
      </div>

      {/* Industries / use cases */}
      <div className="DesignProcess appMobilePaddingSmall">
        <div className="container">
          <h2 className="text-center mainHeadingMobile">{d.industries.heading}</h2>
          <p className="text-center paragraphText">{d.industries.text}</p>
          <div className="row">
            {d.industries.items.map((it) => (
              <div className="col-md-4 my-2" key={it.heading}>
                <AppCard heading={it.heading} height={190} hoverEffect="effect2" isCenter={true} description={it.description} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Process */}
      <div className="iosDesignProcess appMobilePaddingSmall" style={{ background: "#fff" }}>
        <div className="container">
          <h2 className="mainHeadingMobile">
            Our {d.shortName}
            <br /> Development <span style={{ color: "#2b90c3" }}>Process</span>
          </h2>
          <p className="text-center paragraphText">{d.process.text}</p>
          <div className="row">
            {d.process.items.map((it, i) => (
              <div className="col-md-4 my-2" key={it.heading}>
                <AppCard
                  heading={`${String(i + 1).padStart(2, "0")}. ${it.heading}`}
                  height={200}
                  hoverEffect="effect3"
                  description={it.description}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tech stack */}
      <div className="container appMobilePaddingSmall">
        <h2 className="text-center mainHeadingMobile">Technologies We Use</h2>
        <p className="text-center paragraphText">{d.stack.text}</p>
        <div className={s.stack}>
          {d.stack.items.map((t) => (
            <span className={s.stackItem} key={t}>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Why choose us */}
      <div className="WhyChooseUsMobile appMobilePaddingSmall">
        <div className="container">
          <h2 className="mainHeadingMobile">Why Choose Digital Frog</h2>
          <p className="text-center paragraphText">{d.why.text}</p>
          <div className="row mt-5">
            {d.why.items.map((it) => (
              <div className="col-md-4 my-2" key={it.heading}>
                <AppCard heading={it.heading} height={190} hoverEffect="effect2" isCenter={true} description={it.description} />
              </div>
            ))}
          </div>
          {d.related?.length > 0 && (
            <div className={s.related}>
              {d.related.map((r) => (
                <Link key={r.href} href={r.href} className={s.relatedLink}>
                  {r.text}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <InnerCta />
      <div className="my-4">
        <FaqsSection faqs={d.faqs} />
      </div>
      <BudgetSection />
      <Footer />
    </>
  );
}
