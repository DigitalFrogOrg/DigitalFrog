import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/app-store-optimization",
  schemaName: "App Store Optimization Services",
  shortName: "ASO",
  bannerHeading: "App Store Optimization",
  visualChips: ["App Store", "Google Play", "Apple Search Ads", "AppTweak", "Firebase", "Localization"],
  visualLabel: "Keywords · Creatives · Ratings · Installs",
  hero: {
    eyebrow: "App Store Optimization Agency",
    title: "App Store Optimization <span>(ASO) Services That Grow Installs</span>",
    text: "Keyword research, metadata, screenshots, ratings strategy and store listing experiments for the App Store and Google Play, from the team that builds mobile apps.",
  },
  intro: {
    heading: "ASO From People <span>Who Ship Apps</span>",
    text:
      "Digital Frog offers app store optimization services for iOS and Android apps that need more organic installs and better conversion from store visits. We research the keywords your users actually search, rewrite titles, subtitles and descriptions to rank for them, and redesign screenshots and preview videos so your listing explains the value in seconds. Then we test: product page optimization and custom product pages in App Store Connect, store listing experiments in Google Play Console, and localized listings for priority markets. Because we design and build mobile apps ourselves, ASO insights feed straight back into onboarding, in-app review prompts, deep links and release planning.",
    more:
      "When organic growth needs a push, we run Apple Search Ads and Google App campaigns alongside ASO, using paid keyword data to inform metadata and measuring installs, retention and cost per active user rather than downloads alone. Custom product pages let each campaign land on a listing that matches its audience and message.",
    image: {
      src: "/images/aso-phones.webp",
      alt: "Smartphones showing optimized App Store and Google Play listings with screenshots and ratings",
    },
    points: [
      "Keyword research for App Store and Google Play",
      "Screenshots and preview videos that convert",
      "Store listing experiments and custom pages",
      "Ratings and review strategy built into the app",
      "Apple Search Ads and app install campaigns",
    ],
  },
  services: {
    heading: "Our App Store <span>Optimization Services</span>",
    text: "Visibility, conversion and paid acquisition for iOS and Android apps.",
    items: [
      {
        heading: "ASO Keyword Research",
        icon: "FiSearch",
        description:
          "Keyword discovery, difficulty and relevance analysis for each store and market, using AppTweak, Apple Search Ads data and competitor rankings. You get a prioritized keyword map that shows where your app can realistically rank and which terms drive quality installs.",
      },
      {
        heading: "Metadata Optimization",
        icon: "FiType",
        description:
          "Titles, subtitles, keyword fields, short and long descriptions and in-app event copy written to rank and persuade at the same time. We follow each store's rules and character limits, and plan metadata updates around your release cycle.",
      },
      {
        heading: "Screenshots & Preview Videos",
        icon: "FiImage",
        description:
          "Store creatives designed to communicate your core value in the first two screenshots, plus app preview and promo videos. Our mobile designers know your UI well enough to show real features clearly instead of generic marketing graphics.",
      },
      {
        heading: "Ratings & Reviews Strategy",
        icon: "FiStar",
        description:
          "Native in-app review prompts timed to moments of success, review monitoring, response templates and feedback loops into your product roadmap. Our developers implement the SKStoreReviewController and Play In-App Review APIs directly in your codebase.",
      },
      {
        heading: "A/B Testing & Custom Product Pages",
        icon: "FiSliders",
        description:
          "Store listing experiments in Google Play Console and product page optimization in App Store Connect to test icons, screenshots and copy. We also build custom product pages for specific audiences, ads and campaigns, each linked to its own messaging.",
      },
      {
        heading: "Apple Search Ads & App Install Campaigns",
        icon: "FiTrendingUp",
        description:
          "Apple Search Ads and Google App campaigns structured around brand, competitor, category and discovery keywords. Paid data feeds organic keyword strategy, and we measure installs, retention and in-app events rather than clicks alone.",
      },
    ],
  },
  industries: {
    heading: "Apps We Help Get Discovered",
    text: "Categories where store visibility directly drives growth.",
    items: [
      {
        heading: "Consumer & Lifestyle Apps",
        icon: "FiHeart",
        description:
          "Crowded categories where strong creatives and ratings decide whether browsers tap install or keep scrolling.",
      },
      {
        heading: "Fintech & Payments",
        icon: "FiDollarSign",
        description:
          "Trust-focused listings with clear security messaging that help cautious users choose your app over incumbents.",
      },
      {
        heading: "Education & Learning",
        icon: "FiBookOpen",
        description:
          "Seasonal keyword strategies and localized listings that capture back-to-school peaks and reach learners, parents and teachers.",
      },
      {
        heading: "Food, Drink & Hospitality",
        icon: "FiCoffee",
        description:
          "Ordering, loyalty and reservation apps that need strong local visibility and smooth conversion from new and returning guests.",
      },
      {
        heading: "Health & Fitness",
        icon: "FiActivity",
        description:
          "Compliant listings for wellness and fitness apps, with creatives that show progress and results clearly.",
      },
      {
        heading: "Games",
        icon: "FiPlay",
        description:
          "Icon, trailer and screenshot testing plus live event promotion to lift browse traffic and conversion.",
      },
    ],
  },
  process: {
    heading: "Our ASO <span>Process</span>",
    text: "An iterative loop of research, testing and release, aligned with your app update schedule.",
    items: [
      {
        heading: "ASO Audit",
        description: "We benchmark your current listings, keyword rankings, creatives, ratings and store conversion rates against your direct competitors.",
      },
      {
        heading: "Keyword Strategy",
        description: "A prioritized keyword map per store and market, balancing search volume, relevance and ranking difficulty.",
      },
      {
        heading: "Metadata & Creatives",
        description: "New titles, subtitles, descriptions, screenshots and preview videos, designed and written to rank well and convert store visitors.",
      },
      {
        heading: "Experiments",
        description: "Store listing experiments and product page tests run one variable at a time with clear success criteria.",
      },
      {
        heading: "Localize & Scale",
        description: "Localized listings and custom product pages for priority markets, languages, audience segments and paid acquisition campaigns.",
      },
      {
        heading: "Monitor & Iterate",
        description: "Monthly tracking of rankings, conversion, ratings and retained installs, with listing updates shipped alongside each app release.",
      },
    ],
  },
  stack: {
    text: "The store consoles, ASO tools and analytics we use to grow installs.",
    groups: [
      { name: "Store consoles", items: ["App Store Connect", "Google Play Console", "Apple Search Ads"] },
      { name: "ASO research", items: ["AppTweak", "Sensor Tower", "data.ai", "AppFollow"] },
      { name: "Creative", items: ["Figma", "Adobe After Effects", "Rotato", "Canva"] },
      { name: "Analytics & attribution", items: ["Firebase", "AppsFlyer", "Adjust", "Mixpanel", "GA4"] },
    ],
  },
  why: {
    heading: "Why App Teams <span>Choose Us for ASO</span>",
    text: "ASO specialists and mobile engineers working from the same roadmap.",
    items: [
      {
        heading: "We Build Mobile Apps",
        icon: "FiSmartphone",
        description: "We understand app architecture, release cycles and store review rules because we ship iOS and Android apps ourselves.",
      },
      {
        heading: "In-App Fixes, Not Just Listings",
        icon: "FiCode",
        description: "Our developers implement review prompts, deep links, in-app events and onboarding changes that ASO findings reveal.",
      },
      {
        heading: "Creatives From Product Designers",
        icon: "FiPenTool",
        description: "Screenshots and videos are made by designers who know mobile UI, so features look real, clear and accurate.",
      },
      {
        heading: "Test-Driven Decisions",
        icon: "FiSliders",
        description: "Every major listing change is validated through store experiments before it replaces what is already working.",
      },
      {
        heading: "Organic and Paid Together",
        icon: "FiLayers",
        description: "Apple Search Ads and Google App campaign data shape keyword strategy, and ASO lowers what paid installs cost.",
      },
      {
        heading: "Quality Over Download Counts",
        icon: "FiTarget",
        description: "We report on retained users and in-app conversions from Firebase or your MMP, not vanity install numbers.",
      },
    ],
  },
  work: ["ontapp", "orderpay", "classcalc"],
  related: [
    { href: "/ios-development", text: "iOS Development" },
    { href: "/android-development", text: "Android Development" },
    { href: "/mobile-app-design", text: "Mobile App Design" },
    { href: "/ppc-management", text: "PPC Management" },
  ],
  cta: {
    heading: "Ready to get your app discovered?",
    text: "Book a free ASO audit. We will benchmark your listings against competitors and send a written proposal with clear priorities.",
  },
  faqs: [
    {
      question: "What is app store optimization (ASO)?",
      answer:
        "App store optimization is the process of improving an app's visibility and conversion rate in the Apple App Store and Google Play. It covers keyword research, metadata such as titles and descriptions, visual assets like icons, screenshots and preview videos, ratings and reviews, localization and testing. The goal is more people finding your app through store search and browse, and more of them choosing to install it.",
    },
    {
      question: "How much do app store optimization services cost?",
      answer:
        "Cost depends on the number of apps and platforms, how many markets and languages you target, how much creative production is needed for screenshots and videos, and whether Apple Search Ads or Google App campaigns are included. For paid campaigns, ad spend is separate from our management fee. We start with a free ASO audit and consultation, then send a written proposal with a clear scope.",
    },
    {
      question: "How long does ASO take to show results?",
      answer:
        "Conversion improvements from new screenshots or copy can appear within a few weeks once a test reaches significance. Keyword ranking changes usually take two to eight weeks after a metadata update, because the App Store indexes changes only with a new version and Google Play responds gradually. ASO compounds over time, so we plan it as an ongoing program tied to your release schedule.",
    },
    {
      question: "What is the difference between ASO for the App Store and Google Play?",
      answer:
        "The App Store ranks on the title, subtitle and a hidden keyword field, and metadata changes require a new app version. Google Play has no keyword field and indexes the full description, so copy must include keywords naturally. Testing differs too: Apple offers product page optimization and custom product pages, while Google Play offers store listing experiments. We run a separate strategy for each store.",
    },
    {
      question: "Do you run Apple Search Ads and app install campaigns?",
      answer:
        "Yes. We plan and manage Apple Search Ads and Google App campaigns, with separate campaigns for brand, competitor, category and discovery keywords. Paid search terms that convert well inform your organic metadata, and custom product pages let ads match each audience. We measure success on installs that go on to activate and retain, using Firebase or your mobile measurement partner.",
    },
    {
      question: "Can you improve our app ratings and reviews?",
      answer:
        "We cannot buy or fake reviews, and doing so breaks store policies. What we do is implement native in-app review prompts at moments when users have just succeeded, set up review monitoring and response workflows, and route negative feedback to a support channel. Fixing the issues users complain about is usually the biggest lever, and our developers can ship those fixes too.",
    },
    {
      question: "Can you do ASO for an app you did not build?",
      answer:
        "Yes. Most ASO work happens in App Store Connect, Google Play Console and design tools, so we can optimize any app. If our findings point to in-app changes such as review prompts, deep links, onboarding or performance fixes, we can implement them in your codebase or hand clear specifications to your developers.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
