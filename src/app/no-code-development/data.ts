import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/no-code-development",
  schemaName: "No-Code & Low-Code Development",
  shortName: "no-code",
  bannerHeading: "No-Code / Low-Code Development",
  visualChips: ["Bubble", "FlutterFlow", "Webflow", "Airtable", "Zapier", "Make"],
  visualLabel: "Apps · Automations · Internal tools",
  hero: {
    eyebrow: "No-Code & Low-Code Development Agency",
    title: "No-Code Development <span>Built Like Real Software</span>",
    text: "We build apps, internal tools and automations on Bubble, FlutterFlow, Webflow, Airtable, Zapier and Make, structured so they scale, and plan the move to custom code when you outgrow them.",
  },
  intro: {
    heading: "No-Code and Low-Code, <span>Done With an Engineer’s Discipline</span>",
    image: {
      src: "/images/Group2235467.webp",
      alt: "Visual no-code app builder canvas connected to databases and workflow automations",
    },
    points: [
      "Working product in weeks, not quarters",
      "Clean data models that survive growth",
      "Automations that replace manual busywork",
      "Your team trained to make everyday edits",
      "A clear path to custom code when needed",
    ],
    text:
      "Digital Frog is a no-code development agency for founders and operations teams who need results quickly. We use visual platforms such as Bubble for web apps, FlutterFlow for mobile apps, Webflow for sites and content, Airtable as a flexible database, and Zapier or Make to connect the tools you already pay for. Because we are also a full custom software studio, we design data structures, privacy rules and workflows the way an engineer would, which is what keeps low-code development from turning into an unmaintainable tangle of workflows six months later.",
    more:
      "We also tell you when a platform will hold you back. If pricing, performance, compliance or ownership starts to bite, we plan a staged migration to custom code that keeps your data and your users intact, starting with the parts of the product under the most strain.",
  },
  services: {
    heading: 'Our No-Code & Low-Code <span style="color:#2b90c3">Development Services</span>',
    text: "Visual-platform builds and automations scoped to a clear business goal.",
    items: [
      {
        heading: "Bubble Web App Development",
        icon: "FiGrid",
        description:
          "Marketplaces, SaaS products, client portals and booking platforms built in Bubble, with a well-structured database, privacy rules, reusable elements and API connections that keep the app maintainable as features pile up.",
      },
      {
        heading: "FlutterFlow Mobile Apps",
        icon: "FiSmartphone",
        description:
          "iOS and Android apps designed visually in FlutterFlow on Firebase or Supabase, with custom Flutter code where needed and exportable source, so you can publish to the stores fast and keep full code ownership.",
      },
      {
        heading: "Webflow Sites & Content Platforms",
        icon: "FiLayout",
        description:
          "Marketing sites, landing pages and CMS-driven content hubs in Webflow that your marketing team can update without a developer, connected to forms, CRMs, SEO settings and analytics from the day you launch.",
      },
      {
        heading: "Internal Tools on Airtable & Softr",
        icon: "FiDatabase",
        description:
          "Operational databases, approval flows and team dashboards built on Airtable with Softr or Glide front ends, replacing scattered spreadsheets with one source of truth and the right access for each role.",
      },
      {
        heading: "Workflow Automation with Zapier, Make & n8n",
        icon: "FiRepeat",
        description:
          "Multi-step automations that move data between your CRM, email, payments and project tools, including AI steps for classifying, summarizing or drafting, with logging and error alerts so nothing fails silently.",
      },
      {
        heading: "No-Code to Custom Code Migration",
        icon: "FiCode",
        description:
          "When a platform caps your growth, we audit what you have, migrate data and users, and rebuild the critical pieces in React, Flutter or Node.js in stages, so the business keeps running throughout.",
      },
    ],
  },
  industries: {
    heading: "Who Gets the Most From No-Code",
    text: "Teams that need to move fast with budgets that reward focus.",
    items: [
      {
        heading: "Early-Stage Startups",
        icon: "FiZap",
        description:
          "Founders validating demand with a working product before raising a round or hiring a full engineering team.",
      },
      {
        heading: "Agencies & Professional Services",
        icon: "FiBriefcase",
        description:
          "Client portals, intake forms and project trackers that replace long email threads and fragile shared spreadsheets.",
      },
      {
        heading: "Marketplaces & Communities",
        icon: "FiUsers",
        description:
          "Two-sided platforms with profiles, listings, messaging and payments, launched quickly to test whether both sides show up.",
      },
      {
        heading: "Operations & Back Office",
        icon: "FiSettings",
        description:
          "Inventory, approvals, onboarding and reporting workflows automated across the tools your teams already use every day.",
      },
      {
        heading: "Education & Training",
        icon: "FiBookOpen",
        description:
          "Course portals, cohort management and member areas that non-technical staff can update and run themselves.",
      },
      {
        heading: "Marketing Teams",
        icon: "FiTrendingUp",
        description:
          "Campaign sites, lead routing and reporting automations shipped quickly, without waiting on the engineering roadmap.",
      },
    ],
  },
  process: {
    text: "Speed comes from choosing the right platform and scoping tightly, not from skipping steps.",
    items: [
      {
        heading: "Fit Check & Platform Choice",
        description:
          "We test your requirements against platform limits on pricing, scale, compliance and ownership before recommending one.",
      },
      {
        heading: "Scope & Data Model",
        description:
          "We define core user journeys and design the database structure that every screen and automation will depend on.",
      },
      {
        heading: "Visual Prototype",
        description:
          "A clickable version of key screens in the chosen tool, reviewed with you and a few real users.",
      },
      {
        heading: "Build & Integrate",
        description:
          "Short sprints to build features, privacy rules and integrations, with progress you can click through every week.",
      },
      {
        heading: "Test, Launch & Train",
        description:
          "Workflow and permission testing, go-live, and hands-on training so your team can manage routine changes.",
      },
      {
        heading: "Iterate or Graduate",
        description:
          "Ongoing improvements on the platform, or a planned migration to custom code once usage justifies it.",
      },
    ],
  },
  stack: {
    text: "Mature visual platforms, chosen for each job and connected by APIs.",
    groups: [
      { name: "App builders", items: ["Bubble", "FlutterFlow", "Glide", "Softr", "Retool"] },
      { name: "Websites & CMS", items: ["Webflow", "Framer"] },
      { name: "Data & back end", items: ["Airtable", "Xano", "Supabase", "Firebase"] },
      { name: "Automation & AI", items: ["Zapier", "Make", "n8n", "OpenAI API", "Claude API"] },
    ],
  },
  why: {
    heading: "Why Choose Our <span>No-Code Team</span>",
    text: "A no-code partner that can also write code, which changes the outcome.",
    items: [
      {
        heading: "Engineers Behind the Canvas",
        icon: "FiTerminal",
        description:
          "Developers who understand databases and APIs, so your no-code build follows sound architecture from day one.",
      },
      {
        heading: "Platform-Neutral Advice",
        icon: "FiCompass",
        description:
          "We recommend the tool that fits your use case and budget, and say when custom code is the smarter choice.",
      },
      {
        heading: "Built-In Escape Route",
        icon: "FiGitBranch",
        description:
          "Data models and integrations designed so moving to custom code later is a migration, not a restart.",
      },
      {
        heading: "Automation With AI Steps",
        icon: "FiCpu",
        description:
          "Workflows that use AI to sort, summarize and draft, with human review where accuracy really matters.",
      },
      {
        heading: "Security and Privacy Rules",
        icon: "FiShield",
        description:
          "Proper privacy rules, role-based access and API key handling, which many quick no-code builds skip.",
      },
      {
        heading: "Your Team Stays in Control",
        icon: "FiSliders",
        description:
          "Documentation and training so your staff can edit content and simple logic without calling us each time.",
      },
    ],
  },
  work: ["kc-elite-marketing", "pauseitive", "ontapp"],
  related: [
    { href: "/project-rescue", text: "Project Rescue" },
    { href: "/mvp-development", text: "MVP Development" },
    { href: "/ai-automation", text: "AI Automation" },
    { href: "/custom-software-development", text: "Custom Software Development" },
  ],
  faqs: [
    {
      question: "What is no-code and low-code development?",
      answer:
        "No-code development uses visual builders to create apps, websites and automations without writing traditional code, using tools such as Bubble, Webflow, Airtable and Zapier. Low-code development uses similar visual tools but allows custom code for complex logic, as in FlutterFlow or Retool. Both shorten build time significantly, but results still depend on sound data modeling, security rules and planning.",
    },
    {
      question: "How much does no-code app development cost?",
      answer:
        "No-code development usually costs noticeably less than a fully custom build, but the price depends on the number of screens and user roles, the complexity of workflows, integrations and payments, and the platform’s subscription tier. Remember to budget for ongoing platform fees as well. After a free consultation we give you a fixed, milestone-based estimate for the build.",
    },
    {
      question: "How fast can you build an app with no-code tools?",
      answer:
        "A clickable prototype can be ready in one to two weeks. Most production no-code apps, such as a marketplace, client portal or internal tool, take 3 to 8 weeks depending on scope and integrations. Simple automations between existing tools can often go live within days. Clear scoping up front is what keeps these timelines realistic.",
    },
    {
      question: "Can a no-code app scale as my business grows?",
      answer:
        "Up to a point, and further than many people expect when the database and workflows are designed well. Limits tend to appear with very high traffic, heavy data processing, strict compliance needs or rising platform fees. We design for growth on the platform and monitor these signals, so you know early when it is time to plan a move to custom code.",
    },
    {
      question: "When should I move from no-code to custom code?",
      answer:
        "Consider custom code when performance or platform pricing hurts as usage grows, when you need features the platform cannot support, when investors or enterprise customers ask about code ownership and security, or when compliance requires full control of hosting. We migrate in stages, keeping data and users intact, often rebuilding the most demanding parts first.",
    },
    {
      question: "Do I own my no-code app and its data?",
      answer:
        "You own your data and your account, and we set everything up under your name. Code ownership varies by platform: FlutterFlow lets you export Flutter source code, while Bubble and Webflow apps run only on their own hosting. We explain these trade-offs before you choose, so there are no surprises if you later want to switch.",
    },
    {
      question: "Are no-code apps secure?",
      answer:
        "Major platforms provide solid infrastructure, encryption and authentication, but many security problems come from how an app is configured, such as missing privacy rules or exposed API keys. We set up role-based access, data privacy rules and secure integrations, and review them before launch. For regulated data such as health records, we check platform compliance options carefully first.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
