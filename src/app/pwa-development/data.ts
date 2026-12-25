import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/pwa-development",
  schemaName: "Progressive Web App Development",
  shortName: "PWA",
  bannerHeading: "PWA Development",
  visualChips: ["Service Workers", "Web Push", "Workbox", "React", "Angular", "Vue.js"],
  visualLabel: "Installable · Offline-ready · One codebase",
  hero: {
    eyebrow: "PWA Development Company",
    title: "Progressive Web App Development <span>That Feels Native</span>",
    text: "Installable, offline-ready web apps that load instantly and send push notifications on iOS, Android and desktop, from a single codebase and without app store gatekeeping.",
  },
  intro: {
    heading: "Progressive Web Apps: <span>App Reach Without App Store Friction</span>",
    image: {
      src: "/images/Group1707479693.webp",
      alt: "Progressive web app installed on a phone home screen and running in a desktop browser",
    },
    points: [
      "One codebase for iOS, Android and desktop",
      "Works offline or on patchy connections",
      "Add to home screen with no store download",
      "Push notifications to bring users back",
      "Indexed by search engines like any website",
    ],
    text:
      "Digital Frog delivers progressive web app development for businesses that want app-like engagement without maintaining separate native apps. A PWA is a web application that users can install to their home screen, open offline, and receive push notifications from, while still loading from a URL and ranking in search. We build PWAs with service workers, a web app manifest and an application shell architecture, so the interface appears instantly and data syncs in the background when the connection returns. The result is one product that serves mobile and desktop users from the same code.",
    more:
      "Already have a website or web app? Our PWA migration work adds installability, caching and push to what you have, without a full rebuild. We are also clear about the limits: where you need deep hardware access or app store discovery, we will recommend native or cross-platform apps instead.",
  },
  services: {
    heading: 'Our PWA <span style="color:#2b90c3">Development Services</span>',
    text: "Everything needed to plan, build, migrate and maintain a progressive web app.",
    items: [
      {
        heading: "Custom Progressive Web App Development",
        icon: "FiSmartphone",
        description:
          "New PWAs built from scratch on React, Angular or Vue, with a single codebase that runs across phones, tablets and desktops, installs from the browser and integrates with your APIs, payments and authentication.",
      },
      {
        heading: "Website to PWA Migration",
        icon: "FiRefreshCw",
        description:
          "Turn an existing website or web app into an installable PWA: we add a manifest, service worker, caching strategy and offline screens, and migrate data and routes carefully so current users and SEO are not disrupted.",
      },
      {
        heading: "Application Shell Architecture",
        icon: "FiLayers",
        description:
          "We separate the app shell from dynamic content so navigation and layout load instantly from cache, giving repeat visitors a near-native startup while fresh data streams in from the network.",
      },
      {
        heading: "Offline Mode & Background Sync",
        icon: "FiWifiOff",
        description:
          "Caching strategies with Workbox, IndexedDB storage and background sync, so users can browse, fill in forms or place orders on weak connections and the app reconciles changes once they are back online.",
      },
      {
        heading: "Push Notifications & Re-engagement",
        icon: "FiBell",
        description:
          "Web push notifications on Android, desktop and installed iOS PWAs, with permission prompts timed at the right moment, user segmentation and deep links that take people straight to the screen that matters.",
      },
      {
        heading: "PWA Performance & Lighthouse Audits",
        icon: "FiActivity",
        description:
          "Audits against Lighthouse and Core Web Vitals, followed by fixes for bundle size, image delivery, caching and rendering, so your PWA stays fast on mid-range phones and slow mobile networks.",
      },
    ],
  },
  industries: {
    heading: "Where PWAs Make the Most Sense",
    text: "Use cases where installability and offline access matter more than app store presence.",
    items: [
      {
        heading: "Retail & E-commerce",
        icon: "FiShoppingCart",
        description:
          "Fast mobile storefronts that customers can install and browse offline, with push alerts for drops and orders.",
      },
      {
        heading: "Restaurants & Hospitality",
        icon: "FiCoffee",
        description:
          "Order-ahead, table-side ordering and loyalty apps that guests open from a QR code without a download.",
      },
      {
        heading: "Education",
        icon: "FiBookOpen",
        description:
          "Course content, quizzes and study tools that students can keep using on unreliable school or home connections.",
      },
      {
        heading: "Healthcare",
        icon: "FiHeart",
        description:
          "Appointment, intake and patient-information apps that are easy to access from any device and respect privacy requirements.",
      },
      {
        heading: "Fintech",
        icon: "FiDollarSign",
        description:
          "Lightweight account and payment experiences that reach users on any device, protected by secure authentication and encryption.",
      },
      {
        heading: "Field Service & Logistics",
        icon: "FiTruck",
        description:
          "Job lists, checklists and proof-of-delivery forms that keep working in basements, warehouses and rural areas with no signal.",
      },
    ],
  },
  process: {
    text: "A clear path from PWA assessment to a fast, installable app in production.",
    items: [
      {
        heading: "PWA Consulting & Assessment",
        description:
          "We check whether a PWA fits your goals and devices, and audit any existing site for migration readiness.",
      },
      {
        heading: "UX & Offline Design",
        description:
          "Wireframes and prototypes that define installed behavior, offline states, sync messages and the right notification moments.",
      },
      {
        heading: "Architecture & Caching Strategy",
        description:
          "We plan the app shell, service worker scope, cache rules and data storage before writing feature code.",
      },
      {
        heading: "Sprint-Based Development",
        description:
          "Features built and deployed to a staging URL you can install on your own phone and test every sprint.",
      },
      {
        heading: "QA Across Browsers & Devices",
        description:
          "Manual and automated testing on Safari, Chrome, Edge and Firefox, including offline, install and update flows.",
      },
      {
        heading: "Launch, Monitoring & Support",
        description:
          "Production release, performance monitoring and safe service worker updates, followed by ongoing maintenance and feature work.",
      },
    ],
  },
  stack: {
    text: "Standards-based web technology for installable, offline-capable apps.",
    groups: [
      { name: "Frameworks", items: ["React", "Next.js", "Angular", "Vue.js", "TypeScript"] },
      { name: "PWA APIs & tooling", items: ["Service Workers", "Workbox", "Web App Manifest", "Web Push API", "IndexedDB"] },
      { name: "Back end", items: ["Node.js", "Firebase", "Java", "PostgreSQL"] },
      { name: "Quality & hosting", items: ["Lighthouse", "Playwright", "Vercel", "AWS"] },
    ],
  },
  why: {
    heading: "Why Choose Digital Frog <span>for Your PWA</span>",
    text: "PWA specialists who know where the platform shines and where it does not.",
    items: [
      {
        heading: "Honest Platform Advice",
        icon: "FiCompass",
        description:
          "We tell you plainly when a PWA is the right call and when native or cross-platform will serve you better.",
      },
      {
        heading: "Offline-First Engineering",
        icon: "FiWifiOff",
        description:
          "Caching, local storage and sync conflicts are designed up front, so the app behaves predictably without signal.",
      },
      {
        heading: "iOS Safari Know-How",
        icon: "FiSmartphone",
        description:
          "We design around Safari’s PWA quirks and limits so installed apps work well for iPhone users too.",
      },
      {
        heading: "SEO-Friendly Builds",
        icon: "FiSearch",
        description:
          "Server rendering and clean URLs keep your PWA discoverable in search, unlike content locked inside a store app.",
      },
      {
        heading: "Lower Cost of Ownership",
        icon: "FiDollarSign",
        description:
          "One codebase and instant web deployments mean fewer versions to maintain and no store review delays.",
      },
      {
        heading: "Flexible Engagement",
        icon: "FiUsers",
        description:
          "Managed end-to-end delivery or staff augmentation alongside your in-house developers, whichever suits your team and timeline.",
      },
    ],
  },
  work: ["orderpay", "coopers-hawk", "ontapp"],
  related: [
    { href: "/web-app-development", text: "Web App Development" },
    { href: "/cross-platform-app-development", text: "Cross-Platform App Development" },
    { href: "/mobile-app-design", text: "Mobile App Design" },
  ],
  faqs: [
    {
      question: "What is progressive web app development?",
      answer:
        "Progressive web app development is the process of building a web application that behaves like a native app. Using a web app manifest and service workers, a PWA can be installed to the home screen, load instantly from cache, work offline and send push notifications, while still being served from a URL and indexed by search engines. One codebase serves phones, tablets and desktops.",
    },
    {
      question: "How much does a progressive web app cost?",
      answer:
        "The cost of a PWA depends on whether you are building new or migrating an existing site, how much offline functionality and data sync you need, the number of screens and integrations, and whether you need push notifications. Migrating a well-built site is usually far smaller than a full custom build. We give a fixed, milestone-based estimate after a free consultation.",
    },
    {
      question: "How long does PWA development take?",
      answer:
        "Adding PWA features such as installability, caching and offline pages to an existing modern website typically takes 3 to 6 weeks. A new progressive web app with accounts, offline data sync and push notifications usually takes 10 to 20 weeks, depending on scope and integrations. You can install and test the staging build on your own devices throughout.",
    },
    {
      question: "PWA vs native app: which should I choose?",
      answer:
        "Choose a PWA when reach, search visibility, fast updates and a single codebase matter most, and your features run well in the browser. Choose native or cross-platform apps when you need deep hardware access, heavy background processing, in-app purchases through the stores or app store discovery. Many businesses launch a PWA first and add store apps once demand is proven.",
    },
    {
      question: "Do progressive web apps work on iPhone?",
      answer:
        "Yes. iPhone and iPad users can add a PWA to their home screen from Safari, and installed PWAs support web push notifications on recent iOS versions. Some capabilities remain more limited than on Android, such as certain background tasks and storage behavior. We test on real iOS devices and design around those limits so the experience stays reliable.",
    },
    {
      question: "Can a PWA be published on the App Store or Google Play?",
      answer:
        "A PWA can be listed on Google Play using a Trusted Web Activity wrapper, and on the Microsoft Store. Apple’s App Store generally requires more native functionality than a wrapped website, so we usually recommend a cross-platform app if an iOS store listing is essential. We will advise on the best route for your audience.",
    },
    {
      question: "What are some examples of progressive web apps?",
      answer:
        "Well-known examples include Twitter Lite (now X), Pinterest, Starbucks ordering and the Spotify web player, all of which offer app-like experiences directly in the browser. They show the typical PWA pattern: fast loading on mobile networks, installation without a store download, and a single product that serves both web and mobile users.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
