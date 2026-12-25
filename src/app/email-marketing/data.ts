import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/email-marketing",
  schemaName: "Email Marketing & Marketing Automation Services",
  shortName: "Email Marketing",
  bannerHeading: "Email Marketing & Automation",
  visualChips: ["HubSpot", "Klaviyo", "Customer.io", "Mailchimp", "Segment", "DMARC"],
  visualLabel: "Lifecycle · Automation · CRM · Deliverability",
  hero: {
    eyebrow: "Email Marketing & Automation Agency",
    title: "Email Marketing and <span>Marketing Automation Services</span>",
    text: "Lifecycle emails, onboarding flows and newsletters on a properly configured CRM, with clean data, strong deliverability and AI personalization that turns sign-ups into revenue.",
  },
  intro: {
    heading: "Lifecycle Email <span>Wired Into Your Product</span>",
    text:
      "Digital Frog provides email marketing and marketing automation services for SaaS products, mobile apps and online businesses. We design the lifecycle around how people actually use your product: welcome and onboarding sequences, activation nudges, trial conversion, newsletters, win-back and expansion campaigns. Then we set up the platform underneath, whether that is HubSpot, Klaviyo, Customer.io or Mailchimp, with event tracking, segmentation, lead scoring and reporting configured correctly. Because our engineers build products, we can connect app events, billing data and your CRM directly, so messages trigger on real behavior rather than guesswork and every campaign is measured against activation, retention and revenue.",
    more:
      "Deliverability is handled from day one with SPF, DKIM and DMARC authentication, list hygiene and sender reputation monitoring, so the emails you build actually reach the inbox. Consent capture, preference centers and unsubscribe handling are built to respect GDPR, CAN-SPAM and the bulk-sender rules from Google and Yahoo, keeping your list healthy and your sending domain trusted.",
    image: {
      src: "/images/Group37653456.webp",
      alt: "Illustration of an automated email marketing workflow sending lifecycle campaigns to segmented users",
    },
    points: [
      "Lifecycle flows triggered by real product events",
      "HubSpot, Klaviyo, Customer.io and Mailchimp setup",
      "SPF, DKIM and DMARC configured properly",
      "AI-assisted personalization with human review",
      "Revenue and retention reporting, not just opens",
    ],
  },
  services: {
    heading: "Our Email Marketing <span>& Automation Services</span>",
    text: "Strategy, build and optimization for every email your customers receive.",
    items: [
      {
        heading: "Lifecycle & Drip Campaigns",
        icon: "FiRepeat",
        description:
          "Behavior-based sequences for every stage: welcome, trial conversion, feature adoption, renewal, re-engagement and win-back. Each flow has a clear goal, branching logic and exit rules, so customers get relevant messages instead of a generic drip that ignores what they did.",
      },
      {
        heading: "Onboarding & Activation Emails",
        icon: "FiUserCheck",
        description:
          "Onboarding emails and in-app messages that guide new users to their first moment of value. We map the activation milestones in your product, trigger help at the right step and coordinate email with push and in-app channels to avoid overload.",
      },
      {
        heading: "Newsletters & Campaign Emails",
        icon: "FiMail",
        description:
          "Newsletters, product updates, launches and promotional campaigns with responsive templates, clear copy and consistent design. We build reusable modular templates in your platform so your team can send polished emails quickly without breaking layouts on mobile or dark mode.",
      },
      {
        heading: "CRM & Marketing Automation Setup",
        icon: "FiSettings",
        description:
          "Implementation or migration of HubSpot, Klaviyo, Customer.io or Mailchimp, including data models, properties, event tracking, integrations with your app and billing system, and documentation. You get an automation platform your team understands and can run confidently.",
      },
      {
        heading: "Segmentation, Lead Nurturing & Scoring",
        icon: "FiFilter",
        description:
          "Segments built from behavior, plan, lifecycle stage and firmographics, plus nurture tracks and lead scoring models agreed with sales. Marketing-qualified leads reach your team with context, and everyone else keeps getting content that matches their interests.",
      },
      {
        heading: "Deliverability & AI Personalization",
        icon: "FiShield",
        description:
          "SPF, DKIM and DMARC setup, domain warm-up, list cleaning and Google and Yahoo bulk-sender compliance. On top of that, AI-assisted subject lines, send-time optimization and dynamic content blocks, always tested and reviewed before they reach customers.",
      },
    ],
  },
  industries: {
    heading: "Where Lifecycle Email Matters Most",
    text: "Businesses where retention and repeat usage drive growth.",
    items: [
      {
        heading: "SaaS & Subscriptions",
        icon: "FiCloud",
        description:
          "Trial conversion, onboarding, usage alerts and renewal campaigns that reduce churn and support expansion revenue.",
      },
      {
        heading: "Mobile Apps",
        icon: "FiSmartphone",
        description:
          "Email working alongside push and in-app messaging to bring lapsed users back and deepen engagement.",
      },
      {
        heading: "E-commerce & DTC",
        icon: "FiShoppingCart",
        description:
          "Abandoned cart, browse abandonment, post-purchase and replenishment flows in Klaviyo that drive repeat orders and loyalty.",
      },
      {
        heading: "Fintech",
        icon: "FiDollarSign",
        description:
          "Compliant onboarding, KYC reminders and transactional messaging that build trust and help new customers complete account setup.",
      },
      {
        heading: "Education & EdTech",
        icon: "FiBookOpen",
        description:
          "Enrollment, course progress, reminder and re-engagement sequences for learners, teachers, parents and the institutions that serve them.",
      },
      {
        heading: "Hospitality & Restaurants",
        icon: "FiCoffee",
        description:
          "Loyalty, reservation and event campaigns that turn first-time guests into regulars across every location and ordering channel.",
      },
    ],
  },
  process: {
    heading: "How We Build <span>Your Email Program</span>",
    text: "From audit to always-on automation, with measurement agreed before anything sends.",
    items: [
      {
        heading: "Audit",
        description: "We review your platform, lists, flows, deliverability, authentication records and reporting to find the biggest gaps.",
      },
      {
        heading: "Lifecycle Strategy",
        description: "A lifecycle map with segments, triggers, goals and KPIs for each stage, from first sign-up to renewal.",
      },
      {
        heading: "Data & Platform Setup",
        description: "Event tracking, CRM properties, integrations and consent capture configured so automations run on reliable data.",
      },
      {
        heading: "Copy, Design & Build",
        description: "Responsive templates, on-brand copy and automation logic, tested across major email clients, devices and dark mode settings.",
      },
      {
        heading: "QA & Launch",
        description: "Seed testing, link and personalization checks, and staged rollouts so nothing broken reaches your customers.",
      },
      {
        heading: "Test & Optimize",
        description: "Ongoing A/B tests on subject lines, timing, content and offers, with monthly reporting on revenue and retention.",
      },
    ],
  },
  stack: {
    text: "The automation platforms, data tools and testing tools we work with every day.",
    groups: [
      { name: "Email & automation", items: ["HubSpot", "Klaviyo", "Customer.io", "Mailchimp", "Braze", "Brevo"] },
      { name: "Data & integrations", items: ["Segment", "Zapier", "Make", "Stripe", "Salesforce"] },
      { name: "Deliverability", items: ["SPF", "DKIM", "DMARC", "Google Postmaster Tools", "Litmus"] },
      { name: "Templates & analytics", items: ["MJML", "GA4", "Looker Studio", "Mixpanel"] },
    ],
  },
  why: {
    heading: "Why Teams Choose Us <span>for Email</span>",
    text: "Lifecycle marketers and engineers on the same team.",
    items: [
      {
        heading: "Engineers Who Wire the Data",
        icon: "FiGitBranch",
        description: "We connect app events, billing and CRM data ourselves, so automations never wait on your development backlog.",
      },
      {
        heading: "Product-Led Lifecycle Thinking",
        icon: "FiTarget",
        description: "Flows are designed around activation and retention milestones in your product, not around a generic email calendar.",
      },
      {
        heading: "Deliverability First",
        icon: "FiShield",
        description: "Authentication, list hygiene and reputation monitoring come before the first campaign, protecting your sending domain.",
      },
      {
        heading: "Platform-Agnostic Advice",
        icon: "FiCompass",
        description: "We recommend HubSpot, Klaviyo, Customer.io or Mailchimp based on your model and budget, not on reseller incentives.",
      },
      {
        heading: "Responsible AI Personalization",
        icon: "FiCpu",
        description: "AI helps tailor subject lines, timing and content blocks, with human review and consent rules respected throughout.",
      },
      {
        heading: "Clear Revenue Reporting",
        icon: "FiBarChart2",
        description: "Dashboards show conversions, retention and revenue per flow, so you know which emails actually earn their place.",
      },
    ],
  },
  work: ["orderpay", "coopers-hawk", "kc-elite-marketing"],
  related: [
    { href: "/content-marketing", text: "Content Marketing" },
    { href: "/conversion-rate-optimization", text: "Conversion Rate Optimization" },
    { href: "/ai-automation", text: "AI Automation" },
    { href: "/digital-marketing", text: "Digital Marketing" },
  ],
  cta: {
    heading: "Ready to turn sign-ups into loyal customers?",
    text: "Book a free email and automation audit. We will review your flows, data and deliverability, then send a written proposal.",
  },
  faqs: [
    {
      question: "How much do email marketing services cost?",
      answer:
        "Cost depends on the number of lifecycle flows and campaigns, how much platform setup or migration is needed, the complexity of your data and integrations, list size and whether you want ongoing optimization or a one-off build. We begin with a free audit and consultation, then send a written proposal with a fixed scope for setup and a clear monthly scope for ongoing management.",
    },
    {
      question: "Which email marketing platform should we use: HubSpot, Klaviyo, Customer.io or Mailchimp?",
      answer:
        "HubSpot suits B2B teams that want CRM, sales and marketing automation together. Klaviyo is strong for e-commerce and DTC brands. Customer.io works well for SaaS and apps that trigger messages from product events. Mailchimp is a simple option for smaller lists and newsletters. We recommend based on your business model, data and budget, and can migrate you if your current tool no longer fits.",
    },
    {
      question: "How long does it take to set up marketing automation?",
      answer:
        "A focused setup with authentication, a welcome sequence and core segments typically takes two to four weeks. A full lifecycle program with event tracking, CRM integration, lead scoring and multiple flows usually takes six to twelve weeks, depending on how clean your data is and how many systems need to connect. We launch the highest-impact flows first so results start early.",
    },
    {
      question: "How do you improve email deliverability?",
      answer:
        "We configure SPF, DKIM and DMARC correctly, align sending domains, warm up new domains and IPs, and meet Google and Yahoo bulk-sender requirements such as one-click unsubscribe. We then clean lists, suppress inactive contacts, monitor Google Postmaster Tools and spam complaints, and adjust sending volume and content so your messages keep landing in the inbox.",
    },
    {
      question: "How do you use AI in email marketing?",
      answer:
        "We use AI for subject line and copy variants, send-time optimization, predictive segments such as likely churners, and dynamic content blocks tailored to each user's behavior. Every AI-generated variation is reviewed by a person and tested against a control before it becomes the default, and personalization only uses data customers have consented to share.",
    },
    {
      question: "How do you measure the results of email marketing and automation?",
      answer:
        "Opens are unreliable since Apple Mail Privacy Protection, so we focus on clicks, conversions, activation, retention and revenue per flow. We connect your email platform to GA4, your CRM and product analytics, use holdout groups where possible to show true lift, and share a monthly dashboard with clear recommendations for the next round of tests.",
    },
    {
      question: "Can you work with our existing CRM and email lists?",
      answer:
        "Yes. We usually start by auditing what you already have, then clean and restructure lists, fix broken automations and add missing tracking rather than rebuilding everything. If a migration makes sense, we move contacts, templates and flows carefully, preserving consent records and sending history, and you keep full ownership of every account and asset.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
