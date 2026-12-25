import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/saas-design",
  schemaName: "SaaS Product Design",
  shortName: "SaaS Design",
  bannerHeading: "SaaS Design",
  visualChips: ["Dashboards", "Onboarding", "Data Viz", "Admin Panels", "Figma", "React"],
  visualLabel: "Dashboards · Workflows · Onboarding · Billing",
  hero: {
    eyebrow: "SaaS Design Agency",
    title: "SaaS Design Agency <span>for B2B Products That Grow</span>",
    text: "We design SaaS products, dashboards and admin tools that get new accounts to value quickly, keep power users efficient and make upgrading an easy decision.",
  },
  intro: {
    heading: "SaaS Product Design <span>Built for Activation and Retention</span>",
    text:
      "SaaS products win or lose on the first session and the hundredth. Digital Frog is a SaaS design agency that works on both: onboarding that gets a new account to its first meaningful result, and dashboards, tables and workflows that stay fast for people who use them all day. We design multi-tenant structures, roles and permissions, billing and upgrade flows, settings, integrations and data visualization for B2B platforms, vertical SaaS and internal tools. Our SaaS product design starts from your funnel and usage data, so design effort goes to the screens that drive activation, expansion and retention.",
    more:
      "Because the same studio builds SaaS platforms, our designs come with realistic component specs, empty and error states, responsive rules and edge cases such as large data sets, long names and restricted permissions, which are often the places where SaaS interfaces break.",
    image: {
      src: "/images/image82.webp",
      alt: "SaaS dashboard design with analytics charts, data tables and navigation for a B2B web application",
    },
    points: [
      "Onboarding designed around first value",
      "Dashboards and tables built for heavy daily use",
      "Roles, permissions and multi-tenant structure",
      "Pricing, trial and upgrade flows that convert",
      "Legacy SaaS redesigns without disrupting users",
    ],
  },
  services: {
    heading: "Our SaaS Product <span>and Dashboard Design Services</span>",
    text: "Design for every layer of a SaaS product, from first sign-up to the admin console.",
    items: [
      {
        heading: "SaaS Product UX & UI",
        icon: "FiLayout",
        description:
          "Navigation, information architecture, core workflows and high-fidelity UI for web-based SaaS, with responsive layouts and consistent, reusable patterns that let you keep adding features without the product turning into a maze.",
      },
      {
        heading: "Dashboard & Data Visualization Design",
        icon: "FiBarChart2",
        description:
          "Dashboards that answer the questions users actually ask: the right chart for each metric, filters and drill-downs, comparisons, alerts and exports, designed to stay readable with real, messy data rather than ideal sample numbers.",
      },
      {
        heading: "Admin Panels & Complex B2B Workflows",
        icon: "FiSliders",
        description:
          "Bulk actions, approval chains, audit logs, advanced search, data tables and configuration screens for operations teams, designed to reduce clicks and errors in tasks that are repeated many times a day.",
      },
      {
        heading: "Onboarding & Activation Design",
        icon: "FiPlay",
        description:
          "Sign-up, workspace setup, sample data, checklists, empty states and in-product guidance that move new accounts to their first meaningful result quickly, supporting both self-serve free trials and sales-assisted enterprise rollouts across whole teams.",
      },
      {
        heading: "Pricing, Billing & Upgrade Flows",
        icon: "FiDollarSign",
        description:
          "Pricing pages, plan comparison, trial expiry, usage limits, paywalls, seat management and checkout designed for product-led growth, so upgrading feels like a natural next step for the customer instead of an interruption.",
      },
      {
        heading: "Legacy SaaS Redesign",
        icon: "FiRefreshCw",
        description:
          "Modernizing dated SaaS interfaces in phases, starting with the highest-impact workflows, keeping familiar shortcuts for existing customers and rolling out changes behind feature flags so no one is forced to relearn everything at once.",
      },
    ],
  },
  industries: {
    heading: "SaaS Categories <span>We Design For</span>",
    text: "B2B and vertical SaaS where data, roles and workflows make design hard to get right.",
    items: [
      {
        heading: "Analytics & BI Platforms",
        icon: "FiActivity",
        description: "Reporting, dashboards and self-serve exploration tools that turn large data sets into decisions people can act on.",
      },
      {
        heading: "Fintech & Billing SaaS",
        icon: "FiCreditCard",
        description: "Invoicing, payments, spend management and reconciliation tools where clarity and accuracy matter on every screen.",
      },
      {
        heading: "HR & Workforce Tools",
        icon: "FiUsers",
        description: "Scheduling, payroll, hiring and performance products used daily by both HR administrators and everyday employees across a company.",
      },
      {
        heading: "Logistics & Operations",
        icon: "FiTruck",
        description: "Fleet, inventory and order management consoles that show status at a glance and flag exceptions early.",
      },
      {
        heading: "Health & Practice Management",
        icon: "FiHeart",
        description: "Clinic, patient and practice software with role-based access and HIPAA or GDPR-aware handling of sensitive data.",
      },
      {
        heading: "Marketing & Sales Tech",
        icon: "FiTarget",
        description: "CRM, campaign and pipeline tools where speed, keyboard shortcuts and well-designed tables keep teams productive.",
      },
    ],
  },
  process: {
    heading: "Our SaaS Design <span>Process</span>",
    text: "Milestone-based design that starts from product data and ends with build-ready specs.",
    items: [
      {
        heading: "Product & Funnel Review",
        description: "We review usage analytics, support tickets and the trial-to-paid funnel to find where accounts stall or churn.",
      },
      {
        heading: "User & Role Mapping",
        description: "Interviews with admins, end users and buyers define roles, permissions, jobs to be done and key workflows.",
      },
      {
        heading: "Architecture & Flows",
        description: "Navigation, object model, tenant structure and user flows are agreed before any high-fidelity screens are drawn.",
      },
      {
        heading: "UI & Component Design",
        description: "High-fidelity screens built from a reusable component set, including tables, filters, forms, charts and empty states.",
      },
      {
        heading: "Prototype & Usability Test",
        description: "Clickable prototypes tested with real customers on core tasks, then refined based on completion rates and feedback.",
      },
      {
        heading: "Handoff & Rollout Support",
        description: "Dev-ready specs and tokens, design QA during the build, and help planning a phased rollout to existing customers.",
      },
    ],
  },
  stack: {
    text: "Tools we use to design, test and hand off SaaS products and dashboards.",
    groups: [
      { name: "Design & prototyping", items: ["Figma", "FigJam", "ProtoPie", "Framer"] },
      { name: "Product analytics", items: ["Mixpanel", "Amplitude", "PostHog", "Hotjar", "Google Analytics 4"] },
      { name: "Data visualization", items: ["Recharts", "D3.js", "Highcharts", "AG Grid"] },
      { name: "Front ends we design for", items: ["React", "Next.js", "Tailwind CSS", "shadcn/ui", "Material UI"] },
    ],
  },
  why: {
    heading: "Why SaaS Teams <span>Choose Digital Frog</span>",
    text: "Designers who understand subscription metrics and the engineering behind multi-tenant software.",
    items: [
      {
        heading: "Designed Around SaaS Metrics",
        icon: "FiTrendingUp",
        description: "Activation, feature adoption, expansion and churn guide which screens we redesign first and how we judge the result.",
      },
      {
        heading: "Real Data, Real Edge Cases",
        icon: "FiDatabase",
        description: "We design with realistic data volumes, long values, missing fields and restricted roles rather than tidy mockup content.",
      },
      {
        heading: "Built by Engineers Next Door",
        icon: "FiCode",
        description: "Our SaaS engineers review designs for feasibility, so components map cleanly to React and your existing front end.",
      },
      {
        heading: "Product-Led Growth Thinking",
        icon: "FiZap",
        description: "Self-serve onboarding, in-product upgrade prompts and usage-based limits designed to support growth without heavy sales effort.",
      },
      {
        heading: "Accessible Enterprise UI",
        icon: "FiCheckCircle",
        description: "WCAG 2.2 AA tables, forms and charts help you pass enterprise procurement reviews and accessibility questionnaires.",
      },
      {
        heading: "Phased, Low-Risk Redesigns",
        icon: "FiGitBranch",
        description: "Incremental releases and feature-flagged rollouts let you modernize the product step by step without disrupting paying customers.",
      },
    ],
  },
  work: ["pauseitive", "orderpay", "classcalc"],
  related: [
    { href: "/custom-software-development", text: "Custom Software Development" },
    { href: "/mvp-development", text: "MVP Development" },
    { href: "/design-systems", text: "Design Systems" },
    { href: "/ai-product-design", text: "AI Product Design" },
  ],
  cta: {
    heading: "Ready to redesign or launch your SaaS product?",
    text: "Tell us where accounts stall, from sign-up to upgrade. We will recommend where design can help most and send a fixed, milestone-based proposal.",
  },
  faqs: [
    {
      question: "What does a SaaS design agency do?",
      answer:
        "A SaaS design agency designs the user experience and interface of subscription software: onboarding, core workflows, dashboards, settings, roles and permissions, billing and upgrade flows. Good SaaS design is tied to business metrics such as activation, feature adoption and churn. We also provide research, usability testing, a component library and developer-ready specs, and because we build software, we can support the implementation too.",
    },
    {
      question: "How much does SaaS product design cost?",
      answer:
        "SaaS product design cost depends on the number of user roles and core workflows, how many dashboards and data views are needed, whether billing and multi-tenant admin are in scope, how much research and testing you want, and whether a design system is included. Redesigning one workflow is far smaller than designing a full platform. We start with a free consultation, then send a written, fixed, milestone-based proposal.",
    },
    {
      question: "How long does it take to design a SaaS product?",
      answer:
        "Designing a SaaS MVP typically takes 6 to 10 weeks. A full B2B platform with several roles, admin tools, dashboards and billing usually takes 10 to 20 weeks. Redesigning a single high-impact area, such as onboarding or a reporting dashboard, can often be done in 3 to 6 weeks. We agree milestones and review points at kickoff.",
    },
    {
      question: "How do you design dashboards that people actually use?",
      answer:
        "We start with the decisions each role needs to make, not with the available data. Each metric gets the right chart type, sensible defaults and context such as comparisons or targets. We design filters, drill-downs and alerts for follow-up actions, then test with real data, including outliers and empty periods. Accessible color palettes and table alternatives keep dashboards usable for everyone.",
    },
    {
      question: "Can you redesign our legacy SaaS product without upsetting existing customers?",
      answer:
        "Yes. We prioritize the workflows with the most friction, keep familiar terminology and shortcuts, and plan a phased release with feature flags, opt-in previews and in-product announcements. Feedback from early adopters shapes each phase before it reaches all accounts. This approach lets you modernize the product steadily while protecting renewals.",
    },
    {
      question: "Do you design for product-led growth?",
      answer:
        "Yes. Product-led growth depends on design: a self-serve sign-up, onboarding that reaches first value quickly, clear usage limits, contextual upgrade prompts and easy team invites. We map your activation milestones, design the journey toward them and add analytics events so you can measure how each change affects trial conversion and expansion.",
    },
    {
      question: "Can you build the SaaS product after designing it?",
      answer:
        "Yes. Digital Frog designs and builds custom software, so we can take your SaaS design into development with React, Next.js and a scalable cloud backend, or deliver Figma files, tokens and component specs for your own team. Either way, all design files and intellectual property are yours once the project is paid for.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
