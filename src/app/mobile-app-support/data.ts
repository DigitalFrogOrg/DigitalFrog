import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/mobile-app-support",
  schemaName: "Mobile App Support & Maintenance",
  shortName: "App Support",
  bannerHeading: "Mobile App Support & Maintenance",
  visualChips: ["iOS Updates", "Android Updates", "Crashlytics", "Sentry", "Security Patches", "Monitoring"],
  visualLabel: "Monitor · Fix · Update · Improve",
  hero: {
    eyebrow: "Mobile App Maintenance Company",
    title: "Mobile App Support <span>and Maintenance That Lasts</span>",
    text: "We keep your iOS and Android apps stable, secure and compatible with every OS release, and keep shipping improvements so the product grows after launch.",
  },
  intro: {
    heading: "Mobile App Support and Maintenance, <span>Handled End to End</span>",
    text:
      "Launching an app is the start of its life, not the end. Every year Apple and Google ship new OS versions, devices and store policies, third-party SDKs change, and users report issues you never saw in testing. Digital Frog provides mobile app support and maintenance that keeps your product healthy: crash and performance monitoring, prompt bug fixes, OS and SDK upgrades, security patches, dependency updates and store compliance. Alongside the essential upkeep, we ship planned feature enhancements so your app keeps improving. We support apps we built and apps built by other teams, starting with a code review and knowledge handover.",
    more:
      "Support is organized around agreed response times, a shared priority system and a monthly view of what was fixed, what was improved and what is coming next. You always know the health of your app and where the maintenance effort went.",
    image: {
      src: "/images/image-consulting.webp",
      alt: "Mobile app support engineer monitoring app health, crashes and updates",
    },
    points: [
      "Ready for each new iOS and Android release",
      "Crash and performance monitoring in production",
      "Agreed response times by issue severity",
      "Security patches and dependency upgrades",
      "Planned enhancements, not just bug fixes",
    ],
  },
  services: {
    heading: "Our App Support & <span>Maintenance Services</span>",
    text: "Everything needed to keep a live mobile app reliable, compliant and moving forward.",
    items: [
      {
        heading: "OS & Device Compatibility Updates",
        icon: "FiRefreshCw",
        description:
          "We test against iOS and Android betas, update target SDK levels, adopt required platform APIs and fix layout issues on new screen sizes, so each major OS release lands without breaking your app or store listing.",
      },
      {
        heading: "Bug Fixing & Issue Resolution",
        icon: "FiTool",
        description:
          "Reported issues are triaged by severity, reproduced, fixed and released through a controlled pipeline. Critical problems are handled first, with hotfixes and staged rollouts used to limit the impact on your users.",
      },
      {
        heading: "Monitoring & Incident Response",
        icon: "FiActivity",
        description:
          "Crash reporting, performance tracing and backend alerts with tools like Firebase Crashlytics and Sentry. We watch trends after every release and act on regressions before they turn into bad reviews or churn.",
      },
      {
        heading: "Security Patches & Dependency Updates",
        icon: "FiShield",
        description:
          "Regular updates to third-party libraries, SDKs and backend packages, with fixes for known vulnerabilities, certificate and key rotation, and reviews of data handling against GDPR and app store privacy requirements.",
      },
      {
        heading: "Performance Optimization",
        icon: "FiZap",
        description:
          "We profile startup time, memory, battery use, network calls and app size, then tune the code and assets that slow users down. Faster, lighter apps tend to retain users and rank better in the stores.",
      },
      {
        heading: "Feature Enhancements",
        icon: "FiTrendingUp",
        description:
          "A planned stream of improvements based on analytics, reviews and your roadmap: new features, UX refinements, AI capabilities and integrations, delivered in regular, predictable releases alongside the essential maintenance work that keeps the app stable.",
      },
    ],
  },
  industries: {
    heading: "Apps We <span>Keep Running</span>",
    text: "Ongoing support for products where downtime and bugs carry a real cost.",
    items: [
      {
        heading: "Fintech & Payments",
        icon: "FiCreditCard",
        description: "Careful updates and monitoring for apps where a failed transaction or security issue directly affects customers.",
      },
      {
        heading: "Healthcare",
        icon: "FiHeart",
        description: "Maintenance that respects HIPAA and GDPR obligations, with audit-friendly change records and secure data handling.",
      },
      {
        heading: "E-commerce & Retail",
        icon: "FiShoppingCart",
        description: "Stable checkout, payments and promotions during peak trading periods, with fast fixes when something breaks.",
      },
      {
        heading: "Hospitality & Food",
        icon: "FiCoffee",
        description: "Ordering, booking and loyalty apps kept in sync with POS, menu and payment integrations as those systems change.",
      },
      {
        heading: "Education",
        icon: "FiBookOpen",
        description: "Learning apps updated ahead of each school term, with device compatibility for classroom tablets and phones.",
      },
      {
        heading: "SaaS & Enterprise",
        icon: "FiBriefcase",
        description: "Companion and internal apps maintained alongside your web platform, keeping pace with API and identity provider changes.",
      },
    ],
  },
  process: {
    heading: "How Our Support <span>Works</span>",
    text: "A predictable routine for keeping your app healthy, with clear priorities and regular reporting.",
    items: [
      {
        heading: "Onboarding & Code Review",
        description: "We review the codebase, infrastructure, accounts and release process, and document risks and quick wins.",
      },
      {
        heading: "Monitoring Setup",
        description: "Crash reporting, performance tracing, uptime checks and alerts configured so problems surface before users report them.",
      },
      {
        heading: "Agree Priorities & Response Times",
        description: "Together we define severity levels, response times and communication channels that match your business needs.",
      },
      {
        heading: "Fix, Update & Improve",
        description: "Bug fixes, OS upgrades, security patches and enhancements delivered in planned releases or urgent hotfixes.",
      },
      {
        heading: "Test & Release",
        description: "Each change is regression tested on real devices, then rolled out in stages through the App Store and Google Play.",
      },
      {
        heading: "Report & Plan Ahead",
        description: "Monthly summaries of app health, work completed and upcoming platform changes, with a prioritized backlog.",
      },
    ],
  },
  stack: {
    text: "Tooling we use to monitor, maintain and release live mobile apps.",
    groups: [
      { name: "Mobile", items: ["Swift", "Kotlin", "Flutter", "React Native", "Xcode", "Android Studio"] },
      { name: "Monitoring", items: ["Firebase Crashlytics", "Sentry", "Datadog", "Firebase Performance"] },
      { name: "Release & CI/CD", items: ["Fastlane", "GitHub Actions", "Bitrise", "TestFlight", "Google Play Console"] },
      { name: "Backend & cloud", items: ["Node.js", "Firebase", "AWS", "Google Cloud"] },
    ],
  },
  why: {
    heading: "Why Teams Trust Us <span>With Their Live Apps</span>",
    text: "Maintenance run by the same engineers who design and build mobile products.",
    items: [
      {
        heading: "Proactive, Not Reactive",
        icon: "FiBell",
        description: "We track OS betas, SDK deprecations and store policy changes so updates happen before deadlines, not after.",
      },
      {
        heading: "We Take Over Any Codebase",
        icon: "FiGitBranch",
        description: "Native or cross-platform, built by us or someone else, we onboard with a structured review and handover.",
      },
      {
        heading: "Clear Response Times",
        icon: "FiClock",
        description: "Severity levels and response targets agreed in writing, so everyone knows what happens when something breaks.",
      },
      {
        heading: "Safe Releases",
        icon: "FiCheckCircle",
        description: "Regression testing, staged rollouts and quick rollback plans reduce the risk of each update reaching users.",
      },
      {
        heading: "Visible Work",
        icon: "FiBarChart2",
        description: "Shared backlog and monthly reporting show what was fixed, what improved and where hours were spent.",
      },
      {
        heading: "Room to Grow",
        icon: "FiTrendingUp",
        description: "When you are ready for new features or AI capabilities, the same team scales up without a new onboarding.",
      },
    ],
  },
  work: ["orderpay", "ontapp", "classcalc"],
  related: [
    { href: "/project-rescue", text: "Project Rescue" },
    { href: "/mobile-app-testing", text: "Mobile App Testing" },
    { href: "/devops-mlops", text: "DevOps & MLOps" },
    { href: "/native-app-development", text: "Native App Development" },
    { href: "/mobile-app-consulting", text: "Mobile App Consulting" },
  ],
  cta: {
    heading: "Need a team to look after your app?",
    text: "Tell us about your app and what has been going wrong. We will review it in a free consultation and propose a support plan that fits.",
  },
  faqs: [
    {
      question: "What is included in mobile app support and maintenance?",
      answer:
        "Our mobile app support and maintenance covers crash and performance monitoring, bug fixes, compatibility updates for new iOS and Android versions, security patches, dependency and SDK upgrades, app store compliance and performance tuning. Most clients also include a planned budget for feature enhancements, so the app keeps improving rather than simply staying online.",
    },
    {
      question: "How much does mobile app maintenance cost?",
      answer:
        "Maintenance cost depends on the size and complexity of the app, the number of platforms and integrations, the response times you need and how much enhancement work you want each month. After a free consultation and a short code review, we give you a fixed, milestone-based or monthly estimate with the scope written out clearly.",
    },
    {
      question: "Can you maintain an app that another company built?",
      answer:
        "Yes. We regularly take over apps built by other agencies or in-house teams. We start with a code and infrastructure review, collect access to repositories, stores and cloud accounts, and document any risks. From there we stabilize the app and move into a regular maintenance routine.",
    },
    {
      question: "How quickly do you respond to critical issues?",
      answer:
        "Response times are agreed with you at the start and depend on severity. A production outage or a crash affecting many users is treated as the top priority and worked on immediately within the agreed support hours, while minor bugs and improvements are scheduled into planned releases. We put the severity levels and targets in writing.",
    },
    {
      question: "Why does my app need updates for new iOS and Android versions?",
      answer:
        "Apple and Google release major OS versions every year, change required SDK levels and update store policies. Without updates, apps can crash, lose features, display incorrectly on new devices or eventually be blocked from publishing updates. We test on beta releases ahead of launch so your app is ready on day one.",
    },
    {
      question: "What is the difference between app support and app maintenance?",
      answer:
        "Support is reactive: responding to incidents, user-reported bugs and questions so the app keeps working. Maintenance is proactive: OS and SDK upgrades, security patches, refactoring, performance work and dependency updates that prevent problems. A good plan combines both, and we offer them together under one team.",
    },
    {
      question: "Do you offer monthly app maintenance plans?",
      answer:
        "Yes. Many clients choose a monthly plan with a set level of maintenance and enhancement capacity, agreed response times and monthly reporting. If your needs are lighter or more occasional, we can also work on a time and materials basis or quote fixed-scope update projects.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
