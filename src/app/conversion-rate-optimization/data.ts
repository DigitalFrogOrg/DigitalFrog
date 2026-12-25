import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/conversion-rate-optimization",
  schemaName: "Conversion Rate Optimization Services",
  shortName: "CRO",
  bannerHeading: "Conversion Rate Optimization",
  visualChips: ["GA4", "Hotjar", "Clarity", "VWO", "Optimizely", "Heatmaps"],
  visualLabel: "Research · Experiments · Funnels · Analytics",
  hero: {
    eyebrow: "Conversion Rate Optimization Agency",
    title: "Conversion Rate Optimization <span>(CRO) Services Backed by Data</span>",
    text: "Research, A/B testing and engineering in one team: we find where visitors drop off, test better journeys and ship the winning landing pages, checkouts and onboarding flows.",
  },
  intro: {
    heading: "CRO That Ends <span>in Shipped Improvements</span>",
    text:
      "Digital Frog provides conversion rate optimization services for SaaS products, apps, e-commerce stores and lead generation websites. We start with evidence: a CRO audit of your analytics, funnels, heatmaps, session recordings and user research to find exactly where and why people abandon. Each finding becomes a hypothesis, prioritized by impact and effort, then tested with A/B or multivariate experiments in tools such as VWO or Optimizely. What sets us apart is that we are an engineering studio. Our designers and developers build the test variations, fix tracking, speed up slow pages and ship the winners to production, so your experimentation program is never stuck waiting in a dev queue.",
    more:
      "Tracking comes first. We audit GA4, Google Tag Manager and server-side tagging, set up Consent Mode v2 correctly and define conversion events, so every test result is based on numbers your team can trust. Where it helps, we also connect experiment data to your CRM or product analytics, so wins are judged on qualified leads, revenue and retention rather than clicks.",
    image: {
      src: "/images/756834.webp",
      alt: "Analytics dashboard showing funnel drop-off and A/B test results during a conversion rate optimization audit",
    },
    points: [
      "Evidence-based CRO audits and funnel analysis",
      "A/B and multivariate tests built by our developers",
      "Landing pages, checkouts and onboarding flows",
      "Reliable GA4, GTM and Consent Mode v2 tracking",
      "Winning variations shipped to production",
    ],
  },
  services: {
    heading: "Our Conversion Rate <span>Optimization Services</span>",
    text: "Research, experimentation and build, connected in one continuous program.",
    items: [
      {
        heading: "CRO Audits",
        icon: "FiClipboard",
        description:
          "A structured review of your funnels, UX, copy, page speed, accessibility and tracking against conversion best practices. You get a prioritized list of issues and test ideas, each linked to the evidence behind it and an estimated effort to fix.",
      },
      {
        heading: "Analytics, Heatmaps & Tracking",
        icon: "FiActivity",
        description:
          "GA4, GTM and server-side tagging audits, conversion event setup, funnel reports and Consent Mode v2. We add Hotjar or Microsoft Clarity heatmaps and session recordings so you can see how people actually behave on key pages.",
      },
      {
        heading: "User Research",
        icon: "FiUsers",
        description:
          "On-site surveys, customer interviews, moderated and unmoderated usability tests, and review mining. Research explains the why behind the numbers and surfaces objections, confusion and missing information that analytics alone cannot reveal.",
      },
      {
        heading: "A/B & Multivariate Testing",
        icon: "FiSliders",
        description:
          "Hypothesis-driven experiments in VWO, Optimizely, AB Tasty or server-side frameworks, with sample size planning, QA across devices and statistically sound analysis. Our developers build complex variations that no-code editors cannot handle reliably.",
      },
      {
        heading: "Landing Page Design & Build",
        icon: "FiLayout",
        description:
          "High-intent landing pages for paid campaigns, product launches and SEO, designed around one clear action and built for fast load times. Pages are modular, so your marketing team can launch new variations without developer help.",
      },
      {
        heading: "Checkout, Onboarding & Form Optimization",
        icon: "FiShoppingCart",
        description:
          "Redesigning the steps where revenue is won or lost: checkout flows, sign-up and onboarding, pricing pages and lead forms. We reduce friction, clarify messaging, fix validation issues and test each change before rolling it out.",
      },
    ],
  },
  industries: {
    heading: "Where CRO Has the Biggest Impact",
    text: "Funnels with enough traffic to test and clear value per conversion.",
    items: [
      {
        heading: "SaaS & Free Trials",
        icon: "FiCloud",
        description:
          "Pricing pages, trial sign-up, onboarding and upgrade prompts optimized to turn visitors into paying users.",
      },
      {
        heading: "E-commerce & DTC",
        icon: "FiShoppingCart",
        description:
          "Product page, cart and checkout improvements that reduce abandonment, build buyer confidence and increase average order value.",
      },
      {
        heading: "Fintech & Payments",
        icon: "FiDollarSign",
        description:
          "Application, verification and onboarding flows that balance compliance requirements with clarity, speed and user trust.",
      },
      {
        heading: "Lead Generation & B2B Services",
        icon: "FiBriefcase",
        description:
          "Landing pages, forms and demo booking flows that deliver more qualified leads to your sales team.",
      },
      {
        heading: "Mobile Apps",
        icon: "FiSmartphone",
        description:
          "Onboarding, paywall and in-app purchase experiments run with Firebase Remote Config and feature flags, without new store releases.",
      },
      {
        heading: "Hospitality & Ordering",
        icon: "FiCoffee",
        description:
          "Online ordering, reservations and loyalty sign-ups streamlined so guests can complete each action quickly on any device.",
      },
    ],
  },
  process: {
    heading: "Our CRO <span>Process</span>",
    text: "A disciplined experimentation cycle that builds learning with every test.",
    items: [
      {
        heading: "Measurement Setup",
        description: "We audit and fix GA4, GTM, consent and conversion events so baseline data is accurate before testing.",
      },
      {
        heading: "Research & Audit",
        description: "Analytics, heatmaps, session recordings, surveys and usability tests reveal where and why users drop off.",
      },
      {
        heading: "Hypotheses & Roadmap",
        description: "Findings become testable hypotheses, prioritized by expected impact, confidence and effort in a shared roadmap.",
      },
      {
        heading: "Design & Build Variations",
        description: "Our designers and developers create test variations and QA them across browsers, devices and edge cases.",
      },
      {
        heading: "Run & Analyze Tests",
        description: "Experiments run to a planned sample size, then results are analyzed by segment with clear decisions.",
      },
      {
        heading: "Ship & Scale Winners",
        description: "Winning variations are built properly into production, and learnings feed the next round of experiments.",
      },
    ],
  },
  stack: {
    text: "Analytics, research and experimentation tools we use across CRO programs.",
    groups: [
      { name: "Analytics & tracking", items: ["GA4", "Google Tag Manager", "Server-side GTM", "Mixpanel", "Looker Studio"] },
      { name: "Behavior & research", items: ["Hotjar", "Microsoft Clarity", "Maze", "Typeform"] },
      { name: "Experimentation", items: ["VWO", "Optimizely", "AB Tasty", "Firebase Remote Config", "LaunchDarkly"] },
      { name: "Build", items: ["Figma", "Next.js", "React", "Webflow", "Shopify"] },
    ],
  },
  why: {
    heading: "Why Teams Choose Us <span>for CRO</span>",
    text: "Optimization specialists, designers and engineers working as one team.",
    items: [
      {
        heading: "No Dev Bottleneck",
        icon: "FiZap",
        description: "We build test variations and ship winners ourselves, so experiments launch on schedule rather than waiting for sprints.",
      },
      {
        heading: "Tracking You Can Trust",
        icon: "FiCheckCircle",
        description: "We fix GA4, GTM, server-side tagging and Consent Mode v2 first, so decisions rest on accurate data.",
      },
      {
        heading: "Research Before Opinions",
        icon: "FiSearch",
        description: "Every test starts from analytics or user research evidence, not from guesses or the highest-paid opinion.",
      },
      {
        heading: "Statistical Discipline",
        icon: "FiBarChart2",
        description: "Sample sizes are planned in advance and tests are not stopped early, avoiding false winners that disappear later.",
      },
      {
        heading: "Speed and UX Included",
        icon: "FiMonitor",
        description: "Core Web Vitals, accessibility and UX fixes are part of the program, because slow or confusing pages never convert.",
      },
      {
        heading: "Learning Library",
        icon: "FiBookOpen",
        description: "Every test result is documented in a shared library, so insights inform future design, copy and product decisions.",
      },
    ],
  },
  work: ["orderpay", "coopers-hawk", "pauseitive"],
  related: [
    { href: "/ui-ux-design", text: "UI/UX Design" },
    { href: "/web-app-development", text: "Web App Development" },
    { href: "/ppc-management", text: "PPC Management" },
    { href: "/digital-marketing", text: "Digital Marketing" },
  ],
  cta: {
    heading: "Ready to convert more of the traffic you already have?",
    text: "Book a free CRO audit. We will review your funnel and tracking, highlight the biggest opportunities and send a written proposal.",
  },
  faqs: [
    {
      question: "What is conversion rate optimization (CRO)?",
      answer:
        "Conversion rate optimization is the practice of increasing the share of visitors who take a valuable action, such as signing up, buying, booking a demo or installing an app. It combines analytics, user research, UX and copy improvements, and controlled experiments like A/B tests to find out what genuinely works for your audience, rather than relying on redesigns based on opinion.",
    },
    {
      question: "How much do conversion rate optimization services cost?",
      answer:
        "Cost depends on the number of funnels and pages in scope, your traffic levels, how much research is needed, the complexity of test variations and whether we also build landing pages or fix tracking. Experimentation tool licenses are separate. We start with a free CRO audit and consultation, then send a written proposal with a clear monthly scope or a fixed-price audit.",
    },
    {
      question: "How much traffic do we need for A/B testing?",
      answer:
        "It depends on your current conversion rate and the size of change you want to detect. Lower-traffic sites can still benefit from CRO through research, usability testing, expert audits and best-practice fixes, or by testing higher in the funnel where volumes are larger. We calculate the required sample size before each test, so you know upfront how long it needs to run.",
    },
    {
      question: "How long does a CRO program take to show results?",
      answer:
        "The audit and tracking fixes typically take two to four weeks and often reveal quick wins you can ship immediately. Individual A/B tests usually run two to six weeks to reach a reliable result. A meaningful experimentation program builds over three to six months as learnings compound, and we report progress monthly against agreed conversion KPIs.",
    },
    {
      question: "What tools do you use for conversion rate optimization?",
      answer:
        "For analytics and tracking we use GA4, Google Tag Manager, server-side tagging and Looker Studio. For behavior and research we use Hotjar, Microsoft Clarity, Maze and on-site surveys. For experiments we use VWO, Optimizely, AB Tasty, or server-side testing with feature flags such as LaunchDarkly or Firebase Remote Config. We work with tools you already pay for where they fit.",
    },
    {
      question: "Will A/B testing slow down our website or affect SEO?",
      answer:
        "Done properly, no. We use asynchronous or server-side testing to avoid flicker and protect Core Web Vitals, follow Google's guidance on canonical tags and temporary redirects, and remove test code once a winner is shipped. Because our developers build the variations, we can also move winning changes into your codebase rather than leaving them running in a testing tool.",
    },
    {
      question: "Is CRO different from a website redesign?",
      answer:
        "Yes. A redesign changes many things at once and often makes it impossible to tell what helped or hurt. CRO improves an existing experience through evidence and controlled experiments, keeping what works and fixing what does not. When a redesign is needed, we use CRO research to inform it and test key pages before and after launch to protect conversions.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
