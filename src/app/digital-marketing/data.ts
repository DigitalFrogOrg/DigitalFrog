import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/digital-marketing",
  schemaName: "Digital Marketing",
  shortName: "Marketing",
  bannerHeading: "Digital Marketing",
  visualChips: ["GA4", "Google Ads", "Meta Ads", "LinkedIn Ads", "HubSpot", "Looker Studio"],
  visualLabel: "Strategy · Channels · Analytics · AI",
  hero: {
    eyebrow: "Digital Marketing Agency",
    title: "Digital Marketing Agency <span>for Tech Companies</span>",
    text: "Full-funnel growth for SaaS, apps and digital businesses: search, paid, social, content and lifecycle, run by a team that can also fix your site, tracking and landing pages.",
  },
  intro: {
    heading: "Product-Led Growth, <span>Run by Engineers and Marketers</span>",
    text:
      "Digital Frog is a digital marketing agency for tech companies, SaaS products, mobile apps and digital businesses. We plan the full funnel, from the first search or scroll to activation, retention and expansion, and run the channels that move it: SEO and AI search, paid media, social, content, email and app store optimization. Every program starts with clean measurement in GA4, GTM and server-side tracking, so budget decisions rest on real conversion data rather than platform-reported vanity metrics. Because we also build products, we ship the landing pages, site speed fixes and tracking changes ourselves.",
    more:
      "That removes the most common bottleneck in growth teams: waiting weeks for a developer to add a tag, fix a template or launch a test page. We use AI where it saves real time, in research, creative variation, reporting and automation, and keep people accountable for strategy and quality.",
    image: { src: "/images/marketing-team.webp", alt: "Digital Frog marketing team planning a full-funnel growth strategy around analytics dashboards" },
    points: [
      "One plan across search, paid, social and lifecycle",
      "GA4, GTM and server-side tracking set up first",
      "Landing pages and site fixes shipped in-house",
      "AI-assisted research, creative and reporting",
      "Clear KPIs and a dashboard you can check anytime",
    ],
  },
  services: {
    heading: "Our Digital Marketing <span>Services</span>",
    text: "Each channel is planned against one funnel and one set of KPIs, so spend goes where it compounds.",
    items: [
      {
        heading: "SEO & AI Search",
        icon: "FiSearch",
        description:
          "Technical SEO, content strategy and link earning that grow organic visibility, plus optimization for Google AI Overviews, ChatGPT and Perplexity so your product is cited when buyers ask AI assistants for recommendations.",
      },
      {
        heading: "Paid Media & PPC",
        icon: "FiTarget",
        description:
          "Google, Microsoft, Meta, LinkedIn and TikTok campaigns built on accurate conversion tracking, with structured creative testing, offline conversion imports and budget shifted toward the audiences that turn into paying customers.",
      },
      {
        heading: "Social Media Marketing",
        icon: "FiShare2",
        description:
          "Channel strategy, short-form video, community management and paid social for B2B and consumer brands, with LinkedIn programs for founders and sales teams that want to build demand before the first sales call.",
      },
      {
        heading: "Content Marketing",
        icon: "FiFileText",
        description:
          "Product-led articles, comparison pages, guides and case studies written for search intent and sales enablement, researched with AI tools and reviewed by people who understand your product, your buyers and your category.",
      },
      {
        heading: "Email & Lifecycle Marketing",
        icon: "FiMail",
        description:
          "Onboarding, activation, nurture and win-back journeys in HubSpot, Klaviyo or Customer.io, triggered by real product events so messages reach users at the moment they are most likely to act or upgrade.",
      },
      {
        heading: "ASO & Conversion Optimization",
        icon: "FiSliders",
        description:
          "App store optimization for the App Store and Google Play, plus landing page and onboarding experiments in VWO or Optimizely, so the traffic you already pay for converts into more installs, trials and sign-ups.",
      },
    ],
  },
  industries: {
    heading: "Who We <span>Grow</span>",
    text: "Marketing programs shaped around how each type of tech business acquires and keeps customers.",
    items: [
      {
        heading: "B2B SaaS",
        icon: "FiCloud",
        description:
          "Demand generation, product-led trial funnels and pipeline attribution that connect marketing activity to qualified opportunities and revenue in your CRM.",
      },
      {
        heading: "Mobile Apps",
        icon: "FiSmartphone",
        description:
          "Install campaigns, store listing optimization and lifecycle messaging focused on retained, engaged users rather than cheap downloads that churn in a week.",
      },
      {
        heading: "E-commerce & DTC",
        icon: "FiShoppingCart",
        description:
          "Shopping and Performance Max campaigns, Klaviyo flows and paid social creative testing tied to contribution margin and repeat purchase rates.",
      },
      {
        heading: "Fintech & Payments",
        icon: "FiDollarSign",
        description:
          "Compliant messaging, trust-building content and carefully tracked acquisition funnels for regulated products where every claim needs review.",
      },
      {
        heading: "Healthtech",
        icon: "FiHeart",
        description:
          "Privacy-aware tracking, HIPAA- and GDPR-conscious data handling and patient or clinician education content that builds credibility over time.",
      },
      {
        heading: "Startups & Product Launches",
        icon: "FiZap",
        description:
          "Launch plans, positioning, early channel testing and measurement foundations for teams finding their first repeatable acquisition channel.",
      },
    ],
  },
  process: {
    heading: "How We Run <span>Your Growth Program</span>",
    text: "A repeatable operating rhythm: measure, prioritize, ship, learn and reallocate.",
    items: [
      {
        heading: "Audit & Discovery",
        description: "We review your analytics, channels, site, funnel and competitors, then agree on goals, KPIs and what counts as a conversion.",
      },
      {
        heading: "Measurement Foundation",
        description: "GA4, GTM, Consent Mode v2, server-side tagging and CRM integration set up so every later decision rests on trustworthy data.",
      },
      {
        heading: "Strategy & Channel Plan",
        description: "A prioritized roadmap of channels, audiences, messaging and experiments, sized to your budget and the stage of your product.",
      },
      {
        heading: "Launch & Build",
        description: "Campaigns, content, landing pages and automations go live, with our developers shipping any site or tracking changes directly.",
      },
      {
        heading: "Test & Optimize",
        description: "Weekly creative, audience and landing page tests, with budget moved toward what drives qualified pipeline, trials or retained users.",
      },
      {
        heading: "Report & Scale",
        description: "A live Looker Studio dashboard and monthly review covering results, learnings and the next quarter of priorities.",
      },
    ],
  },
  stack: {
    text: "Real platforms we work in every day. Naming a tool is not a claim of partnership.",
    groups: [
      { name: "Analytics & tracking", items: ["GA4", "Google Tag Manager", "Server-side GTM", "Search Console", "Looker Studio", "Microsoft Clarity"] },
      { name: "Advertising", items: ["Google Ads", "Microsoft Ads", "Meta Ads", "LinkedIn Ads", "TikTok Ads"] },
      { name: "SEO & research", items: ["Semrush", "Ahrefs", "Screaming Frog", "AppTweak"] },
      { name: "CRM & automation", items: ["HubSpot", "Klaviyo", "Customer.io", "Mailchimp"] },
      { name: "Testing & UX", items: ["VWO", "Optimizely", "Hotjar"] },
    ],
  },
  why: {
    heading: "Why Tech Teams <span>Choose Us</span>",
    text: "A marketing partner that understands products, code and data, not just channels.",
    items: [
      {
        heading: "No Developer Bottleneck",
        icon: "FiCode",
        description: "Our engineers ship landing pages, tags, schema and speed fixes, so experiments launch in days instead of waiting on a backlog.",
      },
      {
        heading: "Measurement Before Spend",
        icon: "FiBarChart2",
        description: "We fix tracking, consent and attribution first, so you can trust which channels actually produce customers.",
      },
      {
        heading: "Built for Tech Products",
        icon: "FiCpu",
        description: "We understand trials, activation, churn and app store dynamics, and plan campaigns around product metrics, not only clicks.",
      },
      {
        heading: "AI Where It Helps",
        icon: "FiZap",
        description: "AI speeds up research, creative variations, reporting and automation, while experienced people own strategy, brand voice and final quality.",
      },
      {
        heading: "Honest Reporting",
        icon: "FiEye",
        description: "One dashboard, plain-English monthly reviews and clear explanations of what worked, what did not and what we will change.",
      },
      {
        heading: "You Own Everything",
        icon: "FiLock",
        description: "Ad accounts, analytics properties, content and data stay in your name, so nothing is lost if we ever part ways.",
      },
    ],
  },
  work: ["kc-elite-marketing", "pauseitive", "orderpay"],
  related: [
    { href: "/ai-marketing", text: "AI Marketing" },
    { href: "/seo-services", text: "SEO Services" },
    { href: "/ppc-management", text: "PPC Management" },
    { href: "/social-media-marketing", text: "Social Media Marketing" },
    { href: "/content-marketing", text: "Content Marketing" },
  ],
  cta: {
    heading: "Ready to build a growth engine that compounds?",
    text: "Book a free marketing audit. We will review your tracking, channels and funnel and send a written proposal with priorities and KPIs.",
  },
  faqs: [
    {
      question: "What does a digital marketing agency do for a SaaS or app company?",
      answer:
        "A digital marketing agency plans and runs the channels that bring in and keep customers: search, paid media, social, content, email and app store optimization. For SaaS and apps, that means focusing on trials, activations and retained users rather than raw traffic. We also set up the analytics and attribution that show which activity produces revenue, and we build the landing pages and tracking changes ourselves.",
    },
    {
      question: "How much do digital marketing services cost?",
      answer:
        "Cost depends on the number of channels, the markets and languages you target, content volume and how much ad spend we manage. Ad spend is paid directly to the platforms and is separate from our management fee. We start with a free audit or consultation, then send a written proposal with scope, deliverables and KPIs so you know exactly what you are paying for.",
    },
    {
      question: "How long does it take to see results from digital marketing?",
      answer:
        "Paid media can generate measurable leads or installs within the first few weeks once tracking is in place, though optimization continues for months. SEO and content typically take three to six months to show meaningful organic growth, and longer in competitive categories. We share early indicators such as rankings, engagement and conversion rates so you can see progress before the bigger results arrive.",
    },
    {
      question: "How do you measure and report marketing performance?",
      answer:
        "We agree on KPIs at the start, such as qualified leads, trials, activations, cost per acquisition or pipeline. We then track them through GA4, GTM, server-side tagging and your CRM, and present them in a live Looker Studio dashboard. Each month we review results, explain what changed and set the next priorities. Attribution is reported honestly, including its limits.",
    },
    {
      question: "Why choose a digital marketing agency that is also a development studio?",
      answer:
        "Most marketing teams lose time waiting for developers to add tracking, fix page speed or build a new landing page. Our engineers handle those changes directly, so tests launch faster and technical SEO issues get fixed rather than just reported. It also means we understand how your product works, which leads to sharper messaging and better funnel decisions.",
    },
    {
      question: "How does Consent Mode v2 and privacy affect our marketing?",
      answer:
        "Privacy rules such as GDPR and browser tracking limits reduce the data ad platforms receive. We implement Google Consent Mode v2, a compliant consent banner, server-side tagging and first-party data capture so you keep as much measurable signal as the law allows. Better signal means smarter bidding and more reliable attribution.",
    },
    {
      question: "Do we keep ownership of our ad accounts, data and content?",
      answer:
        "Yes. Ad accounts, GA4 properties, Tag Manager containers, CRM data and all content are created in your name or transferred to you. We work with access you grant, and you can remove it at any time. Nothing we produce is locked behind our own accounts.",
    },
    {
      question: "Can you work alongside our in-house marketing team?",
      answer:
        "Yes. Many clients keep strategy or brand in-house and bring us in for specific channels, technical SEO, tracking, paid media management or extra content capacity. We agree on ownership and handoffs at the start, work in your tools and join your planning rhythm, so we add capacity without creating a parallel team.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
