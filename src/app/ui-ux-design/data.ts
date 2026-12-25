import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/ui-ux-design",
  schemaName: "UI/UX Design",
  shortName: "UI/UX Design",
  bannerHeading: "UI/UX Design",
  visualChips: ["Figma", "UX Research", "Design Systems", "WCAG 2.2", "Prototyping", "AI UX"],
  visualLabel: "Web apps · SaaS · Websites · AI products",
  hero: {
    eyebrow: "UI/UX Design Agency",
    title: "UI/UX Design Agency <span>for Digital Products</span>",
    text: "We research, design and test web apps, SaaS platforms and websites so users understand them faster, convert more often and stay longer.",
  },
  intro: {
    heading: "Product Design Services <span>That Move Metrics</span>",
    text:
      "Digital Frog is a UI/UX design agency for teams building software people use every day: SaaS dashboards, internal tools, customer portals, marketplaces and marketing websites. Our product design services connect user research with business goals, so every screen has a job to do, whether that is activating a trial user, shortening a support queue or lifting checkout completion. We design information architecture, interaction patterns and visual interfaces, then document them in a scalable design system your developers can implement in React, Next.js or any modern front end. Accessibility to WCAG 2.2 AA is part of the work from the start, not an audit after launch.",
    more:
      "We also design AI products: copilots, chat interfaces, agent workflows and AI-assisted search. That means designing for uncertainty, with clear confidence cues, editable outputs, human review steps and graceful failure states that keep users in control.",
    image: {
      src: "/images/Group235483574.webp",
      alt: "UI/UX design agency work showing SaaS dashboard layouts, wireframes and design system components",
    },
    points: [
      "Research-led product design for web and SaaS",
      "Scalable design systems with code-ready tokens",
      "WCAG 2.2 AA accessibility from day one",
      "Conversion-focused website and landing page UX",
      "UX for AI copilots, chat and agents",
    ],
  },
  services: {
    heading: "Our UI/UX Design <span>and Product Design Services</span>",
    text: "Strategy, research and interface design for web products, delivered by one team that also builds software.",
    items: [
      {
        heading: "UX Research & Strategy",
        icon: "FiSearch",
        description:
          "Stakeholder workshops, user interviews, journey mapping, analytics review and competitive analysis that define who your product serves, what they struggle with and which design changes will matter most to the business.",
      },
      {
        heading: "SaaS & Web App Product Design",
        icon: "FiLayout",
        description:
          "Information architecture, user flows, wireframes and high-fidelity UI for dashboards, admin panels, onboarding, settings and complex data-heavy workflows, designed so new users get value quickly and power users stay efficient.",
      },
      {
        heading: "Design Systems",
        icon: "FiGrid",
        description:
          "A documented component library with design tokens, variants, accessibility notes and usage rules in Figma, aligned with your front-end components in React or Storybook so design and code stay in sync as you scale.",
      },
      {
        heading: "Accessibility & WCAG Audits",
        icon: "FiEye",
        description:
          "WCAG 2.2 AA reviews of existing products covering contrast, keyboard navigation, focus order, screen reader support and forms, with fixes prioritized by impact to support ADA, the European Accessibility Act and UK requirements.",
      },
      {
        heading: "Conversion-Focused Web Design",
        icon: "FiTrendingUp",
        description:
          "Marketing websites, landing pages and pricing pages designed around clear messaging, visual hierarchy and friction-free sign-up, paired with analytics and A/B test plans so you can measure what each change delivers.",
      },
      {
        heading: "AI Product UX Design",
        icon: "FiCpu",
        description:
          "Interfaces for AI copilots, chat assistants, agent workflows and generative features, with prompt design, streaming and loading states, source citations, feedback controls and human-in-the-loop review built into the flow. Each pattern is tested with real users.",
      },
    ],
  },
  industries: {
    heading: "Product Design for <span>Complex Domains</span>",
    text: "Sectors where clear UX directly affects revenue, risk and adoption.",
    items: [
      {
        heading: "B2B SaaS",
        icon: "FiCloud",
        description: "Onboarding, dashboards, roles, permissions and billing flows that drive activation, cut support tickets and reduce churn.",
      },
      {
        heading: "Fintech & Payments",
        icon: "FiDollarSign",
        description: "Trustworthy account, payment and reporting interfaces that make complex financial data easy to act on.",
      },
      {
        heading: "Healthcare",
        icon: "FiHeart",
        description: "Patient portals and clinical tools designed for accessibility, clarity and HIPAA or GDPR-aware data handling.",
      },
      {
        heading: "E-commerce",
        icon: "FiShoppingCart",
        description: "Product discovery, cart and checkout experiences that reduce friction from first visit to repeat purchase.",
      },
      {
        heading: "EdTech",
        icon: "FiBookOpen",
        description: "Learning platforms and teacher tools that keep students engaged and give educators clear progress views.",
      },
      {
        heading: "Web3 & Emerging Tech",
        icon: "FiLink",
        description: "Wallets, dashboards and onboarding that make blockchain and AI products approachable for mainstream, non-technical users.",
      },
    ],
  },
  process: {
    heading: "Our Design <span>Process</span>",
    text: "A structured, collaborative process with a review point at every milestone.",
    items: [
      {
        heading: "Discover",
        description: "Workshops and stakeholder interviews to align on business goals, target users, technical constraints and success metrics.",
      },
      {
        heading: "Research",
        description: "User interviews, analytics and heuristic reviews reveal where people struggle and what they actually need.",
      },
      {
        heading: "Define & Structure",
        description: "Personas, journey maps, information architecture and user flows that set the foundation for every screen.",
      },
      {
        heading: "Design & Prototype",
        description: "Wireframes evolve into high-fidelity UI and interactive prototypes, all built on a reusable, documented component system.",
      },
      {
        heading: "Test & Iterate",
        description: "Usability testing and accessibility checks with real users, followed by focused rounds of refinement on what we learn.",
      },
      {
        heading: "Handoff & Measure",
        description: "Developer-ready specs and tokens, design QA during the build and post-launch review of key metrics.",
      },
    ],
  },
  stack: {
    text: "Research, design and handoff tools we use on web and SaaS products.",
    groups: [
      { name: "Design & prototyping", items: ["Figma", "FigJam", "Framer", "ProtoPie", "Rive"] },
      { name: "Research & analytics", items: ["Maze", "Hotjar", "Lookback", "Google Analytics 4", "Mixpanel"] },
      { name: "Design systems & handoff", items: ["Tokens Studio", "Storybook", "Figma Dev Mode", "Zeroheight"] },
      { name: "Accessibility", items: ["axe DevTools", "WAVE", "Stark", "NVDA", "VoiceOver"] },
      { name: "Front ends we design for", items: ["React", "Next.js", "Tailwind CSS", "Material UI"] },
    ],
  },
  why: {
    heading: "Why Teams Choose Our <span>Design Agency</span>",
    text: "Product designers who think about outcomes, accessibility and what engineers can ship.",
    items: [
      {
        heading: "Outcome-Driven Design",
        icon: "FiTarget",
        description: "Each project starts with the metric that matters, such as activation, conversion or task time, and designs toward it.",
      },
      {
        heading: "Designers Who Understand Code",
        icon: "FiCode",
        description: "Our designers work alongside our web engineers, so components are realistic, responsive and quick to implement.",
      },
      {
        heading: "Accessibility as Standard",
        icon: "FiCheckCircle",
        description: "WCAG 2.2 AA requirements are built into components and reviewed throughout, reducing legal and usability risk.",
      },
      {
        heading: "Systems That Scale",
        icon: "FiGrid",
        description: "Design systems and documentation let your team ship new features consistently long after our engagement ends.",
      },
      {
        heading: "AI-First Product Thinking",
        icon: "FiCpu",
        description: "We design trust, control and transparency into AI features, informed by building AI systems for clients ourselves.",
      },
      {
        heading: "Flexible Engagements",
        icon: "FiUsers",
        description: "Hire us for a focused audit, a full product design project or an embedded designer working inside your team.",
      },
    ],
  },
  work: ["pauseitive", "philcoin", "coopers-hawk"],
  related: [
    { href: "/website-design", text: "Website Design" },
    { href: "/branding", text: "Branding & Identity" },
    { href: "/saas-design", text: "SaaS & Dashboard Design" },
    { href: "/ai-product-design", text: "AI Product Design" },
    { href: "/design-systems", text: "Design Systems" },
    { href: "/ux-audit", text: "UX Audit" },
    { href: "/mobile-app-design", text: "Mobile App Design" },
  ],
  cta: {
    heading: "Ready to improve your product's UX?",
    text: "Tell us what you are building and where users get stuck. We will suggest the right design engagement and send a fixed estimate.",
  },
  faqs: [
    {
      question: "How much do UI/UX design services cost?",
      answer:
        "The cost of UI/UX design services depends on product complexity, the number of user roles and flows, how much research and usability testing you need, whether a full design system is included and any accessibility audit scope. A focused audit costs much less than designing a new SaaS platform end to end. We start with a free consultation and give you a fixed, milestone-based estimate.",
    },
    {
      question: "How long does a UI/UX design project take?",
      answer:
        "A UX audit with prioritized recommendations usually takes 1 to 3 weeks. Designing an MVP web app or SaaS product usually takes 6 to 12 weeks, and a complex platform with a full design system and several user roles can take 12 to 20 weeks. We agree on milestones at kickoff and review progress with you at each one.",
    },
    {
      question: "What does a UI/UX design agency do?",
      answer:
        "A UI/UX design agency researches your users, defines how your product should work and designs how it looks. That covers user interviews, information architecture, user flows, wireframes, prototypes, visual design, design systems and usability testing. The result is a product that is easier to use, more accessible and better aligned with business goals, delivered as developer-ready files.",
    },
    {
      question: "What is the difference between UI/UX design and product design services?",
      answer:
        "UI/UX design focuses on the user interface and the user experience of specific screens and flows. Product design services take a wider view, connecting design work to product strategy, prioritization, metrics and the roadmap. In practice we combine both: we design interfaces while helping you decide which problems are worth solving first and how to measure the result.",
    },
    {
      question: "Do you design for accessibility and WCAG compliance?",
      answer:
        "Yes. We design to WCAG 2.2 AA by default, covering color contrast, keyboard navigation, focus states, screen reader labels, form errors and motion sensitivity. This supports obligations such as the ADA in the US, the European Accessibility Act and UK public sector regulations. We also audit existing products and deliver prioritized fixes your developers can act on.",
    },
    {
      question: "Can you design user experiences for AI products?",
      answer:
        "Yes. We design copilots, chat interfaces, AI agents and AI-assisted search with patterns that build trust: clear expectations of what the AI can do, streaming and progress states, source citations, editable outputs, feedback controls and human review for high-stakes actions. Because we also build AI systems, our designs reflect how models actually behave.",
    },
    {
      question: "Will you work with our in-house designers and developers?",
      answer:
        "Yes. We can lead the design end to end, extend your existing design system or embed a designer in your sprints. Handoff includes Figma Dev Mode specs, design tokens and component documentation aligned with your front-end library, and we review the implementation with your developers to keep the build faithful to the design.",
    },
    {
      question: "Who owns the UI/UX design deliverables?",
      answer:
        "You do. All research findings, Figma files, design systems, prototypes and assets are transferred to you with full intellectual property rights once the project is paid for. We are happy to sign an NDA before discovery and can work entirely inside your own Figma and project management tools.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
