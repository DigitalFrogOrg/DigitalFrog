import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/ios-development",
  schemaName: "iOS App Development",
  shortName: "iOS",
  bannerHeading: "iOS App Development",
  visualChips: ["Swift", "SwiftUI", "iPhone & iPad", "Apple Watch", "Apple TV", "App Store"],
  visualLabel: "iPhone · iPad · Apple Watch · Apple TV",
  hero: {
    eyebrow: "iOS App Development Company",
    title: "iOS App Development <span>for the Apple Ecosystem</span>",
    text: "We design and build Swift and SwiftUI apps for iPhone, iPad, Apple Watch and Apple TV that feel at home on Apple devices and are prepared for App Store review from the first sprint.",
  },
  intro: {
    heading: "An iOS App Development Company <span>That Thinks Like Apple Users</span>",
    text:
      "iPhone users expect apps that follow platform conventions, respect their privacy and feel fast on every gesture. As an iOS app development company, Digital Frog builds native apps in Swift and SwiftUI that meet those expectations, from the first wireframe to App Store approval. We design for iPhone and iPad, extend into widgets, Live Activities and Apple Watch where they add value, and integrate the services your product depends on: Apple Pay, Sign in with Apple, Face ID, HealthKit, payment gateways or your own APIs. Startups use us to launch a first iOS product, and established teams use us to modernize or scale an app already in the App Store.",
    more:
      "AI features are part of most iOS builds we scope today: on-device models with Core ML, Apple Intelligence and App Intents integrations, and cloud LLM features with clear privacy boundaries. We keep sensitive data on the device wherever we can.",
    image: {
      src: "/images/22201.webp",
      alt: "iOS app development for iPhone and iPad using Swift and SwiftUI",
    },
    points: [
      "Native Swift and SwiftUI, built to Apple guidelines",
      "Ready for App Store review from day one",
      "iPhone, iPad, Apple Watch and Apple TV",
      "Privacy-first: Face ID, Keychain, on-device AI",
      "TestFlight builds you can try every sprint",
    ],
  },
  services: {
    heading: "Our iOS App <span>Development Services</span>",
    text: "End-to-end iOS work, from a first App Store release to upgrading an app that has fallen behind recent iOS versions.",
    items: [
      {
        heading: "Custom iPhone App Development",
        icon: "FiSmartphone",
        description:
          "Native iPhone apps written in Swift with SwiftUI, structured with clear separation between interface, business logic and networking so your product can grow feature by feature without regressions or slowdowns.",
      },
      {
        heading: "iPad & Mac Catalyst Apps",
        icon: "FiTablet",
        description:
          "iPad layouts that make real use of the larger screen, with split views, Apple Pencil input, keyboard shortcuts and multitasking support, plus Mac Catalyst builds when your users also work on a Mac.",
      },
      {
        heading: "iOS UI/UX Design",
        icon: "FiPenTool",
        description:
          "Interfaces designed to Apple's Human Interface Guidelines, with Dynamic Type, Dark Mode, VoiceOver and native navigation patterns, so your app feels familiar to iPhone users from the first tap and holds up in accessibility reviews.",
      },
      {
        heading: "Apple Watch & Apple TV Apps",
        icon: "FiMonitor",
        description:
          "watchOS companions for workouts, health metrics and quick actions, and tvOS apps for streaming, fitness or content brands that want a lean-back experience in the living room, connected to the same backend.",
      },
      {
        heading: "Third-Party & Apple Service Integration",
        icon: "FiLink",
        description:
          "Secure, well-tested integration of payment gateways, chat and support SDKs, social logins and biometric authentication, alongside Apple Pay, Sign in with Apple, StoreKit subscriptions, HealthKit, MapKit and rich push notifications.",
      },
      {
        heading: "iOS App Migration & Upgrades",
        icon: "FiRefreshCw",
        description:
          "Migration of older Objective-C or UIKit apps to Swift and SwiftUI, dependency cleanup and compatibility work for each new iOS release, carried out in stages so your existing users never notice the transition.",
      },
    ],
  },
  industries: {
    heading: "iOS Apps <span>Across Industries</span>",
    text: "Where Apple's hardware, privacy model and engaged users create the strongest returns.",
    items: [
      {
        heading: "Healthcare & Wellness",
        icon: "FiHeart",
        description:
          "Patient, fitness and wellness apps using HealthKit and Apple Watch data, built with HIPAA and GDPR requirements in mind.",
      },
      {
        heading: "Fintech & Banking",
        icon: "FiDollarSign",
        description:
          "Banking, investing and payment apps with Face ID, Keychain storage, Apple Pay and strict data protection.",
      },
      {
        heading: "E-commerce & Retail",
        icon: "FiShoppingCart",
        description:
          "Shopping apps with Apple Pay checkout, rich product media, widgets and push campaigns that bring buyers back.",
      },
      {
        heading: "Media & Entertainment",
        icon: "FiFilm",
        description:
          "Streaming and content apps across iPhone, iPad and Apple TV, with subscriptions handled through StoreKit and AirPlay support.",
      },
      {
        heading: "Education",
        icon: "FiBookOpen",
        description:
          "iPad-first learning apps with Apple Pencil input, offline lessons and classroom-friendly controls for teachers and students.",
      },
      {
        heading: "Hospitality & Travel",
        icon: "FiMap",
        description:
          "Booking, ordering and loyalty apps with Wallet passes, Live Activities and location-aware offers for guests on the move.",
      },
    ],
  },
  process: {
    text: "Six clear stages, each with something you can review, test or sign off.",
    items: [
      {
        heading: "App Idea & Market Analysis",
        description: "We study your audience, competitors in the App Store and business goals to sharpen the concept.",
      },
      {
        heading: "Requirements & Documentation",
        description: "Functional specs, user flows, integrations and non-functional needs such as security are documented before estimates are finalized.",
      },
      {
        heading: "Design & Prototyping",
        description: "Wireframes and high-fidelity designs to Apple's guidelines, with a clickable prototype you can share for early user feedback.",
      },
      {
        heading: "MVP Development",
        description: "Swift and SwiftUI sprints delivered through TestFlight so you can try each build on your own iPhone.",
      },
      {
        heading: "QA & App Review Prep",
        description: "Testing across devices and iOS versions, plus privacy labels and a guideline check before App Store submission.",
      },
      {
        heading: "Launch & Ongoing Updates",
        description: "App Store release, crash monitoring and updates for each new iOS version and new Apple device.",
      },
    ],
  },
  stack: {
    text: "Apple's own frameworks first, with proven third-party tools where they make the app better.",
    groups: [
      { name: "Languages & UI", items: ["Swift", "SwiftUI", "UIKit", "Objective-C (legacy)"] },
      { name: "Apple frameworks", items: ["Combine", "SwiftData", "Core Data", "StoreKit 2", "HealthKit", "WidgetKit"] },
      { name: "AI & on-device ML", items: ["Core ML", "Create ML", "Vision", "App Intents"] },
      { name: "Tooling & release", items: ["Xcode", "XCTest", "TestFlight", "Xcode Cloud", "Fastlane", "Firebase"] },
    ],
  },
  why: {
    heading: "Why Teams Choose Us <span>for iOS</span>",
    text: "We know the details that separate an approved, well-reviewed iOS app from a rejected one.",
    items: [
      {
        heading: "App Review Experience",
        icon: "FiCheckCircle",
        description: "We design subscriptions, sign-in and data collection to App Store Review Guidelines, avoiding costly rejections late in the project.",
      },
      {
        heading: "Platform-Native Feel",
        icon: "FiFeather",
        description: "Standard gestures, haptics, Dynamic Type and system components make your app feel like it belongs on iPhone.",
      },
      {
        heading: "Privacy by Design",
        icon: "FiLock",
        description: "Accurate App Store privacy labels, correct App Tracking Transparency handling and Keychain storage for tokens and anything else sensitive.",
      },
      {
        heading: "Ready for New iOS Releases",
        icon: "FiRefreshCw",
        description: "We test against Apple's beta releases each summer so your app is ready when the new iOS version ships.",
      },
      {
        heading: "Whole Ecosystem Thinking",
        icon: "FiGrid",
        description: "Widgets, Watch complications, Siri shortcuts and iPad layouts planned as a connected product, not afterthoughts.",
      },
      {
        heading: "Transparent Delivery",
        icon: "FiEye",
        description: "Fixed milestones, shared boards and a TestFlight build every sprint, so progress is always visible.",
      },
    ],
  },
  work: ["orderpay", "classcalc", "coopers-hawk"],
  related: [
    { href: "/android-development", text: "Android App Development" },
    { href: "/ios-app-design", text: "iOS App Design" },
    { href: "/native-app-development", text: "Native App Development" },
    { href: "/ai-app-development", text: "AI App Development" },
  ],
  faqs: [
    {
      question: "How much does iOS app development cost?",
      answer:
        "The main cost drivers are the number of screens and features, custom design work, backend and third-party integrations, and whether you need iPad, Apple Watch or Apple TV versions alongside the iPhone app. Subscriptions, offline sync and AI features also add scope. After a free consultation we give you a fixed, milestone-based estimate, so the budget is agreed before any development begins.",
    },
    {
      question: "How long does it take to develop an iOS app?",
      answer:
        "A focused iPhone MVP typically takes 8 to 14 weeks from discovery to App Store launch. Larger apps with iPad layouts, Apple Watch companions or complex integrations usually take 4 to 8 months. App Store review commonly takes a day or two, and we prepare privacy details and review notes in advance to avoid delays.",
    },
    {
      question: "How do I choose the right iOS app development company?",
      answer:
        "Look for a team that builds natively in Swift and SwiftUI, shows shipped work, explains App Store review risks before they happen and gives you a clear, milestone-based estimate. Ask who owns the code and developer account, how they handle new iOS releases, and what support looks like after launch. A good iOS app development company will answer all of these plainly.",
    },
    {
      question: "Should we use SwiftUI or UIKit for our iOS app?",
      answer:
        "For most new apps we use SwiftUI, because it is Apple's current direction, speeds up development and handles Dark Mode, Dynamic Type and accessibility well. We still use UIKit where it is the better tool, such as complex custom interfaces or older codebases, and the two work together in the same app without problems.",
    },
    {
      question: "Do you build the Android version as well?",
      answer:
        "Yes. If you need both platforms, we can build a separate native Android app in Kotlin alongside your iOS app, or recommend a cross-platform approach with Flutter or React Native if budget and timeline matter more than platform-specific polish. We explain the trade-offs during discovery so the decision fits your product and users.",
    },
    {
      question: "Can you upgrade or take over an existing iOS app?",
      answer:
        "Yes. We begin with a code audit covering crashes, performance, outdated dependencies and App Store compliance. Then we fix the urgent issues and modernize step by step, for example moving Objective-C modules to Swift or rebuilding screens in SwiftUI. Your current users keep receiving updates throughout, and nothing is rewritten without a clear reason.",
    },
    {
      question: "Who owns the iOS app, code and App Store account?",
      answer:
        "You own everything. The app is published under your Apple Developer account, the source code sits in your repository, and certificates and provisioning profiles are created in your name. At handover you receive documentation and access to every service we configured, so you are free to continue with us or move to another team.",
    },
    {
      question: "What support do you offer after the iOS app launches?",
      answer:
        "We monitor crashes and performance, fix bugs, and prepare your app for each major iOS release and new Apple device. Support can also cover App Store listing updates, subscription and pricing changes, and new features delivered as planned releases. You choose a maintenance plan or a dedicated team, depending on how fast your roadmap moves.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
