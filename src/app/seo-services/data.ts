import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/seo-services",
  schemaName: "SEO Services",
  shortName: "SEO",
  bannerHeading: "SEO Services",
  visualChips: ["Search Console", "GA4", "Ahrefs", "Semrush", "Screaming Frog", "Schema.org"],
  visualLabel: "Technical · Content · Links · AI Search",
  hero: {
    eyebrow: "SEO Agency",
    title: "Engineering-Led SEO Services <span>That Compound</span>",
    text: "Technical SEO, content and link earning from a team that writes code, so fixes ship instead of sitting in an audit, and your brand shows up in Google and AI answers.",
  },
  intro: {
    heading: "An SEO Agency <span>That Can Ship the Fixes</span>",
    text:
      "Most SEO audits end as a spreadsheet of issues waiting for developer time. Our SEO services work differently: the same studio that builds web apps and product sites fixes crawlability, rendering, Core Web Vitals, structured data and internal linking directly in your codebase or CMS. On top of a sound technical base, we build keyword and topic strategies around buyer intent, publish content that earns rankings and citations, and grow authority through digital PR rather than bought links. We also optimize for AI search, so Google AI Overviews, ChatGPT and Perplexity can find, understand and cite your pages.",
    more:
      "Progress is measured in Search Console and GA4 against agreed KPIs: non-branded clicks, rankings for priority topics, organic sign-ups and pipeline, and visibility in AI answers. You get a clear monthly report and a backlog of what we will ship next.",
    image: { src: "/images/Group1707479732.webp", alt: "SEO analytics dashboard showing search visibility, keyword rankings and technical site health" },
    points: [
      "Technical fixes shipped, not just reported",
      "Keyword strategy mapped to buyer intent",
      "Visibility in Google and AI answer engines",
      "Core Web Vitals and JavaScript SEO expertise",
      "White-hat link earning through digital PR",
    ],
  },
  services: {
    heading: "Our SEO <span>Services</span>",
    text: "Everything a site needs to rank, get cited and convert organic visitors, delivered by strategists and engineers together.",
    items: [
      {
        heading: "Technical SEO",
        icon: "FiSettings",
        description:
          "Crawl and index management, JavaScript rendering for React and Next.js sites, site architecture, canonicals, hreflang, redirects and XML sitemaps, all implemented by our engineers rather than handed over as a list of tickets.",
      },
      {
        heading: "Keyword & Content Strategy",
        icon: "FiFileText",
        description:
          "Topic clusters, comparison and alternative pages, use-case pages and product-led articles mapped to search intent at every funnel stage, with briefs your writers can use or content we produce and publish for you.",
      },
      {
        heading: "On-Page SEO",
        icon: "FiEdit3",
        description:
          "Titles, headings, internal linking, schema markup, image optimization and content refreshes that help existing pages rank higher, often the fastest win for sites that already have reasonable authority and traffic.",
      },
      {
        heading: "AI Search Optimization (GEO)",
        icon: "FiCpu",
        description:
          "Generative engine optimization for Google AI Overviews, ChatGPT, Perplexity and Copilot: clear entity signals, structured data, quotable answers and brand mentions that make your pages more likely to be cited in AI responses.",
      },
      {
        heading: "Link Earning & Digital PR",
        icon: "FiLink",
        description:
          "Data-led stories, expert commentary, original research and partner content that earn editorial links and brand mentions from relevant publications, without link schemes, paid link networks or tactics that put your domain at risk.",
      },
      {
        heading: "Local & International SEO",
        icon: "FiGlobe",
        description:
          "Google Business Profile optimization and local landing pages for location-based businesses, plus hreflang, market-specific keyword research and URL strategy for software products and apps expanding into new countries, regions and languages.",
      },
    ],
  },
  industries: {
    heading: "SEO for <span>Digital Businesses</span>",
    text: "Search strategies tuned to how each kind of product is found and bought.",
    items: [
      {
        heading: "SaaS & B2B Software",
        icon: "FiCloud",
        description:
          "Comparison, integration and use-case pages that capture high-intent searches and feed qualified trials and demo requests into your pipeline.",
      },
      {
        heading: "Mobile Apps",
        icon: "FiSmartphone",
        description:
          "Web landing pages and content that rank for problem-led searches and send visitors to your store listings with app deep links.",
      },
      {
        heading: "E-commerce",
        icon: "FiShoppingCart",
        description:
          "Faceted navigation control, product schema, category content and site speed work for catalogs with thousands of indexable URLs.",
      },
      {
        heading: "Fintech",
        icon: "FiDollarSign",
        description:
          "Expert-reviewed content and strong trust signals for finance topics, where Google applies stricter quality standards to rankings.",
      },
      {
        heading: "Healthtech",
        icon: "FiHeart",
        description:
          "Clinically reviewed content, author credentials and structured data that meet the higher quality bar applied to health searches.",
      },
      {
        heading: "Marketplaces & Platforms",
        icon: "FiGrid",
        description:
          "Programmatic page templates, crawl budget management and internal linking for large sites built on user-generated or listing data.",
      },
    ],
  },
  process: {
    heading: "Our SEO <span>Process</span>",
    text: "Technical foundations first, then content and authority, reviewed against search data every month.",
    items: [
      {
        heading: "SEO Audit",
        description: "A technical crawl, content inventory, backlink review and competitor gap analysis, prioritized by expected impact and implementation effort.",
      },
      {
        heading: "Strategy & Roadmap",
        description: "Target topics, page types and KPIs agreed with you, turned into a quarterly roadmap with clear owners and timelines.",
      },
      {
        heading: "Technical Fixes",
        description: "Our engineers implement crawl, speed, schema and rendering fixes in your codebase or CMS, then verify them in Search Console.",
      },
      {
        heading: "Content Production",
        description: "New pages and refreshes written against search intent, reviewed by subject experts and published with internal links in place.",
      },
      {
        heading: "Authority Building",
        description: "Digital PR campaigns, original data and partner outreach that earn relevant links and mentions from trusted sites.",
      },
      {
        heading: "Measure & Iterate",
        description: "Monthly reporting on rankings, clicks, conversions and AI visibility, with the roadmap adjusted to what the data shows.",
      },
    ],
  },
  stack: {
    text: "Industry-standard tools for crawling, research, tracking and reporting. Naming a tool is not a claim of partnership.",
    groups: [
      { name: "Search data", items: ["Google Search Console", "Bing Webmaster Tools", "GA4", "Looker Studio"] },
      { name: "Research & links", items: ["Ahrefs", "Semrush", "Google Keyword Planner"] },
      { name: "Technical", items: ["Screaming Frog", "PageSpeed Insights", "Lighthouse", "Chrome DevTools", "Schema.org"] },
      { name: "Platforms we fix in", items: ["Next.js", "React", "WordPress", "Webflow", "Shopify"] },
    ],
  },
  why: {
    heading: "Why Choose Our <span>SEO Agency</span>",
    text: "SEO run by people who understand how sites are built, rendered and crawled.",
    items: [
      {
        heading: "Engineers on the Team",
        icon: "FiCode",
        description: "Technical recommendations are implemented by developers who know your stack, so fixes ship in days rather than quarters.",
      },
      {
        heading: "JavaScript SEO Depth",
        icon: "FiTerminal",
        description: "We understand server rendering, hydration and routing in React and Next.js, where many SEO agencies cannot diagnose problems.",
      },
      {
        heading: "Ready for AI Search",
        icon: "FiCpu",
        description: "Content and structured data built to be cited in AI Overviews and answer engines, not only ranked in classic results.",
      },
      {
        heading: "Safe, White-Hat Methods",
        icon: "FiShield",
        description: "No private blog networks, bought links or spun content, so your domain stays clear of manual actions and algorithm penalties.",
      },
      {
        heading: "Revenue-Focused KPIs",
        icon: "FiTrendingUp",
        description: "We track organic sign-ups, demos and pipeline alongside rankings, so SEO is judged by business outcomes rather than traffic alone.",
      },
      {
        heading: "Fast, Healthy Sites",
        icon: "FiActivity",
        description: "Core Web Vitals and page speed improvements that help rankings and conversion rates at the same time.",
      },
    ],
  },
  work: ["kc-elite-marketing", "pauseitive", "classcalc"],
  related: [
    { href: "/digital-marketing", text: "Digital Marketing" },
    { href: "/content-marketing", text: "Content Marketing" },
    { href: "/web-app-development", text: "Web App Development" },
    { href: "/conversion-rate-optimization", text: "Conversion Rate Optimization" },
  ],
  cta: {
    heading: "Want to know what is holding your rankings back?",
    text: "Request a free SEO audit. We will review your technical health, content and competitors and send a written plan with priorities.",
  },
  faqs: [
    {
      question: "What is included in your SEO services?",
      answer:
        "Our SEO services cover technical SEO, on-page optimization, keyword and content strategy, content production, link earning through digital PR, local and international SEO, and optimization for AI search engines. Because we are also a development studio, we implement technical fixes such as rendering, speed, schema and redirects ourselves. Each engagement is scoped to what your site actually needs after an audit.",
    },
    {
      question: "How much do SEO services cost?",
      answer:
        "Cost depends on the size and technical condition of your site, how competitive your keywords are, the number of markets and languages, and how much content and digital PR you need each month. We begin with a free SEO audit or consultation and then send a written proposal with scope, deliverables and the KPIs we will report on, so pricing is tied to clear work.",
    },
    {
      question: "How long does SEO take to work?",
      answer:
        "Technical fixes can improve crawling and indexing within weeks. Meaningful growth in rankings and organic traffic usually takes three to six months, and longer for new domains or highly competitive topics. We report on leading indicators such as indexed pages, impressions and keyword movement from the first month so you can see progress early.",
    },
    {
      question: "Can you guarantee first-page rankings?",
      answer:
        "No, and any SEO agency that guarantees specific rankings should be treated with caution. Google controls its results and changes its algorithms often. What we commit to is a transparent strategy, consistent execution, white-hat methods and honest reporting on rankings, traffic, conversions and AI visibility against the KPIs we agree with you.",
    },
    {
      question: "What is GEO, and how is it different from traditional SEO?",
      answer:
        "Generative engine optimization (GEO), also called answer engine optimization (AEO), helps your brand get cited in AI-generated answers from Google AI Overviews, ChatGPT and Perplexity. It builds on SEO fundamentals, adding clear entity information, structured data, concise answers to common questions and mentions on trusted third-party sites. We treat it as part of a modern SEO program, not a separate service.",
    },
    {
      question: "Do you do technical SEO for React and Next.js websites?",
      answer:
        "Yes. JavaScript frameworks can hide content from crawlers if rendering, routing and metadata are not handled correctly. We audit server and static rendering, hydration, canonical tags, sitemaps and internal links, then implement fixes in your codebase. This is one of the main reasons tech companies choose an engineering-led SEO agency.",
    },
    {
      question: "How do you build backlinks?",
      answer:
        "We earn links rather than buy them. That means original research and data stories, expert commentary for journalists, useful tools or resources, integration and partner pages, and reclaiming unlinked brand mentions. We avoid private blog networks and paid link schemes because they put your domain at risk of penalties.",
    },
    {
      question: "Will you report on SEO results, and what do we own?",
      answer:
        "You get a live Looker Studio dashboard built on Search Console and GA4, plus a monthly review covering rankings, clicks, conversions, technical health and AI visibility. All content, code changes, research and accounts belong to you, and Search Console and analytics stay under your ownership throughout.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
