import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/ppc-management",
  schemaName: "PPC Management",
  shortName: "PPC",
  bannerHeading: "PPC Management",
  visualChips: ["Google Ads", "Microsoft Ads", "Meta Ads", "LinkedIn Ads", "TikTok Ads", "YouTube Ads"],
  visualLabel: "Search · Social · Video · Retargeting",
  hero: {
    eyebrow: "PPC Management Agency",
    title: "PPC Management Services <span>Built on Clean Data</span>",
    text: "Paid search, social and video campaigns tied to real conversions, with tracking, landing pages and creative tests built by one team that answers for cost per customer.",
  },
  intro: {
    heading: "Paid Ads That Answer <span>to Revenue, Not Clicks</span>",
    text:
      "Our PPC management services cover Google Ads, Microsoft Ads, Meta, LinkedIn, TikTok and YouTube for SaaS products, apps and digital businesses. We start where most paid accounts go wrong: measurement. Conversion tracking is rebuilt in GA4 and GTM with server-side tagging, enhanced conversions and Consent Mode v2, and offline conversions from your CRM are fed back so bidding algorithms optimize for qualified leads and paying customers instead of form fills. Then we restructure campaigns, test creative and audiences every week, and build dedicated landing pages ourselves, because we are a development studio as well as a paid ads agency.",
    more:
      "Smart Bidding and Performance Max are only as good as the signals they receive. We give them better signals, guard against wasted spend with search term and placement reviews, and report the cost per acquisition and pipeline each channel actually produces.",
    image: { src: "/images/why-choose-us.webp", alt: "Paid media specialists reviewing PPC campaign performance and conversion data" },
    points: [
      "Conversion tracking and offline imports fixed first",
      "Landing pages designed and built in-house",
      "Weekly creative and audience testing",
      "Budget moved toward the lowest cost per customer",
      "Accounts and data always owned by you",
    ],
  },
  services: {
    heading: "Our PPC Management <span>Services</span>",
    text: "Every major paid channel, managed against one set of conversion goals.",
    items: [
      {
        heading: "Google Ads Management",
        icon: "FiSearch",
        description:
          "Search, Shopping, Performance Max, Demand Gen and YouTube campaigns with tight keyword and query control, negative keyword hygiene, value-based bidding and asset testing aimed at customers who convert and stay.",
      },
      {
        heading: "Microsoft Ads",
        icon: "FiMonitor",
        description:
          "Bing and Microsoft Audience Network campaigns, often a lower-competition source of B2B and desktop buyers, with LinkedIn profile targeting and campaign imports from Google Ads adapted to each audience rather than copied blindly.",
      },
      {
        heading: "Paid Social Advertising",
        icon: "FiUsers",
        description:
          "Meta, TikTok and LinkedIn campaigns built around structured creative testing, first-party audiences and the Conversions API, with LinkedIn account and job-title targeting for B2B demand generation and focused account-based marketing programs.",
      },
      {
        heading: "Retargeting & Remarketing",
        icon: "FiRepeat",
        description:
          "Sequenced retargeting across search, display, social and video for trial users, cart abandoners and engaged visitors, with frequency caps and exclusions so you stop paying to reach people who already converted.",
      },
      {
        heading: "Conversion Tracking & Offline Conversions",
        icon: "FiCrosshair",
        description:
          "GA4 and GTM implementation, server-side tagging, enhanced conversions and CRM offline conversion imports from HubSpot or Salesforce, so every ad platform learns from qualified leads and revenue instead of raw submissions.",
      },
      {
        heading: "PPC Landing Pages & Creative",
        icon: "FiLayout",
        description:
          "Fast, message-matched landing pages built and A/B tested by our developers, plus ad copy, static and short-form video creative produced in batches with AI-assisted variation to keep testing velocity high.",
      },
    ],
  },
  industries: {
    heading: "Paid Media for <span>Tech and Digital Brands</span>",
    text: "Campaign structures that match how each business model acquires customers.",
    items: [
      {
        heading: "B2B SaaS",
        icon: "FiCloud",
        description:
          "High-intent search, competitor and LinkedIn campaigns optimized on demo and pipeline data imported from your CRM, not on form fills.",
      },
      {
        heading: "Mobile Apps",
        icon: "FiSmartphone",
        description:
          "App campaigns on Google, Meta and TikTok measured through your MMP, optimized for in-app events such as subscriptions rather than installs.",
      },
      {
        heading: "E-commerce & DTC",
        icon: "FiShoppingCart",
        description:
          "Shopping, Performance Max and Advantage+ campaigns with clean product feeds and bidding tied to margin and returning customer value.",
      },
      {
        heading: "Fintech",
        icon: "FiDollarSign",
        description:
          "Campaigns built within financial services ad policies, with careful claims review and quality-based optimization for funded accounts.",
      },
      {
        heading: "Hospitality & Local",
        icon: "FiMapPin",
        description:
          "Location-targeted search, Maps and social campaigns that drive bookings, orders and visits, measured by store or reservation data.",
      },
      {
        heading: "Education & Edtech",
        icon: "FiBookOpen",
        description:
          "Enrollment and sign-up campaigns timed to academic calendars, with audience targeting for students, parents, teachers and institutions.",
      },
    ],
  },
  process: {
    heading: "How We Run <span>Your Campaigns</span>",
    text: "Measurement first, then structure, testing and steady reallocation of budget.",
    items: [
      {
        heading: "Account & Tracking Audit",
        description: "We review account structure, wasted spend, conversion setup and landing pages, and score each issue by its likely cost.",
      },
      {
        heading: "Measurement Rebuild",
        description: "Conversion actions, server-side tags, enhanced conversions and offline imports are fixed so bidding learns from the right outcomes.",
      },
      {
        heading: "Campaign Strategy",
        description: "Channels, audiences, budgets and bidding strategies planned against your target cost per acquisition or return on ad spend.",
      },
      {
        heading: "Build & Launch",
        description: "Campaigns, creative and dedicated landing pages go live, with naming conventions and UTMs that keep reporting clean.",
      },
      {
        heading: "Test & Optimize",
        description: "Weekly reviews of search terms, placements, audiences and creative, with structured A/B tests and budget shifted to winners.",
      },
      {
        heading: "Report & Scale",
        description: "A live dashboard and monthly review of spend, conversions and pipeline, plus a plan for scaling what works.",
      },
    ],
  },
  stack: {
    text: "Ad platforms, tracking and testing tools we manage daily. Naming a tool is not a claim of partnership.",
    groups: [
      { name: "Ad platforms", items: ["Google Ads", "Microsoft Ads", "Meta Ads", "LinkedIn Ads", "TikTok Ads", "YouTube"] },
      { name: "Tracking", items: ["GA4", "Google Tag Manager", "Server-side GTM", "Meta Conversions API", "Google Merchant Center"] },
      { name: "CRM & reporting", items: ["HubSpot", "Salesforce", "Looker Studio", "BigQuery"] },
      { name: "Landing pages & testing", items: ["Next.js", "Webflow", "VWO", "Microsoft Clarity", "Hotjar"] },
    ],
  },
  why: {
    heading: "Why Choose Our <span>Paid Ads Agency</span>",
    text: "PPC management with the technical depth to fix what usually limits paid performance.",
    items: [
      {
        heading: "Tracking You Can Trust",
        icon: "FiCheckCircle",
        description: "Server-side tagging and offline conversion imports give bidding algorithms accurate signals, even with consent and browser limits.",
      },
      {
        heading: "Landing Pages in Days",
        icon: "FiZap",
        description: "Our developers build and test campaign landing pages quickly, so ad tests are never stuck waiting for a web team.",
      },
      {
        heading: "Creative Testing Discipline",
        icon: "FiPlay",
        description: "Structured creative experiments with clear hypotheses, using AI to produce variations faster while people judge quality and brand fit.",
      },
      {
        heading: "Spend Control",
        icon: "FiSliders",
        description: "Regular search term, placement and audience exclusions stop budget leaking into irrelevant clicks and low-quality inventory.",
      },
      {
        heading: "Full-Funnel Attribution",
        icon: "FiBarChart2",
        description: "Reporting that connects ad spend to qualified leads, trials, revenue and retention, not just platform-reported conversions.",
      },
      {
        heading: "Your Accounts, Your Data",
        icon: "FiLock",
        description: "Ad accounts, pixels and audiences stay in your name, with full history preserved and no hidden markups on media spend.",
      },
    ],
  },
  work: ["orderpay", "coopers-hawk", "kc-elite-marketing"],
  related: [
    { href: "/digital-marketing", text: "Digital Marketing" },
    { href: "/conversion-rate-optimization", text: "Conversion Rate Optimization" },
    { href: "/social-media-marketing", text: "Social Media Marketing" },
    { href: "/web-app-development", text: "Web App Development" },
  ],
  cta: {
    heading: "Is your ad budget working as hard as it should?",
    text: "Request a free PPC account audit. We will review tracking, structure and wasted spend and send a written proposal with clear priorities.",
  },
  faqs: [
    {
      question: "What do your PPC management services include?",
      answer:
        "Our PPC management services include account audits, conversion tracking and offline conversion setup, campaign strategy and build, keyword and audience management, bidding, ad copy and creative testing, landing page design and development, retargeting, and monthly reporting. We manage Google Ads, Microsoft Ads, Meta, LinkedIn, TikTok and YouTube, and scope each engagement to the channels that suit your goals.",
    },
    {
      question: "How much does PPC management cost?",
      answer:
        "The main drivers are the number of platforms, the markets and languages you target, how much creative and landing page work is needed, and the size and complexity of the accounts. Your media budget is billed by each platform directly, apart from what we charge to manage it. We start with a free account audit or consultation and send a written proposal with scope and KPIs.",
    },
    {
      question: "How quickly will we see results from paid ads?",
      answer:
        "Campaigns usually start producing measurable conversions within the first few weeks after launch. Smart Bidding and Performance Max often need several weeks of conversion data to stabilize, so the first one to three months focus on learning and structured testing. We report early metrics weekly and share clear decisions about what to scale or cut.",
    },
    {
      question: "Google Ads or Meta Ads: which is better for my business?",
      answer:
        "They do different jobs. Google Ads captures people already searching for a solution, which suits high-intent B2B and service offers. Meta, TikTok and other social platforms create demand by reaching people before they search, which suits consumer products, apps and strong visual offers. Most growing businesses use both, and we split budget based on measured cost per customer.",
    },
    {
      question: "Why do offline conversions matter for B2B PPC?",
      answer:
        "A form fill is not a customer. By importing CRM stages such as qualified lead, opportunity and closed deal back into Google Ads, Microsoft Ads, Meta and LinkedIn, we let bidding algorithms optimize for the leads that become revenue. This usually shifts spend away from cheap, low-quality leads toward the searches and audiences that actually produce pipeline.",
    },
    {
      question: "Do you create the ads and landing pages?",
      answer:
        "Yes. We write ad copy, produce static and short-form video creative, and design and build dedicated landing pages in-house. Having designers and developers on the same team as the PPC specialists means we can test a new offer or page within days, keep message match tight and fix page speed issues that hurt Quality Score.",
    },
    {
      question: "Who owns the ad accounts and data?",
      answer:
        "You do. We work inside ad accounts, analytics properties and tag containers owned by your business, or set them up in your name if you are starting fresh. All campaign history, audiences and conversion data stay with you, and media spend is billed by the platforms directly to you without markup.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
