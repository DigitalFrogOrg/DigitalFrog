import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/website-design",
  schemaName: "Website Design",
  shortName: "Website Design",
  bannerHeading: "Website Design",
  visualChips: ["Figma", "Webflow", "WordPress", "Next.js", "Shopify", "Core Web Vitals"],
  visualLabel: "Marketing sites · SaaS · E-commerce · Landing pages",
  hero: {
    eyebrow: "Website Design Company",
    title: "Website Design Company <span>for Growing Brands</span>",
    text: "We design and build fast, accessible, search-ready websites that explain what you do in seconds and turn visitors into leads, demos and sales.",
  },
  intro: {
    heading: "A Web Design Agency <span>That Also Ships the Code</span>",
    text:
      "Digital Frog is a website design company for B2B firms, SaaS startups, e-commerce brands and service businesses that need a site to do real commercial work. We plan the sitemap and page structure around how buyers search and decide, write and lay out each page for conversion, then design a responsive interface in Figma. Because our designers sit beside our engineers, the same team builds the site in Webflow, WordPress, Shopify or headless Next.js, with clean semantic markup, strong Core Web Vitals and WCAG 2.2 AA accessibility. You get one accountable web design agency from first workshop to launch day.",
    more:
      "Search is changing, so we structure content for both Google and AI answer engines such as ChatGPT, Perplexity and Google AI Overviews: clear headings, direct answers, schema markup and fast pages that crawlers and language models can read and cite.",
    image: {
      src: "/images/achievement-page/elite.webp",
      alt: "Website design for a marketing agency shown across desktop and mobile layouts with conversion-focused page sections",
    },
    points: [
      "Conversion-led page structure and copy",
      "Built in Webflow, WordPress, Shopify or Next.js",
      "Core Web Vitals and technical SEO from launch",
      "WCAG 2.2 AA accessible by default",
      "Ready for Google and AI search answers",
    ],
  },
  services: {
    heading: "Our Website <span>Design Services</span>",
    text: "Strategy, design and build for websites that carry real sales and marketing targets.",
    items: [
      {
        heading: "Marketing Website Design",
        icon: "FiMonitor",
        description:
          "Home, product, solution and about pages designed around a clear message hierarchy, proof points and calls to action, so first-time visitors understand your offer quickly and know exactly what to do next.",
      },
      {
        heading: "Corporate & B2B Website Design",
        icon: "FiBriefcase",
        description:
          "Multi-audience sites for complex offers, with industry and use-case pages, resource hubs, gated content and CRM-connected forms that support long sales cycles and give buying committees the detail they need.",
      },
      {
        heading: "SaaS & Startup Website Design",
        icon: "FiZap",
        description:
          "Launch sites, pricing pages, feature tours and product-led sign-up flows for software companies, designed to explain a new or technical category clearly and move visitors into a trial, demo or waitlist.",
      },
      {
        heading: "E-commerce Website Design",
        icon: "FiShoppingCart",
        description:
          "Shopify and headless storefronts with clear navigation, persuasive product pages, fast search and a short checkout, designed to lift average order value and cut drop-off on mobile, where most shoppers buy.",
      },
      {
        heading: "Landing Page Design",
        icon: "FiTarget",
        description:
          "Campaign and paid-traffic landing pages with one focused goal, message match to your ads, social proof and lean forms, built as reusable templates your marketing team can duplicate and test without developers.",
      },
      {
        heading: "Website Redesign",
        icon: "FiRefreshCw",
        description:
          "A structured redesign that starts from your analytics and search data, keeps the rankings you have earned through careful URL mapping and redirects, and replaces dated templates with a faster, easier-to-edit site.",
      },
    ],
  },
  industries: {
    heading: "Websites for <span>Every Kind of Buyer</span>",
    text: "Sectors where the website is often the first sales conversation.",
    items: [
      {
        heading: "B2B Services",
        icon: "FiBriefcase",
        description: "Agencies, consultancies and professional firms that need credibility, clear service pages and a steady flow of qualified enquiries.",
      },
      {
        heading: "SaaS & Tech",
        icon: "FiCloud",
        description: "Software and AI companies that must explain a product clearly and turn visitors into trials, demos and sign-ups.",
      },
      {
        heading: "Retail & D2C",
        icon: "FiShoppingCart",
        description: "Online stores where page speed, product presentation and checkout design have a direct effect on revenue.",
      },
      {
        heading: "Hospitality & Food",
        icon: "FiCoffee",
        description: "Restaurants, venues and beverage brands that need menus, locations, bookings and ordering to work well on phones.",
      },
      {
        heading: "Fintech & Web3",
        icon: "FiDollarSign",
        description: "Financial and blockchain products where design must build trust quickly and explain technical ideas in plain language.",
      },
      {
        heading: "Education",
        icon: "FiBookOpen",
        description: "Schools, EdTech platforms and course providers that serve students, parents and educators with very different needs.",
      },
    ],
  },
  process: {
    heading: "Our Website Design <span>Process</span>",
    text: "Six stages with a review and sign-off at each, so there are no surprises at launch.",
    items: [
      {
        heading: "Discovery & Goals",
        description: "We agree on audiences, conversion goals, competitors and success metrics, and review your analytics and search data.",
      },
      {
        heading: "Sitemap & Content Plan",
        description: "A sitemap, page outlines and keyword mapping define what each page must say and which searches it should win.",
      },
      {
        heading: "Wireframes & Copy",
        description: "Low-fidelity layouts and draft copy let you approve structure and messaging before any visual design starts.",
      },
      {
        heading: "Visual Design",
        description: "High-fidelity responsive designs in Figma, built on a reusable component library that matches your brand.",
      },
      {
        heading: "Build & QA",
        description: "We build in your chosen CMS, then test speed, accessibility, forms, tracking and every breakpoint before launch.",
      },
      {
        heading: "Launch & Optimize",
        description: "Redirects, analytics and Search Console go live with the site, followed by a review of early traffic and conversions.",
      },
    ],
  },
  stack: {
    text: "Design tools and website platforms we choose between based on your team, content and growth plans.",
    groups: [
      { name: "Design", items: ["Figma", "FigJam", "Framer", "Adobe Creative Cloud"] },
      { name: "CMS & platforms", items: ["Webflow", "WordPress", "Shopify", "Sanity", "Contentful"] },
      { name: "Headless & front end", items: ["Next.js", "React", "Tailwind CSS", "Vercel"] },
      { name: "SEO & performance", items: ["Google Search Console", "PageSpeed Insights", "Screaming Frog", "Schema.org"] },
      { name: "Analytics & testing", items: ["Google Analytics 4", "Google Tag Manager", "Hotjar", "axe DevTools"] },
    ],
  },
  why: {
    heading: "Why Choose Our <span>Web Design Agency</span>",
    text: "A website partner that treats design, build and search performance as one job.",
    items: [
      {
        heading: "Design and Build Under One Roof",
        icon: "FiCode",
        description: "The people who design your pages also build them, so nothing is lost in handoff and launch dates hold.",
      },
      {
        heading: "Platform-Neutral Advice",
        icon: "FiCompass",
        description: "We recommend Webflow, WordPress, Shopify or headless Next.js based on your team and goals, not on habit.",
      },
      {
        heading: "Search-Ready From Day One",
        icon: "FiSearch",
        description: "Clean URLs, headings, schema, internal links and redirects are part of the build, not a cleanup project afterward.",
      },
      {
        heading: "Fast by Design",
        icon: "FiActivity",
        description: "We design with performance budgets for images, fonts and scripts so pages pass Core Web Vitals on real phones.",
      },
      {
        heading: "Accessible to Everyone",
        icon: "FiCheckCircle",
        description: "WCAG 2.2 AA contrast, keyboard access and screen reader support widen your audience and reduce legal exposure.",
      },
      {
        heading: "Easy for Your Team to Edit",
        icon: "FiEdit3",
        description: "Reusable sections and a documented CMS let marketers publish pages and campaigns without waiting on developers.",
      },
    ],
  },
  work: ["kc-elite-marketing", "coopers-hawk", "pauseitive"],
  related: [
    { href: "/branding", text: "Branding & Brand Identity" },
    { href: "/seo-services", text: "SEO Services" },
    { href: "/web-app-development", text: "Web App Development" },
    { href: "/ux-audit", text: "UX Audit" },
  ],
  cta: {
    heading: "Ready to start your website design project?",
    text: "Share your current site, goals and timeline. We will recommend a platform and scope, then send a fixed, milestone-based proposal.",
  },
  faqs: [
    {
      question: "How much does website design cost?",
      answer:
        "Website design cost depends on the number of unique page templates, how much copy and imagery we create, the CMS or e-commerce platform, integrations such as CRM, booking or payments, and any content migration from an old site. A focused landing page costs far less than a multi-language B2B site. After a free consultation we send a written, fixed, milestone-based proposal so you know the full cost upfront.",
    },
    {
      question: "How long does it take to design and build a website?",
      answer:
        "A landing page or small marketing site usually takes 3 to 6 weeks. A corporate, B2B or SaaS website with 15 to 40 pages typically takes 8 to 14 weeks, and an e-commerce or headless build with integrations and migration can take 12 to 20 weeks. Content readiness is often the biggest factor, so we plan copy production into the timeline from the start.",
    },
    {
      question: "Should we choose Webflow, WordPress, Shopify or headless Next.js?",
      answer:
        "Webflow suits marketing teams that want visual editing and fast launches. WordPress fits content-heavy sites that need a large plugin ecosystem. Shopify is the strongest default for online stores. Headless Next.js with a CMS such as Sanity or Contentful is best when you need top performance, custom functionality or one content source for web and apps. We recommend one after discovery.",
    },
    {
      question: "What makes a website design company different from a freelancer or template?",
      answer:
        "A website design company brings strategy, copywriting, UX, visual design, development, SEO and QA as one coordinated team, with a process and accountability for the result. Templates and solo freelancers can work for simple sites, but complex offers, multiple audiences or ambitious growth targets usually need structured research, conversion planning and a build that scales.",
    },
    {
      question: "Will a website redesign hurt our search rankings?",
      answer:
        "Not if it is planned well. Before redesigning we crawl your current site, record which pages earn traffic and links, map every old URL to its new home with 301 redirects and preserve content that ranks. After launch we monitor Search Console for errors and traffic changes. Most ranking drops after a redesign come from skipped redirects or deleted content, both of which we prevent.",
    },
    {
      question: "Do you make websites ready for AI search tools like ChatGPT and Google AI Overviews?",
      answer:
        "Yes. We structure pages so both search engines and AI answer engines can understand and cite them: descriptive headings, concise answers near the top of sections, FAQ and organization schema, fast server-rendered HTML and clear author and company information. The same practices that help AI tools quote your site also strengthen classic SEO.",
    },
    {
      question: "Is website design different from web app development?",
      answer:
        "Yes. Website design focuses on marketing and content sites whose job is to inform, rank in search and convert visitors. Web app development builds software that users log into and work with, such as dashboards, portals and SaaS products. Many clients need both, and because we do both, your marketing site and product can share one design language.",
    },
    {
      question: "Who owns the website and design files when the project ends?",
      answer:
        "You do. Figma files, code, CMS content, brand assets and hosting accounts are transferred to you with full intellectual property rights once the project is paid for. We set up the site in accounts you own, document how to edit it and offer optional support plans for updates, improvements and new pages.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
