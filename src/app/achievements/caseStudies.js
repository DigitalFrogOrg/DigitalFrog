// Case study pages (/case-studies/[slug]) are built from the achievements cards plus the
// details below. Only add facts you can stand behind.
//
// Optional fields per study:
//   results:     [{ value: "+42%", label: "Online reservations" }]   -> shows a Results section
//   testimonial: { quote: "...", name: "Jane Doe", role: "CMO, Brand" } -> shows a client quote
//   challenge:   "One paragraph on the problem the client had"          -> shows The Challenge
//   tech:        ["Next.js", "Node.js"]                                   -> shows the tech list
import { cardData } from "./data";

const details = {
  "coopers-hawk": {
    industry: "Hospitality & Restaurants",
    platform: "Website",
    deliverables: [
      "Premium redesign reflecting the brand's atmosphere",
      "Intuitive navigation for menus, locations and membership",
      "Reservation and membership management tools",
      "Mobile-responsive build across all devices",
      "Performance and accessibility optimisation",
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
      "Search engine optimisation",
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
      "Performance and mobile optimisation",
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
      "Analytics and tracking for user behaviour",
      "Speed and mobile optimisation",
    ],
  },
};

const tagLabels = {
  "#softwaredevelopment": "Software Development",
  "#strategy": "Strategy",
  "#designservices": "UI/UX Design",
};

export const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const titleCase = (s) =>
  s === s.toUpperCase() ? s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()) : s;

export const caseStudies = cardData.map((c) => {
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

export const getCaseStudy = (slug) => caseStudies.find((c) => c.slug === slug);
