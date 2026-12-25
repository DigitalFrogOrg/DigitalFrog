// Case study pages (/case-studies/[slug]) are built from the achievements cards plus the
// details below. Only add facts you can stand behind.
//
// Optional fields per study:
//   results:     [{ value: "+42%", label: "Online reservations" }]   -> shows a Results section
//   testimonial: { quote: "...", name: "Jane Doe", role: "CMO, Brand" } -> shows a client quote
//   challenge:   "One paragraph on the problem the client had"          -> shows The Challenge
//   tech:        ["Next.js", "Node.js"]                                   -> shows the tech list
import type { CaseStudy, CaseStudyDetails } from "@/types/content";
import { cardData } from "./data";

const details: Record<string, CaseStudyDetails> = {
  "coopers-hawk": {
    industry: "Hospitality & Restaurants",
    platform: "Website",
    deliverables: [
      "Premium redesign reflecting the brand's atmosphere",
      "Intuitive navigation for menus, locations and membership",
      "Reservation and membership management tools",
      "Mobile-responsive build across all devices",
      "Performance and accessibility optimization",
    ],
  },
  "kc-elite-marketing": {
    name: "KC Elite Marketing",
    industry: "Marketing & Branding",
    platform: "Website",
    deliverables: [
      "Dynamic platform showcasing services and success stories",
      "Client testimonial sections and interactive service pages",
      "Easy-to-navigate information structure",
      "Search engine optimization",
      "Mobile-responsive build",
    ],
  },
  pauseitive: {
    industry: "Technology",
    platform: "Website",
    deliverables: [
      "Sleek, minimalist visual design",
      "Streamlined navigation for services and solutions",
      "Contact forms and dynamic service pages",
      "Fast loading and mobile-responsive build",
    ],
  },
  ontapp: {
    industry: "Beverage Technology",
    platform: "Website",
    deliverables: [
      "User-friendly interface for features, benefits and pricing",
      "Interactive product demonstrations",
      "Intuitive contact forms",
      "Performance and mobile optimization",
    ],
  },
  philcoin: {
    industry: "Blockchain & Fintech",
    platform: "Website",
    deliverables: [
      "Clean interface for the ecosystem, initiatives and partnerships",
      "Live data displays",
      "Streamlined wallet integration guide",
      "Mobile-responsive build for a global audience",
    ],
  },
  classcalc: {
    industry: "Education Technology",
    platform: "Website",
    deliverables: [
      "Intuitive layout for features, tutorials and pricing",
      "Step-by-step guides and embedded product demos",
      "Mobile-responsive build for classrooms and home",
      "Performance and usability improvements",
    ],
  },
  orderpay: {
    industry: "Payments & Hospitality Tech",
    platform: "Website",
    deliverables: [
      "Clean, professional redesign",
      "Secure payment gateway integration",
      "Seamless onboarding tools",
      "Analytics and tracking for user behavior",
      "Speed and mobile optimization",
    ],
  },
  "digital-frog": {
    name: "Digital Frog",
    industry: "Technology & Agency",
    platform: "Website & Design System",
    challenge:
      "Digital Frog's site had grown from an earlier template: service pages used inconsistent layouts, copy carried claims we could not verify, images were heavy, and newer capabilities such as AI and marketing were hard to find. The brand needed to look and read like the AI-first studio it had become.",
    deliverables: [
      "AI-first brand positioning and service architecture",
      "Light and dark design system with a visible theme toggle",
      "One data-driven template for every service page",
      "Service, FAQ, breadcrumb and article structured data",
      "Image optimization, Consent Mode v2 and tag management",
      "Rewritten, verifiable copy with clear conversion paths",
    ],
    results: [
      { value: "37", label: "Service pages on one template" },
      { value: "87 MB → 5 MB", label: "Image weight after WebP optimization" },
      { value: "2", label: "Themes: light and dark" },
      { value: "30", label: "Rewritten FAQ answers" },
    ],
    tech: ["Next.js", "React", "CSS Modules", "Bootstrap", "Google Tag Manager", "Consent Mode v2", "Schema.org", "WebP"],
  },
};

const tagLabels: Record<string, string> = {
  "#softwaredevelopment": "Software Development",
  "#strategy": "Strategy",
  "#designservices": "UI/UX Design",
};

export const slugify = (s: string): string =>
  s
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const titleCase = (s: string): string =>
  s === s.toUpperCase() ? s.toLowerCase().replace(/\b\w/g, (c: string) => c.toUpperCase()) : s;

export const caseStudies: CaseStudy[] = cardData.map((c): CaseStudy => {
  const slug = slugify(c.heading);
  const text = c.description.trim();
  const firstSentence = text.split(/(?<=\.)\s/)[0];
  return {
    slug,
    name: titleCase(c.heading),
    summary: firstSentence,
    description: text,
    services: c.tags.map((t) => tagLabels[t] || t.replace("#", "")),
    cover: c.imageUrl,
    gallery: (c.popupImages || []).filter((src) => src !== c.imageUrl),
    ...details[slug],
  };
});

export const getCaseStudy = (slug: string): CaseStudy | undefined => caseStudies.find((c) => c.slug === slug);
