import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/native-app-development",
  schemaName: "Native App Development",
  shortName: "Native App",
  bannerHeading: "Native App Development",
  visualChips: ["Swift", "Kotlin", "SwiftUI", "Compose", "KMP", "Bluetooth LE"],
  visualLabel: "Native iOS · Native Android · Shared logic",
  hero: {
    eyebrow: "Native App Development Services",
    title: "Native App Development <span>for Performance-Critical Products</span>",
    text: "Separate Swift and Kotlin apps for iOS and Android, built for products that depend on speed, offline reliability, background tasks or deep access to device hardware.",
  },
  intro: {
    heading: "When Native App Development <span>Is the Right Call</span>",
    text:
      "Native app development means writing each app in its platform's own language and UI framework: Swift and SwiftUI for iOS, Kotlin and Jetpack Compose for Android. It costs more than a single cross-platform codebase, so we recommend it when the product truly needs it. That usually means heavy use of the camera, Bluetooth or sensors, long-running background work, real-time audio or video, strict security requirements, or an experience that has to feel exactly right on each platform. Digital Frog runs coordinated iOS and Android teams that share one product backlog, one design system and one API, so both apps ship in step rather than drifting apart.",
    more:
      "Where it lowers cost without hurting quality, we share business logic between the two apps with Kotlin Multiplatform while keeping each interface fully native. On-device AI through Core ML and ML Kit is another strong reason to go native, because models run faster and more privately.",
    image: {
      src: "/images/image85.webp",
      alt: "Native iOS and Android apps running side by side on smartphones",
    },
    points: [
      "Full access to every device API on day one",
      "Coordinated iOS and Android releases",
      "Faster startup and smoother animations",
      "Optional shared logic with Kotlin Multiplatform",
      "Honest advice on when native is not needed",
    ],
  },
  services: {
    heading: "Our Native App <span>Development Services</span>",
    text: "Native engineering for products where performance, hardware access and platform fit decide whether users stay.",
    items: [
      {
        heading: "Dual-Platform Native Apps",
        icon: "FiSmartphone",
        description:
          "Parallel Swift and Kotlin apps built from one product roadmap and shared design system, with feature parity tracked sprint by sprint so iOS and Android users get the same capabilities at the same time.",
      },
      {
        heading: "Hardware & IoT Integration",
        icon: "FiBluetooth",
        description:
          "Apps that talk to connected devices over Bluetooth Low Energy, NFC or Wi-Fi: wearables, medical sensors, smart home products and industrial equipment, with reliable pairing, background sync and firmware update flows.",
      },
      {
        heading: "Real-Time Audio, Video & Camera",
        icon: "FiCamera",
        description:
          "Custom camera pipelines, video calling, live streaming and audio processing built on AVFoundation and CameraX, for products where frame timing, latency and audio quality matter too much to route through a cross-platform abstraction layer.",
      },
      {
        heading: "On-Device AI & ML Features",
        icon: "FiCpu",
        description:
          "Private, low-latency AI that runs on the phone: image and document recognition, speech, personalization and small language models using Core ML and ML Kit, so features work offline and sensitive data never leaves the device.",
      },
      {
        heading: "Kotlin Multiplatform Shared Logic",
        icon: "FiGitBranch",
        description:
          "Shared networking, data and business rules written once in Kotlin Multiplatform and used by both native apps, cutting duplicate work and bugs while each user interface stays fully native in SwiftUI and Jetpack Compose.",
      },
      {
        heading: "Hybrid to Native Rebuilds",
        icon: "FiRefreshCw",
        description:
          "Rebuilding slow or crash-prone hybrid and webview apps as native apps, migrating users and data carefully, and keeping the existing store listings, reviews, ratings and app identifiers you have already earned.",
      },
    ],
  },
  industries: {
    heading: "Where Native <span>Makes the Difference</span>",
    text: "Products whose quality depends on performance and direct hardware access.",
    items: [
      {
        heading: "Health & MedTech",
        icon: "FiActivity",
        description:
          "Apps paired with medical sensors and wearables, with secure data handling designed around HIPAA, GDPR and clinical workflows.",
      },
      {
        heading: "IoT & Smart Devices",
        icon: "FiWifi",
        description:
          "Companion apps for connected products that need fast pairing, background sync and dependable device control.",
      },
      {
        heading: "Fintech & Banking",
        icon: "FiShield",
        description:
          "Secure apps using hardware-backed key storage, biometrics and jailbreak and root detection to protect money and identity.",
      },
      {
        heading: "Media & Streaming",
        icon: "FiPlay",
        description:
          "Video, audio and live streaming apps with offline downloads, picture-in-picture and smooth playback on every device.",
      },
      {
        heading: "Field Operations",
        icon: "FiTool",
        description:
          "Offline-first inspection and service apps that use the camera, GPS and scanners in places with poor coverage.",
      },
      {
        heading: "Fitness & Wellness",
        icon: "FiHeart",
        description:
          "Workout and tracking apps that read HealthKit and Health Connect data and run reliably in the background.",
      },
    ],
  },
  process: {
    text: "From the native versus cross-platform decision to two apps live in both stores.",
    items: [
      {
        heading: "Product & Technical Analysis",
        description: "We map features to device capabilities and confirm whether native is justified before you commit budget.",
      },
      {
        heading: "Wireframes & Mockups",
        description: "One shared design system, adapted to iOS and Android conventions so each app feels native to its users.",
      },
      {
        heading: "Architecture & Prototype",
        description: "We prove the riskiest parts first, such as hardware pairing or video, in a working native prototype.",
      },
      {
        heading: "Parallel Development",
        description: "iOS and Android teams work from one backlog, with shared API contracts and feature parity checked each sprint.",
      },
      {
        heading: "Testing & Deployment",
        description: "Automated and real-device testing on both platforms, then coordinated releases to the App Store and Google Play.",
      },
      {
        heading: "Support & Maintenance",
        description: "Crash monitoring, OS upgrades and new features delivered to both apps on one aligned release schedule.",
      },
    ],
  },
  stack: {
    text: "Each platform's first-party tools, plus shared layers where they reduce duplicated work.",
    groups: [
      { name: "iOS", items: ["Swift", "SwiftUI", "UIKit", "AVFoundation", "Core Bluetooth", "Core ML"] },
      { name: "Android", items: ["Kotlin", "Jetpack Compose", "CameraX", "WorkManager", "ML Kit"] },
      { name: "Shared & backend", items: ["Kotlin Multiplatform", "GraphQL", "REST APIs", "Firebase", "AWS"] },
      { name: "Quality", items: ["XCTest", "Espresso", "Firebase Test Lab", "Crashlytics", "Fastlane"] },
    ],
  },
  why: {
    heading: "Why Teams Choose Us <span>for Native</span>",
    text: "Native engineering with an honest view of when it is worth the extra investment.",
    items: [
      {
        heading: "Honest Platform Advice",
        icon: "FiCompass",
        description: "If Flutter or React Native would serve your product just as well, we tell you before you spend more.",
      },
      {
        heading: "Two Teams, One Product",
        icon: "FiUsers",
        description: "Shared backlog, design system and API contracts keep the iOS and Android apps consistent and releasing together.",
      },
      {
        heading: "Hardware Experience",
        icon: "FiBluetooth",
        description: "We plan for Bluetooth pairing quirks, background limits and camera edge cases that often trip up generalist teams.",
      },
      {
        heading: "Performance Budgets",
        icon: "FiZap",
        description: "Startup time, frame rate, memory and battery targets are agreed up front and checked before every release.",
      },
      {
        heading: "Security at the OS Level",
        icon: "FiLock",
        description: "Secure Enclave, Android Keystore, certificate pinning and biometric gates are used directly, without plugin wrappers.",
      },
      {
        heading: "Long-Term Maintainability",
        icon: "FiTool",
        description: "Clean architecture, automated tests and clear documentation make both codebases easy to extend for years, by us or your team.",
      },
    ],
  },
  work: ["pauseitive", "ontapp", "philcoin"],
  related: [
    { href: "/cross-platform-app-development", text: "Cross-Platform App Development" },
    { href: "/ios-development", text: "iOS App Development" },
    { href: "/android-development", text: "Android App Development" },
    { href: "/mobile-app-consulting", text: "Mobile App Consulting" },
  ],
  faqs: [
    {
      question: "What is native app development?",
      answer:
        "Native app development means building a separate app for each platform using its official language and tools: Swift and SwiftUI with Xcode for iOS, Kotlin and Jetpack Compose with Android Studio for Android. Native apps get immediate access to every new operating system feature and device API, and they typically deliver the best performance and platform fit.",
    },
    {
      question: "Native vs cross-platform: which should we choose?",
      answer:
        "Choose native when your app depends on hardware like Bluetooth or the camera, needs reliable background processing, handles real-time media, has strict security needs or must feel exactly right on each platform. Choose cross-platform with Flutter or React Native when speed to market and one budget for both platforms matter more. We give a clear recommendation after reviewing your feature list.",
    },
    {
      question: "How much does native app development cost?",
      answer:
        "Native app development usually costs more than a single cross-platform build because two codebases are written and tested. The main drivers are feature scope, hardware integrations, design complexity, backend work and whether logic can be shared with Kotlin Multiplatform. After a free consultation we provide a fixed, milestone-based estimate for both apps so you can compare options with real numbers.",
    },
    {
      question: "How long does it take to build native iOS and Android apps?",
      answer:
        "With parallel iOS and Android teams, a focused native MVP typically takes 10 to 16 weeks. Products with hardware integrations, real-time media or complex offline sync usually take 5 to 9 months. Running both platforms in parallel means the timeline is close to a single-platform build, rather than double.",
    },
    {
      question: "What is the difference between native and hybrid apps?",
      answer:
        "Hybrid apps wrap web code in a native shell, so much of the interface runs in a webview. That makes them cheaper to start but often slower, less responsive and limited in device access. Native apps render with each platform's own UI framework and call device APIs directly. Modern cross-platform frameworks such as Flutter sit between the two.",
    },
    {
      question: "Are native apps more secure?",
      answer:
        "Native apps make it easier to use each platform's strongest protections directly, including the iOS Secure Enclave, Android Keystore, biometric authentication and certificate pinning, without relying on third-party plugins. Security still depends on good engineering, so we also apply encrypted storage, secure API design and regular dependency updates on both platforms.",
    },
    {
      question: "Who owns the code and what happens after launch?",
      answer:
        "You own both codebases, the store accounts and every service we configure. After launch we monitor crashes and performance on both platforms, ship fixes and handle the yearly iOS and Android upgrades. You can keep us on a maintenance plan, retain a dedicated native team for new features, or hand over to your own developers with full documentation.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
