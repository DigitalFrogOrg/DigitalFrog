import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/project-rescue",
  schemaName: "Software Project Rescue",
  shortName: "Project Rescue",
  bannerHeading: "Software Project Rescue",
  visualChips: ["Code audit", "Security fixes", "Testing", "CI/CD", "App Store", "Go live"],
  visualLabel: "Audit · Stabilize · Launch · Automate",
  hero: {
    eyebrow: "Software & App Project Rescue",
    title: "Stuck Software Project? <span>We Take It Live</span>",
    text: "Your developer disappeared, the agency went quiet or the AI-built prototype won't survive real users. We audit what you have, tell you honestly whether to rescue or rebuild, then finish, test and launch it on a fixed quote.",
  },
  intro: {
    heading: "Rescue What You Have, <span>Launch What You Need</span>",
    points: [
      "Honest rescue-or-rebuild recommendation",
      "Fixed quote to go live, agreed before work starts",
      "Security, testing and performance fixed properly",
      "Web launch or App Store and Google Play approval",
      "Optional automation and monitoring after launch",
    ],
    text:
      "Unfinished software is expensive: every month it stays offline costs revenue, investor confidence and momentum. Digital Frog takes over web apps, mobile apps, SaaS platforms and AI products that stalled before launch, whether they were built by another agency, a freelancer, an in-house team, a no-code tool or an AI coding assistant. We start with a paid Rescue Audit that reviews the code, infrastructure, security and store readiness, so you get a clear plan and a fixed price instead of open-ended hourly work on code nobody has read.",
    more:
      "Once the product is live we can stay on to automate releases, add monitoring and backups and connect AI automation to the manual work around it, or hand everything over to your team with full documentation. You own the code, accounts and intellectual property at every step.",
  },
  offer: {
    name: "Rescue Audit",
    tagline: "A fixed-scope review that tells you exactly what it takes to go live.",
    duration: "Usually 5 business days",
    priceNote: "Fixed fee, credited if we deliver the launch",
    includes: [
      "Handover call and access checklist for code, cloud and store accounts",
      "Code quality and architecture review",
      "Security review, including exposed secrets and dependencies",
      "Infrastructure, hosting and deployment review",
      "Feature completeness check against your requirements",
      "App Store and Google Play readiness check",
      "Rescue-or-rebuild recommendation with reasons",
      "Fixed quote and timeline to go live",
    ],
    addOn: "Then: Stabilize & Launch on a fixed price, and optional Automate & Run monthly support.",
    cta: "Book a Rescue Audit",
  },
  services: {
    heading: 'What Our Project Rescue <span style="color:#2b90c3">Covers</span>',
    text: "Everything between a stalled codebase and a product real customers can use.",
    items: [
      {
        heading: "Code Audit & Takeover",
        icon: "FiSearch",
        description:
          "We secure access to your repositories, cloud and store accounts, review the codebase and architecture and document what works, what is broken and what is missing, so the takeover is controlled rather than a leap of faith.",
      },
      {
        heading: "Stabilization & Bug Fixing",
        icon: "FiTool",
        description:
          "Crashes, broken flows, slow screens and failing builds fixed in priority order, with automated tests added around the critical journeys so the same problems do not come back after launch.",
      },
      {
        heading: "Security Hardening",
        icon: "FiShield",
        description:
          "Exposed keys rotated, authentication and permissions checked, dependencies updated and data handling reviewed, so the product is safe to put in front of customers and investors.",
      },
      {
        heading: "AI & No-Code Prototype to Production",
        icon: "FiCpu",
        description:
          "Apps built with AI coding tools or no-code platforms often work as demos but fail under real users. We refactor or rebuild the weak parts and keep what is worth keeping, so you do not start from zero.",
      },
      {
        heading: "Launch & Store Approval",
        icon: "FiUploadCloud",
        description:
          "Production hosting, domains, analytics and a launch checklist for web, plus App Store and Google Play submission, including fixing the issues behind previous rejections.",
      },
      {
        heading: "Automate & Run",
        icon: "FiZap",
        description:
          "After launch: automated deployments, monitoring, alerts and backups, plus AI automation of the manual work around the product, as ongoing support or a clean handover to your team.",
      },
    ],
  },
  industries: {
    heading: "Projects <span>We Rescue</span>",
    text: "The situations founders and product teams bring to us most often.",
    items: [
      {
        heading: "The Developer Disappeared",
        icon: "FiUserX",
        description: "A freelancer or agency stopped replying mid-project. We recover access, assess the code and get delivery moving again.",
      },
      {
        heading: "Missed Deadline After Deadline",
        icon: "FiClock",
        description: "Launch keeps slipping and nobody can say when it will be done. We give you an honest estimate and a fixed plan.",
      },
      {
        heading: "AI-Built App That Won't Scale",
        icon: "FiCpu",
        description: "A prototype from an AI coding tool that breaks with real data, real users or a security review. We make it production-ready.",
      },
      {
        heading: "App Store Rejection",
        icon: "FiSmartphone",
        description: "Your iOS or Android app keeps getting rejected. We fix the underlying issues and manage the resubmission.",
      },
      {
        heading: "No-Code Platform Limits",
        icon: "FiLayers",
        description: "Your no-code app hit performance, cost or feature limits. We extend it or migrate it to custom code step by step.",
      },
      {
        heading: "Works Locally, Not Live",
        icon: "FiAlertTriangle",
        description: "The app runs on a developer's laptop but has no proper hosting, deployment or monitoring. We take it to production.",
      },
    ],
  },
  process: {
    text: "A clear, low-risk path from stalled project to live product.",
    items: [
      {
        heading: "Access & Handover",
        description: "We confirm you own the code, domains, cloud and store accounts, collect what exists and rotate passwords and keys before work starts.",
      },
      {
        heading: "Rescue Audit",
        description: "Code, architecture, security, infrastructure and feature review, summarized in a health score with a rescue-or-rebuild recommendation.",
      },
      {
        heading: "Fixed Plan & Quote",
        description: "A prioritized plan with milestones, a fixed price and a realistic launch date, agreed in writing before any build work starts.",
      },
      {
        heading: "Stabilize & Finish",
        description: "Short sprints that fix critical issues first, then complete the missing features, with a working build to review every two weeks.",
      },
      {
        heading: "Test & Launch",
        description: "Automated and manual QA on staging, a launch checklist and a rollback plan, then go-live on the web or in the app stores.",
      },
      {
        heading: "Hypercare & Automate",
        description: "30 days of post-launch support, then optional monitoring, automated releases and AI automation, or a documented handover.",
      },
    ],
  },
  stack: {
    text: "We take over most modern web, mobile and cloud stacks.",
    groups: [
      { name: "Web", items: ["React", "Next.js", "Vue", "Angular", "Node.js", "Laravel", "Django"] },
      { name: "Mobile", items: ["Swift", "Kotlin", "Flutter", "React Native"] },
      { name: "Cloud & DevOps", items: ["AWS", "Google Cloud", "Azure", "Docker", "GitHub Actions", "Vercel"] },
      { name: "Data", items: ["PostgreSQL", "MySQL", "MongoDB", "Firebase", "Supabase"] },
      { name: "AI & no-code origins", items: ["Cursor", "Lovable", "Bolt", "Replit", "Bubble", "FlutterFlow"] },
    ],
  },
  why: {
    text: "Taking over someone else's code needs honesty, structure and senior engineers.",
    items: [
      {
        heading: "Audit Before Promises",
        icon: "FiSearch",
        description: "We read the code before we quote, so the price and timeline are based on facts, not guesses about what is inside.",
      },
      {
        heading: "Honest Rescue-or-Rebuild Advice",
        icon: "FiCheckCircle",
        description: "If rebuilding parts is cheaper than patching them, we say so and show the numbers, even when it means smaller work for us.",
      },
      {
        heading: "Fixed Price to Go Live",
        icon: "FiFileText",
        description: "After the audit you get a fixed, milestone-based quote. Changes are agreed in writing first. No surprise invoices.",
      },
      {
        heading: "QA Built In",
        icon: "FiActivity",
        description: "Automated tests, staging environments and a launch checklist, so the rescued product is more stable than when we found it.",
      },
      {
        heading: "You Own Everything",
        icon: "FiKey",
        description: "Code, accounts, data and intellectual property stay in your name, with documentation and access you control at every step.",
      },
      {
        heading: "One Team After Launch",
        icon: "FiZap",
        description: "Design, development, DevOps, AI automation and marketing in one place, so the product keeps improving after it goes live.",
      },
    ],
  },
  related: [
    { href: "/mvp-development", text: "MVP Development" },
    { href: "/devops-mlops", text: "DevOps & MLOps" },
    { href: "/mobile-app-support", text: "Support & Maintenance" },
    { href: "/ai-automation", text: "AI & Automation" },
  ],
  cta: {
    heading: "Is your project stuck?",
    text: "Tell us what was built, who built it and where it is stuck. We will reply with the next steps and what a Rescue Audit would cover.",
  },
  faqs: [
    {
      question: "Can you take over a project another developer or agency started?",
      answer:
        "Yes. That is what project rescue is for. We work with code written by agencies, freelancers, in-house teams, no-code platforms and AI coding tools. The first step is a Rescue Audit to understand what exists, what is broken and what is missing before we commit to a plan.",
    },
    {
      question: "What does the Rescue Audit include and how long does it take?",
      answer:
        "It usually takes 5 business days. We review the code and architecture, security, infrastructure and deployment, feature completeness and app store readiness, then deliver a written report, a rescue-or-rebuild recommendation and a fixed quote and timeline to go live. The audit fee is credited if we deliver the launch.",
    },
    {
      question: "Should we rescue our project or rebuild it?",
      answer:
        "It depends on code quality, architecture, test coverage and how much is missing. As a rule of thumb, if fixing the existing code would cost more than about 60% of a rewrite, rebuilding the weak parts is usually better value. We often keep the good parts, such as the design, database or backend, and rebuild only what is holding you back.",
    },
    {
      question: "We don't have access to the code or accounts. Can you still help?",
      answer:
        "Often, yes. We help you recover access to repositories, hosting, domains and app store accounts, and we check that they are legally in your name. We do not work on code the client does not own or have the right to use, and we rotate all passwords and keys once access is recovered.",
    },
    {
      question: "Can you fix an app built with AI tools like Cursor, Lovable or Bolt?",
      answer:
        "Yes. AI-built and no-code apps often work as demos but have security gaps, fragile data handling and no tests. We review what was generated, keep what is solid, fix or rebuild the rest and set up proper hosting, testing and monitoring so it can handle real users.",
    },
    {
      question: "How much does a project rescue cost?",
      answer:
        "The Rescue Audit is a fixed fee agreed upfront. The launch work is quoted as a fixed, milestone-based price once the audit shows what is needed, because the cost depends on the size and state of the codebase. Ongoing support and automation after launch is a monthly plan you can stop at any time.",
    },
    {
      question: "Can you get our rejected app approved on the App Store or Google Play?",
      answer:
        "We fix the issues behind the rejection, such as crashes, privacy and permission problems, payments or guideline gaps, prepare the store listing and manage resubmission. Apple and Google make the final decision, but we know their review guidelines and address every point raised.",
    },
    {
      question: "What happens after the project goes live?",
      answer:
        "Every rescue includes 30 days of post-launch support. After that you can continue with our Automate & Run plan, which covers monitoring, automated releases, updates, backups and AI automation, or we hand over full documentation so your own team can run it.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
