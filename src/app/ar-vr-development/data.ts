import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/ar-vr-development",
  schemaName: "AR & VR Development",
  shortName: "AR & VR",
  bannerHeading: "AR & VR Development",
  visualChips: ["Unity", "Unreal Engine", "ARKit", "ARCore", "Meta Quest", "Apple Vision Pro"],
  visualLabel: "Immersive experiences · Mobile · Headset · Web",
  // Hero: eyebrow, H1 (may use <span> for the gradient accent) and one-sentence value proposition.
  hero: {
    eyebrow: "AR & VR Development Company",
    title: "Immersive AR & VR Apps <span>That Drive Real Results</span>",
    text: "From virtual try-ons to VR training and Apple Vision Pro apps, we design and build immersive experiences that sell more, train faster and stand out.",
  },
  intro: {
    heading: "Immersive Experiences, <span>Built Around Business Goals</span>",
    // Optional image shown beside the overview, plus 4-5 short outcome bullets.
    points: [
      "Proof of concept in weeks, not months",
      "One team for 3D, interaction design and engineering",
      "Mobile, web, Meta Quest and Apple Vision Pro",
      "Analytics built in to measure engagement and ROI",
    ],
    text:
      "Digital Frog designs and builds augmented reality and virtual reality experiences that people actually use: mobile AR apps that let customers place products in their room, VR training that cuts onboarding time, and immersive showrooms that sell before anything is built. From a focused proof of concept to a launch on the App Store, Google Play, Meta Quest or Apple Vision Pro, we handle the strategy, 3D content, interaction design and engineering under one roof.",
  },
  services: {
    heading: 'Our AR & VR <span style="color:#2b90c3">Development Services</span>',
    text: "Immersive products built around a clear business goal: more sales, faster training or better engagement.",
    items: [
      {
        heading: "Mobile AR App Development",
        icon: "FiSmartphone",
        description:
          "iOS and Android AR apps built with ARKit and ARCore: product try-ons, place-in-room previews, interactive manuals and location-based experiences that run on the phones your customers already own.",
      },
      {
        heading: "VR App & Simulation Development",
        icon: "FiEye",
        description:
          "Standalone and PC VR experiences for Meta Quest, Pico and SteamVR: safety and skills training, simulations, virtual tours and multiplayer collaboration spaces with realistic interaction.",
      },
      {
        heading: "WebAR & WebXR Experiences",
        icon: "FiGlobe",
        description:
          "No-download AR and 3D experiences that open from a link or QR code, ideal for marketing campaigns, packaging, events and e-commerce product pages where every extra step loses users.",
      },
      {
        heading: "Mixed Reality & Spatial Computing",
        icon: "FiLayers",
        description:
          "Spatial apps for Apple Vision Pro and Meta Quest passthrough that blend digital content with the real world, from 3D product configurators to hands-free field-service guidance.",
      },
      {
        heading: "3D Modeling & Digital Twins",
        icon: "FiBox",
        description:
          "Optimized, real-time 3D assets, product models and digital twins of spaces or equipment, built to load fast on mobile and headsets without losing visual quality.",
      },
      {
        heading: "AR/VR Consulting & Prototyping",
        icon: "FiCompass",
        description:
          "Not sure AR or VR is right for you? We run a short discovery and build a clickable prototype so you can test the idea with real users before committing to a full build.",
      },
    ],
  },
  industries: {
    heading: "Where Immersive Tech Pays Off",
    text: "The use cases with the clearest return for our clients.",
    items: [
      {
        heading: "Retail & E-commerce",
        icon: "FiShoppingCart",
        description:
          "Virtual try-ons and view-in-your-room previews that help shoppers buy with confidence and reduce returns.",
      },
      {
        heading: "Real Estate & Architecture",
        icon: "FiHome",
        description:
          "Virtual property tours and off-plan walkthroughs that let buyers explore a space before it exists.",
      },
      {
        heading: "Training & Education",
        icon: "FiBookOpen",
        description:
          "Repeatable, safe VR training for high-risk or costly scenarios, with progress tracking for every trainee.",
      },
      {
        heading: "Healthcare",
        icon: "FiHeart",
        description:
          "Patient education, therapy and medical training experiences built with privacy and accessibility in mind.",
      },
      {
        heading: "Manufacturing & Field Service",
        icon: "FiTool",
        description:
          "AR work instructions, remote expert assistance and digital twins that reduce errors and downtime.",
      },
      {
        heading: "Events & Marketing",
        icon: "FiStar",
        description:
          "Memorable branded AR filters, WebAR campaigns and interactive installations that people share.",
      },
    ],
  },
  process: {
    text: "A clear, milestone-based path from idea to a polished immersive product.",
    items: [
      {
        heading: "Discovery",
        description: "We define the goal, audience, target devices and success metrics, then recommend AR, VR, MR or WebXR.",
      },
      {
        heading: "Concept & Prototype",
        description: "Storyboards, interaction flows and a quick working prototype to validate the experience early.",
      },
      {
        heading: "3D & Interaction Design",
        description: "Real-time 3D assets, spatial UI and comfort-first interactions designed for the chosen hardware.",
      },
      {
        heading: "Development",
        description: "Agile sprints in Unity, Unreal or WebXR, with builds you can try on device every sprint.",
      },
      {
        heading: "Testing & Optimization",
        description: "Device testing for frame rate, tracking, comfort and performance across phones and headsets.",
      },
      {
        heading: "Launch & Support",
        description: "Store submission, analytics, content updates and ongoing support after go-live.",
      },
    ],
  },
  stack: {
    text: "Proven engines, SDKs and platforms for every immersive target.",
    // Either `items` (flat list) or `groups: [{ name, items }]`.
    groups: [
      { name: "Engines", items: ["Unity", "Unreal Engine", "Three.js", "Blender"] },
      { name: "AR SDKs", items: ["ARKit", "ARCore", "RealityKit", "Vuforia", "8th Wall"] },
      { name: "XR platforms", items: ["visionOS", "OpenXR", "Meta Quest SDK", "WebXR"] },
      { name: "Multiplayer & backend", items: ["Photon", "Node.js", "Firebase", "AWS"] },
    ],
    items: [
      "Unity",
      "Unreal Engine",
      "ARKit",
      "ARCore",
      "RealityKit",
      "visionOS",
      "OpenXR",
      "Meta Quest SDK",
      "WebXR",
      "Three.js",
      "8th Wall",
      "Blender",
      "Vuforia",
      "Photon",
    ],
  },
  why: {
    text: "A full-service partner for immersive products, not just a 3D studio.",
    items: [
      {
        heading: "Business-First Approach",
        description: "Every experience is tied to a measurable goal such as conversion, training time or engagement.",
      },
      {
        heading: "Full-Stack Capability",
        description: "3D, interaction design, mobile, backend and AI under one team, so nothing gets lost between vendors.",
      },
      {
        heading: "Cross-Platform Delivery",
        description: "One codebase strategy for mobile, web and headsets wherever possible, to keep costs down.",
      },
      {
        heading: "Performance Obsessed",
        description: "Optimized assets and code for smooth frame rates and fast loading, even on mid-range phones.",
      },
      {
        heading: "Transparent Pricing",
        description: "Fixed-scope milestones and clear estimates, starting with a low-risk prototype.",
      },
      {
        heading: "Long-Term Partnership",
        description: "Post-launch content updates, new device support and feature growth as your audience grows.",
      },
    ],
  },
  // Case study slugs from achievements/caseStudies.js shown under "Recent work".
  work: ["classcalc", "ontapp", "philcoin"],
  related: [
    { href: "/mobile-game-development", text: "Game Development" },
    { href: "/ai-ml-development", text: "AI & ML Development" },
    { href: "/ios-development", text: "iOS Development" },
  ],
  faqs: [
    {
      question: "How much does AR or VR app development cost?",
      answer:
        "It depends on the platform, the amount of 3D content and the interactions involved. A focused WebAR campaign or prototype costs far less than a multi-scenario VR training platform. We start with a short discovery and give you a fixed, milestone-based estimate before any build begins.",
    },
    {
      question: "How long does it take to build an AR or VR experience?",
      answer:
        "A prototype typically takes 3 to 6 weeks. A production-ready mobile AR app or VR experience usually takes 2 to 5 months, depending on scope, content and the number of target devices.",
    },
    {
      question: "What is the difference between AR, VR and mixed reality?",
      answer:
        "Augmented reality (AR) adds digital content to the real world through a phone or glasses. Virtual reality (VR) places the user in a fully digital environment using a headset. Mixed reality (MR) blends the two, letting digital objects interact with the physical space around you.",
    },
    {
      question: "Which devices and platforms do you develop for?",
      answer:
        "We build for iOS and Android (ARKit and ARCore), the web (WebAR and WebXR), Meta Quest, Pico, SteamVR and Apple Vision Pro. We recommend the platform that best reaches your audience and budget.",
    },
    {
      question: "Do users need to download an app for AR?",
      answer:
        "Not always. WebAR experiences open straight from a link or QR code in the browser, which is ideal for marketing and e-commerce. Native apps offer better tracking and features for more advanced or frequent use.",
    },
    {
      question: "Can you add AR or VR to our existing app or website?",
      answer:
        "Yes. We can add AR features to an existing iOS or Android app, embed 3D and AR viewers into your website or store, or build a companion VR experience that connects to your current systems.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
