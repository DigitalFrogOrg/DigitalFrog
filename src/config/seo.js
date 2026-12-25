import { site } from "./site";

// Per-page titles (the " | Digital Frog" suffix is added by the root layout's title template)
// and meta descriptions (aim for ~150 characters).
export const pages = {
  "/": {
    title: `${site.name} | ${site.tagline}`,
    absolute: true,
    description: site.description,
  },
  "/about-us": {
    title: "About Us",
    description:
      "Meet Digital Frog: a product team of designers, engineers and AI specialists building apps and automation that deliver measurable business results.",
  },
  "/how-we-do-it": {
    title: "How We Work: Our Software Development Process",
    description:
      "Our six-phase software development process: discovery, UX/UI design, architecture, agile sprints, QA and launch, then growth. Agile, Waterfall or Hybrid.",
  },
  "/achievements": {
    title: "Case Studies & Our Work",
    description:
      "Case studies of the websites, apps and digital products Digital Frog has designed and built for startups and growing brands across industries.",
  },
  "/faqs": {
    title: "FAQs",
    description:
      "Answers to common questions about working with Digital Frog: timelines, pricing, technology choices, support and how projects get started.",
  },
  "/contact-us": {
    title: "Contact Us",
    description:
      "Tell us about your project. Get in touch with Digital Frog for app development, AI solutions and business automation, and we will reply within one business day.",
  },
  "/privacy-policy": {
    title: "Privacy Policy",
    description: "How Digital Frog collects, uses and protects your personal information.",
  },
  "/terms-condition": {
    title: "Terms & Conditions",
    description: "The terms and conditions that apply to using the Digital Frog website and services.",
  },

  // AI
  "/ai-automation": {
    title: "AI Automation Agency & AI Agents",
    description:
      "Automate repetitive work with custom AI agents and workflow automation. Free automation audit, fixed-price builds and ongoing care from Digital Frog.",
  },
  "/ai-app-development": {
    title: "AI App Development Services",
    description:
      "Custom AI app development: chatbots, NLP, computer vision and predictive analytics built into apps that automate work and delight users.",
  },
  "/ai-ml-development": {
    title: "AI & Machine Learning Development",
    description:
      "Machine learning and AI development services: custom models, data pipelines and intelligent features that turn your data into decisions.",
  },

  // Mobile & app development
  "/ios-development": {
    title: "iOS App Development Services",
    description:
      "Native iPhone and iPad apps built with Swift and SwiftUI: fast, secure and designed to App Store standards by Digital Frog's iOS team.",
  },
  "/android-development": {
    title: "Android App Development Services",
    description:
      "High-performance Android apps built with Kotlin and modern Jetpack libraries, tested across devices and ready for Google Play.",
  },
  "/native-app-development": {
    title: "Native App Development",
    description:
      "Native iOS and Android app development for maximum speed, reliability and access to every device capability.",
  },
  "/pwa-development": {
    title: "Progressive Web App (PWA) Development",
    description:
      "Fast, installable progressive web apps that work offline and feel native on any device, without the app-store overhead.",
  },
  "/web-app-development": {
    title: "Web App Development Services",
    description:
      "Scalable web applications and platforms built with modern frameworks: secure, fast and designed to grow with your business.",
  },
  "/ar-vr-development": {
    title: "AR & VR App Development Company",
    description:
      "Custom AR and VR app development for iOS, Android, Meta Quest, Apple Vision Pro and the web: immersive training, virtual try-ons, 3D showrooms and WebAR.",
  },
  "/blockchain-development": {
    title: "Blockchain Development Company",
    description:
      "Secure blockchain development: smart contracts, dApps, tokenization, crypto payments and enterprise ledgers on Ethereum, Polygon, Solana and Hyperledger.",
  },
  "/devops-mlops": {
    title: "DevOps & MLOps Services",
    description:
      "DevOps and MLOps services: CI/CD automation, AWS/GCP/Azure cloud, Kubernetes, Terraform and production ML pipelines that ship faster and cut cloud costs.",
  },
  "/custom-software-development": {
    title: "Custom Software Development Services",
    description:
      "Custom software development for startups and enterprises: SaaS platforms, internal tools, API integrations and legacy modernization, with full IP ownership.",
  },
  "/mvp-development": {
    title: "MVP Development Services for Startups",
    description:
      "MVP development for startups: discovery, scoping, AI-assisted prototyping and a fast, investor-ready launch on web or mobile, built to iterate and scale.",
  },
  "/ui-ux-design": {
    title: "UI/UX Design Agency & Product Design Services",
    description:
      "UI/UX design agency for web apps, SaaS and digital products: UX research, product design, design systems, WCAG accessibility and AI product UX.",
  },
  "/cross-platform-app-development": {
    title: "Cross-Platform App Development: Flutter & React Native",
    description:
      "Cross-platform app development with Flutter and React Native: one codebase for iOS and Android, native performance, faster launch and lower maintenance.",
  },
  "/no-code-development": {
    title: "No-Code & Low-Code Development",
    description:
      "Launch faster with no-code and low-code apps and workflows: MVPs, internal tools and automations delivered in weeks, not months.",
  },
  "/mobile-game-development": {
    title: "Mobile Game Development",
    description:
      "Engaging mobile games for iOS and Android, from concept and art to gameplay, monetisation and live operations.",
  },

  // Design
  "/mobile-app-design": {
    title: "Mobile App Design Services",
    description:
      "UX/UI design for mobile apps: research, wireframes, prototypes and polished interfaces that users love and that convert.",
  },
  "/ios-app-design": {
    title: "iOS App Design",
    description:
      "iOS app design that follows Apple's Human Interface Guidelines: intuitive flows, beautiful interfaces and pixel-perfect handoff.",
  },
  "/android-app-design": {
    title: "Android App Design",
    description:
      "Android app design based on Material Design: clean, accessible interfaces optimized for every screen size.",
  },

  // Consulting & support
  "/mobile-app-consulting": {
    title: "Mobile App Consulting",
    description:
      "Expert mobile app consulting: product strategy, technology choices, architecture reviews and roadmaps that de-risk your investment.",
  },
  "/mobile-app-testing": {
    title: "Mobile App Testing & QA",
    description:
      "Manual and automated mobile app testing across real devices: functional, performance and security QA for a flawless launch.",
  },
  "/mobile-app-support": {
    title: "App Maintenance & Support",
    description:
      "Ongoing app maintenance and support: monitoring, updates, bug fixes and new features that keep your app fast, secure and current.",
  },
};

/** Build a Next.js metadata object for a route. */
export function pageMeta(path, overrides = {}) {
  const p = pages[path] || {};
  const title = overrides.title ?? p.title;
  const description = overrides.description ?? p.description ?? site.description;
  return {
    title: p.absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    // openGraph/twitter objects replace (not merge with) the root layout's, so repeat the shared fields
    openGraph: {
      title: p.absolute ? title : `${title} | ${site.name}`,
      description,
      url: path,
      siteName: site.name,
      type: overrides.ogType || "website",
      locale: "en_US",
      images: [overrides.image ? { url: overrides.image, alt: title } : { url: site.ogImage, width: 1200, height: 630, alt: site.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: p.absolute ? title : `${title} | ${site.name}`,
      description,
      images: [overrides.image || site.ogImage],
    },
  };
}
