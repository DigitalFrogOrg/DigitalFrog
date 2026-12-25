import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/android-app-design",
  schemaName: "Android App Design",
  shortName: "Android Design",
  bannerHeading: "Android App Design",
  visualChips: ["Material 3", "Jetpack Compose", "Figma", "Foldables", "Wear OS", "Android TV"],
  visualLabel: "Phones · Foldables · Tablets · Wear OS",
  hero: {
    eyebrow: "Android App Design Company",
    title: "Android App Design <span>Built on Material 3</span>",
    text: "We design Android apps that feel native on every phone, foldable, tablet and watch, with Compose-ready components your developers can ship without guesswork.",
  },
  intro: {
    heading: "Android App Design That <span>Fits Every Screen</span>",
    text:
      "Android runs on thousands of device models, from budget phones to foldables, tablets, Wear OS watches and Android TV. Our Android app design team plans for that range from the first wireframe. We design with Material Design 3 and Material You dynamic color, follow Android navigation patterns such as predictive back and adaptive navigation rails, and build layouts on window size classes so screens reflow cleanly from a compact phone to an unfolded display. Every design ships as a Figma component library with tokens that map directly to Jetpack Compose, so your engineers spend their time building features rather than interpreting mockups.",
    more:
      "We also design for the realities of the platform: system-wide dark theme, large font scales, TalkBack, gesture navigation, edge-to-edge layouts and slower networks. If your product includes AI features, we design the prompts, loading states and fallbacks so they feel trustworthy on Android.",
    image: {
      src: "/images/Group1707479835.webp",
      alt: "Android app design screens showing Material 3 layouts adapted for phone and tablet",
    },
    points: [
      "Material 3 and Material You dynamic color",
      "Adaptive layouts for foldables and tablets",
      "Figma tokens that map to Jetpack Compose",
      "TalkBack and large-font accessibility checks",
      "Wear OS and Android TV extensions",
    ],
  },
  services: {
    heading: "Our Android App <span>Design Services</span>",
    text: "Design work grounded in how Android users actually navigate, tap and multitask.",
    items: [
      {
        heading: "Android UI/UX Design",
        icon: "FiPenTool",
        description:
          "End-to-end Android app design, from user flows and wireframes to polished Material 3 screens, covering navigation, empty and error states, onboarding, permissions prompts and notification design that respects Android conventions.",
      },
      {
        heading: "Material Design 3 Systems",
        icon: "FiGrid",
        description:
          "A custom Material 3 design system with your brand colors, typography scale, shape and elevation tokens, dynamic color support and dark theme, documented so designers and Compose developers work from one shared source.",
      },
      {
        heading: "Foldable & Tablet Layouts",
        icon: "FiTablet",
        description:
          "Adaptive designs built on compact, medium and expanded window size classes, including list-detail panes, navigation rails, tabletop posture for foldables and multi-window behavior, so large screens feel designed rather than stretched.",
      },
      {
        heading: "Wear OS & Android TV Design",
        icon: "FiMonitor",
        description:
          "Companion experiences for watches and TVs: glanceable tiles, complications and round-screen layouts for Wear OS, and focus-driven, remote-friendly navigation for Android TV and Google TV apps that extend your phone product.",
      },
      {
        heading: "Android App Redesign & UX Audit",
        icon: "FiSearch",
        description:
          "A structured review of your existing Android app against Material guidelines, accessibility checks and Play Store reviews, followed by a prioritized redesign plan that fixes the friction points hurting retention and ratings.",
      },
      {
        heading: "Prototyping & Compose Handoff",
        icon: "FiLayers",
        description:
          "Interactive Figma prototypes tested on real Android devices, then a developer-ready handoff with redlines, motion specs, component states and token exports that translate cleanly into Jetpack Compose or Flutter code.",
      },
    ],
  },
  industries: {
    heading: "Android Design for <span>Every Sector</span>",
    text: "Products where Android reach and device variety matter most.",
    items: [
      {
        heading: "Fintech & Banking",
        icon: "FiDollarSign",
        description: "Clear payment flows, biometric sign-in and transaction screens that build trust on budget and flagship devices alike.",
      },
      {
        heading: "E-commerce & Retail",
        icon: "FiShoppingCart",
        description: "Fast product browsing, checkout and order tracking optimized for one-handed use and variable network quality.",
      },
      {
        heading: "Health & Fitness",
        icon: "FiHeart",
        description: "Health Connect dashboards, Wear OS tiles and accessible readouts designed for users of every age and ability.",
      },
      {
        heading: "Logistics & Field Work",
        icon: "FiTruck",
        description: "Rugged-device interfaces with large tap targets, offline states and scanning flows for drivers and field teams.",
      },
      {
        heading: "Media & Streaming",
        icon: "FiPlay",
        description: "Phone, tablet and Android TV experiences with consistent playback controls, downloads and remote-friendly navigation across every screen.",
      },
      {
        heading: "Education",
        icon: "FiBookOpen",
        description: "Learning apps that work on shared and low-cost tablets common in classrooms and emerging markets.",
      },
    ],
  },
  process: {
    heading: "Our Android Design <span>Process</span>",
    text: "A milestone-based path from product idea to a Compose-ready design system.",
    items: [
      {
        heading: "Discovery & Device Mapping",
        description: "We define goals, users and the device mix you need to support, from entry-level phones to foldables and watches.",
      },
      {
        heading: "Research & User Flows",
        description: "Competitor teardown, Play Store review analysis and user flows that follow Android navigation and back behavior.",
      },
      {
        heading: "Wireframes",
        description: "Low-fidelity layouts across compact and expanded window sizes so adaptive behavior is agreed before visual design.",
      },
      {
        heading: "Material 3 Visual Design",
        description: "Branded Material 3 screens with dynamic color, dark theme, motion and every component state designed.",
      },
      {
        heading: "Prototype & Device Testing",
        description: "Clickable prototypes reviewed on real Android devices and with target users, then refined from what we observe.",
      },
      {
        heading: "Handoff & Build Support",
        description: "Design tokens, specs and a component library handed to developers, with design QA during the build.",
      },
    ],
  },
  stack: {
    text: "The tools and Android frameworks our designs are built for.",
    groups: [
      { name: "Design & prototyping", items: ["Figma", "Material Theme Builder", "ProtoPie", "Lottie"] },
      { name: "Android UI frameworks", items: ["Jetpack Compose", "Material 3", "Android Views", "Flutter"] },
      { name: "Form factors", items: ["Wear OS", "Android TV", "Android Auto", "Foldables & tablets"] },
      { name: "Testing & accessibility", items: ["Accessibility Scanner", "TalkBack", "Firebase App Distribution", "Maze"] },
    ],
  },
  why: {
    heading: "Why Teams Choose Us for <span>Android Design</span>",
    text: "Android-native thinking, not iOS screens ported to a different store.",
    items: [
      {
        heading: "Platform-Native Patterns",
        icon: "FiCompass",
        description: "We design with Android navigation, back gestures, notifications and widgets in mind, so the app feels at home on Android.",
      },
      {
        heading: "Designed for Fragmentation",
        icon: "FiSmartphone",
        description: "Layouts are tested across screen sizes, densities and font scales, from small budget phones to large foldables.",
      },
      {
        heading: "Compose-Ready Output",
        icon: "FiCode",
        description: "Tokens and components are structured the way Compose themes work, which shortens build time and reduces rework.",
      },
      {
        heading: "Accessibility by Default",
        icon: "FiEye",
        description: "Contrast, touch target sizes, TalkBack labels and large text are checked in design, not patched after launch.",
      },
      {
        heading: "Design and Engineering Together",
        icon: "FiUsers",
        description: "Our Android developers review designs early, so what you approve is feasible, performant and ready to build.",
      },
      {
        heading: "Thoughtful AI Features",
        icon: "FiCpu",
        description: "When your app uses AI, we design clear inputs, progress states and fallbacks so smart features feel reliable.",
      },
    ],
  },
  work: ["ontapp", "orderpay", "classcalc"],
  related: [
    { href: "/android-development", text: "Android App Development" },
    { href: "/ios-app-design", text: "iOS App Design" },
    { href: "/mobile-app-design", text: "Mobile App Design" },
    { href: "/ui-ux-design", text: "UI/UX Design" },
  ],
  cta: {
    heading: "Ready to design your Android app?",
    text: "Tell us about your product and the devices your users carry. We will come back with a design plan, timeline and fixed estimate.",
  },
  faqs: [
    {
      question: "How much does Android app design cost?",
      answer:
        "Android app design cost depends on the number of screens and user flows, whether you need a full Material 3 design system, how many form factors you target (phone, tablet, foldable, Wear OS, TV) and how much user research and testing is involved. We start with a free consultation, then give you a fixed, milestone-based estimate so you know the full cost before work begins.",
    },
    {
      question: "How long does it take to design an Android app?",
      answer:
        "A focused MVP with core flows typically takes 3 to 6 weeks to design. A larger product with a custom design system, adaptive tablet and foldable layouts and companion Wear OS screens usually takes 8 to 14 weeks. We share a week-by-week plan at kickoff and review progress with you at each milestone.",
    },
    {
      question: "What is Material Design 3 and should my app use it?",
      answer:
        "Material Design 3, also called Material You, is Google's current design system for Android. It adds dynamic color that adapts to the user's wallpaper, updated components and better support for large screens. Most Android apps benefit from building on it because users already know its patterns, and it maps directly to Jetpack Compose. We customize it heavily so your brand still stands out.",
    },
    {
      question: "What is the difference between Android app design and iOS app design?",
      answer:
        "Android app design follows Material Design and Android conventions such as the system back gesture, navigation rails, floating action buttons and home screen widgets. iOS design follows Apple's Human Interface Guidelines, with tab bars, swipe-back navigation and SF Symbols. Android design also has to cover far more screen sizes and manufacturers. We can design both platforms from one shared product model while respecting each platform's patterns.",
    },
    {
      question: "How do you handle device fragmentation and foldables?",
      answer:
        "We design against Android window size classes rather than individual devices, defining how each screen behaves at compact, medium and expanded widths. For foldables we plan list-detail layouts, hinge-aware content and tabletop posture where useful. Prototypes are then reviewed on a range of real devices, including small phones, large phones and foldables, before handoff.",
    },
    {
      question: "Do you deliver designs our developers can build in Jetpack Compose?",
      answer:
        "Yes. We deliver a Figma component library with color, type, shape and spacing tokens that mirror a Compose MaterialTheme, plus specs for every component state and motion detail. If your team uses Flutter or Android Views instead, we structure the handoff for that. Our own Android engineers can also build the app if you need a full delivery team.",
    },
    {
      question: "Who owns the Android app design files and IP?",
      answer:
        "You do. Once the project is paid for, all Figma files, design systems, icons, illustrations and prototypes are transferred to your account with full intellectual property rights. We are happy to sign an NDA before discovery begins, and we work in your Figma workspace if you prefer.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
