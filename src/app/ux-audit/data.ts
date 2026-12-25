import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/ux-audit",
  schemaName: "UX Audit Services",
  shortName: "UX Audit",
  bannerHeading: "UX Audit",
  visualChips: ["Heuristics", "GA4", "Heatmaps", "WCAG 2.2", "Usability Tests", "Benchmarks"],
  visualLabel: "Websites · Web apps · Mobile apps · SaaS",
  hero: {
    eyebrow: "UX Audit Sprint · Fixed scope",
    title: "UX Audit Services That <span>Show What to Fix First</span>",
    text: "A fixed-scope review of your website or app that finds where users struggle and why, then hands you a prioritized fix list and a walkthrough with your team.",
  },
  intro: {
    heading: "A Website and App UX Review <span>With a Clear Deliverable</span>",
    text:
      "Our UX audit services give product and marketing teams an expert, evidence-based answer to a simple question: what is stopping users from signing up, buying or finishing the task? We combine a heuristic evaluation by senior designers with your analytics, session recordings and heatmaps, a WCAG 2.2 AA accessibility check, short usability tests and a benchmark against competitors. Every finding is backed by evidence, rated by severity and business impact, and paired with a recommended fix. You receive a written report and a live walkthrough, so your team leaves knowing exactly what to change and in what order.",
    more:
      "It is the lowest-risk way to start working with Digital Frog. The scope and price are fixed before we begin, and if you want help acting on the findings, our designers and engineers can deliver the top fixes in an optional implementation sprint.",
    image: {
      src: "/images/ux-audit.webp",
      alt: "UX audit of a website and mobile app with annotated usability issues, heatmap data and a prioritized fix list",
    },
    points: [
      "Fixed scope, fixed price, clear deliverable",
      "Evidence from analytics, heatmaps and real users",
      "WCAG 2.2 AA accessibility check included",
      "Fixes ranked by impact and effort",
      "Optional sprint to implement the top fixes",
    ],
  },
  services: {
    heading: "What Our <span>UX Audit Services</span> Include",
    text: "Six lenses on your product, combined into one prioritized plan.",
    items: [
      {
        heading: "Heuristic Evaluation",
        icon: "FiCheckCircle",
        description:
          "Senior designers review key journeys against established usability heuristics, covering navigation, clarity, feedback, error handling, consistency and trust signals, and document each issue with screenshots, a severity rating and a specific recommendation.",
      },
      {
        heading: "Analytics & Heatmap Review",
        icon: "FiBarChart2",
        description:
          "We analyze GA4 or Mixpanel funnels, session recordings and heatmaps to find where users drop off, rage-click or stall, so recommendations focus on the pages and steps that cost you the most conversions.",
      },
      {
        heading: "Accessibility (WCAG) Check",
        icon: "FiEye",
        description:
          "Automated and manual testing against WCAG 2.2 AA, including contrast, keyboard navigation, focus order, form labels and screen reader behavior, with issues mapped to the exact success criteria and components that need fixing.",
      },
      {
        heading: "Usability Testing",
        icon: "FiUsers",
        description:
          "Moderated or unmoderated sessions with five to eight participants from your target audience completing real tasks on your live product or prototype, revealing the confusion, hesitation and workarounds that analytics alone cannot explain.",
      },
      {
        heading: "Competitor Benchmarking",
        icon: "FiTarget",
        description:
          "A structured comparison of your onboarding, pricing, checkout or core flows against three to five competitors, highlighting where they set user expectations and where you have room to stand out.",
      },
      {
        heading: "Prioritized Fix List & Sprint",
        icon: "FiList",
        description:
          "Every finding ranked by impact and effort into quick wins, larger fixes and items to test, presented in a walkthrough, with an optional implementation sprint where our team designs and ships the top changes.",
      },
    ],
  },
  industries: {
    heading: "UX Reviews for <span>Products That Must Convert</span>",
    text: "Where a fresh, expert look at usability pays back quickly.",
    items: [
      {
        heading: "SaaS & Web Apps",
        icon: "FiCloud",
        description: "Sign-up, onboarding and core workflows reviewed to lift trial activation and reduce support tickets and churn.",
      },
      {
        heading: "E-commerce",
        icon: "FiShoppingCart",
        description: "Product discovery, search, cart and checkout journeys audited to find the friction that causes abandoned orders.",
      },
      {
        heading: "Mobile Apps",
        icon: "FiSmartphone",
        description: "iOS and Android apps checked against platform conventions, gestures and the reasons behind poor store ratings.",
      },
      {
        heading: "Marketing Websites",
        icon: "FiMonitor",
        description: "Lead-generation sites reviewed for message clarity, navigation, page speed, mobile layout and the completion rate of contact forms.",
      },
      {
        heading: "Fintech",
        icon: "FiDollarSign",
        description: "Account opening, verification and payment flows where every confusing step loses customers and adds risk.",
      },
      {
        heading: "Healthcare & Public Sector",
        icon: "FiHeart",
        description: "Patient and citizen services where accessibility and plain language are both legal and ethical requirements.",
      },
    ],
  },
  process: {
    heading: "Our UX Audit <span>Process</span>",
    text: "A short, fixed engagement, usually 1 to 3 weeks from kickoff to walkthrough.",
    items: [
      {
        heading: "Kickoff & Access",
        description: "We agree on goals, key user journeys and target audience, and get read-only access to analytics and tools.",
      },
      {
        heading: "Data Review",
        description: "Funnels, recordings and heatmaps show where users drop off and which pages deserve the closest look.",
      },
      {
        heading: "Expert Evaluation",
        description: "Heuristic, accessibility and competitor reviews of each journey, with every issue captured, evidenced and rated.",
      },
      {
        heading: "User Testing",
        description: "Short task-based sessions with real users confirm the biggest problems and uncover ones experts may miss.",
      },
      {
        heading: "Report & Prioritization",
        description: "Findings are rated by severity, impact and effort and turned into a clear, ordered fix list with mockups.",
      },
      {
        heading: "Walkthrough & Next Steps",
        description: "A live session with your team to explain findings, answer questions and plan fixes or an implementation sprint.",
      },
    ],
  },
  stack: {
    text: "Research, analytics and accessibility tools we use to gather evidence for every finding.",
    groups: [
      { name: "Analytics & behavior", items: ["Google Analytics 4", "Mixpanel", "Hotjar", "Microsoft Clarity", "FullStory"] },
      { name: "User testing", items: ["Maze", "Lookback", "UserTesting", "Lyssna"] },
      { name: "Accessibility", items: ["axe DevTools", "WAVE", "Lighthouse", "VoiceOver", "NVDA"] },
      { name: "Reporting & design", items: ["Figma", "FigJam", "Loom", "Notion"] },
    ],
  },
  why: {
    heading: "Why Teams Start With <span>Our UX Audit</span>",
    text: "A low-risk first step that produces decisions, not a long list of opinions.",
    items: [
      {
        heading: "Fixed Scope and Price",
        icon: "FiFileText",
        description: "You know the journeys covered, the deliverables and the cost before we start, with no open-ended hours.",
      },
      {
        heading: "Evidence Behind Every Finding",
        icon: "FiSearch",
        description: "Each issue links to analytics, recordings, test clips or a WCAG criterion, so priorities are easy to defend internally.",
      },
      {
        heading: "Ranked for Action",
        icon: "FiTrendingUp",
        description: "Fixes are ordered by impact and effort, so your team knows which quick wins to ship this sprint.",
      },
      {
        heading: "Feasible Recommendations",
        icon: "FiCode",
        description: "Our designers work with engineers daily, so each fix is realistic to build in your current stack.",
      },
      {
        heading: "Fast Turnaround",
        icon: "FiClock",
        description: "Most audits finish within 1 to 3 weeks, so findings arrive while they can still shape your roadmap.",
      },
      {
        heading: "Help Implementing",
        icon: "FiTool",
        description: "Keep the report for your own team, or book an implementation sprint with the people who wrote it.",
      },
    ],
  },
  work: ["classcalc", "orderpay", "pauseitive"],
  related: [
    { href: "/conversion-rate-optimization", text: "Conversion Rate Optimization" },
    { href: "/ui-ux-design", text: "UI/UX Design" },
    { href: "/website-design", text: "Website Design" },
    { href: "/mobile-app-design", text: "Mobile App Design" },
  ],
  // Named, fixed-scope entry offer. Add `price` (e.g. "From $X") once the owner sets it.
  offer: {
    name: "UX Audit Sprint",
    tagline: "A fixed-scope, fixed-price review of one website or app.",
    duration: "Usually 1 to 3 weeks",
    priceNote: "Fixed price agreed before we start",
    includes: [
      "Kickoff call to agree goals, users and key journeys",
      "Expert heuristic review of up to three core journeys",
      "Analytics, heatmap and session recording review",
      "WCAG 2.2 AA accessibility spot check",
      "Five moderated or unmoderated usability sessions",
      "Benchmark against two competitors",
      "Prioritized fix list rated by severity and impact",
      "Written report and live walkthrough with your team",
    ],
    addOn: "Optional implementation sprint: our designers and engineers ship the top fixes.",
    cta: "Book your UX Audit Sprint",
  },
  cta: {
    heading: "Ready to start your UX audit?",
    text: "Tell us which website or app you want reviewed and what you want users to do. We will confirm the scope and send a fixed proposal.",
  },
  faqs: [
    {
      question: "What is a UX audit?",
      answer:
        "A UX audit is a structured review of a website or app that identifies usability problems and their causes. It combines expert evaluation against usability heuristics with evidence from analytics, heatmaps, accessibility testing and real users. The output is a prioritized list of issues and recommended fixes, so your team can improve conversion, task completion and satisfaction without guessing.",
    },
    {
      question: "How much do UX audit services cost?",
      answer:
        "The cost of UX audit services depends on how many user journeys and platforms are in scope, whether usability testing with recruited participants is included, the depth of the accessibility review and whether you want design mockups for the top fixes. Because scope is fixed, the price is too. After a free consultation we send a written, fixed, milestone-based proposal.",
    },
    {
      question: "How long does a UX audit take?",
      answer:
        "A UX audit usually takes 1 to 3 weeks. A focused review of one key journey on a website, such as checkout or sign-up, sits at the shorter end. A multi-journey review of a web app or mobile app with usability testing and a full accessibility check sits at the longer end. We confirm the exact timeline in the proposal.",
    },
    {
      question: "What do we receive at the end of a website or app UX review?",
      answer:
        "You receive a written report with every finding evidenced by screenshots, data or test clips, rated by severity and mapped to a recommended fix. It includes a prioritized fix list split into quick wins and larger changes, accessibility issues mapped to WCAG 2.2 criteria and, where useful, annotated mockups. We then walk your team through it in a live session.",
    },
    {
      question: "What is the difference between a UX audit and conversion rate optimization?",
      answer:
        "A UX audit is a fixed, one-off diagnosis: it tells you where and why users struggle and what to fix first. Conversion rate optimization is an ongoing program that tests changes with A/B experiments and measures the lift over time. Many teams start with an audit, ship the obvious fixes, then feed the remaining hypotheses into a CRO program.",
    },
    {
      question: "Do you need access to our analytics and code?",
      answer:
        "We ask for read-only access to analytics and, if you use them, heatmap or session recording tools. We do not need access to your codebase for the audit itself. If you have no analytics in place, we can still run a heuristic, accessibility and usability review, and we will recommend the tracking you should add.",
    },
    {
      question: "Can you implement the fixes after the audit?",
      answer:
        "Yes. The report is yours to use with your own team, but you can also book an optional implementation sprint. Our designers produce the updated screens and our engineers ship the changes in your website or app, starting with the highest-impact fixes. Because the same people ran the audit, there is no time lost re-explaining the findings.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
