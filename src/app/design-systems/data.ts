import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/design-systems",
  schemaName: "Design System Services",
  shortName: "Design System",
  bannerHeading: "Design Systems",
  visualChips: ["Design Tokens", "Figma Variables", "Storybook", "SwiftUI", "Compose", "WCAG 2.2"],
  visualLabel: "Tokens · Components · Docs · Governance",
  hero: {
    eyebrow: "Design System Agency",
    title: "Design System Services <span>From Figma to Code</span>",
    text: "We create design tokens, Figma libraries and coded components for web, iOS and Android, so your teams ship consistent, accessible UI faster.",
  },
  intro: {
    heading: "A Design System Agency <span>That Ships Components, Not Just Files</span>",
    text:
      "A design system only pays off when designers and engineers both use it. Digital Frog provides design system services that cover the full chain: an audit of the UI you already have, a token architecture for color, type, spacing and motion, a Figma library built on variables and modes, and coded components in React, SwiftUI or Jetpack Compose that match it. Accessibility is built into every component, with contrast-checked tokens, focus states and screen reader behavior defined once and reused everywhere. We document how each part should be used and set up a governance model so the system keeps growing with your product.",
    more:
      "We maintain our own light and dark design system across our products and client work, so the patterns we recommend, from token naming to theme switching, are ones we use and maintain ourselves rather than theory from a style guide.",
    image: {
      src: "/images/mobile-ui-elements.webp",
      alt: "Design system components including buttons, inputs, cards and color tokens shown in light and dark themes",
    },
    points: [
      "Tokens that sync from Figma to code",
      "Figma variables with light and dark modes",
      "React, SwiftUI and Compose components",
      "Accessibility built into every component",
      "Documentation and governance teams follow",
    ],
  },
  services: {
    heading: "Our Design System <span>Services</span>",
    text: "From the first audit to a maintained, multi-platform system your whole organization can adopt.",
    items: [
      {
        heading: "UI Audit & Inventory",
        icon: "FiSearch",
        description:
          "We catalog every button, color, type style and pattern across your products, identify duplicates and inconsistencies, and produce a prioritized plan showing what to standardize first for the biggest gain in speed and consistency.",
      },
      {
        heading: "Design Tokens & Theming",
        icon: "FiSliders",
        description:
          "A layered token architecture of primitive, semantic and component tokens for color, typography, spacing, radius, elevation and motion, exported in a format your build pipeline can turn into CSS, Swift and Kotlin values.",
      },
      {
        heading: "Figma Component Libraries",
        icon: "FiPenTool",
        description:
          "Figma libraries built on variables, modes and auto layout, with properly named variants, light and dark themes, responsive behavior and slots, so designers can assemble new screens quickly without detaching components.",
      },
      {
        heading: "Coded Component Libraries",
        icon: "FiCode",
        description:
          "Production components in React with Storybook, SwiftUI and Jetpack Compose that mirror the Figma library, consume the same tokens and ship with tests, so the design file and the live product stay aligned.",
      },
      {
        heading: "Accessibility Built In",
        icon: "FiEye",
        description:
          "Contrast-checked color pairs, visible focus states, keyboard support, touch target sizes, reduced motion options and screen reader labels defined at component level, so every product built on the system starts from WCAG 2.2 AA.",
      },
      {
        heading: "Documentation, Governance & Adoption",
        icon: "FiBookOpen",
        description:
          "Usage guidelines, do and don't examples, contribution rules, versioning and release notes, plus hands-on workshops and migration support that help product teams adopt the system instead of quietly building around it.",
      },
    ],
  },
  industries: {
    heading: "Who Needs a <span>Design System</span>",
    text: "Organizations where inconsistent UI is slowing teams down or confusing users.",
    items: [
      {
        heading: "Scaling SaaS Companies",
        icon: "FiCloud",
        description: "Growing product teams that need shared components to ship features quickly without the interface drifting apart.",
      },
      {
        heading: "Multi-Brand Businesses",
        icon: "FiGrid",
        description: "Companies running several brands or white-label products from one themeable component library and token set.",
      },
      {
        heading: "Fintech & Banking",
        icon: "FiDollarSign",
        description: "Regulated products where consistent, accessible patterns reduce user error and simplify compliance and audit reviews.",
      },
      {
        heading: "Enterprise & Internal Tools",
        icon: "FiBriefcase",
        description: "Large portfolios of internal apps that benefit from one standard set of forms, tables and navigation patterns.",
      },
      {
        heading: "Web and Mobile Product Teams",
        icon: "FiSmartphone",
        description: "Teams shipping on web, iOS and Android that want one source of truth across React, SwiftUI and Compose.",
      },
      {
        heading: "Public Sector & Education",
        icon: "FiGlobe",
        description: "Citizen and student services that must meet strict accessibility standards across many pages, forms and digital touchpoints.",
      },
    ],
  },
  process: {
    heading: "How We Build Your <span>Design System</span>",
    text: "A staged approach that delivers usable components early and grows the system with your teams.",
    items: [
      {
        heading: "Audit & Discovery",
        description: "We inventory your existing UI and codebase, interview designers and engineers, and agree goals and platform scope.",
      },
      {
        heading: "Foundations & Tokens",
        description: "Color, type, spacing, elevation and motion tokens defined in Figma variables, with light, dark and brand modes.",
      },
      {
        heading: "Core Components",
        description: "The most-used components are designed first, with every variant, state and accessibility behavior fully specified.",
      },
      {
        heading: "Code & Sync",
        description: "Components are built in React, SwiftUI or Compose, with an automated token pipeline from Figma to the codebase.",
      },
      {
        heading: "Documentation & Pilot",
        description: "Guidelines and Storybook docs are published, then a pilot team builds real features on the system to test it.",
      },
      {
        heading: "Governance & Scale",
        description: "Contribution workflow, versioning and regular reviews keep the system healthy as new patterns and products are added.",
      },
    ],
  },
  stack: {
    text: "Tools we use to design, build, document and sync design systems across platforms.",
    groups: [
      { name: "Design", items: ["Figma", "Figma Variables", "Figma Dev Mode", "Tokens Studio"] },
      { name: "Token pipeline", items: ["Style Dictionary", "W3C Design Tokens", "GitHub Actions"] },
      { name: "Web components", items: ["React", "TypeScript", "Storybook", "Tailwind CSS", "Radix UI"] },
      { name: "Native components", items: ["SwiftUI", "Jetpack Compose", "Material 3"] },
      { name: "Docs & accessibility", items: ["Zeroheight", "Chromatic", "axe DevTools", "Stark"] },
    ],
  },
  why: {
    heading: "Why Choose Us as Your <span>Design System Agency</span>",
    text: "Designers and engineers who build systems that survive contact with real product teams.",
    items: [
      {
        heading: "We Run Our Own System",
        icon: "FiLayers",
        description: "We design and maintain our own light and dark design system, so our advice comes from daily use, not slides.",
      },
      {
        heading: "Design and Code in Step",
        icon: "FiGitBranch",
        description: "Figma components and coded components share token names and APIs, so handoff becomes a lookup rather than a translation.",
      },
      {
        heading: "Truly Multi-Platform",
        icon: "FiMonitor",
        description: "One token source drives React for the web and SwiftUI and Compose for native apps, respecting each platform's conventions.",
      },
      {
        heading: "Accessible by Default",
        icon: "FiCheckCircle",
        description: "Every component ships with WCAG 2.2 AA behavior specified and tested, so product teams inherit accessibility automatically.",
      },
      {
        heading: "Themes and Brands Ready",
        icon: "FiAperture",
        description: "Semantic tokens and Figma modes make dark mode, white-label clients and new sub-brands a configuration task.",
      },
      {
        heading: "Adoption, Not Shelfware",
        icon: "FiUsers",
        description: "Pilots, training and contribution rules help teams actually adopt the system and keep it current after launch.",
      },
    ],
  },
  work: ["philcoin", "pauseitive", "ontapp"],
  related: [
    { href: "/ui-ux-design", text: "UI/UX Design" },
    { href: "/saas-design", text: "SaaS Design" },
    { href: "/mobile-app-design", text: "Mobile App Design" },
    { href: "/web-app-development", text: "Web App Development" },
  ],
  cta: {
    heading: "Ready to build or fix your design system?",
    text: "Tell us about your products, platforms and where the UI has drifted. We will recommend a starting scope and send a fixed, milestone-based proposal.",
  },
  faqs: [
    {
      question: "What do design system services include?",
      answer:
        "Our design system services typically include an audit of your current UI, a design token architecture, a Figma component library with variables and light and dark modes, coded components in React, SwiftUI or Jetpack Compose, accessibility specifications, documentation and a governance model. You can engage us for the full scope or for one part, such as tokens or a Figma library refresh.",
    },
    {
      question: "How much does it cost to build a design system?",
      answer:
        "Cost depends on how many platforms you need (web, iOS, Android), the number of components, whether we build coded components or only the Figma library, how many brands or themes are involved, and the depth of documentation and adoption support. Starting with foundations and core components keeps the first phase focused. After a free consultation we send a written, fixed, milestone-based proposal.",
    },
    {
      question: "How long does it take to create a design system?",
      answer:
        "Foundations and a core set of components in Figma typically take 4 to 8 weeks. Adding coded components, a token pipeline and documentation usually brings a first production release to 10 to 16 weeks. A design system is never fully finished, so we plan a roadmap and governance process for the components that follow.",
    },
    {
      question: "What are design tokens and why do they matter?",
      answer:
        "Design tokens are named values for design decisions such as colors, font sizes, spacing and corner radius. Instead of hard-coding a hex value, designers and developers both use a name like color-surface-primary. Tokens let you change a brand color or add dark mode in one place and have it update across Figma, the web and native apps.",
    },
    {
      question: "Should we hire a design system agency or build it in-house?",
      answer:
        "Many teams do both. A design system agency brings a proven structure, speed and cross-platform experience to set up the foundations, tokens, core components and governance. Your in-house team then owns and extends it. We work alongside your designers and engineers throughout so knowledge transfers and the system does not depend on us after handover.",
    },
    {
      question: "Can you build a design system from our existing product?",
      answer:
        "Yes, and that is the most common case. We audit your live product and codebase, keep what works, consolidate duplicate components and introduce tokens gradually so you can migrate screen by screen. This avoids a risky big-bang redesign and lets teams see the benefit while they keep shipping features.",
    },
    {
      question: "Do you support multi-brand and dark mode theming?",
      answer:
        "Yes. We separate primitive values from semantic tokens and use Figma variable modes, so the same components can switch between light and dark themes, multiple brands or white-label clients. The same structure is mirrored in code through CSS variables, SwiftUI environment values or Compose themes, and contrast is checked for every theme combination.",
    },
    {
      question: "Who owns the design system once it is delivered?",
      answer:
        "You do. All Figma libraries, token files, component source code and documentation are transferred to you with full intellectual property rights once the project is paid for. We can continue to maintain the system on an ongoing basis or hand it over completely to your team with training.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
