// Copy for /contact-us. Commitments only: no response-time guarantees or unverified numbers.
import type { Linked } from "@/types/content";


export const nextSteps = [
  {
    heading: "We read your brief",
    description: "We review every inquiry personally and reply as soon as we can, often with a few clarifying questions.",
  },
  {
    heading: "Free consultation call",
    description: "We talk through your goals, users and constraints. If you want an NDA in place before sharing details, we sign one first.",
  },
  {
    heading: "Proposal and estimate",
    description: "You get a written proposal with recommended approach, scope, milestones, timeline and cost, with no obligation to go ahead.",
  },
];

export const trust = ["Free consultation & estimate", "NDA on request", "You own all code & IP", "Clients worldwide, remote-first"];

export const serviceLinks = [
  { href: "/ai-automation", icon: "FiZap", name: "AI & Automation", text: "Agents, workflow automation and AI features in your product." },
  { href: "/ai-app-development", icon: "FiCpu", name: "AI App Development", text: "New products built around LLMs, vision or prediction." },
  { href: "/mvp-development", icon: "FiTrendingUp", name: "MVP Development", text: "Validate an idea with a focused first release." },
  { href: "/native-app-development", icon: "FiSmartphone", name: "Mobile Apps", text: "Native iOS and Android apps built for performance." },
  { href: "/cross-platform-app-development", icon: "FiLayers", name: "Cross-Platform Apps", text: "One codebase for iOS and Android with Flutter or React Native." },
  { href: "/web-app-development", icon: "FiMonitor", name: "Web Apps", text: "SaaS platforms, portals and dashboards." },
  { href: "/custom-software-development", icon: "FiCode", name: "Custom Software", text: "Internal tools, integrations and back-office systems." },
  { href: "/ui-ux-design", icon: "FiPenTool", name: "UI/UX Design", text: "Research, product design and design systems." },
  { href: "/mobile-app-support", icon: "FiLifeBuoy", name: "Support & Maintenance", text: "Updates, monitoring and fixes for live products." },
] satisfies Linked[];

export const contactFaqs = [
  {
    question: "What should I include in my message?",
    answer:
      "Tell us what you want to build, who it is for and where you are today: an idea, designs, or a live product that needs work. Links to competitors, wireframes or a short spec help a lot. If you are unsure about budget or timeline, pick “Not sure yet” and we will help you shape them on the call.",
  },
  {
    question: "Is the first consultation really free?",
    answer:
      "Yes. The first call and the written estimate that follows are free and carry no obligation. We use the call to understand your goals and constraints, give you honest advice on approach and technology, and tell you plainly if we are not the right fit.",
  },
  {
    question: "Will you sign an NDA before I share my idea?",
    answer:
      "Yes. Mention it in your message and we will sign an NDA before you share anything confidential. Until then, a short, non-sensitive description of the problem you want to solve is enough for us to judge fit and suggest next steps.",
  },
  {
    question: "Do you work with clients outside the US?",
    answer:
      "Yes. We work remotely with clients worldwide, with a particular focus on the US and UK. We agree overlapping hours for calls and decisions, and sprint demos, written reports and a shared project board keep everyone aligned across time zones.",
  },
  {
    question: "What if I only need advice, not a full build?",
    answer:
      "That is fine. We run consulting engagements for technical audits, architecture reviews, AI feasibility checks and product roadmaps. Mention it in your message and we will suggest a short, scoped engagement rather than a full project.",
  },
];
