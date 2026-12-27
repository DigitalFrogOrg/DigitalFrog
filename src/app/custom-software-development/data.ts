import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/custom-software-development",
  schemaName: "Custom Software Development",
  shortName: "custom software",
  bannerHeading: "Custom Software Development",
  visualChips: ["SaaS", "APIs", "Node.js", "Python", ".NET", "Kubernetes"],
  visualLabel: "SaaS · Internal tools · Integrations",
  hero: {
    eyebrow: "Custom Software Development Company",
    title: "Custom Software Development <span>Shaped Around Your Business</span>",
    text: "SaaS platforms, internal tools, integrations and modernized legacy systems, engineered for how your business actually runs, for startups and enterprises alike.",
  },
  intro: {
    heading: "Bespoke Software <span>When Off-the-Shelf Falls Short</span>",
    image: {
      src: "/images/Group1707479745.webp",
      alt: "Custom software architecture connecting a SaaS platform, internal tools and business systems",
    },
    points: [
      "Software that fits your process, not the reverse",
      "Multi-tenant SaaS built to scale",
      "Connected systems instead of manual re-keying",
      "Legacy modernized without stopping operations",
      "Full IP and source code ownership",
    ],
    text:
      "Digital Frog is a custom software development company that builds the systems businesses run on and the SaaS products they sell. That includes multi-tenant SaaS platforms with subscriptions and admin consoles, internal tools that replace spreadsheets and disconnected apps, integrations that link your ERP, CRM and payment providers, and modernization of legacy software that has become slow, risky or hard to change. We start with your workflows and data, design a maintainable architecture, then deliver in milestones so value arrives early, risk stays low and your teams can adopt the system gradually.",
    more:
      "AI is part of the toolkit where it earns its place: document processing, smart routing, forecasting and assistants grounded in your own data. Every system is documented, tested and handed over with the source code, so you keep control of your software.",
  },
  services: {
    heading: 'Our Custom Software <span style="color:#2b90c3">Development Services</span>',
    text: "Bespoke systems and SaaS products, from first architecture to long-term evolution.",
    items: [
      {
        heading: "SaaS Product Development",
        icon: "FiCloud",
        description:
          "Multi-tenant SaaS platforms with sign-up, subscription billing, team accounts, role-based permissions, admin consoles and usage analytics, architected so you can onboard new customers, plans and regions without re-engineering the core platform.",
      },
      {
        heading: "Internal Tools & Workflow Systems",
        icon: "FiSliders",
        description:
          "Operations software tailored to your process: order management, scheduling, approvals, inventory, CRM extensions and reporting, replacing spreadsheets and copy-paste work with one reliable system your teams trust and managers can report from.",
      },
      {
        heading: "Enterprise Software Development",
        icon: "FiBriefcase",
        description:
          "Line-of-business applications for larger organizations and regulated teams, with single sign-on, audit trails, granular permissions, high availability and the documentation and testing that security reviews and procurement teams expect to see.",
      },
      {
        heading: "API Development & System Integration",
        icon: "FiLink",
        description:
          "Secure REST and GraphQL APIs plus integrations with ERPs, CRMs, payment gateways, accounting and logistics platforms, so data flows automatically and reliably between systems instead of being re-keyed by hand.",
      },
      {
        heading: "Legacy Software Modernization",
        icon: "FiRefreshCw",
        description:
          "We assess aging applications, then re-platform, refactor or rebuild them step by step, moving to cloud infrastructure and modern frameworks while the existing system keeps serving users and customers until each cutover.",
      },
      {
        heading: "AI Features for Business Software",
        icon: "FiCpu",
        description:
          "Document extraction, classification, forecasting and AI assistants built directly into your business software and grounded in your own data, with permissions, logging, human review and cost controls suitable for production use.",
      },
    ],
  },
  industries: {
    heading: "Custom Software for Complex Operations",
    text: "Sectors where generic tools rarely match how the work really gets done.",
    items: [
      {
        heading: "Fintech & Payments",
        icon: "FiDollarSign",
        description:
          "Payment processing, reconciliation and ledger systems with strong audit trails, access controls and security reviews built in.",
      },
      {
        heading: "Healthcare",
        icon: "FiHeart",
        description:
          "Scheduling, records and care-coordination software designed from the start with HIPAA and GDPR requirements in mind.",
      },
      {
        heading: "Logistics & Supply Chain",
        icon: "FiTruck",
        description:
          "Dispatch, tracking, warehouse and carrier integrations that keep orders moving and shipment status visible to everyone.",
      },
      {
        heading: "Hospitality & Restaurants",
        icon: "FiCoffee",
        description:
          "Ordering, loyalty, membership and multi-location management systems connected to your POS, payments and marketing tools.",
      },
      {
        heading: "Education",
        icon: "FiBookOpen",
        description:
          "Learning management, assessment and administration platforms that serve students, teachers, staff and parents in one place.",
      },
      {
        heading: "Blockchain & Web3",
        icon: "FiBox",
        description:
          "Wallet, token and transaction platforms that combine on-chain components with conventional, auditable and secure back ends.",
      },
    ],
  },
  process: {
    text: "An engineering process designed to reduce risk on long-lived business systems.",
    items: [
      {
        heading: "Discovery & Process Mapping",
        description:
          "We study your workflows, users, data and existing systems to define what the software must change.",
      },
      {
        heading: "Architecture & Technical Plan",
        description:
          "We choose the stack, data model, integrations and hosting, and document decisions your future team can follow.",
      },
      {
        heading: "UX for Complex Workflows",
        description:
          "Interfaces designed for power users who live in the system daily, tested with the people doing the work.",
      },
      {
        heading: "Milestone-Based Development",
        description:
          "Features delivered in prioritized milestones with demos, so the most valuable parts go live first.",
      },
      {
        heading: "Quality, Security & Data Migration",
        description:
          "Automated tests, security reviews and fully rehearsed data migration from old systems before each production release.",
      },
      {
        heading: "Rollout, Training & Evolution",
        description:
          "Phased rollout, user training and ongoing support, with a roadmap for the next round of improvements.",
      },
    ],
  },
  stack: {
    text: "Proven, well-supported technologies chosen for longevity and hiring ease.",
    groups: [
      { name: "Back end", items: ["Node.js", "NestJS", "Python", "Django", ".NET", "Java"] },
      { name: "Front end", items: ["React", "Next.js", "TypeScript", "Angular"] },
      { name: "Data & messaging", items: ["PostgreSQL", "MongoDB", "Redis", "Kafka"] },
      { name: "Cloud & DevOps", items: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Terraform"] },
      { name: "AI", items: ["OpenAI API", "Claude API", "LangChain", "pgvector"] },
    ],
  },
  why: {
    heading: "Why Choose Digital Frog <span>for Custom Software</span>",
    text: "A partner for software you will depend on for years.",
    items: [
      {
        heading: "Built Around Your Workflows",
        icon: "FiTarget",
        description:
          "We map how work really happens before designing screens, so the system removes steps instead of adding them.",
      },
      {
        heading: "Architecture for the Long Run",
        icon: "FiLayers",
        description:
          "Modular design, clear boundaries and documented decisions keep the software changeable as the business evolves.",
      },
      {
        heading: "Integration Specialists",
        icon: "FiLink",
        description:
          "We connect ERPs, CRMs, payment providers and legacy databases, including older systems with little or no documentation.",
      },
      {
        heading: "Low-Risk Modernization",
        icon: "FiShield",
        description:
          "Incremental migration patterns keep your current system running until each new piece is proven in production.",
      },
      {
        heading: "Startup Speed, Enterprise Rigor",
        icon: "FiTrendingUp",
        description:
          "Lean delivery for founders, with the testing, access control and audit trails larger organizations require.",
      },
      {
        heading: "You Own Everything",
        icon: "FiFileText",
        description:
          "Source code, IP, infrastructure accounts and documentation belong to you, with a clean handover whenever you want.",
      },
    ],
  },
  work: ["orderpay", "philcoin", "classcalc"],
  related: [
    { href: "/project-rescue", text: "Project Rescue" },
    { href: "/web-app-development", text: "Web App Development" },
    { href: "/mvp-development", text: "MVP Development" },
    { href: "/ai-automation", text: "AI Automation" },
    { href: "/devops-mlops", text: "DevOps & MLOps" },
  ],
  faqs: [
    {
      question: "What is custom software development?",
      answer:
        "Custom software development is the design and engineering of software built specifically for one organization’s processes, customers or product, rather than buying a generic off-the-shelf package. It covers SaaS products you sell, internal tools your teams use, integrations between existing systems and modernized replacements for legacy applications. The result fits your workflow exactly and you own the code and IP.",
    },
    {
      question: "How much does custom software development cost?",
      answer:
        "Cost is driven by the number of user roles and workflows, the complexity of business rules, how many systems must be integrated, data migration from legacy software, and security or compliance requirements. Building in phases lets you fund the highest-value parts first. After a free consultation we give a fixed, milestone-based estimate so the scope and budget are clear before work begins.",
    },
    {
      question: "How long does it take to build custom software?",
      answer:
        "A focused internal tool or first SaaS release typically takes 3 to 6 months. Larger enterprise systems with several integrations, data migration and phased rollout usually take 6 to 12 months or more, delivered in milestones so parts of the system go live earlier. Legacy modernization is often run incrementally over several releases to avoid disrupting operations.",
    },
    {
      question: "Should I build custom software or buy an off-the-shelf product?",
      answer:
        "Buy off-the-shelf when your needs are standard and a product covers most of them at a reasonable license cost. Build custom when the process is a competitive advantage, when you are stitching together many tools with manual work, when license costs grow with headcount, or when you are creating a SaaS product to sell. A hybrid, integrating bought tools with custom pieces, is often best.",
    },
    {
      question: "Can you modernize our legacy software without downtime?",
      answer:
        "In most cases, yes. We typically use an incremental approach: placing an API layer around the old system, rebuilding modules one at a time, and routing users to each new piece once it is proven. Data migration is rehearsed in advance and runs alongside the old system. This avoids a risky single cutover and keeps the business operating throughout.",
    },
    {
      question: "What does SaaS platform development involve?",
      answer:
        "SaaS development covers multi-tenant architecture so each customer’s data stays isolated, sign-up and onboarding, subscription billing with providers such as Stripe, team accounts and permissions, admin and support tools, usage analytics, and infrastructure that scales as customers grow. Security, uptime monitoring and a reliable release process matter as much as the features customers see.",
    },
    {
      question: "Who owns the IP and source code of the software you build?",
      answer:
        "You do. Our contracts assign the intellectual property and source code to you, and we work in repositories and cloud accounts you control. We sign NDAs on request and provide documentation, architecture notes and a structured handover so an in-house team or another partner can continue the work. Ongoing support and maintenance are available if you want us to stay involved.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
