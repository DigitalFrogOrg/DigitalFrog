import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/cross-platform-app-development",
  schemaName: "Cross-Platform App Development",
  shortName: "Cross-Platform App",
  bannerHeading: "Cross-Platform App Development",
  visualChips: ["Flutter", "React Native", "Expo", "Dart", "TypeScript", "Firebase"],
  visualLabel: "One codebase · iOS · Android · Web",
  hero: {
    eyebrow: "Flutter & React Native Development",
    title: "Cross-Platform App Development <span>with Flutter & React Native</span>",
    text: "Launch on iOS and Android from one codebase. We build Flutter and React Native apps that look and perform like native, with one team, one roadmap and one budget.",
  },
  intro: {
    heading: "One Codebase, <span>Two App Stores</span>",
    text:
      "Cross-platform app development lets you ship an iPhone app and an Android app from a single codebase, which usually means a faster launch, a smaller team and simpler maintenance. Digital Frog builds with the two leading frameworks, Flutter and React Native, and chooses between them based on your product rather than habit. Flutter suits brand-heavy interfaces and pixel-consistent design; React Native suits teams already working in React and TypeScript, or products that share logic with a web app. Either way, you get platform-specific polish where it matters, native modules when a feature needs them, and one release process for both stores.",
    more:
      "Startups use cross-platform builds to validate an idea on both platforms at once, and established companies use them to replace two drifting native apps with one maintainable product. We also add AI features such as chat assistants, smart search and document scanning through shared services.",
    image: {
      src: "/images/androiddeveloper.webp",
      alt: "Cross-platform app built with Flutter and React Native running on iOS and Android",
    },
    points: [
      "One codebase for iOS, Android and often web",
      "Flutter or React Native, chosen for your product",
      "Native modules when a feature needs them",
      "One team, one backlog, one release process",
      "Lower long-term maintenance cost",
    ],
  },
  services: {
    heading: "Cross-Platform App <span>Development Services</span>",
    text: "Flutter and React Native engineering for new products, rescues and migrations.",
    items: [
      {
        heading: "Flutter App Development",
        icon: "FiFeather",
        description:
          "Flutter apps written in Dart with a consistent, highly branded interface on every device, smooth animations from Flutter's own rendering engine, and the option to extend the same codebase to web and desktop later.",
      },
      {
        heading: "React Native App Development",
        icon: "FiCode",
        description:
          "React Native apps in TypeScript using Expo and the new architecture, sharing components, state logic and API clients with your React web app, so one JavaScript team can own mobile and web together.",
      },
      {
        heading: "Cross-Platform MVPs",
        icon: "FiTarget",
        description:
          "A focused first release on both the App Store and Google Play, scoped around the features that prove your idea, with analytics and feedback loops in place so you know what to build next.",
      },
      {
        heading: "Native Modules & Integrations",
        icon: "FiLink",
        description:
          "Custom Swift and Kotlin modules for features a plugin cannot cover well, such as Bluetooth devices, payment terminals, advanced camera use or platform widgets, connected cleanly to your Flutter or React Native code.",
      },
      {
        heading: "Migration to Flutter or React Native",
        icon: "FiRepeat",
        description:
          "Moving apps off Xamarin, Ionic, Cordova or two diverging native codebases into one modern cross-platform app, migrated in phases so existing users, data and store listings carry over without disruption.",
      },
      {
        heading: "App Rescue & Performance Tuning",
        icon: "FiActivity",
        description:
          "Audits and fixes for cross-platform apps that are slow, crash-prone or stuck on old framework versions: render profiling, dependency upgrades, state management cleanup and automated tests that stop the same regressions coming back.",
      },
    ],
  },
  industries: {
    heading: "Who Cross-Platform <span>Works Best For</span>",
    text: "Products where reaching both platforms quickly matters more than platform-specific extremes.",
    items: [
      {
        heading: "Startups & New Ventures",
        icon: "FiTrendingUp",
        description:
          "Validate an idea on iOS and Android at the same time, on one budget, then iterate quickly on real usage.",
      },
      {
        heading: "E-commerce & Marketplaces",
        icon: "FiShoppingCart",
        description:
          "Shopping, booking and marketplace apps with shared checkout, search and push campaigns across both stores.",
      },
      {
        heading: "Hospitality & Food Ordering",
        icon: "FiCoffee",
        description:
          "Ordering, payments and loyalty apps that need identical behavior for every guest, whatever phone they carry.",
      },
      {
        heading: "Education & E-learning",
        icon: "FiBookOpen",
        description:
          "Course, tutoring and classroom apps that run on student phones and school tablets from one codebase.",
      },
      {
        heading: "Internal & Enterprise Tools",
        icon: "FiBriefcase",
        description:
          "Staff, sales and operations apps for mixed device fleets, connected to your existing systems and single sign-on.",
      },
      {
        heading: "Social & Community",
        icon: "FiMessageSquare",
        description:
          "Chat, feeds and community apps where shipping features to all users together keeps engagement consistent.",
      },
    ],
  },
  process: {
    text: "A practical path from framework choice to one app live in both stores.",
    items: [
      {
        heading: "Discovery & Framework Choice",
        description: "We review features, team skills and hardware needs, then recommend Flutter, React Native or native.",
      },
      {
        heading: "Shared Design System",
        description: "One shared component library that still respects iOS and Android conventions wherever users expect platform differences.",
      },
      {
        heading: "Architecture & Setup",
        description: "Project structure, state management, API layer and CI pipelines that build both platforms on every change.",
      },
      {
        heading: "Sprint Development",
        description: "Features built once and tested on iOS and Android each sprint, with builds sent through TestFlight and Play testing.",
      },
      {
        heading: "Platform QA",
        description: "Testing on real iPhones and Android devices to catch platform-specific layout, permission and performance issues.",
      },
      {
        heading: "Dual Store Launch",
        description: "Coordinated App Store and Google Play release, over-the-air updates where store rules allow, and ongoing support.",
      },
    ],
  },
  stack: {
    text: "Mature cross-platform frameworks with the native tools behind them.",
    groups: [
      { name: "Flutter", items: ["Dart", "Flutter", "Riverpod", "Bloc", "Dio"] },
      { name: "React Native", items: ["TypeScript", "React Native", "Expo", "React Query", "Redux Toolkit"] },
      { name: "Native bridges", items: ["Swift", "Kotlin", "Platform channels", "Turbo Modules"] },
      { name: "Backend & delivery", items: ["Firebase", "Supabase", "Node.js", "EAS", "Codemagic", "Fastlane"] },
    ],
  },
  why: {
    heading: "Why Teams Choose Us <span>for Cross-Platform</span>",
    text: "Cross-platform done properly, without the shortcuts that give it a bad name.",
    items: [
      {
        heading: "Framework-Neutral Advice",
        icon: "FiCompass",
        description: "We work in both Flutter and React Native, so the recommendation follows your product, not our preference.",
      },
      {
        heading: "Native Skills in the Team",
        icon: "FiTerminal",
        description: "Swift and Kotlin engineers write the native modules, so hardware features are never blocked by missing plugins.",
      },
      {
        heading: "Platform-Aware Design",
        icon: "FiLayout",
        description: "Navigation, gestures and system dialogs follow each platform's expectations, so neither app feels like a port.",
      },
      {
        heading: "Performance Checked on Device",
        icon: "FiZap",
        description: "We profile frame rate, startup time and app size on mid-range Android phones as well as recent iPhones.",
      },
      {
        heading: "Fast, Safe Releases",
        icon: "FiUploadCloud",
        description: "Automated builds for both stores and policy-compliant over-the-air updates let you ship urgent fixes without waiting for a full store release.",
      },
      {
        heading: "Code You Own",
        icon: "FiLock",
        description: "One documented codebase in your repository, easy for your own developers or any future team to maintain.",
      },
    ],
  },
  work: ["orderpay", "classcalc", "ontapp"],
  related: [
    { href: "/native-app-development", text: "Native App Development" },
    { href: "/mvp-development", text: "MVP Development" },
    { href: "/pwa-development", text: "PWA Development" },
    { href: "/mobile-app-design", text: "Mobile App Design" },
  ],
  faqs: [
    {
      question: "What is cross-platform app development?",
      answer:
        "Cross-platform app development is building one app that runs on both iOS and Android from a single shared codebase, using frameworks such as Flutter or React Native. Most of the code, including screens, business logic and API calls, is written once. Platform-specific code is added only where a feature needs it, which keeps cost and maintenance lower than two separate native apps.",
    },
    {
      question: "Flutter vs React Native: which is better for our app?",
      answer:
        "Both are production-ready. Flutter is often the better choice for custom, brand-heavy interfaces and consistent visuals across devices, and it can also target web and desktop. React Native fits teams that already use React and TypeScript, or products that share code with a React web app. We recommend one after reviewing your features, team and long-term plans.",
    },
    {
      question: "How much does cross-platform app development cost?",
      answer:
        "Cost depends on feature scope, design complexity, backend and integration work, and how many native modules are needed. Because most code is shared, a cross-platform app usually costs noticeably less than building separate iOS and Android apps. After a free consultation we provide a fixed, milestone-based estimate, so you know the budget for both platforms upfront.",
    },
    {
      question: "How long does it take to build a Flutter or React Native app?",
      answer:
        "A focused cross-platform MVP typically takes 8 to 12 weeks to reach both the App Store and Google Play. More complex apps with payments, real-time features or many integrations usually take 4 to 7 months. Building once for both platforms is one of the main reasons teams choose this approach.",
    },
    {
      question: "Do cross-platform apps perform as well as native apps?",
      answer:
        "For most business, commerce and content apps, users cannot tell the difference when the app is built well. Flutter renders its own interface at high frame rates, and React Native's new architecture removes much of its old bridge overhead. Native still wins for heavy real-time media, complex background work and some hardware-intensive features, and we will tell you if your app falls into that group.",
    },
    {
      question: "Can you migrate our Xamarin, Ionic or native apps to one codebase?",
      answer:
        "Yes. Microsoft ended support for Xamarin in 2024, and many Ionic and Cordova apps struggle with performance, so these are common migrations. We audit the current apps, plan a phased move to Flutter or React Native, and carry over user accounts, data and store listings so existing users simply receive an update.",
    },
    {
      question: "Who owns the code, and do you support the app after launch?",
      answer:
        "You own the codebase, the developer accounts and every service we set up. After launch we monitor crashes, keep Flutter or React Native and their dependencies up to date, handle yearly iOS and Android changes and ship new features. You can choose a maintenance plan, a dedicated team or a full handover to your own developers.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
