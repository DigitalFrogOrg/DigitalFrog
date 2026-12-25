import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/ai-app-development",
  schemaName: "AI App Development",
  shortName: "AI App",
  bannerHeading: "AI App Development",
  visualChips: ["OpenAI API", "Claude API", "Core ML", "TensorFlow Lite", "Swift", "Kotlin"],
  visualLabel: "Assistants · Copilots · Voice · Vision",
  hero: {
    eyebrow: "AI App Development Company",
    title: "AI App Development <span>for Products People Love</span>",
    text: "We design and build AI-powered mobile and web apps: in-app assistants, copilots, smart recommendations, voice and image features that make your product faster and more useful.",
  },
  intro: {
    heading: "AI-Powered App Development, <span>Designed Around Your Users</span>",
    image: {
      src: "/images/2353Group.webp",
      alt: "Illustration of a mobile app with an AI chat assistant, voice input and personalized recommendations",
    },
    points: [
      "AI features scoped to a clear user problem",
      "iOS, Android and web from one product team",
      "On-device AI where privacy or speed matters",
      "Usage and AI costs tracked from day one",
    ],
    text:
      "Digital Frog is an AI app development company that puts AI where users feel it: an assistant that answers questions about their account, a copilot that drafts the next step, recommendations that learn from behavior, voice input, photo recognition or a feed that adapts to each person. We handle AI-powered app development end to end, from product strategy and UX for AI to the mobile and web front end, the backend, model integration and safety guardrails. You can start with a new AI-first product or add AI features to an app you already run, and we design each feature so it stays fast, private and affordable at scale.",
    more:
      "We work with leading model APIs such as OpenAI, Anthropic Claude and Google Gemini, open models you host yourself, and on-device frameworks like Core ML and TensorFlow Lite. Choosing between them is about cost, latency and privacy, and we explain the trade-off before you commit.",
  },
  services: {
    heading: 'Our AI App <span style="color:#2b90c3">Development Services</span>',
    text: "AI features designed as part of the product, built to be useful, trustworthy and cheap to run.",
    items: [
      {
        heading: "AI Chat Assistants & In-App Support",
        icon: "FiMessageSquare",
        description:
          "Conversational assistants inside your app that answer from your own content and the user's account data, hand off to a human when needed and log every conversation, so support costs fall while answers stay accurate and on brand.",
      },
      {
        heading: "AI Copilots for SaaS Products",
        icon: "FiCommand",
        description:
          "Copilot features that draft documents, summarize activity, fill forms and suggest next actions inside your product, with tool calling into your APIs and permission checks so the AI only sees and does what the user is allowed to.",
      },
      {
        heading: "Personalization & Recommendations",
        icon: "FiStar",
        description:
          "Recommendation engines and personalized feeds for content, products and learning paths, combining behavioral signals with embeddings, so every user sees what matters to them and you can measure lift with A/B testing built into the release.",
      },
      {
        heading: "Voice & Speech Features",
        icon: "FiMic",
        description:
          "Speech-to-text, voice commands, real-time transcription and natural text-to-speech for hands-free, accessibility and multilingual use cases, tuned for noisy real-world audio, regional accents and the tight latency budget of a mobile app.",
      },
      {
        heading: "Image Recognition & Camera AI",
        icon: "FiCamera",
        description:
          "Camera features that identify products, scan documents and receipts, read labels or check photo quality, running on device with Core ML or TensorFlow Lite when speed and privacy matter, or in the cloud for heavier models.",
      },
      {
        heading: "AI Feature Integration for Existing Apps",
        icon: "FiZap",
        description:
          "Already have an app? We audit your product for the AI features with the best return, then add them to your current iOS, Android or web codebase without a rewrite, behind feature flags so you can roll out gradually.",
      },
    ],
  },
  industries: {
    heading: "AI-Powered Apps <span>Across Industries</span>",
    text: "Where AI features change how people use an app every day.",
    items: [
      {
        heading: "Health & Fitness",
        icon: "FiActivity",
        description: "AI coaching, symptom triage assistants, meal photo logging and personalized plans, built with HIPAA and GDPR requirements in mind.",
      },
      {
        heading: "Education & Learning",
        icon: "FiBookOpen",
        description: "AI tutors, instant feedback on answers, adaptive practice and study assistants that explain concepts in the way each learner needs.",
      },
      {
        heading: "Retail & E-commerce",
        icon: "FiShoppingCart",
        description: "Shopping assistants, visual product search, personalized recommendations and conversational checkout support that help customers find and buy faster.",
      },
      {
        heading: "Fintech & Banking",
        icon: "FiDollarSign",
        description: "Spending insights, receipt scanning, natural-language account queries and fraud alerts users understand, with strict data handling and audit logs.",
      },
      {
        heading: "Hospitality & Food",
        icon: "FiCoffee",
        description: "Menu assistants, smart ordering suggestions, voice ordering and guest messaging that answers common questions around the clock.",
      },
      {
        heading: "B2B SaaS & Productivity",
        icon: "FiBriefcase",
        description: "In-product copilots, meeting and document summaries, smart search and auto-filled workflows that make your SaaS stickier.",
      },
    ],
  },
  process: {
    heading: "Our AI App <span>Development Process</span>",
    text: "Product thinking first, then fast prototypes on real data, then a production app with guardrails.",
    items: [
      {
        heading: "AI Opportunity Workshop",
        description: "We map user journeys, pick the AI features with the clearest value and define how success and safety will be measured.",
      },
      {
        heading: "UX for AI",
        description: "We design prompts, empty states, loading, error and feedback flows so users understand what the AI can do and trust it.",
      },
      {
        heading: "Prototype on Real Data",
        description: "A working prototype with your content tests answer quality, speed and cost per request before the full build starts.",
      },
      {
        heading: "App & AI Build",
        description: "Agile sprints deliver the mobile or web front end, backend, model integration and guardrails, with a testable build every sprint.",
      },
      {
        heading: "Evaluation & Safety Testing",
        description: "Automated evaluation sets, red-team prompts and device testing check accuracy, refusals, privacy leaks and performance.",
      },
      {
        heading: "Launch & Improve",
        description: "Store release, analytics on AI usage and cost, user feedback loops and ongoing prompt and model updates after launch.",
      },
    ],
  },
  stack: {
    text: "Model providers, on-device frameworks and app technologies we combine to ship AI features users rely on.",
    groups: [
      { name: "Models & APIs", items: ["OpenAI API", "Claude API", "Google Gemini", "Llama", "Whisper", "ElevenLabs"] },
      { name: "On-device AI", items: ["Core ML", "Apple Vision", "TensorFlow Lite", "ML Kit", "ONNX Runtime"] },
      { name: "Apps", items: ["Swift", "Kotlin", "React Native", "Flutter", "Next.js"] },
      { name: "AI backend", items: ["Node.js", "Python", "LangChain", "pgvector", "Pinecone", "Firebase"] },
    ],
  },
  why: {
    heading: "Why Teams Choose Us <span>for AI Apps</span>",
    text: "A product studio that builds apps and AI together, so the two actually fit.",
    items: [
      {
        heading: "Product Before Model",
        icon: "FiTarget",
        description: "We start from the user problem and add AI only where it makes the experience measurably faster or better.",
      },
      {
        heading: "Apps and AI in One Team",
        icon: "FiLayers",
        description: "Designers, mobile and web engineers and AI engineers work together, so features feel native instead of bolted on.",
      },
      {
        heading: "Cost Control Built In",
        icon: "FiDollarSign",
        description: "Caching, model routing and usage limits keep per-user AI costs predictable as your audience grows.",
      },
      {
        heading: "Privacy by Design",
        icon: "FiLock",
        description: "On-device processing, data redaction and zero-retention API settings where available, documented for GDPR and HIPAA reviews.",
      },
      {
        heading: "Guardrails and Evaluation",
        icon: "FiShield",
        description: "Test sets, content filters and human handoff rules ship with every AI feature, so quality is measured, not assumed.",
      },
      {
        heading: "Model-Agnostic Architecture",
        icon: "FiRepeat",
        description: "An abstraction layer lets you switch between OpenAI, Claude, Gemini or open models as prices and quality change.",
      },
    ],
  },
  work: ["classcalc", "ontapp", "orderpay"],
  related: [
    { href: "/ai-ml-development", text: "AI & ML Development" },
    { href: "/ai-automation", text: "AI Automation & Agents" },
    { href: "/cross-platform-app-development", text: "Cross-Platform App Development" },
    { href: "/mvp-development", text: "MVP Development" },
  ],
  cta: {
    heading: "Ready to build your AI-powered app?",
    text: "Share your idea or your existing app. In a free consultation we will suggest the AI features worth building first and give you a clear estimate.",
  },
  faqs: [
    {
      question: "How much does it cost to build an AI app?",
      answer:
        "The main cost drivers are the number of AI features, whether you need a new app or are adding AI to an existing one, the platforms (iOS, Android, web), data integrations and privacy requirements. Ongoing model usage is a separate running cost, which we estimate per active user during the prototype. After a free consultation, we give you a fixed, milestone-based estimate.",
    },
    {
      question: "How long does AI app development take?",
      answer:
        "Adding one AI feature to an existing app, such as an in-app assistant, typically takes 4 to 8 weeks. A new AI-powered MVP usually takes 10 to 16 weeks, and a full product with several AI features, multiple platforms and integrations takes longer. A working prototype on your data is usually ready within the first few weeks.",
    },
    {
      question: "Can you add AI features to our existing app?",
      answer:
        "Yes, and it is often the fastest route to value. We review your codebase and user journeys, recommend the AI features with the best return, and build them into your current iOS, Android or web app behind feature flags. There is no need to rebuild your product.",
    },
    {
      question: "Which AI model should our app use: OpenAI, Claude, Gemini or an open model?",
      answer:
        "It depends on the task, quality bar, latency, cost and privacy needs. Hosted models from OpenAI, Anthropic and Google are strongest for reasoning and conversation, open models suit private or high-volume use, and on-device models suit offline and instant features. We test candidates on your real data and build a model-agnostic layer so you can switch later.",
    },
    {
      question: "How do you keep user data private in an AI-powered app?",
      answer:
        "We send models only the data a feature needs, redact personal information where possible, use zero-retention or enterprise API terms, and run sensitive features on device or in your own cloud. Access controls ensure the AI sees only what the signed-in user can. This helps you meet GDPR, HIPAA and app store privacy requirements.",
    },
    {
      question: "How is AI app development different from AI automation?",
      answer:
        "AI app development puts AI inside a product your customers or staff use, such as an assistant, copilot or camera feature. AI automation focuses on agents and workflows that run business processes behind the scenes, like processing invoices or routing leads. Many clients do both, and our AI automation team covers the second.",
    },
    {
      question: "Who owns the app, prompts and AI configuration?",
      answer:
        "You do. You receive the full source code, prompts, evaluation sets, model configuration and documentation, and the app ships under your own developer and API accounts. Nothing depends on a proprietary Digital Frog platform, so you are free to maintain it in-house or keep working with us.",
    },
    {
      question: "What happens after the AI app launches?",
      answer:
        "AI features need tuning as real users arrive. We monitor answer quality, usage and cost, review flagged conversations, update prompts and models, and add features based on analytics. Ongoing support can be a monthly plan or ad hoc sprints, whichever suits your roadmap.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
