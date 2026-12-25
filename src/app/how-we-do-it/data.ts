// Content for /how-we-do-it. Durations are typical ranges, not guarantees.
// Do not add numbers (clients, projects, ratings) unless they are verified.
import type { Linked } from "@/types/content";


export const principles = [
  {
    icon: "FiTarget",
    heading: "Outcomes over output",
    description: "Every project starts from a business goal and a way to measure it, not a feature list.",
  },
  {
    icon: "FiPlayCircle",
    heading: "Working software every sprint",
    description: "You see and test real progress every two weeks, so there are no surprises at the end.",
  },
  {
    icon: "FiFileText",
    heading: "Clear scope and pricing",
    description: "Written estimates, milestone sign-offs and change requests agreed before work starts.",
  },
  {
    icon: "FiKey",
    heading: "You own everything",
    description: "Source code, designs, accounts and IP are yours. NDAs are signed on request from day one.",
  },
] satisfies Linked[];

export const phases = [
  {
    icon: "FiCompass",
    heading: "Discovery & Strategy",
    duration: "Typically 1–2 weeks",
    description:
      "We get to know your business, users and goals, then turn them into a focused plan. Workshops, competitor and market review, and technical feasibility checks tell us what to build first and what to leave out.",
    deliverables: ["Product brief and success metrics", "Prioritized feature list (MVP scope)", "User journeys and risks", "Fixed, milestone-based estimate"],
  },
  {
    icon: "FiPenTool",
    heading: "UX & UI Design",
    duration: "Typically 2–4 weeks",
    description:
      "Wireframes become a clickable prototype you can put in front of real users. Once the flows are validated, we produce polished, accessible UI and a design system that keeps the product consistent as it grows.",
    deliverables: ["Wireframes and user flows", "Clickable prototype", "High-fidelity UI for every screen", "Design system and handoff specs"],
  },
  {
    icon: "FiLayers",
    heading: "Architecture & Planning",
    duration: "Typically 1 week, alongside design",
    description:
      "Our engineers choose the right stack, design the data model, integrations and infrastructure, and plan for security and scale. The backlog is broken into sprints with clear acceptance criteria.",
    deliverables: ["Technical architecture document", "Tech stack recommendation", "Sprint plan and backlog", "Security and compliance checklist"],
  },
  {
    icon: "FiCode",
    heading: "Agile Development",
    duration: "Typically 6–16 weeks, in 2-week sprints",
    description:
      "We build in short sprints with code reviews, automated tests and continuous integration from the first commit. At the end of every sprint you get a demo and a build you can try yourself.",
    deliverables: ["Working build every sprint", "Sprint demo and written report", "Clean, documented source code", "CI/CD pipeline and staging environment"],
  },
  {
    icon: "FiCheckCircle",
    heading: "QA & Launch",
    duration: "Typically 1–3 weeks",
    description:
      "Functional, regression, performance and security testing on real devices and browsers, then a planned release. We handle App Store and Google Play submission, production setup and monitoring.",
    deliverables: ["Test plan and QA report", "Store submission and approval", "Production deployment", "Analytics and crash monitoring"],
  },
  {
    icon: "FiTrendingUp",
    heading: "Growth & Support",
    duration: "Ongoing",
    description:
      "After launch we track how people use the product, fix issues fast and keep it current with OS and security updates. A prioritized roadmap turns real usage data into the next release.",
    deliverables: ["Maintenance and support plan", "Usage analytics reviews", "Product roadmap updates", "Feature releases and A/B tests"],
  },
] satisfies Linked[];

export const methods = [
  {
    key: "agile",
    icon: "FiRepeat",
    heading: "Agile (Scrum)",
    best: "Best for new products and evolving requirements",
    description:
      "Work is planned in two-week sprints from a prioritized backlog. You review a working build at the end of each sprint and can reprioritize as you learn from users.",
    steps: ["Backlog and sprint planning", "Two-week build sprints", "Sprint demo and review", "Retrospective and reprioritization"],
  },
  {
    key: "waterfall",
    icon: "FiList",
    heading: "Waterfall",
    best: "Best for fixed scope and strict compliance",
    description:
      "Requirements, design, build, test and release happen in sequence with formal sign-off at each stage. Predictable when the scope is fully known and unlikely to change.",
    steps: ["Detailed requirements sign-off", "Complete system design", "Build and integration", "Full verification and release"],
  },
  {
    key: "hybrid",
    icon: "FiGitMerge",
    heading: "Hybrid",
    best: "Best for most client projects",
    description:
      "Discovery, design and budget are fixed up front like Waterfall; development runs in Agile sprints inside that plan. You get a predictable budget with room to adapt.",
    steps: ["Fixed discovery and design phase", "Milestone-based roadmap and budget", "Agile sprints within milestones", "Staged releases and feedback"],
  },
] satisfies Linked[];

// Comparison table: rows x [agile, waterfall, hybrid]
export const comparison = [
  { label: "Flexibility to change scope", values: ["High", "Low", "Medium–High"] },
  { label: "Budget predictability", values: ["Medium", "High", "High"] },
  { label: "Time to first release", values: ["Fastest", "Slowest", "Fast"] },
  { label: "Your involvement", values: ["Every sprint", "Mainly at sign-offs", "Milestones and sprint demos"] },
  { label: "Documentation", values: ["Lean, living docs", "Extensive, up front", "Balanced"] },
];

export const cadence = [
  { icon: "FiFlag", heading: "Kickoff workshop", description: "Goals, roles, tools and the first sprint agreed in one session." },
  { icon: "FiMessageSquare", heading: "Shared Slack or Teams channel", description: "Direct access to your project lead and the people building your product." },
  { icon: "FiMonitor", heading: "Sprint demos", description: "A live walkthrough of what was built, plus a build you can test." },
  { icon: "FiBarChart2", heading: "Written progress reports", description: "Done, next, risks and budget status, sent at the end of each sprint." },
  { icon: "FiTrello", heading: "Transparent project board", description: "Full visibility into the backlog and every task in Jira, Linear or ClickUp." },
  { icon: "FiCalendar", heading: "Milestone reviews", description: "Sign-off on each milestone before the next one starts, so budget stays in control." },
] satisfies Linked[];

export const quality = [
  { icon: "FiGitPullRequest", heading: "Peer code reviews", description: "Every change is reviewed before it is merged, against agreed coding standards." },
  { icon: "FiCpu", heading: "Automated testing", description: "Unit, integration and end-to-end tests run on every build in CI." },
  { icon: "FiUploadCloud", heading: "CI/CD pipelines", description: "Repeatable, automated deployments to staging and production." },
  { icon: "FiShield", heading: "Security by design", description: "OWASP practices, encrypted data, least-privilege access and dependency scanning." },
  { icon: "FiLock", heading: "Privacy and compliance", description: "GDPR-aware data handling, with HIPAA or PCI requirements planned in when they apply." },
  { icon: "FiBookOpen", heading: "Documentation and handover", description: "Architecture notes, runbooks and access handover so you are never locked in." },
] satisfies Linked[];

export const aiPoints = [
  "AI-assisted research and prototyping to validate ideas faster",
  "AI pair programming, with every line reviewed by an engineer",
  "Automated test generation to widen coverage",
  "AI features designed into your product where they add real value",
];

const q = (i: number) => String(i + 1).padStart(2, "0");

export const faqs = [
  {
    question: "What is your software development process?",
    answer:
      "We follow six phases: discovery and strategy, UX and UI design, architecture and planning, agile development in two-week sprints, QA and launch, then growth and support. Each phase ends with clear deliverables you sign off, so you always know what has been done and what comes next.",
  },
  {
    question: "Do you use Agile or Waterfall?",
    answer:
      "Most projects use a hybrid: discovery, design and budget are agreed up front, and development runs in Agile sprints within that plan. For fixed-scope or compliance-heavy work we can run Waterfall, and for fast-moving products pure Agile. We recommend the right model during discovery.",
  },
  {
    question: "How long does it take to build an app or software product?",
    answer:
      "A focused MVP typically takes 8 to 16 weeks from discovery to launch. Larger platforms with many integrations take longer and are usually released in stages. You get a timeline with milestones after the discovery phase, before development starts.",
  },
  {
    question: "How involved do I need to be during the project?",
    answer:
      "Plan on a kickoff workshop, a short sprint demo every two weeks and quick answers to questions in a shared channel. Most clients spend one to two hours a week with us. We handle the day-to-day work and flag decisions that need you early.",
  },
  {
    question: "How do you estimate cost?",
    answer:
      "Cost depends on scope, platforms, integrations and design complexity. After a free consultation we run discovery and give you a written, milestone-based estimate. You can choose a fixed price, a dedicated team or time and materials, and changes are always agreed in writing first.",
  },
  {
    question: "Who owns the code and intellectual property?",
    answer:
      "You do. All source code, designs, documentation and accounts are transferred to you, and we sign an NDA on request before you share any details. Repositories and cloud accounts can live in your organization from day one.",
  },
  {
    question: "Do you work with clients outside your time zone?",
    answer:
      "Yes. We work with clients worldwide and set overlapping working hours for meetings and quick decisions. Sprint demos, written reports and a shared project board keep everyone aligned regardless of location.",
  },
  {
    question: "What happens after launch?",
    answer:
      "We offer maintenance and support plans covering bug fixes, OS and security updates, monitoring and new features. We also review usage analytics with you and turn them into a roadmap for the next release.",
  },
].map((f, i) => ({ questionId: q(i), ...f }));
