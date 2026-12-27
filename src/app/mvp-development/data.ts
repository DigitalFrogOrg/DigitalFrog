import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/mvp-development",
  schemaName: "MVP Development",
  shortName: "MVP",
  bannerHeading: "MVP Development",
  visualChips: ["Discovery", "Prototype", "Next.js", "Flutter", "Supabase", "Analytics"],
  visualLabel: "Validate · Launch · Learn · Iterate",
  hero: {
    eyebrow: "MVP Development Company for Startups",
    title: "MVP Development for Startups <span>From Idea to Launch, Fast</span>",
    text: "We help founders scope, design and ship a minimum viable product real users can try, then measure what works so the next round of building is based on evidence, not guesswork.",
  },
  intro: {
    heading: "An MVP Built to <span>Answer Your Riskiest Question</span>",
    image: {
      src: "/images/Group1707479746.webp",
      alt: "Startup MVP moving from sketches and prototype screens to a launched mobile and web product",
    },
    points: [
      "Scope cut to what proves the idea",
      "Clickable prototype before code is written",
      "Launch-ready web or mobile product",
      "Analytics to measure real user behavior",
      "Codebase that can grow after launch",
    ],
    text:
      "Digital Frog provides MVP development for startups and for new ventures inside established companies. A minimum viable product is the smallest version of your idea that real users can adopt, and its job is to test your biggest assumption, whether that is demand, willingness to pay or a workflow nobody has tried before. We run a short discovery to find that assumption, cut the feature list to what tests it, prototype quickly with AI-assisted design and code tools, and build a polished first release on a stack that does not need rewriting once traction arrives.",
    more:
      "After launch we stay with you: setting up analytics, interviewing early users, and turning what you learn into a prioritized roadmap. The goal is a product you can put in front of customers and investors with confidence, and a clear plan for what to build next.",
  },
  services: {
    heading: 'Our MVP <span style="color:#2b90c3">Development Services</span>',
    text: "Everything a founder needs to go from idea to a product in users’ hands.",
    items: [
      {
        heading: "Product Discovery & Scoping",
        icon: "FiCompass",
        description:
          "Workshops that clarify the problem, target users and riskiest assumptions, ending in a prioritized feature list, user flows and a fixed-scope plan for the first release, so nothing is built just because it was on a wish list.",
      },
      {
        heading: "AI-Assisted Rapid Prototyping",
        icon: "FiPenTool",
        description:
          "Clickable, realistic prototypes produced in days using AI-assisted design and code tools, ready for user interviews, early sales conversations or investor meetings before you commit significant budget to full development.",
      },
      {
        heading: "Web & Mobile MVP Development",
        icon: "FiSmartphone",
        description:
          "Production-quality first releases as a web app, cross-platform mobile app or both, built with Next.js, React Native or Flutter on managed back ends that let a small team move quickly and cheaply.",
      },
      {
        heading: "AI-Powered MVPs",
        icon: "FiCpu",
        description:
          "MVPs where AI is the product: assistants, copilots, document processing or recommendation features built on leading language models, with evaluation and cost controls so the demo works reliably with real users.",
      },
      {
        heading: "Launch, Analytics & Feedback Loops",
        icon: "FiBarChart2",
        description:
          "App store and web launch, product analytics, event tracking, in-app feedback and onboarding funnels, so you can see where users activate, where they drop off and which features they actually use.",
      },
      {
        heading: "Post-MVP Iteration & Scaling",
        icon: "FiTrendingUp",
        description:
          "Once the idea is validated, we turn learning into a roadmap, harden the architecture, add the features users ask for and prepare the product and codebase for growth or technical due diligence.",
      },
    ],
  },
  industries: {
    heading: "MVPs for Every Kind of Venture",
    text: "Founders and innovation teams we help get to market.",
    items: [
      {
        heading: "Pre-Seed & Seed Startups",
        icon: "FiZap",
        description:
          "First products built to win early customers, generate usage data and give investors something real to try.",
      },
      {
        heading: "Corporate Innovation Teams",
        icon: "FiBriefcase",
        description:
          "New ventures inside established companies, tested with real users before a full budget and team commitment.",
      },
      {
        heading: "Marketplaces",
        icon: "FiUsers",
        description:
          "Two-sided products launched lean to test whether supply and demand really meet, before scaling either side.",
      },
      {
        heading: "Fintech",
        icon: "FiDollarSign",
        description:
          "Payment, savings and personal finance tools that validate demand while laying sound security and compliance foundations.",
      },
      {
        heading: "Health & Wellness",
        icon: "FiHeart",
        description:
          "Patient, fitness and wellbeing apps scoped to prove engagement while respecting privacy rules such as HIPAA and GDPR.",
      },
      {
        heading: "EdTech",
        icon: "FiBookOpen",
        description:
          "Learning products piloted with a few classrooms, schools or cohorts to prove outcomes before a wider rollout.",
      },
    ],
  },
  process: {
    heading: "Our MVP <span>Launch Process</span>",
    text: "A focused path designed to get evidence quickly without cutting corners on quality.",
    items: [
      {
        heading: "Discovery Sprint",
        description:
          "We define the problem, users, success metrics and the single assumption the MVP must test.",
      },
      {
        heading: "Scope & Roadmap",
        description:
          "Features are ranked into must-have now and later, producing a fixed scope, timeline and milestones.",
      },
      {
        heading: "Prototype & User Testing",
        description:
          "A clickable prototype is put in front of target users so flows are fixed before any code is written.",
      },
      {
        heading: "Rapid Build",
        description:
          "Short sprints with a live staging link each week, so you see progress and can adjust priorities quickly.",
      },
      {
        heading: "Launch",
        description:
          "Store submissions, web deployment, analytics and onboarding set up so the first users get a smooth start.",
      },
      {
        heading: "Measure & Iterate",
        description:
          "We review usage data and feedback with you and plan the next release around what users actually do.",
      },
    ],
  },
  stack: {
    text: "A lean stack chosen for speed now and scale later.",
    groups: [
      { name: "Web & mobile", items: ["Next.js", "React", "React Native", "Flutter", "TypeScript"] },
      { name: "Back end", items: ["Supabase", "Firebase", "Node.js", "PostgreSQL", "Stripe"] },
      { name: "AI & prototyping", items: ["Figma", "OpenAI API", "Claude API", "Vercel AI SDK"] },
      { name: "Launch & analytics", items: ["Vercel", "Expo", "PostHog", "Mixpanel", "Sentry"] },
    ],
  },
  why: {
    heading: "Why Founders Build <span>Their MVP With Us</span>",
    text: "A product partner focused on learning fast, not just shipping features.",
    items: [
      {
        heading: "Ruthless Scoping",
        icon: "FiScissors",
        description:
          "We push back on nice-to-have features so your budget goes into testing the assumption that matters most.",
      },
      {
        heading: "AI-Accelerated Delivery",
        icon: "FiZap",
        description:
          "AI-assisted design and coding speed up prototyping and routine work, with experienced engineers reviewing every change.",
      },
      {
        heading: "Investor-Ready Quality",
        icon: "FiAward",
        description:
          "A polished, stable product and clean codebase that hold up to demos, pilots and technical due diligence.",
      },
      {
        heading: "No Throwaway Code",
        icon: "FiGitBranch",
        description:
          "We build on a stack that can scale, so validation leads to growth instead of an expensive rewrite.",
      },
      {
        heading: "Product Thinking Included",
        icon: "FiTarget",
        description:
          "Metrics, user interviews and roadmap planning are part of the engagement, not an optional extra.",
      },
      {
        heading: "Founder-Friendly Terms",
        icon: "FiFileText",
        description:
          "Fixed-scope milestones, full IP ownership and an NDA on request, so you can raise and hire with confidence.",
      },
    ],
  },
  cta: {
    heading: "Ready to put your MVP in front of real users?",
    text: "Tell us about your idea and we will help you scope a first release that tests what matters, with a clear timeline and fixed, milestone-based estimate.",
  },
  work: ["pauseitive", "ontapp", "classcalc"],
  related: [
    { href: "/project-rescue", text: "Project Rescue" },
    { href: "/no-code-development", text: "No-Code Development" },
    { href: "/ai-app-development", text: "AI App Development" },
    { href: "/cross-platform-app-development", text: "Cross-Platform App Development" },
    { href: "/ui-ux-design", text: "UI/UX Design" },
  ],
  faqs: [
    {
      question: "What is MVP development?",
      answer:
        "MVP development is the process of designing and building a minimum viable product: the smallest usable version of a product that delivers core value and lets you test your key assumptions with real users. It is not a rough demo. A good MVP is focused but polished enough that people adopt it, so the data you collect about demand and behavior is trustworthy.",
    },
    {
      question: "How much does it cost to build an MVP for a startup?",
      answer:
        "MVP cost depends on the platforms you need (web, iOS, Android), the number of core features and user roles, integrations such as payments, any AI functionality, and how much design polish your market expects. Tight scoping is the biggest lever on budget. After a free consultation and short discovery, we give you a fixed, milestone-based estimate for the first release.",
    },
    {
      question: "How long does MVP development take?",
      answer:
        "Most MVPs take 6 to 12 weeks from discovery to launch. A clickable prototype for user testing or investor conversations can be ready in one to two weeks. Timelines grow with multiple platforms, complex integrations or regulatory requirements, which is why we agree the scope and milestones up front and show working software every week.",
    },
    {
      question: "What features should my MVP include?",
      answer:
        "Only the features needed for a user to get the core value and for you to measure whether they did. Typically that means one main workflow, basic accounts, essential settings and analytics. Admin dashboards, extra integrations and advanced settings can usually wait. In discovery we rank every feature against the assumption you are testing, which keeps the first release small and fast.",
    },
    {
      question: "Should I build my MVP with no-code or custom code?",
      answer:
        "No-code tools such as Bubble or FlutterFlow suit simple products and very early validation on a tight budget. Custom code is better when the product has unique logic, AI at its core, heavy data, or when investors will review the technology. We use both and will recommend the route that fits your stage, budget and growth plans.",
    },
    {
      question: "Will my MVP help me raise investment?",
      answer:
        "An MVP gives investors something concrete: a working product, real usage data and evidence that customers want what you are building. We cannot promise funding, but we make sure the product is stable for demos, analytics capture the metrics investors ask about, and the codebase can pass technical due diligence. You keep full ownership of the code and IP.",
    },
    {
      question: "What happens after the MVP launches?",
      answer:
        "We review analytics and user feedback with you, decide what to keep, change or drop, and plan the next releases. Many founders continue with us on a dedicated team or milestone basis to iterate toward product-market fit, while others take the documented codebase to an in-house team. Either way, the architecture is designed to grow rather than be thrown away.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
