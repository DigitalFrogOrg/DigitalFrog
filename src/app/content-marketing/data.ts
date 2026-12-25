import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/content-marketing",
  schemaName: "Content Marketing Services",
  shortName: "Content Marketing",
  bannerHeading: "Content Marketing",
  visualChips: ["SEO Content", "Case Studies", "Thought Leader", "Video", "Podcasts", "AI Search"],
  visualLabel: "Strategy · Content · Distribution · AI search",
  hero: {
    eyebrow: "Content Marketing Agency",
    title: "Content Marketing Services <span>for Tech and SaaS Brands</span>",
    text: "Strategy, SEO content, case studies and thought leadership written by people who understand software, then distributed where your buyers and AI search engines will find it.",
  },
  intro: {
    heading: "Content Marketing <span>That Earns Pipeline</span>",
    text:
      "Digital Frog is a content marketing agency for tech companies, apps and SaaS products. We plan content around the questions your buyers actually ask, then produce search-led articles, product comparisons, case studies, founder thought leadership, video and podcast episodes that answer them in depth. Because we build software ourselves, our writers and editors can explain APIs, integrations and technical trade-offs accurately, without needing a week of hand-holding from your engineers. Every piece is mapped to a funnel stage and a measurable goal, from organic sign-ups to sales-assisted demos, and tracked in GA4 and your CRM.",
    more:
      "We use AI to speed up research, outlines and repurposing, but every piece is shaped, fact-checked and edited by a human who owns it. Content is also structured to be cited by Google AI Overviews, ChatGPT and Perplexity, not just ranked in classic search results.",
    image: {
      src: "/images/content-writing.webp",
      alt: "Content writer drafting a technical article on a laptop as part of a B2B content marketing plan",
    },
    points: [
      "Editorial strategy tied to pipeline, not word counts",
      "Writers who understand software and APIs",
      "AI-assisted workflow, human editors on every piece",
      "Built to be cited by AI Overviews and ChatGPT",
      "Reporting in GA4, Search Console and your CRM",
    ],
  },
  services: {
    heading: "Our Content Marketing <span>Services</span>",
    text: "Everything needed to plan, produce, publish and distribute content that moves buyers forward.",
    items: [
      {
        heading: "Content Strategy & Editorial Planning",
        icon: "FiCompass",
        description:
          "Audience and competitor research, topic clusters mapped to the buyer journey, and a prioritized editorial calendar. You get a clear plan for what to publish, why it matters, which keyword or question it targets and how it will be measured.",
      },
      {
        heading: "SEO Content Writing",
        icon: "FiFileText",
        description:
          "In-depth articles, landing pages, glossaries and comparison pages written from search intent and real subject knowledge. Each brief covers entities, internal links, schema and structure so pages can rank and stay useful long after publishing.",
      },
      {
        heading: "Thought Leadership & Case Studies",
        icon: "FiAward",
        description:
          "Founder and CTO bylines, opinion pieces, technical deep-dives and customer stories built from interviews with your team. We turn expertise that lives in people's heads into content sales teams can share and prospects trust.",
      },
      {
        heading: "Video & Podcast Content",
        icon: "FiPlay",
        description:
          "Product explainers, demo walkthroughs, short-form clips and podcast production from planning and scripting to editing and show notes. One recording is repurposed into articles, social posts and email content so each session goes further.",
      },
      {
        heading: "Content Distribution & Repurposing",
        icon: "FiShare2",
        description:
          "A distribution plan for every asset across LinkedIn, newsletters, communities, partners and paid amplification. We adapt long-form pieces into threads, carousels, snippets and sales enablement material so good content reaches the people it was written for.",
      },
      {
        heading: "Content for AI Search (GEO)",
        icon: "FiCpu",
        description:
          "Generative engine optimization for Google AI Overviews, ChatGPT and Perplexity: clear answers, structured data, original insight, consistent entity information and fresh updates that make your pages easy for AI assistants to quote and cite.",
      },
    ],
  },
  industries: {
    heading: "Who We Create Content For",
    text: "Markets where buyers research deeply before they talk to sales.",
    items: [
      {
        heading: "B2B SaaS",
        icon: "FiCloud",
        description:
          "Comparison pages, use-case content and product-led tutorials that support free trials, demos and expansion revenue.",
      },
      {
        heading: "Mobile Apps",
        icon: "FiSmartphone",
        description:
          "Blog, help center and launch content that supports app store discovery, onboarding and long-term user retention.",
      },
      {
        heading: "Fintech & Payments",
        icon: "FiDollarSign",
        description:
          "Accurate, compliance-aware content that explains complex financial products clearly and builds trust with cautious, research-heavy buyers.",
      },
      {
        heading: "AI & Developer Tools",
        icon: "FiTerminal",
        description:
          "Technical tutorials, documentation-led content and engineering blogs written for developers and ML teams who spot fluff instantly.",
      },
      {
        heading: "EdTech",
        icon: "FiBookOpen",
        description:
          "Content for schools, teachers, learners and parents that answers practical questions and drives qualified sign-ups.",
      },
      {
        heading: "Hospitality & Consumer Brands",
        icon: "FiCoffee",
        description:
          "Location pages, menus, guides and seasonal campaigns that bring local and online customers to your brand.",
      },
    ],
  },
  process: {
    heading: "How We Run <span>Your Content Program</span>",
    text: "A repeatable editorial engine with clear ownership and reporting at every stage.",
    items: [
      {
        heading: "Audit & Research",
        description: "We review existing content, rankings, AI search visibility, competitors and customer questions to find the biggest gaps.",
      },
      {
        heading: "Strategy & Calendar",
        description: "Topic clusters, formats and a prioritized calendar, each piece linked to a funnel stage and a KPI.",
      },
      {
        heading: "Briefs & Interviews",
        description: "Detailed briefs and short interviews with your experts so content carries real insight, not rewritten search results.",
      },
      {
        heading: "Create & Edit",
        description: "AI-assisted research and drafting, then human writing, fact-checking, editing and design before anything goes live.",
      },
      {
        heading: "Publish & Distribute",
        description: "On-page SEO, schema, internal linking and a distribution plan across owned, earned and paid channels.",
      },
      {
        heading: "Measure & Refresh",
        description: "Monthly dashboards on traffic, citations, leads and revenue influence, plus updates to content that is slipping.",
      },
    ],
  },
  stack: {
    text: "The research, writing, publishing and analytics tools behind our content work.",
    groups: [
      { name: "Research & SEO", items: ["Semrush", "Ahrefs", "Google Search Console", "AlsoAsked", "Clearscope"] },
      { name: "Writing & AI", items: ["Google Docs", "Notion", "ChatGPT", "Claude", "Grammarly"] },
      { name: "Publishing", items: ["WordPress", "Webflow", "Contentful", "Sanity", "Next.js"] },
      { name: "Video & audio", items: ["Descript", "Riverside", "Adobe Premiere Pro", "Canva"] },
      { name: "Analytics", items: ["GA4", "Looker Studio", "HubSpot", "Microsoft Clarity"] },
    ],
  },
  why: {
    heading: "Why Teams Choose Our <span>Content Team</span>",
    text: "A content partner that understands products, not just keywords.",
    items: [
      {
        heading: "Technical Fluency",
        icon: "FiCode",
        description: "We build apps and SaaS products, so we can write accurately about architecture, integrations and developer workflows.",
      },
      {
        heading: "Human-Edited AI Workflow",
        icon: "FiEdit3",
        description: "AI speeds up research and repurposing, while experienced editors own accuracy, voice and originality on every piece.",
      },
      {
        heading: "Built for AI Search",
        icon: "FiCpu",
        description: "Content is structured to be quoted by AI Overviews, ChatGPT and Perplexity as well as ranked in classic results.",
      },
      {
        heading: "Developers on Hand",
        icon: "FiTool",
        description: "Our engineers fix templates, schema, page speed and CMS issues, so publishing never waits on a dev backlog.",
      },
      {
        heading: "Measured on Business Outcomes",
        icon: "FiBarChart2",
        description: "We report on sign-ups, demos and pipeline influenced, tracked through GA4 and your CRM, not page views alone.",
      },
      {
        heading: "Your Voice, Your IP",
        icon: "FiLock",
        description: "You own every draft, asset and recording, and we document your tone so content stays consistent as it scales.",
      },
    ],
  },
  work: ["kc-elite-marketing", "pauseitive", "classcalc"],
  related: [
    { href: "/seo-services", text: "SEO Services" },
    { href: "/social-media-marketing", text: "Social Media Marketing" },
    { href: "/email-marketing", text: "Email Marketing" },
    { href: "/digital-marketing", text: "Digital Marketing" },
  ],
  cta: {
    heading: "Ready to build a content engine that compounds?",
    text: "Book a free content audit. We will review what you have, where competitors and AI answers are winning, and send a written proposal.",
  },
  faqs: [
    {
      question: "How much do content marketing services cost?",
      answer:
        "Cost depends on how many pieces you need each month, the formats involved (articles, case studies, video or podcasts), how technical the subject is, how much expert interviewing is required, and whether distribution or paid amplification is included. We start with a free content audit and consultation, then send a written proposal with a clear monthly scope so you know exactly what is being produced.",
    },
    {
      question: "How long does content marketing take to show results?",
      answer:
        "Distribution-led pieces such as case studies and thought leadership can support sales conversations within weeks. Search-led content typically takes three to six months to build meaningful organic visibility, depending on your domain's authority and competition. We share leading indicators early, such as impressions, AI search citations and engagement, so you can see progress before traffic and leads fully mature.",
    },
    {
      question: "Do you use AI to write content?",
      answer:
        "We use AI where it genuinely helps: research, outlines, transcription, first drafts of repurposed formats and quality checks. Every published piece is then written or substantially edited by a human editor who checks facts, adds original insight from your team and keeps your voice consistent. We never publish unreviewed AI output, because it rarely ranks, rarely gets cited and rarely convinces buyers.",
    },
    {
      question: "How do you optimize content for AI search like ChatGPT and Google AI Overviews?",
      answer:
        "We write clear, direct answers near the top of pages, support claims with original data or expert input, use structured data and consistent entity information, and keep key pages updated. We also check how your brand appears in AI Overviews, ChatGPT and Perplexity answers for priority questions and track those citations alongside classic rankings.",
    },
    {
      question: "What is the difference between your content marketing and SEO services?",
      answer:
        "SEO services focus on how search engines crawl, understand and rank your site: technical fixes, site architecture, on-page optimization and authority building. Content marketing focuses on planning, creating and distributing the assets buyers consume, including case studies, video and thought leadership that may never target a keyword. Most clients combine both, and our teams share one strategy so they never compete.",
    },
    {
      question: "How do you measure content marketing ROI?",
      answer:
        "We agree KPIs per content type up front, then track them in a Looker Studio dashboard built on GA4, Search Console and your CRM. That includes organic traffic and rankings, AI search citations, engagement, newsletter sign-ups, demo requests and pipeline influenced by content. Attribution is never perfect, so we show both first-touch and assisted conversions to give a fair picture.",
    },
    {
      question: "Who owns the content you create?",
      answer:
        "You do. All articles, graphics, video, audio files and source documents are yours once delivered, and they live in your CMS, drive and accounts rather than ours. We also hand over the editorial calendar, briefs and a tone-of-voice guide, so your team or any future partner can continue the program without starting from scratch.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
