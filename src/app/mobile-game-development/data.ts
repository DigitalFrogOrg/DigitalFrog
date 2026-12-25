import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/mobile-game-development",
  schemaName: "Mobile Game Development",
  shortName: "Mobile Game",
  bannerHeading: "Mobile Game Development",
  visualChips: ["Unity", "Unreal Engine", "Godot", "Photon", "PlayFab", "Game Center"],
  visualLabel: "Casual · Puzzle · Multiplayer · Gamified apps",
  hero: {
    eyebrow: "Mobile Game Development Company",
    title: "Mobile Game Development <span>from Concept to Live Ops</span>",
    text: "We design, build and launch iOS and Android games in Unity and Unreal, with the monetization, analytics and live operations a game needs to keep players coming back.",
  },
  intro: {
    heading: "A Mobile Game Development Company <span>Focused on Retention</span>",
    text:
      "Getting a mobile game into the stores is the easy part. Keeping players past day one, and earning enough from them to fund growth, is where most games struggle. Digital Frog is a mobile game development company that plans the core loop, progression, economy and monetization alongside the art and code, so design decisions are tested against retention data instead of guesswork. We build casual, puzzle, hyper-casual, educational and multiplayer games in Unity, Unreal Engine and Godot, publish them to the App Store and Google Play, and stay on for updates, events and balancing after launch.",
    more:
      "We also build gamified features for non-game apps, such as challenges, streaks, rewards and leaderboards, and use AI where it saves real time: procedural level generation, smarter difficulty tuning and faster concept art exploration that our artists then refine into final, consistent game assets.",
    image: {
      src: "/images/faqs-sec.webp",
      alt: "Mobile game development team designing gameplay for iOS and Android games",
    },
    points: [
      "Playable prototype before full production",
      "Game design, art and engineering in one team",
      "Ads, in-app purchases and subscriptions",
      "Analytics and A/B testing built in from day one",
      "Live ops, events and updates after launch",
    ],
  },
  services: {
    heading: "Our Mobile Game <span>Development Services</span>",
    text: "Every stage of a mobile game, from the first paper prototype to seasonal events a year after launch.",
    items: [
      {
        heading: "Game Design & Prototyping",
        icon: "FiCompass",
        description:
          "Core loop, progression, level design and economy documented in a lean game design document, then proven in a playable prototype so you can test the fun with real players before funding full production.",
      },
      {
        heading: "Unity Game Development",
        icon: "FiPlay",
        description:
          "2D and 3D games in Unity and C# for iOS and Android from one project, with optimized assets, smooth frame rates on mid-range phones and clean code that supports new levels, modes and events.",
      },
      {
        heading: "Unreal & High-Fidelity 3D Games",
        icon: "FiBox",
        description:
          "Visually rich 3D titles built in Unreal Engine with careful performance budgets for mobile GPUs, scalable graphics settings and asset streaming so the game still runs well on older devices.",
      },
      {
        heading: "Multiplayer & Backend",
        icon: "FiUsers",
        description:
          "Real-time and turn-based multiplayer, matchmaking, leaderboards, cloud saves and player accounts using Photon, Nakama, PlayFab or a custom backend, with server-side validation against cheating, designed to scale as your player base grows.",
      },
      {
        heading: "Game Art, Animation & Audio",
        icon: "FiPenTool",
        description:
          "Characters, environments, UI, VFX and animation in a consistent art style, with sound design and music direction, all produced within mobile memory, texture and download size limits from the very first sprint.",
      },
      {
        heading: "Monetization, Launch & Live Ops",
        icon: "FiTrendingUp",
        description:
          "Rewarded and interstitial ads, in-app purchases, battle passes and subscriptions, plus store optimization, soft launch in test markets, remote config, A/B tests and a calendar of live events after release.",
      },
    ],
  },
  industries: {
    heading: "Games & Gamification <span>We Build</span>",
    text: "Entertainment titles and games with a business purpose.",
    items: [
      {
        heading: "Casual & Puzzle Games",
        icon: "FiGrid",
        description:
          "Match, merge, word and puzzle games with clear progression, daily rewards and economies tuned for retention.",
      },
      {
        heading: "Hyper-Casual & Arcade",
        icon: "FiZap",
        description:
          "Fast-to-learn games built for rapid prototyping, low-cost market testing and ad-driven monetization once a concept proves itself.",
      },
      {
        heading: "Multiplayer & Social Games",
        icon: "FiMessageSquare",
        description:
          "Competitive and cooperative games with fair matchmaking, friends lists, in-game chat, clans and seasonal leaderboards.",
      },
      {
        heading: "Educational Games",
        icon: "FiBookOpen",
        description:
          "Learning games for schools and edtech brands that pair curriculum goals with progress tracking for teachers and parents.",
      },
      {
        heading: "Branded & Advergames",
        icon: "FiStar",
        description:
          "Short promotional games for campaigns and loyalty programs that drive engagement and capture opt-in leads.",
      },
      {
        heading: "Gamified Apps",
        icon: "FiAward",
        description:
          "Streaks, badges, challenges and rewards added to fitness, finance or learning apps to lift daily engagement.",
      },
    ],
  },
  process: {
    heading: "Our Game <span>Development Process</span>",
    text: "A production pipeline that validates the fun early and protects your budget.",
    items: [
      {
        heading: "Concept & Market Fit",
        description: "We define the genre, audience, reference games and monetization model, then write a lean design document.",
      },
      {
        heading: "Playable Prototype",
        description: "A rough but playable build of the core loop, tested with real players to confirm the game is fun.",
      },
      {
        heading: "Vertical Slice",
        description: "One polished level with final art style, audio and UI that sets the quality bar for production.",
      },
      {
        heading: "Full Production",
        description: "Content, features, monetization and backend built in sprints, with a playable build on your phone at every milestone.",
      },
      {
        heading: "QA & Soft Launch",
        description: "Device testing, balancing and a soft launch in test markets to measure retention and revenue before scaling.",
      },
      {
        heading: "Global Launch & Live Ops",
        description: "Worldwide App Store and Google Play release, followed by events, new content, balancing updates and performance monitoring.",
      },
    ],
  },
  stack: {
    text: "Industry-standard engines and live-game services for iOS and Android.",
    groups: [
      { name: "Engines", items: ["Unity", "Unreal Engine", "Godot", "C#", "C++"] },
      { name: "Art & audio", items: ["Blender", "Spine", "Adobe Photoshop", "FMOD"] },
      { name: "Multiplayer & backend", items: ["Photon", "Nakama", "PlayFab", "Firebase"] },
      { name: "Monetization & analytics", items: ["Unity LevelPlay", "AdMob", "StoreKit", "Google Play Billing", "GameAnalytics"] },
      { name: "Platform services", items: ["Game Center", "Google Play Games", "Remote Config"] },
    ],
  },
  why: {
    heading: "Why Studios & Brands <span>Choose Us</span>",
    text: "A game team that treats fun, performance and revenue as one problem.",
    items: [
      {
        heading: "Fun Proven Early",
        icon: "FiTarget",
        description: "A playable prototype comes before big art budgets, so you only scale ideas that players actually enjoy.",
      },
      {
        heading: "Ethical Monetization",
        icon: "FiDollarSign",
        description: "Rewarded ads and fair in-app purchases that earn revenue without frustrating players or breaking store rules.",
      },
      {
        heading: "Mobile Performance First",
        icon: "FiBattery",
        description: "Frame rate, load time, battery drain and download size are budgeted and checked on real mid-range devices.",
      },
      {
        heading: "Data-Driven Balancing",
        icon: "FiBarChart2",
        description: "Analytics events, funnels and A/B tests are planned with the design, so tuning is based on player behavior.",
      },
      {
        heading: "Built for Live Ops",
        icon: "FiRefreshCw",
        description: "Remote config and content pipelines let you run events and add levels without a full store update.",
      },
      {
        heading: "Full Ownership",
        icon: "FiLock",
        description: "You own the source project, art assets, store accounts and all game data from day one.",
      },
    ],
  },
  work: ["classcalc", "pauseitive", "philcoin"],
  related: [
    { href: "/ar-vr-development", text: "AR & VR Development" },
    { href: "/cross-platform-app-development", text: "Cross-Platform App Development" },
    { href: "/ui-ux-design", text: "UI/UX Design" },
    { href: "/mobile-app-testing", text: "Mobile App Testing" },
  ],
  faqs: [
    {
      question: "How much does mobile game development cost?",
      answer:
        "Cost depends mostly on genre, art style and amount of content, plus multiplayer, backend and live ops needs. A simple hyper-casual or puzzle game costs far less than a 3D multiplayer title with seasonal events. We start with a free consultation, often recommend a paid prototype first, and then provide a fixed, milestone-based estimate for full production.",
    },
    {
      question: "How long does it take to make a mobile game?",
      answer:
        "A hyper-casual prototype can take 2 to 4 weeks. A polished casual or puzzle game typically takes 3 to 6 months to reach soft launch, and mid-core or multiplayer games often take 6 to 12 months or more. Soft launch and tuning add time before a global release, but they protect your marketing budget.",
    },
    {
      question: "Should our game use Unity, Unreal Engine or Godot?",
      answer:
        "Unity is the most common choice for mobile because it handles 2D and 3D well, has a large asset and SDK ecosystem and builds efficiently for iOS and Android. Unreal suits high-fidelity 3D games that need its rendering power. Godot is a lightweight open-source option for smaller 2D titles. We recommend an engine after reviewing your game concept.",
    },
    {
      question: "How do mobile games make money?",
      answer:
        "The main models are in-app purchases, rewarded and interstitial ads, subscriptions or battle passes, and paid downloads. Most successful mobile games combine ads and purchases, with the balance depending on genre and audience. We design the economy and monetization during pre-production, then tune it with analytics and A/B tests during soft launch.",
    },
    {
      question: "What should I look for in a mobile game development company?",
      answer:
        "Look for a team that covers game design, art, engineering and live ops, insists on a playable prototype before full production, and can explain how they will measure retention and revenue. Ask who owns the source project and assets, how they handle store submission and what support looks like after launch. A good mobile game development company answers these clearly.",
    },
    {
      question: "Who owns the game, source code and art assets?",
      answer:
        "You do. The Unity or Unreal project, source code, art, audio and design documents are delivered to your repository, and the game is published under your own App Store and Google Play accounts. Third-party assets and fonts are licensed in your name where possible, and we document anything that carries its own license terms.",
    },
    {
      question: "Do you support the game after launch?",
      answer:
        "Yes. Live operations are where many games earn much of their revenue. After launch we can run events and content updates, rebalance the economy, fix bugs, update SDKs and ad networks, keep up with new iOS and Android versions and monitor crash and performance data. You can choose a monthly live ops plan or a dedicated game team.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
