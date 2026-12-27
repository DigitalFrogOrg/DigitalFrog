import type { Metadata } from "next";
import { site } from "./site";

export interface PageSeo {
  title: string;
  description: string;
  /** Use the title as-is, without the " | Digital Frog" template. */
  absolute?: boolean;
}

// Per-page titles (the " | Digital Frog" suffix is added by the root layout's title template)
// and meta descriptions (aim for ~150 characters).
export const pages = {
  "/": {
    title: `${site.name} | ${site.tagline}`,
    absolute: true,
    description: site.description,
  },
  "/about-us": {
    title: "About Us: An AI-First Product Studio",
    description:
      "Digital Frog is an AI-first product studio. We design and build mobile apps, web platforms and AI automation for founders and product teams worldwide.",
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
    title: "FAQs: App, Web & AI Development Questions Answered",
    description:
      "Straight answers on our process, timelines, pricing models, technology choices, AI and automation, IP ownership and support after launch. Ask us anything.",
  },
  "/blog": {
    title: "Blog: App, AI & Software Development Insights",
    description:
      "Practical guides on app development, AI integration and software delivery from the Digital Frog team, written for founders, CTOs and product leaders.",
  },
  "/contact-us": {
    title: "Contact Us: Free Project Consultation & Estimate",
    description:
      "Tell us about your app, web or AI project. Get a free consultation and written estimate, an NDA on request, and a personal reply from the Digital Frog team.",
  },
  "/privacy-policy": {
    title: "Privacy Policy",
    description:
      "How Digital Frog collects, uses, shares and protects personal information from our website and services, and how to contact us about your data.",
  },
  "/terms-condition": {
    title: "Terms & Conditions",
    description:
      "The terms that govern your use of the Digital Frog website and services, including licensing, liability, intellectual property and dispute resolution.",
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
  "/ai-marketing": {
    title: "AI Marketing Agency: AI Search, Content & Lead Agents",
    description:
      "AI marketing services: get cited in ChatGPT and AI Overviews, scale content and ad creative, and qualify leads with AI agents, with human review built in.",
  },
  "/digital-marketing": {
    title: "Digital Marketing Agency for SaaS, Apps & Tech",
    description:
      "Full-funnel digital marketing for SaaS, apps and tech companies: SEO, AI search, paid ads, social, content and email, backed by tracking and in-house devs.",
  },
  "/seo-services": {
    title: "SEO Services: Technical SEO, Content & AI Search",
    description:
      "Engineering-led SEO services: technical SEO, content strategy, link earning and AI search optimization, with fixes shipped by our developers. Free SEO audit.",
  },
  "/ppc-management": {
    title: "PPC Management Services: Google, Meta & LinkedIn Ads",
    description:
      "PPC management for Google, Microsoft, Meta, LinkedIn and TikTok Ads, built on accurate conversion tracking, offline conversions and in-house landing pages.",
  },
  "/social-media-marketing": {
    title: "Social Media Marketing Agency for Tech & SaaS Brands",
    description:
      "Social media marketing for SaaS, apps and tech brands: strategy, short-form video, community, paid social, creators and LinkedIn for B2B, tied to sign-ups.",
  },
  "/content-marketing": {
    title: "Content Marketing Services for Tech, SaaS & Apps",
    description:
      "Content marketing services for tech, SaaS and app companies: strategy, SEO content, case studies, video and content built for AI search. Free content audit.",
  },
  "/email-marketing": {
    title: "Email Marketing & Marketing Automation Services",
    description:
      "Email marketing and automation services: lifecycle flows, onboarding, newsletters, HubSpot, Klaviyo and Customer.io setup, and deliverability. Free audit.",
  },
  "/app-store-optimization": {
    title: "App Store Optimization (ASO) Services for iOS & Android",
    description:
      "App store optimization services for iOS and Android: keyword research, metadata, screenshots, ratings, store tests and Apple Search Ads. Free ASO audit.",
  },
  "/conversion-rate-optimization": {
    title: "CRO Services: Conversion Optimization & A/B Testing",
    description:
      "Conversion rate optimization services: CRO audits, heatmaps, user research, A/B testing and landing pages, built and shipped by our own developers.",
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
  "/website-design": {
    title: "Website Design Company & Web Design Agency",
    description:
      "Search-ready website design for B2B, SaaS and e-commerce brands. Webflow, WordPress, Shopify or Next.js, built for conversion, Core Web Vitals and AI search.",
  },
  "/branding": {
    title: "Branding Agency & Brand Identity Design Services",
    description:
      "Brand strategy, logo design, visual identity and guidelines for startups and scaleups, designed for screens first and delivered with code-ready design tokens.",
  },
  "/project-rescue": {
    title: "Software Project Rescue: Finish Stalled Apps",
    description:
      "Stuck app or software project? We take over unfinished, abandoned or AI-built projects, fix and test them, then launch on a fixed quote after a Rescue Audit.",
  },
  "/ux-audit": {
    title: "UX Audit Services: Website & App UX Review",
    description:
      "Fixed-scope UX audit for websites and apps: heuristic review, analytics, heatmaps, WCAG checks and user tests, delivered as a prioritized fix list in 1-3 weeks.",
  },
  "/ai-product-design": {
    title: "AI Product Design Agency: UX for Copilots & Agents",
    description:
      "We design AI products people trust: chat UX, SaaS copilots and AI agents with approvals, citations, confidence cues, editable outputs and feedback loops.",
  },
  "/saas-design": {
    title: "SaaS Design Agency: Product, Dashboard & B2B UX Design",
    description:
      "SaaS product design for B2B teams: dashboards, data visualization, admin panels, onboarding, roles and upgrade flows designed for activation and growth.",
  },
  "/design-systems": {
    title: "Design System Services: Tokens, Figma & Code",
    description:
      "Design system services from audit to adoption: design tokens, Figma variables, light and dark themes, and React, SwiftUI and Compose component libraries.",
  },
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
} satisfies Record<string, PageSeo>;

/** Every route that has SEO settings. pageMeta() only accepts these. */
export type PagePath = keyof typeof pages;

export interface MetaOverrides {
  title?: string;
  description?: string;
  ogType?: "website" | "article";
  image?: string;
  /** ISO date; only used with ogType "article". */
  publishedTime?: string;
}

/** Build a Next.js metadata object for a route. */
export function pageMeta(path: PagePath | `/blog/${string}` | `/case-studies/${string}`, overrides: MetaOverrides = {}): Metadata {
  const p: Partial<PageSeo> = (pages as Record<string, PageSeo>)[path] || {};
  const title = overrides.title ?? p.title;
  const description = overrides.description ?? p.description ?? site.description;
  return {
    title: p.absolute && title ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    // openGraph/twitter objects replace (not merge with) the root layout's, so repeat the shared fields
    openGraph: {
      title: p.absolute ? title : `${title} | ${site.name}`,
      description,
      url: path,
      siteName: site.name,
      ...(overrides.ogType === "article"
        ? { type: "article" as const, ...(overrides.publishedTime && { publishedTime: overrides.publishedTime }) }
        : { type: "website" as const }),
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
