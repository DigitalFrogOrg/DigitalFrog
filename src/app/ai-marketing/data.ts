import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/ai-marketing",
  schemaName: "AI Marketing Services",
  shortName: "AI Marketing",
  bannerHeading: "AI Marketing Services",
  visualChips: ["ChatGPT", "Claude", "Gemini", "HubSpot AI", "GA4", "Make"],
  visualLabel: "AI search · Content · Ads · Personalization · Agents",
  hero: {
    eyebrow: "AI Marketing Agency",
    title: "AI-Powered Marketing <span>That Grows Pipeline, Not Busywork</span>",
    text: "We combine AI tools, custom AI agents and experienced marketers to help you get found in AI search, produce more content, test more ads and follow up with every lead.",
  },
  intro: {
    heading: "AI Marketing, <span>Built and Run by Engineers and Marketers</span>",
    text:
      "Most teams use AI for marketing one prompt at a time. Our AI marketing services turn it into a system. We make your brand visible in AI answer engines like ChatGPT, Perplexity and Google AI Overviews, set up AI-assisted content workflows with human editors, generate and test ad creative at a pace a manual team cannot match, and build AI agents that qualify inbound leads, personalize emails and keep your CRM clean. Because Digital Frog is also an AI engineering studio, we can go beyond off-the-shelf tools and build custom models, integrations and automations around your data.",
    more:
      "Everything is measured in GA4, your CRM and ad platforms against agreed KPIs such as qualified leads, cost per acquisition, content output and AI search visibility. Humans stay in control: every public-facing output is reviewed, and your brand voice and data privacy rules are built into each workflow.",
    points: [
      "Get cited in ChatGPT, Perplexity and AI Overviews",
      "More content and creative without lower quality",
      "AI agents that qualify and follow up on leads",
      "Custom AI built on your data, not just plug-ins",
      "Human review and brand guardrails on every output",
    ],
  },
  services: {
    heading: 'Our AI Marketing <span>Services</span>',
    text: "Practical AI applied across the funnel, from being discovered to closing the deal.",
    items: [
      {
        heading: "AI Search Optimization (GEO)",
        icon: "FiSearch",
        description:
          "Generative engine optimization so AI assistants understand and cite your brand: entity and schema work, answer-ready content, third-party mentions and tracking of how often you appear in ChatGPT, Perplexity, Gemini and Google AI Overviews.",
      },
      {
        heading: "AI-Assisted Content Production",
        icon: "FiEdit3",
        description:
          "Research, briefs, drafts, repurposing and localization accelerated by AI, then edited by humans for accuracy, voice and expertise. More useful articles, landing pages, scripts and social posts from the same budget.",
      },
      {
        heading: "AI Ad Creative & Testing",
        icon: "FiImage",
        description:
          "AI-generated ad copy, image and video variations for Google, Meta, LinkedIn and TikTok, tested systematically. Winning angles are scaled while weak creative is retired, based on data instead of opinion.",
      },
      {
        heading: "AI Lead Qualification Agents",
        icon: "FiMessageSquare",
        description:
          "Website and WhatsApp chat agents that answer questions, qualify inbound leads against your criteria, book calls and log everything in your CRM, so no inquiry waits until the next working day.",
      },
      {
        heading: "Personalization & Lifecycle AI",
        icon: "FiUsers",
        description:
          "Segment-level and one-to-one personalization for email, onboarding and websites, using CRM and product data to send the right message at the right time, with predictive send times and next-best actions.",
      },
      {
        heading: "Marketing Analytics & Predictive Insights",
        icon: "FiBarChart2",
        description:
          "Clean GA4 and CRM data, AI-generated reporting and predictive lead scoring that shows which channels and accounts are most likely to convert, so budget moves to what works.",
      },
    ],
  },
  industries: {
    heading: "Who AI Marketing Helps Most",
    text: "Teams with more opportunity than hands, and data they are not yet using.",
    items: [
      { heading: "SaaS & Tech Companies", icon: "FiCloud", description: "Scale content and paid acquisition, score trial users and personalize onboarding to lift activation." },
      { heading: "Mobile Apps", icon: "FiSmartphone", description: "Generate store creative and ad variants fast, and trigger lifecycle messages from in-app behavior." },
      { heading: "E-commerce & D2C", icon: "FiShoppingCart", description: "Product descriptions at scale, personalized recommendations and creative testing across catalog campaigns." },
      { heading: "B2B & Professional Services", icon: "FiBriefcase", description: "Account research, personalized outreach and lead qualification agents that keep sales focused on real buyers." },
      { heading: "Healthcare & Wellness", icon: "FiHeart", description: "Compliant, reviewed content and patient-friendly chat assistants that respect privacy requirements." },
      { heading: "Education & Training", icon: "FiBookOpen", description: "Course marketing, enrollment chat assistants and nurture sequences tailored to each learner's goals." },
    ],
  },
  process: {
    heading: "How We Roll Out <span>AI Marketing</span>",
    text: "Start with the highest-value use case, prove it, then scale what works.",
    items: [
      { heading: "AI Marketing Audit", description: "We review your funnel, data, tools and team workload to find where AI can save time or lift results first." },
      { heading: "Use-Case Roadmap", description: "A prioritized plan of quick wins and larger builds, each with an owner, a KPI and a rough effort estimate." },
      { heading: "Data & Guardrails", description: "Tracking, CRM and consent are fixed, and brand voice, approval steps and privacy rules are written into every workflow." },
      { heading: "Pilot", description: "We launch one or two use cases, such as AI search content or a lead agent, and measure against a clear baseline." },
      { heading: "Scale & Automate", description: "Proven workflows are automated, connected to your stack and documented so your team can run them confidently." },
      { heading: "Optimize & Report", description: "Monthly reviews of results, model and prompt updates, and new tests as AI platforms and search behavior change." },
    ],
  },
  stack: {
    text: "Leading AI models and marketing platforms, connected to your data.",
    groups: [
      { name: "AI models", items: ["OpenAI GPT", "Claude", "Gemini", "Perplexity", "Midjourney"] },
      { name: "Automation", items: ["Make", "Zapier", "n8n", "LangChain", "Custom APIs"] },
      { name: "Marketing platforms", items: ["HubSpot", "Klaviyo", "Google Ads", "Meta Ads", "LinkedIn Ads"] },
      { name: "Data & analytics", items: ["GA4", "Google Tag Manager", "BigQuery", "Looker Studio", "Search Console"] },
    ],
  },
  why: {
    heading: "Why Choose Us for <span>AI Marketing</span>",
    text: "An AI engineering studio and a growth team under one roof.",
    items: [
      { heading: "We Build, Not Just Prompt", icon: "FiCode", description: "When off-the-shelf tools fall short, our engineers build custom agents, integrations and models on your data." },
      { heading: "Humans in the Loop", icon: "FiEye", description: "Every public-facing output is reviewed by people who know marketing, so speed never costs you accuracy or trust." },
      { heading: "Measured Against Revenue", icon: "FiTarget", description: "Each AI use case has a KPI tied to leads, pipeline or cost, not vanity metrics or tool usage." },
      { heading: "Privacy and Brand Safety", icon: "FiShield", description: "Consent, data handling and brand guidelines are designed into workflows, with GDPR in mind from the start." },
      { heading: "Ahead of AI Search", icon: "FiCompass", description: "We track how AI assistants talk about your brand and adapt as Google, ChatGPT and Perplexity evolve." },
      { heading: "Your Team Gets Stronger", icon: "FiBookOpen", description: "Documented playbooks and training so your marketers can use and improve the workflows we build." },
    ],
  },
  work: ["kc-elite-marketing", "pauseitive", "orderpay"],
  related: [
    { href: "/digital-marketing", text: "Digital Marketing" },
    { href: "/seo-services", text: "SEO & AI Search" },
    { href: "/ai-automation", text: "AI Agents & Automation" },
    { href: "/content-marketing", text: "Content Marketing" },
  ],
  cta: {
    heading: "Find out where AI can move your marketing first",
    text: "Book a free AI marketing audit. We will review your funnel, data and tools and send a prioritized list of AI use cases with expected effort and KPIs.",
  },
  faqs: [
    {
      question: "What is AI marketing?",
      answer:
        "AI marketing uses artificial intelligence to plan, create, target and measure marketing. In practice that means AI-assisted content and ad creative, chat agents that qualify leads, personalized email and website experiences, predictive lead scoring and optimizing your brand for AI answer engines. The best results come from pairing these tools with experienced marketers and clean data.",
    },
    {
      question: "What is generative engine optimization (GEO)?",
      answer:
        "GEO, sometimes called AEO or AI search optimization, is the practice of making your brand easy for AI assistants such as ChatGPT, Perplexity, Gemini and Google AI Overviews to understand and cite. It builds on SEO with clear entity information, structured data, answer-ready content and credible mentions on other sites, plus tracking of how often AI answers include you.",
    },
    {
      question: "Will AI-generated content hurt our SEO or brand?",
      answer:
        "Not when it is done properly. Search engines reward helpful, accurate content regardless of how it was drafted. We use AI to speed up research, outlines and first drafts, then human editors add expertise, examples and brand voice and check every fact. Low-effort, unedited AI content is what causes problems, and we do not publish it.",
    },
    {
      question: "How is your AI marketing different from your AI automation service?",
      answer:
        "AI marketing focuses on growth: being found, creating content and ads, and converting and nurturing leads. Our AI automation service covers operations across the business, such as document processing, support and internal workflows. Many clients start with a marketing use case like a lead qualification agent and later extend automation to other teams.",
    },
    {
      question: "How much does AI marketing cost?",
      answer:
        "It depends on the use cases, the channels involved, content volume, ad spend and whether custom AI development is needed. We start with a free AI marketing audit, then send a written proposal with a prioritized roadmap, so you can begin with one focused pilot and expand once it shows results.",
    },
    {
      question: "Is our customer data safe when you use AI tools?",
      answer:
        "We design workflows so personal data is only shared with tools when it is necessary and permitted. That includes using business-tier AI services that do not train on your data, minimizing and masking sensitive fields, respecting consent, and documenting data flows. GDPR and other applicable requirements are considered from the start.",
    },
    {
      question: "How quickly can we see results?",
      answer:
        "Quick wins such as AI-assisted content workflows, ad creative testing or a lead qualification agent can typically go live within a few weeks. AI search visibility and SEO gains build over several months. We agree on KPIs and a baseline before the pilot, so you can see clearly what is working.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
