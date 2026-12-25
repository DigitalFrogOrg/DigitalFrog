import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/mobile-app-consulting",
  schemaName: "Mobile App Consulting",
  shortName: "App Consulting",
  bannerHeading: "Mobile App Consulting",
  visualChips: ["Product Strategy", "Architecture", "App Audits", "Monetization", "AI Readiness", "Roadmaps"],
  visualLabel: "Strategy · Architecture · Audits",
  hero: {
    eyebrow: "Mobile App Consulting Company",
    title: "Mobile App Consulting <span>for Smarter Product Bets</span>",
    text: "Get senior advice on what to build, which stack to choose and how to fix what is holding your app back, before you commit budget to code.",
  },
  intro: {
    heading: "Mobile App Consulting <span>That Reduces Risk</span>",
    text:
      "Digital Frog offers mobile app consulting for founders, CTOs and product leaders who need an experienced second opinion before or during a build. We help you validate the idea, shape a realistic product roadmap, choose between native and cross-platform development, and design an architecture that can grow with your users. For apps already in the market, we audit code quality, performance, security and store presence, then give you a prioritized list of fixes. Because our consultants also design and ship apps, every recommendation is grounded in what it actually takes to deliver, not in theory or slideware.",
    more:
      "Engagements range from a focused one-off audit to an ongoing advisory role alongside your team. You keep every document, diagram and recommendation we produce, and you are free to execute with us, with your own engineers or with another vendor.",
    image: {
      src: "/images/Group1707479662.webp",
      alt: "Mobile app consulting session mapping product strategy, architecture and roadmap",
    },
    points: [
      "Clear build, buy or pivot recommendations",
      "Native vs cross-platform decision, explained",
      "Prioritized audit findings you can act on",
      "Roadmaps sized to your budget and runway",
      "Independent advice, no lock-in to our build team",
    ],
  },
  services: {
    heading: "Our Mobile App <span>Consulting Services</span>",
    text: "Practical advice at the moments that shape your product: before the build, mid-flight and after launch.",
    items: [
      {
        heading: "Product Strategy & Validation",
        icon: "FiTarget",
        description:
          "We pressure-test the idea against your target users and competitors, define the core problem the app solves, and narrow the feature list to what earns adoption first, so your first release is focused and measurable.",
      },
      {
        heading: "Tech Stack & Architecture Advice",
        icon: "FiLayers",
        description:
          "Native Swift and Kotlin, Flutter or React Native, plus backend, APIs and cloud choices. We weigh performance, hiring, cost and time to market, then document an architecture your team can build on for years.",
      },
      {
        heading: "Mobile App Audits",
        icon: "FiSearch",
        description:
          "A structured review of code quality, architecture, performance, security, accessibility, analytics and App Store or Google Play listings. You receive clear findings ranked by impact and effort, with concrete next steps for each one.",
      },
      {
        heading: "Monetization & Growth Strategy",
        icon: "FiDollarSign",
        description:
          "Subscriptions, in-app purchases, freemium, ads or B2B licensing. We model the options against your audience, design paywall and onboarding experiments, and set up the analytics you need to see what actually drives revenue.",
      },
      {
        heading: "AI Readiness Assessment",
        icon: "FiCpu",
        description:
          "We identify where AI features such as smart search, personalization, assistants or on-device vision would add real value, check your data and privacy position, and recommend models and integration paths that fit your app.",
      },
      {
        heading: "Stalled Project Rescue",
        icon: "FiLifeBuoy",
        description:
          "When a build is late, over budget or stuck after a vendor change, we review the codebase and backlog, separate what can be saved from what cannot, and give you a realistic plan to reach launch.",
      },
    ],
  },
  industries: {
    heading: "Who We <span>Advise</span>",
    text: "Consulting tailored to the constraints and regulations of your sector.",
    items: [
      {
        heading: "Startups & Founders",
        icon: "FiZap",
        description: "Scope a first release that fits your runway and gives investors a credible product and technical plan.",
      },
      {
        heading: "Fintech & Payments",
        icon: "FiCreditCard",
        description: "Architecture and security guidance for apps handling payments, wallets and sensitive financial data under strict compliance rules.",
      },
      {
        heading: "Healthcare & Wellness",
        icon: "FiHeart",
        description: "Advice on HIPAA and GDPR considerations, wearable and health data integrations, and app experiences that patients find easy to trust.",
      },
      {
        heading: "Retail & E-commerce",
        icon: "FiShoppingCart",
        description: "Strategy for shopping apps, loyalty programs and checkout flows that turn mobile traffic into repeat purchases.",
      },
      {
        heading: "Education & EdTech",
        icon: "FiBookOpen",
        description: "Guidance on learning apps for students, teachers and schools, including accessibility and classroom device constraints.",
      },
      {
        heading: "Enterprise & Internal Tools",
        icon: "FiBriefcase",
        description: "Plans for field, operations and employee apps that integrate with existing systems and identity providers.",
      },
    ],
  },
  process: {
    heading: "Our Consulting <span>Approach</span>",
    text: "A short, structured engagement that ends with decisions and a plan, not a stack of slides.",
    items: [
      {
        heading: "Kickoff & Goals",
        description: "We agree on the business questions to answer, the decisions you need to make and how success will be judged.",
      },
      {
        heading: "Research & Interviews",
        description: "We speak with stakeholders, review analytics and competitors, and gather what your users and team already know.",
      },
      {
        heading: "Technical Review",
        description: "Hands-on review of code, architecture, infrastructure and store listings, or of proposed designs for a new build.",
      },
      {
        heading: "Options & Trade-offs",
        description: "We present realistic options with their cost, risk and timeline implications so you can choose with confidence.",
      },
      {
        heading: "Roadmap & Recommendations",
        description: "A prioritized roadmap, architecture notes and estimates your team or any vendor can execute against.",
      },
      {
        heading: "Ongoing Advisory",
        description: "Optional follow-up sessions, sprint reviews or fractional CTO support while the plan is put into action.",
      },
    ],
  },
  stack: {
    text: "We advise across the platforms and tools modern mobile products are built on.",
    groups: [
      { name: "Mobile platforms", items: ["Swift", "SwiftUI", "Kotlin", "Jetpack Compose", "Flutter", "React Native"] },
      { name: "Backend & cloud", items: ["Node.js", "Firebase", "Supabase", "AWS", "Google Cloud"] },
      { name: "AI & data", items: ["OpenAI API", "Claude API", "Core ML", "TensorFlow Lite", "BigQuery"] },
      { name: "Analytics & growth", items: ["Firebase Analytics", "Mixpanel", "Amplitude", "RevenueCat"] },
    ],
  },
  why: {
    heading: "Why Teams Choose Our <span>App Consultants</span>",
    text: "Advice from people who build and ship mobile apps every week.",
    items: [
      {
        heading: "Practitioners, Not Theorists",
        icon: "FiTool",
        description: "Our consultants design, build and maintain apps, so recommendations reflect real delivery effort and trade-offs.",
      },
      {
        heading: "Vendor-Neutral Advice",
        icon: "FiCompass",
        description: "We recommend what is right for your product, even when that means a smaller build or a different partner.",
      },
      {
        heading: "Decisions, Not Decks",
        icon: "FiCheckCircle",
        description: "Every engagement ends with clear choices, owners and next steps your team can act on the following week.",
      },
      {
        heading: "AI-First Perspective",
        icon: "FiCpu",
        description: "We spot where AI features genuinely help users and where they would only add cost, risk and complexity.",
      },
      {
        heading: "Full Product View",
        icon: "FiLayers",
        description: "Strategy, design, engineering, QA and growth considered together, so advice in one area does not break another.",
      },
      {
        heading: "You Own the Output",
        icon: "FiFileText",
        description: "Audit reports, architecture diagrams and roadmaps are yours to keep and share with any team or investor.",
      },
    ],
  },
  work: ["pauseitive", "ontapp", "orderpay"],
  related: [
    { href: "/mvp-development", text: "MVP Development" },
    { href: "/mobile-app-design", text: "Mobile App Design" },
    { href: "/cross-platform-app-development", text: "Cross-Platform Development" },
    { href: "/ai-app-development", text: "AI App Development" },
  ],
  cta: {
    heading: "Need a second opinion on your app?",
    text: "Tell us where you are stuck or what you are planning. We will set up a free consultation and suggest the right consulting scope.",
  },
  faqs: [
    {
      question: "What does a mobile app consultant do?",
      answer:
        "A mobile app consultant helps you make better product and technical decisions. That can mean validating an idea, defining the feature set for a first release, choosing a tech stack, reviewing architecture, auditing an existing app or planning monetization. The goal is to reduce risk and wasted spend by getting experienced input before and during the build, rather than discovering problems after launch.",
    },
    {
      question: "How much does mobile app consulting cost?",
      answer:
        "Cost depends on the scope: a focused audit of one app is smaller than a multi-week strategy and architecture engagement or an ongoing advisory role. The size of the codebase, the number of stakeholders and the depth of deliverables also matter. After a free consultation we give you a fixed, milestone-based estimate, so you know the price before any work starts.",
    },
    {
      question: "How long does a mobile app consulting engagement take?",
      answer:
        "A targeted app audit typically takes 1 to 3 weeks. A product strategy and architecture engagement for a new app usually runs 2 to 6 weeks, depending on how much research and technical review is involved. Ongoing advisory work is scheduled around your release cycle and can continue for as long as it is useful.",
    },
    {
      question: "Should I build my app native or cross-platform?",
      answer:
        "It depends on your product, team and budget. Cross-platform frameworks such as Flutter and React Native let one codebase serve iOS and Android, which often suits MVPs and content or commerce apps. Native Swift and Kotlin can be the better choice for heavy device integration, demanding graphics or platform-specific experiences. Our consultants compare both for your case and document the reasoning.",
    },
    {
      question: "What is included in a mobile app audit?",
      answer:
        "Our mobile app audit covers code quality and architecture, performance and stability, security and data handling, accessibility, analytics setup and your App Store and Google Play listings. You receive a written report with findings ranked by impact and effort, plus recommended fixes. We can then implement them, support your team while they do, or hand the report to another vendor.",
    },
    {
      question: "Can you rescue a stalled or failing app project?",
      answer:
        "Yes. We start with a short review of the codebase, backlog, infrastructure and any documentation from the previous team. You then get an honest view of what can be reused, what needs rework and what a realistic path to launch looks like. If you want, our team can take over development or work alongside your remaining engineers.",
    },
    {
      question: "Do I own the deliverables from a consulting engagement?",
      answer:
        "Yes. Reports, architecture diagrams, roadmaps, estimates and any prototypes produced during the engagement belong to you. We are happy to sign an NDA before you share sensitive details, and nothing in our consulting work ties you to using Digital Frog for development afterwards.",
    },
    {
      question: "Can you help us decide whether to add AI features to our app?",
      answer:
        "Yes. Our AI readiness assessment looks at your users, data and product goals to find features where AI clearly adds value, such as smarter search, personalization, assistants or image recognition. We also review privacy, cost per request and model options, so you can decide what to build, what to defer and what to skip.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
