import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/branding",
  schemaName: "Branding & Brand Identity Design",
  shortName: "Branding",
  bannerHeading: "Branding",
  visualChips: ["Brand Strategy", "Logo Design", "Typography", "Color Systems", "Guidelines", "Motion"],
  visualLabel: "Strategy · Identity · Guidelines · Assets",
  hero: {
    eyebrow: "Branding Agency",
    title: "Branding Agency for <span>Startups and Scaleups</span>",
    text: "We define what your company stands for and turn it into a logo, visual identity and guidelines that look right on your website, app, deck and every channel.",
  },
  intro: {
    heading: "Brand Identity Design <span>Built for Digital Products</span>",
    text:
      "Digital Frog is a branding agency for founders and marketing leaders who need a brand that works as hard on a phone screen as it does in a pitch meeting. We start with positioning: who you serve, what you promise and why buyers should believe you. From there our brand identity design covers the logo, color palette, typography, imagery, iconography and tone of voice, tested early in real contexts such as app icons, website headers, social posts and product UI. Every identity ships with practical guidelines and design tokens, so your team and developers can apply it consistently without guessing.",
    more:
      "Because we also design and build websites and apps, your identity is created with digital use in mind: legible at small sizes, accessible color contrast, variable font choices and a component-ready palette that drops straight into Figma, React, SwiftUI or Jetpack Compose.",
    image: {
      src: "/images/benefits-digitalfrog.webp",
      alt: "Smartphone displaying the Digital Frog logo as an example of brand identity applied to a mobile screen",
    },
    points: [
      "Positioning and messaging before visuals",
      "Logo and identity tested on real screens",
      "Guidelines with code-ready design tokens",
      "Accessible color and type from the start",
      "Assets for web, app, social and decks",
    ],
  },
  services: {
    heading: "Our Branding and <span>Brand Identity Services</span>",
    text: "From the strategy behind your brand to the files your team uses every day.",
    items: [
      {
        heading: "Brand Strategy, Positioning & Naming",
        icon: "FiCompass",
        description:
          "Workshops and audience research that define your positioning, value proposition, personality and messaging pillars, plus naming support for companies and products, with shortlists screened for meaning and domain availability before legal clearance.",
      },
      {
        heading: "Brand Assets, Motion & App Icons",
        icon: "FiPlay",
        description:
          "Launch-ready assets for every channel: website and social templates, pitch deck masters, email signatures, app icons for iOS and Android, and logo animations or Lottie motion that make the brand feel alive on screen.",
      },
      {
        heading: "Logo Design",
        icon: "FiPenTool",
        description:
          "Wordmarks, symbols and combination marks developed from your strategy, refined for legibility from a favicon to a billboard, and delivered with responsive variations, clear-space rules and every file format you will need.",
      },
      {
        heading: "Visual Identity Systems",
        icon: "FiAperture",
        description:
          "A complete visual language covering color palette, typography, grid, iconography, illustration and photography direction, designed to feel distinct in your market while staying flexible enough for product UI, marketing and print.",
      },
      {
        heading: "Brand Guidelines",
        icon: "FiBookOpen",
        description:
          "A practical brand book in Figma or PDF that explains how to use your logo, colors, type, imagery and voice, plus design tokens your developers can import directly into websites and apps.",
      },
      {
        heading: "Rebranding & Brand Refresh",
        icon: "FiRefreshCw",
        description:
          "A refresh or full rebrand for companies that have outgrown their identity after a pivot, merger, funding round or new market entry, with a rollout plan that protects the recognition you have already built.",
      },
    ],
  },
  industries: {
    heading: "Brands for <span>Ambitious Companies</span>",
    text: "Teams where a credible brand shortens the path to trust.",
    items: [
      {
        heading: "Tech Startups",
        icon: "FiZap",
        description: "Pre-seed to Series B companies that need to look established for investors, early customers and new hires.",
      },
      {
        heading: "SaaS & AI Products",
        icon: "FiCpu",
        description: "Software and AI brands that must stand apart in crowded categories and stay consistent across product and marketing.",
      },
      {
        heading: "Consumer Apps",
        icon: "FiSmartphone",
        description: "Mobile-first brands where the app icon, onboarding and store listing carry most of the first impression.",
      },
      {
        heading: "Professional Services",
        icon: "FiBriefcase",
        description: "Consultancies, agencies and advisory firms that compete on expertise and need an identity that signals it.",
      },
      {
        heading: "Food & Hospitality",
        icon: "FiCoffee",
        description: "Restaurants, beverage and venue brands whose identity lives on packaging, menus, signage and social feeds.",
      },
      {
        heading: "Fintech & Web3",
        icon: "FiShield",
        description: "Finance and blockchain companies that need a brand that feels modern while still signaling security and stability.",
      },
    ],
  },
  process: {
    heading: "Our Branding <span>Process</span>",
    text: "A staged process that settles the strategy before the visuals, with your sign-off at each step.",
    items: [
      {
        heading: "Discovery",
        description: "Stakeholder interviews, customer insight and a review of your current brand, competitors and business goals.",
      },
      {
        heading: "Strategy & Positioning",
        description: "We agree your positioning, personality, messaging pillars and tone of voice before any design exploration begins.",
      },
      {
        heading: "Creative Directions",
        description: "Two or three distinct visual directions with logo concepts, color and type, shown in real use cases.",
      },
      {
        heading: "Refinement",
        description: "The chosen direction is refined and stress-tested on your website, app icon, social posts and pitch deck.",
      },
      {
        heading: "Identity System & Guidelines",
        description: "We build the full system: logo suite, palette, typography, iconography, imagery rules, tokens and brand book.",
      },
      {
        heading: "Rollout & Assets",
        description: "Final files, templates and launch assets, plus support applying the brand across your site, app and channels.",
      },
    ],
  },
  stack: {
    text: "Tools we use to create, document and hand off brand identities.",
    groups: [
      { name: "Identity design", items: ["Figma", "Adobe Illustrator", "Adobe Photoshop", "Adobe InDesign"] },
      { name: "Motion & icons", items: ["After Effects", "Lottie", "Rive", "Icon Composer"] },
      { name: "Guidelines & tokens", items: ["Figma Variables", "Tokens Studio", "Zeroheight", "Notion"] },
      { name: "Collaboration", items: ["FigJam", "Miro", "Loom"] },
    ],
  },
  why: {
    heading: "Why Choose Our <span>Branding Agency</span>",
    text: "A brand team that understands where your identity will actually be used.",
    items: [
      {
        heading: "Built for Screens First",
        icon: "FiMonitor",
        description: "We test logos and palettes at app icon, favicon and mobile sizes, where most customers will first see your brand.",
      },
      {
        heading: "Strategy Before Style",
        icon: "FiTarget",
        description: "Positioning and messaging come first, so the visual identity expresses a clear idea rather than a passing trend.",
      },
      {
        heading: "Developer-Ready Output",
        icon: "FiCode",
        description: "Colors, type scales and spacing are delivered as design tokens that map to React, SwiftUI and Compose code.",
      },
      {
        heading: "Accessible by Design",
        icon: "FiEye",
        description: "Palettes and type pairings meet WCAG 2.2 AA contrast, so your brand stays readable for every user.",
      },
      {
        heading: "One Team for Brand and Product",
        icon: "FiLayers",
        description: "The same studio can carry your new identity into your website, app and marketing without a second agency.",
      },
      {
        heading: "Practical Guidelines",
        icon: "FiFileText",
        description: "Short, example-led guidelines and templates your marketers and partners can follow without needing a designer.",
      },
    ],
  },
  work: ["philcoin", "ontapp", "kc-elite-marketing"],
  related: [
    { href: "/website-design", text: "Website Design" },
    { href: "/ui-ux-design", text: "UI/UX Design" },
    { href: "/mobile-app-design", text: "Mobile App Design" },
    { href: "/content-marketing", text: "Content Marketing" },
  ],
  cta: {
    heading: "Ready to start your branding project?",
    text: "Tell us where your company is headed and what your current brand is missing. We will recommend a scope and send a fixed proposal.",
  },
  faqs: [
    {
      question: "How much does branding cost?",
      answer:
        "Branding cost depends on scope: whether you need strategy and positioning, naming, a logo only or a full visual identity, how many brand applications we design, and whether guidelines, motion and templates are included. A logo refresh is a much smaller project than a complete rebrand. After a free consultation we send a written, fixed, milestone-based proposal so the price is clear before we start.",
    },
    {
      question: "How long does a brand identity design project take?",
      answer:
        "A logo and core visual identity typically takes 4 to 6 weeks. A full brand identity design with strategy, guidelines and a set of launch assets usually takes 6 to 10 weeks, and a rebrand with naming and a staged rollout can take 10 to 16 weeks. Fast stakeholder feedback at each milestone is the biggest factor in keeping to schedule.",
    },
    {
      question: "What does a branding agency deliver?",
      answer:
        "A branding agency delivers the strategy and the system that make your company recognizable. With us that usually means a positioning and messaging framework, logo suite, color palette, typography, imagery and icon style, tone of voice, brand guidelines, design tokens and ready-to-use assets such as social templates, a pitch deck master, email signatures and app icons.",
    },
    {
      question: "What is the difference between a logo and a brand identity?",
      answer:
        "A logo is one mark. A brand identity is the full system around it: colors, typography, imagery, iconography, layout rules, voice and the guidelines that keep them consistent. Customers rarely remember a logo in isolation; they recognize the overall look and feel. That is why we design the identity as a system and test it across real touchpoints.",
    },
    {
      question: "Should we rebrand or refresh our existing brand?",
      answer:
        "Refresh when your positioning still fits but the visuals look dated or break on digital screens; we modernize while keeping recognizable elements. Rebrand when the business has changed, such as a pivot, merger, new audience or name conflict, and the current brand no longer tells the right story. Our discovery stage gives you a clear recommendation before any design work.",
    },
    {
      question: "Can you also apply the new brand to our website and app?",
      answer:
        "Yes, and that is one of the main reasons clients work with us. The same studio designs and builds websites and mobile apps, so we can roll your new identity into your site, product UI, app store listing and marketing channels. Design tokens from the brand system plug directly into your front end, which keeps everything consistent.",
    },
    {
      question: "Do we own the logo and brand assets?",
      answer:
        "Yes. Once the project is paid for, you receive full ownership and intellectual property rights to the logo, identity and all source files. We deliver editable Figma and Adobe files plus exports in SVG, PNG and PDF. Licensed fonts or stock imagery stay under their own licenses, and we flag any you need to buy before launch.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
