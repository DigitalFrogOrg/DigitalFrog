import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/mobile-app-design",
  schemaName: "Mobile App Design",
  shortName: "Mobile Design",
  bannerHeading: "Mobile App Design",
  visualChips: ["Figma", "iOS", "Android", "Flutter", "React Native", "Design Tokens"],
  visualLabel: "Research · UX · UI · Prototypes",
  hero: {
    eyebrow: "Mobile App Design Company",
    title: "Mobile App Design <span>That Users Keep Opening</span>",
    text: "From research to tested prototypes, we design iOS and Android apps around the tasks your users need done, with one design system for both platforms.",
  },
  intro: {
    heading: "A Mobile App Design Company <span>Focused on Retention</span>",
    text:
      "Many apps lose users in the first few sessions because onboarding is confusing, core tasks take too many taps or the app simply feels unfinished. As a mobile app design company, Digital Frog fixes that before a line of code is written. We research your users, map the jobs they hire your app to do, and design flows that get them to value quickly. Then we build a shared design system that adapts to iOS and Android conventions, so a Flutter or React Native team can ship one product without it feeling foreign on either platform. Every key flow is prototyped and tested with real people before handoff.",
    more:
      "Whether you are validating a new idea, redesigning an app with poor ratings or adding AI features such as chat assistants or smart recommendations, we give you designs that are realistic to build, measurable after launch and easy for your team to extend.",
    image: {
      src: "/images/Group986783.webp",
      alt: "Mobile app design wireframes and UI screens for iOS and Android shown side by side",
    },
    points: [
      "User research before visual design",
      "One design system for iOS and Android",
      "Tested prototypes, not static mockups",
      "Onboarding and activation flows that convert",
      "Developer-ready handoff for any framework",
    ],
  },
  services: {
    heading: "Our Mobile App <span>Design Services</span>",
    text: "Everything you need to go from an idea or an underperforming app to a validated, build-ready design.",
    items: [
      {
        heading: "UX Research & Product Discovery",
        icon: "FiSearch",
        description:
          "User interviews, competitor teardowns, app store review mining and analytics review that show what users need, where current apps fail them and which features belong in your first release. We turn the findings into a prioritized feature list.",
      },
      {
        heading: "Cross-Platform Mobile UI Design",
        icon: "FiLayout",
        description:
          "High-fidelity screens for iPhone and Android that share one visual language while respecting each platform's navigation, controls and gestures, designed for Flutter, React Native or separate native builds. Dark mode and accessible text sizes are included from the start.",
      },
      {
        heading: "Mobile Design Systems",
        icon: "FiGrid",
        description:
          "Reusable components, design tokens and usage guidelines in Figma that keep every new screen consistent, speed up future features and give developers a single reference for colors, type and spacing.",
      },
      {
        heading: "Interactive Prototyping",
        icon: "FiPlay",
        description:
          "Clickable, animated prototypes that behave like the real app on a phone, ideal for investor demos, stakeholder sign-off and user testing long before development budget is committed. Built in Figma or ProtoPie, depending on the fidelity you need.",
      },
      {
        heading: "Usability Testing",
        icon: "FiUsers",
        description:
          "Moderated and unmoderated sessions with your target users, task success tracking and clear findings that tell you exactly which screens to change, why, and what to test next. Sessions can run remotely with participants in any market.",
      },
      {
        heading: "App Redesign & Onboarding Optimization",
        icon: "FiRefreshCw",
        description:
          "A UX audit of your live app, focused fixes for drop-off points in sign-up, onboarding and checkout, and a phased redesign plan that improves retention without disrupting existing users. Each change is tied to a metric you can track.",
      },
    ],
  },
  industries: {
    heading: "Mobile Design for <span>Growing Products</span>",
    text: "Teams we design for, from early-stage startups to established platforms.",
    items: [
      {
        heading: "Startups & MVPs",
        icon: "FiZap",
        description: "Lean, testable designs that help founders validate ideas and raise funding with a convincing prototype.",
      },
      {
        heading: "Fintech",
        icon: "FiDollarSign",
        description: "Onboarding, KYC and payment flows designed to reduce drop-off while keeping security visible and reassuring.",
      },
      {
        heading: "Hospitality & Food Ordering",
        icon: "FiShoppingCart",
        description: "Menus, ordering, payments and loyalty designed for quick, one-handed use in busy restaurants, venues and other real-world settings.",
      },
      {
        heading: "Health & Wellness",
        icon: "FiHeart",
        description: "Habit, tracking and care apps with gentle motivation, accessible data views and privacy-first consent flows.",
      },
      {
        heading: "Education & EdTech",
        icon: "FiBookOpen",
        description: "Engaging learning journeys, progress tracking and parent or teacher views that keep students motivated week after week.",
      },
      {
        heading: "Marketplaces & Social",
        icon: "FiMessageSquare",
        description: "Two-sided flows, profiles, messaging and feeds designed to build trust between buyers, sellers and communities.",
      },
    ],
  },
  process: {
    heading: "Our Mobile Design <span>Process</span>",
    text: "A research-led process with a tested prototype at its center.",
    items: [
      {
        heading: "Discovery & Goals",
        description: "We align on business goals, target users, platforms and the metrics that will define a successful app.",
      },
      {
        heading: "User Research",
        description: "Interviews, surveys and competitor analysis turn early assumptions into clear, evidence-based user needs and priorities for the product.",
      },
      {
        heading: "Information Architecture & Flows",
        description: "We map navigation and key user journeys so every core task takes as few steps as possible.",
      },
      {
        heading: "Wireframes & Prototype",
        description: "Low-fidelity wireframes become a clickable prototype that you and real users can try on a phone.",
      },
      {
        heading: "Usability Testing & UI Design",
        description: "Test findings shape the high-fidelity UI, design system and motion for both iOS and Android.",
      },
      {
        heading: "Handoff & Launch Support",
        description: "Specs, tokens and assets go to developers, and we review the build and post-launch analytics with you.",
      },
    ],
  },
  stack: {
    text: "Tools we use to research, design, test and hand off mobile apps.",
    groups: [
      { name: "Design & prototyping", items: ["Figma", "FigJam", "ProtoPie", "Rive", "Lottie"] },
      { name: "Research & testing", items: ["Maze", "Lookback", "Hotjar", "Mixpanel", "Firebase Analytics"] },
      { name: "Build frameworks we design for", items: ["Flutter", "React Native", "SwiftUI", "Jetpack Compose"] },
      { name: "Handoff & collaboration", items: ["Figma Dev Mode", "Tokens Studio", "Storybook", "Jira"] },
    ],
  },
  why: {
    heading: "Why Teams Choose Us for <span>Mobile Design</span>",
    text: "Design decisions backed by research, testing and engineering reality.",
    items: [
      {
        heading: "Research Before Pixels",
        icon: "FiTarget",
        description: "We validate who the app is for and what they need before polishing screens, so effort goes into the right features.",
      },
      {
        heading: "One System, Two Platforms",
        icon: "FiSmartphone",
        description: "A shared design system that adapts to iOS and Android patterns keeps cross-platform builds fast and consistent.",
      },
      {
        heading: "Tested With Real Users",
        icon: "FiCheckCircle",
        description: "Key flows are tested with your target audience, giving you evidence for design decisions rather than opinions.",
      },
      {
        heading: "Build-Ready Designs",
        icon: "FiCode",
        description: "Our mobile developers review every design for feasibility, so handoff is smooth and estimates stay accurate.",
      },
      {
        heading: "Measured After Launch",
        icon: "FiBarChart2",
        description: "We define analytics events with the design, so you can see how real users move through each flow after release.",
      },
      {
        heading: "Practical AI UX",
        icon: "FiCpu",
        description: "Assistants, recommendations and smart search are designed with clear expectations, user controls and fallbacks when the AI is unsure.",
      },
    ],
  },
  work: ["orderpay", "ontapp", "classcalc"],
  related: [
    { href: "/ios-app-design", text: "iOS App Design" },
    { href: "/android-app-design", text: "Android App Design" },
    { href: "/cross-platform-app-development", text: "Cross-Platform App Development" },
    { href: "/ui-ux-design", text: "UI/UX Design" },
  ],
  cta: {
    heading: "Ready to design your mobile app?",
    text: "Tell us where your app is today and where you want it to go. We will propose a design plan, timeline and fixed estimate.",
  },
  faqs: [
    {
      question: "How much does mobile app design cost?",
      answer:
        "Mobile app design cost depends on the number of screens and user flows, whether you need user research and usability testing, if a reusable design system is included, and whether you target iOS, Android or both. Redesigns also depend on the state of your current app. We offer a free consultation and then a fixed, milestone-based estimate before any work starts.",
    },
    {
      question: "How long does the mobile app design process take?",
      answer:
        "A focused MVP design with a clickable prototype typically takes 4 to 8 weeks. A full product with research, usability testing, a design system and both iOS and Android variants usually takes 8 to 16 weeks. We share a milestone plan at kickoff so you always know what is due and when.",
    },
    {
      question: "What does a mobile app design company deliver?",
      answer:
        "You receive research findings, user flows, wireframes, a clickable prototype, high-fidelity screens for every state, a Figma design system with tokens, exported icons and illustrations, and developer specs. We also include usability test results and a list of recommended analytics events so you can measure the design once the app is live.",
    },
    {
      question: "Do you design separately for iOS and Android?",
      answer:
        "We design one product with a shared design system, then adapt navigation, controls and system patterns for each platform. That keeps branding consistent and costs down, while making sure iPhone users get iOS behavior and Android users get Material behavior. If your product needs fully native designs for each platform, we offer dedicated iOS and Android app design too.",
    },
    {
      question: "What is the difference between UI design and UX design for mobile apps?",
      answer:
        "UX design defines how the app works: user research, information architecture, flows and how easily people complete tasks. UI design defines how it looks and feels: layout, typography, color, components and motion. Strong mobile app design needs both, because a beautiful screen still fails if the flow behind it is confusing. Our designers cover UX and UI together.",
    },
    {
      question: "Can you redesign our existing mobile app?",
      answer:
        "Yes. We start with a UX audit using your analytics, app store reviews and a short round of user testing to find the biggest friction points. You then get a prioritized plan, so the highest-impact screens such as onboarding or checkout are redesigned first, and changes can be released in phases without disrupting current users.",
    },
    {
      question: "Do we own the designs, and can you also build the app?",
      answer:
        "You own everything. All Figma files, prototypes and assets are transferred to you with full IP rights after payment, and we can sign an NDA up front. If you need development as well, our in-house mobile engineers can build the app in Flutter, React Native, Swift or Kotlin, so design and development stay with one accountable team.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
