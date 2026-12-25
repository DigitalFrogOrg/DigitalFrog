import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/ios-app-design",
  schemaName: "iOS App Design",
  shortName: "iOS Design",
  bannerHeading: "iOS App Design",
  visualChips: ["SwiftUI", "SF Symbols", "Figma", "iPadOS", "watchOS", "visionOS"],
  visualLabel: "iPhone · iPad · Apple Watch · Vision Pro",
  hero: {
    eyebrow: "iOS App Design Company",
    title: "iOS App Design <span>Apple Users Recognize</span>",
    text: "We design iPhone, iPad, Apple Watch and Vision Pro apps that follow Apple's guidelines, pass review smoothly and translate cleanly into SwiftUI.",
  },
  intro: {
    heading: "iOS App Design Rooted in <span>Apple's Guidelines</span>",
    text:
      "Apple users notice when an app does not behave like iOS. Our iOS app design work starts from the Human Interface Guidelines: familiar tab bars and navigation stacks, swipe-back gestures, sheets, SF Symbols and the system typography that powers Dynamic Type. We then shape those foundations around your brand so the product feels distinctive without fighting the platform. Each screen is designed with light and dark appearance, accessibility text sizes, VoiceOver order and safe areas for every iPhone and iPad size. Designs are structured as SwiftUI-ready components, so your engineers can map views, modifiers and states directly instead of rebuilding layouts by eye.",
    more:
      "Beyond iPhone, we extend products to iPad with split views and pointer support, to Apple Watch with glanceable complications, and to Apple Vision Pro with spatial windows. We also design widgets, Live Activities, App Clips and App Store screenshots that help users find and return to your app.",
    image: {
      src: "/images/ios-sec-img.webp",
      alt: "iOS app design screens for iPhone following Apple Human Interface Guidelines",
    },
    points: [
      "Built on Apple's Human Interface Guidelines",
      "SwiftUI-ready components and tokens",
      "Dynamic Type, Dark Mode and VoiceOver",
      "iPad, Apple Watch and visionOS layouts",
      "Widgets, Live Activities and App Clips",
    ],
  },
  services: {
    heading: "Our iOS App <span>Design Services</span>",
    text: "Design for the whole Apple ecosystem, from the first iPhone screen to the App Store listing.",
    items: [
      {
        heading: "iPhone App UI/UX Design",
        icon: "FiSmartphone",
        description:
          "Complete iPhone app design covering onboarding, navigation, core flows, settings and permission prompts, built on native iOS patterns so users understand the app instantly and App Review has fewer reasons to push back.",
      },
      {
        heading: "SwiftUI-Ready Design Systems",
        icon: "FiGrid",
        description:
          "A Figma component library with color, typography and spacing tokens that mirror SwiftUI styles, supporting Dynamic Type, Dark Mode and increased contrast, so designers and iOS engineers share one source of truth.",
      },
      {
        heading: "iPad & Mac Catalyst Design",
        icon: "FiTablet",
        description:
          "Layouts that use the larger canvas properly: sidebars, split views, multi-column content, keyboard shortcuts, pointer hover states and Stage Manager window sizes, instead of an enlarged iPhone screen. Apple Pencil input is designed in where it helps.",
      },
      {
        heading: "Apple Watch & visionOS Design",
        icon: "FiWatch",
        description:
          "Glanceable watchOS screens, complications and Smart Stack widgets, plus spatial window and volume layouts for Apple Vision Pro that respect comfort, depth, eye-based targeting and the visionOS glass material. Every layout is checked for quick, wrist-level legibility.",
      },
      {
        heading: "Widgets, Live Activities & App Clips",
        icon: "FiBell",
        description:
          "Home Screen and Lock Screen widgets, Live Activities on the Dynamic Island and lightweight App Clips that keep your product visible between sessions and let new users try a task before installing.",
      },
      {
        heading: "iOS Redesign & App Store Assets",
        icon: "FiStar",
        description:
          "An audit of your current iOS app against the Human Interface Guidelines and accessibility checks, a prioritized redesign, and App Store screenshots and preview frames designed to explain value at a glance.",
      },
    ],
  },
  industries: {
    heading: "iOS Design Across <span>Industries</span>",
    text: "Sectors where iPhone and iPad users expect a premium, native experience.",
    items: [
      {
        heading: "Fintech & Payments",
        icon: "FiDollarSign",
        description: "Face ID sign-in, Apple Pay flows and clear transaction screens that make money movement feel safe.",
      },
      {
        heading: "Health & Wellness",
        icon: "FiHeart",
        description: "HealthKit dashboards, Apple Watch activity tracking and readable, accessible data views for patients, clinicians and coaches.",
      },
      {
        heading: "Hospitality & Food",
        icon: "FiCoffee",
        description: "Ordering, reservations and loyalty flows with Live Activities that keep guests updated in real time.",
      },
      {
        heading: "Education",
        icon: "FiBookOpen",
        description: "iPad-first learning apps with Apple Pencil support, split views and accessible content for every student.",
      },
      {
        heading: "Media & Lifestyle",
        icon: "FiCamera",
        description: "Content-rich apps with immersive layouts, widgets and SharePlay-friendly experiences that give people a reason to return daily.",
      },
      {
        heading: "Productivity & SaaS",
        icon: "FiBriefcase",
        description: "iPhone and iPad companions to web platforms, with Shortcuts, widgets and keyboard support for power users.",
      },
    ],
  },
  process: {
    heading: "Our iOS Design <span>Process</span>",
    text: "Clear milestones from first workshop to a SwiftUI-ready handoff.",
    items: [
      {
        heading: "Discovery Workshop",
        description: "We clarify goals, users and which Apple devices to support, then agree on scope and success metrics.",
      },
      {
        heading: "Research & Information Architecture",
        description: "Competitor and App Store review analysis, user interviews and a navigation structure based on iOS patterns.",
      },
      {
        heading: "Wireframes & Flows",
        description: "Low-fidelity screens for iPhone and iPad that settle layout, hierarchy and gestures before visual polish.",
      },
      {
        heading: "Visual Design & Motion",
        description: "Branded high-fidelity screens in light and dark appearance, with motion that matches iOS spring animations.",
      },
      {
        heading: "Prototype & Usability Testing",
        description: "Interactive prototypes tested on iPhone with real users, including large text sizes and VoiceOver checks.",
      },
      {
        heading: "Handoff & Design QA",
        description: "Tokens, specs and SwiftUI-friendly components delivered to developers, with hands-on design review throughout the build.",
      },
    ],
  },
  stack: {
    text: "The design tools and Apple frameworks our work is shaped around.",
    groups: [
      { name: "Design & prototyping", items: ["Figma", "Apple Design Resources", "SF Symbols", "ProtoPie", "Rive"] },
      { name: "Apple UI frameworks", items: ["SwiftUI", "UIKit", "WidgetKit", "ActivityKit", "RealityKit"] },
      { name: "Platforms", items: ["iOS", "iPadOS", "watchOS", "visionOS", "macOS"] },
      { name: "Testing & feedback", items: ["TestFlight", "Xcode Accessibility Inspector", "VoiceOver", "Maze"] },
    ],
  },
  why: {
    heading: "Why Teams Choose Us for <span>iOS Design</span>",
    text: "Designers who know the Apple platforms as well as the people who build for them.",
    items: [
      {
        heading: "Guideline Fluency",
        icon: "FiCheckCircle",
        description: "We design with the Human Interface Guidelines and App Review rules in mind, reducing surprises at submission.",
      },
      {
        heading: "SwiftUI-Aware Design",
        icon: "FiCode",
        description: "Components follow how SwiftUI stacks, lists and modifiers behave, so designs are realistic and fast to build.",
      },
      {
        heading: "Accessibility Built In",
        icon: "FiEye",
        description: "Dynamic Type, VoiceOver, Reduce Motion and contrast settings are designed for from the first wireframe.",
      },
      {
        heading: "Whole-Ecosystem Thinking",
        icon: "FiLayers",
        description: "We plan how your product extends to iPad, Apple Watch, widgets and Vision Pro instead of designing iPhone alone.",
      },
      {
        heading: "In-House iOS Engineers",
        icon: "FiUsers",
        description: "Our iOS developers review designs during each phase and can build the app, so nothing is lost at handoff.",
      },
      {
        heading: "AI Features Done Right",
        icon: "FiCpu",
        description: "We design on-device and cloud AI features with clear feedback, privacy messaging and graceful fallbacks.",
      },
    ],
  },
  work: ["ontapp", "pauseitive", "classcalc"],
  related: [
    { href: "/ios-development", text: "iOS App Development" },
    { href: "/android-app-design", text: "Android App Design" },
    { href: "/mobile-app-design", text: "Mobile App Design" },
    { href: "/ui-ux-design", text: "UI/UX Design" },
  ],
  cta: {
    heading: "Ready to design your iOS app?",
    text: "Share your idea or your current app. We will recommend the right scope across iPhone, iPad and beyond, with a fixed estimate.",
  },
  faqs: [
    {
      question: "How much does iOS app design cost?",
      answer:
        "iOS app design cost is driven by the number of screens and flows, whether you need iPad, Apple Watch or visionOS layouts, the depth of research and testing, and whether a full design system is required. Widgets and Live Activities add scope too. After a free consultation we provide a fixed, milestone-based estimate so the cost is clear before any design work starts.",
    },
    {
      question: "How long does it take to design an iOS app?",
      answer:
        "Designing an iPhone MVP with its core flows typically takes 3 to 6 weeks. A complete product with a design system, iPad layouts and Apple Watch or widget extensions usually takes 8 to 14 weeks. Timelines depend on how quickly feedback rounds close, and we plan milestones with you at kickoff.",
    },
    {
      question: "What are Apple's Human Interface Guidelines and why do they matter?",
      answer:
        "The Human Interface Guidelines are Apple's official guidance on how apps should look and behave across iPhone, iPad, Mac, Apple Watch and Vision Pro. Following them makes your app feel familiar, supports accessibility features automatically and reduces the risk of App Review rejections. Good iOS app design uses them as a foundation, then adds brand identity on top.",
    },
    {
      question: "Will your iOS designs work with SwiftUI?",
      answer:
        "Yes. We structure components, spacing and typography the way SwiftUI builds interfaces, using system text styles so Dynamic Type works, and semantic colors so Dark Mode is automatic. Developers receive tokens, component specs and states that map directly to SwiftUI views. If your codebase uses UIKit, we adapt the handoff accordingly.",
    },
    {
      question: "Can you design one app for both iPhone and iPad?",
      answer:
        "Yes, and we recommend planning both from the start. We design adaptive layouts that use a sidebar or split view on iPad, support pointer and keyboard input, and respond to Stage Manager window sizes, while sharing components with the iPhone version. This keeps one codebase manageable and gives iPad users an experience built for the larger screen.",
    },
    {
      question: "Should we design for iOS first or Android first?",
      answer:
        "It depends on where your users are. iOS often leads in markets like the US and UK and among higher-spending audiences, while Android dominates globally. Many teams design the core experience once, then adapt it to each platform's patterns. We help you decide using your audience data, and we offer Android app design as well.",
    },
    {
      question: "Do we own the iOS app design files?",
      answer:
        "Yes. After final payment, every Figma file, component library, icon set and prototype is transferred to you with full intellectual property rights. We can sign an NDA before the first call and work directly in your Figma organization so your team keeps access throughout the project.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
