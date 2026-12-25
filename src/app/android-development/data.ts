import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/android-development",
  schemaName: "Android App Development",
  shortName: "Android",
  bannerHeading: "Android App Development",
  visualChips: ["Kotlin", "Jetpack Compose", "Google Play", "Firebase", "Wear OS", "Android TV"],
  visualLabel: "Phones · Tablets · Foldables · Wear OS",
  hero: {
    eyebrow: "Android App Development Company",
    title: "Android App Development <span>Built for Every Device</span>",
    text: "We build Kotlin and Jetpack Compose apps that run smoothly on budget phones, flagships, tablets and foldables, then ship them to Google Play with release tracks and crash monitoring in place.",
  },
  intro: {
    heading: "An Android App Development Company <span>That Plans for Fragmentation</span>",
    text:
      "Android runs on thousands of device models, screen sizes and OS versions, and that is where most Android apps go wrong. As an Android app development company, Digital Frog designs for that reality from day one: a Kotlin codebase with Jetpack Compose, adaptive layouts for phones, tablets and foldables, and a device test matrix that reflects the hardware your users actually own. We handle product design, engineering, Google Play publishing and post-launch support, so founders and product teams get one accountable partner for the whole build, whether it is a new consumer app, an internal field tool or a rewrite of a legacy Java app.",
    more:
      "We also add AI where it earns its place: on-device ML Kit features such as text recognition and barcode scanning, Gemini-powered assistants, and smart search that keeps working when the connection drops. Every recommendation comes with a clear reason and a cost.",
    image: {
      src: "/images/androidDev.webp",
      alt: "Android app development team designing a Kotlin app for phones and tablets",
    },
    points: [
      "Modern Kotlin and Jetpack Compose codebase",
      "Tested on real low-end and flagship devices",
      "Google Play release tracks and staged rollouts",
      "Offline-first architecture for unreliable networks",
      "Clean handover: your code, your Play Console",
    ],
  },
  services: {
    heading: "Our Android App <span>Development Services</span>",
    text: "From a first release on Google Play to modernizing an Android app that has outgrown its original code.",
    items: [
      {
        heading: "Custom Android App Development",
        icon: "FiSmartphone",
        description:
          "Consumer and business apps built in Kotlin with Jetpack Compose, MVVM architecture and Hilt dependency injection, structured so new features can be added without destabilizing what already works for your users.",
      },
      {
        heading: "Android UI/UX Design",
        icon: "FiPenTool",
        description:
          "Interfaces designed around Material Design 3, dynamic color and accessibility guidelines, with layouts that adapt cleanly from compact phones to tablets, foldables and Chromebooks instead of stretching a phone screen to fit.",
      },
      {
        heading: "Legacy Java to Kotlin Modernization",
        icon: "FiRefreshCw",
        description:
          "Incremental migration of older Java and XML-view apps to Kotlin and Compose, screen by screen, so you remove technical debt and meet current Google Play target API requirements without freezing your roadmap.",
      },
      {
        heading: "Wear OS, Android TV & Android Auto",
        icon: "FiMonitor",
        description:
          "Companion experiences for watches, TVs and cars that extend your core app: glanceable Wear OS tiles, lean-back TV interfaces and Android Auto media or messaging integrations built to each platform's rules.",
      },
      {
        heading: "Enterprise & Field Android Apps",
        icon: "FiBriefcase",
        description:
          "Rugged-device and managed-fleet apps for logistics, retail and field service, with Android Enterprise support, barcode and NFC scanning, offline data sync that survives poor coverage, and locked-down kiosk modes for dedicated or shared hardware.",
      },
      {
        heading: "Google Play Launch & Maintenance",
        icon: "FiUploadCloud",
        description:
          "Play Console setup, store listing, data safety forms, internal and closed testing tracks, staged rollouts and ongoing updates for each new Android release, with Crashlytics and Android vitals monitored after launch.",
      },
    ],
  },
  industries: {
    heading: "Android Apps <span>Across Industries</span>",
    text: "Sectors where Android's reach and hardware variety matter most.",
    items: [
      {
        heading: "Logistics & Delivery",
        icon: "FiTruck",
        description:
          "Driver and warehouse apps with barcode scanning, route updates and offline proof of delivery on rugged Android hardware.",
      },
      {
        heading: "Retail & E-commerce",
        icon: "FiShoppingCart",
        description:
          "Shopping apps with Google Pay, push campaigns and fast product search that performs well on entry-level phones.",
      },
      {
        heading: "Fintech & Payments",
        icon: "FiDollarSign",
        description:
          "Wallets and banking apps using biometric login, the Android Keystore and Play Integrity checks to protect accounts.",
      },
      {
        heading: "Healthcare",
        icon: "FiHeart",
        description:
          "Patient and clinician apps with Health Connect integration, secure messaging and privacy controls aligned with HIPAA or GDPR.",
      },
      {
        heading: "Education",
        icon: "FiBookOpen",
        description:
          "Learning apps for shared and low-cost devices, with downloadable lessons, progress tracking and tablet-friendly layouts.",
      },
      {
        heading: "Hospitality",
        icon: "FiCoffee",
        description:
          "Ordering, loyalty and staff apps, including software for Android-based point-of-sale terminals, handheld order pads and kitchen display screens.",
      },
    ],
  },
  process: {
    text: "A milestone-based path from a scoped idea to a stable app on Google Play.",
    items: [
      {
        heading: "Discovery & Device Strategy",
        description: "We define features, minimum Android version and a device matrix based on where your users are.",
      },
      {
        heading: "UX & Material Design",
        description: "Wireframes and Material 3 designs that cover phone, tablet and foldable layouts before code starts.",
      },
      {
        heading: "Architecture & Setup",
        description: "Module structure, data layer, API contracts and CI pipelines set up so every build is reproducible.",
      },
      {
        heading: "Sprint Development",
        description: "Two-week Kotlin sprints with a fresh build on your phone through Play internal testing each cycle.",
      },
      {
        heading: "Device & Performance QA",
        description: "Automated Espresso and Compose tests plus manual checks on low-memory devices, older OS versions and foldables.",
      },
      {
        heading: "Play Release & Support",
        description: "Staged rollout on Google Play, Android vitals monitoring, quick crash fixes and the yearly target API upgrade.",
      },
    ],
  },
  stack: {
    text: "The modern Android toolchain Google recommends, plus proven services for backend and monitoring.",
    groups: [
      { name: "Languages & UI", items: ["Kotlin", "Jetpack Compose", "Material Design 3", "Java (legacy)"] },
      { name: "Architecture", items: ["Coroutines & Flow", "Hilt", "Room", "Retrofit", "WorkManager"] },
      { name: "AI & device features", items: ["ML Kit", "Gemini API", "CameraX", "Health Connect", "Google Maps SDK"] },
      { name: "Quality & release", items: ["Espresso", "Firebase Test Lab", "Crashlytics", "GitHub Actions", "Fastlane"] },
    ],
  },
  why: {
    heading: "Why Teams Choose Us <span>for Android</span>",
    text: "Android-specific engineering habits, not a web team learning mobile on your budget.",
    items: [
      {
        heading: "Built for Low-End Devices",
        icon: "FiBattery",
        description: "We profile memory, startup time and battery drain on budget phones, where most Android reach actually is.",
      },
      {
        heading: "Compose-First Codebases",
        icon: "FiLayout",
        description: "New apps use Jetpack Compose and current architecture guidance, so future Android developers can pick them up quickly.",
      },
      {
        heading: "Play Policy Know-How",
        icon: "FiShield",
        description: "We handle data safety declarations, permission justifications and target API deadlines that commonly block releases.",
      },
      {
        heading: "Adaptive Layouts Included",
        icon: "FiTablet",
        description: "Tablet, foldable and Chromebook layouts are planned in the design phase, not patched in after complaints.",
      },
      {
        heading: "Release Safety Nets",
        icon: "FiGitBranch",
        description: "Staged rollouts, feature flags and remote config let us pause or roll back a bad release quickly.",
      },
      {
        heading: "You Own Everything",
        icon: "FiLock",
        description: "Source code, signing keys and the Play Console account stay in your name from the first build.",
      },
    ],
  },
  work: ["ontapp", "orderpay", "pauseitive"],
  related: [
    { href: "/ios-development", text: "iOS App Development" },
    { href: "/cross-platform-app-development", text: "Cross-Platform App Development" },
    { href: "/android-app-design", text: "Android App Design" },
    { href: "/mobile-app-testing", text: "Mobile App Testing" },
  ],
  cta: {
    heading: "Ready to start your Android project?",
    text: "Share your idea or your existing app. We will recommend a device strategy, a scope and a fixed, milestone-based estimate after a free consultation.",
  },
  faqs: [
    {
      question: "How much does Android app development cost?",
      answer:
        "Cost depends on the number of screens and features, backend and integration work, design complexity, the range of devices you need to support and any companion apps for Wear OS or Android TV. A focused MVP costs far less than an enterprise app with offline sync and device management. After a free consultation, we give you a fixed, milestone-based estimate so you know the budget before development starts.",
    },
    {
      question: "How long does it take to build an Android app?",
      answer:
        "A focused Android MVP typically takes 8 to 14 weeks from discovery to Google Play release. Feature-rich consumer or enterprise apps usually take 4 to 8 months. Google Play review is generally quick, but first-time developer accounts can face extra verification and closed testing requirements, so we build that time into the plan.",
    },
    {
      question: "Why choose a specialist Android app development company over a generalist agency?",
      answer:
        "Android brings problems that general web or cross-platform teams often underestimate: device fragmentation, background execution limits, battery optimization, Play policy changes and annual target API requirements. A specialist Android app development company plans for these from the start, which means fewer one-star reviews from users on older or budget phones and fewer blocked releases.",
    },
    {
      question: "Should we build natively in Kotlin or use Flutter or React Native?",
      answer:
        "Choose native Kotlin when Android is your main market, when you rely heavily on hardware such as Bluetooth, NFC or background location, or when you need companion apps for Wear OS or Android Auto. If you need iOS and Android at the same time on a tighter budget, a cross-platform build is often the better fit. We will recommend one honestly during discovery.",
    },
    {
      question: "Can you take over or modernize our existing Android app?",
      answer:
        "Yes. We start with a code and architecture audit, then fix crashes and performance problems that hurt your ratings. From there we migrate Java and XML screens to Kotlin and Jetpack Compose incrementally, update dependencies and target API levels, and add tests so the app becomes safer to change. You keep shipping features during the migration.",
    },
    {
      question: "Who owns the source code and the Google Play listing?",
      answer:
        "You do. The source code lives in your repository, the app is published under your own Google Play developer account, and app signing keys are managed through Play App Signing in your name. On handover you receive documentation, build instructions and access to every service we set up, so you can continue with us or with any other team.",
    },
    {
      question: "Do you provide support after the Android app launches?",
      answer:
        "Yes. Post-launch support covers crash and ANR monitoring through Crashlytics and Android vitals, bug fixes, compatibility updates for each new Android version, Google Play policy changes and the yearly target API upgrade. We can also keep a team on new features, either as planned releases or as a dedicated team working through your roadmap.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
