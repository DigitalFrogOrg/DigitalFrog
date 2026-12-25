import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/ai-product-design",
  schemaName: "AI Product Design",
  shortName: "AI Product Design",
  bannerHeading: "AI Product Design",
  visualChips: ["Copilots", "Chat UX", "AI Agents", "Generative UI", "Voice UX", "Figma"],
  visualLabel: "Copilots · Agents · Chat · Voice",
  hero: {
    eyebrow: "AI Product Design Agency",
    title: "AI Product Design <span>People Trust and Use</span>",
    text: "We design copilots, chat assistants and AI agents with clear limits, visible sources and human control, so users adopt your AI features instead of working around them.",
  },
  intro: {
    heading: "UX Design for AI Products, <span>From Prompt to Outcome</span>",
    text:
      "AI product design is a different discipline from designing forms and dashboards. Outputs vary, models make mistakes and users rarely know what to ask. Digital Frog designs the UX for AI products so that variability becomes manageable: onboarding that sets expectations, prompt starters that show what is possible, answers with citations and confidence cues, outputs users can edit, and approval steps before an agent acts on their behalf. We design conversational interfaces, copilots embedded in SaaS, agent dashboards, generative UI and voice experiences, and we validate each pattern with real users before it reaches your roadmap.",
    more:
      "Our designers sit next to the engineers who build our AI apps and automations. That means every concept is checked against real model latency, token costs, retrieval quality and failure modes, and the handoff includes the states engineers actually need: streaming, partial results, refusals, timeouts and retries.",
    image: {
      src: "/images/ai-product.webp",
      alt: "AI product design concept showing a copilot panel, chat interface and agent approval flow inside a SaaS product",
    },
    points: [
      "Copilot, chat and agent UX in one team",
      "Citations, confidence cues and editable outputs",
      "Human-in-the-loop approvals for risky actions",
      "Designs checked against real model behavior",
      "Feedback loops that improve the model over time",
    ],
  },
  services: {
    heading: "Our AI Product <span>Design Services</span>",
    text: "Interaction design for products where a model, not a fixed script, decides what the user sees next.",
    items: [
      {
        heading: "Conversational & Chat UX",
        icon: "FiMessageSquare",
        description:
          "Chat interfaces that go beyond an empty text box: suggested prompts, structured replies, inline actions, conversation history, branching and clear hand-off to a human, designed for support, sales, internal knowledge and consumer assistants.",
      },
      {
        heading: "Copilots Inside SaaS Products",
        icon: "FiLayout",
        description:
          "AI assistance placed where work already happens: side panels, inline suggestions, command palettes and smart defaults that draft, summarize or fill in data without forcing users to leave the workflow they know.",
      },
      {
        heading: "AI Agent Interfaces & Approvals",
        icon: "FiCheckCircle",
        description:
          "Task queues, plan previews, step-by-step activity logs and approval gates for agents that send emails, update records or spend money. Users see what the agent intends to do, approve or edit it, and can undo safely.",
      },
      {
        heading: "Designing for Uncertainty",
        icon: "FiAlertTriangle",
        description:
          "Patterns for probabilistic output: source citations, confidence indicators, side-by-side alternatives, editable drafts, honest refusals and graceful failure states that tell users what went wrong and what they can do next.",
      },
      {
        heading: "Trust, Safety & Transparency",
        icon: "FiShield",
        description:
          "Clear disclosure of when AI is involved, data use and privacy controls, guardrail messaging, content reporting and audit trails, aligned with GDPR and EU AI Act transparency expectations as well as your own policies.",
      },
      {
        heading: "Generative UI & Voice Experiences",
        icon: "FiMic",
        description:
          "Interfaces that assemble cards, tables and charts from model output, plus voice assistants with turn-taking, interruption handling and spoken confirmations, designed as component rules so generated screens stay on brand and accessible.",
      },
    ],
  },
  industries: {
    heading: "Where We Design <span>AI Experiences</span>",
    text: "Domains where AI features must earn user trust before they deliver value.",
    items: [
      {
        heading: "B2B SaaS",
        icon: "FiCloud",
        description: "Copilots, AI search and report generation that help customers get more from the product they already pay for.",
      },
      {
        heading: "Customer Support",
        icon: "FiHeadphones",
        description: "AI agents and agent-assist tools that resolve routine questions and pass complex cases to people with full context.",
      },
      {
        heading: "Fintech & Insurance",
        icon: "FiDollarSign",
        description: "Explainable recommendations, document review and claims assistants with approvals and audit trails built into each step.",
      },
      {
        heading: "Healthcare",
        icon: "FiHeart",
        description: "Clinical documentation and patient-facing assistants designed around human review, safety messaging and HIPAA-aware data handling.",
      },
      {
        heading: "Legal & Professional Services",
        icon: "FiBriefcase",
        description: "Research, drafting and summarization tools where every answer links back to the source document it came from.",
      },
      {
        heading: "Education & Learning",
        icon: "FiBookOpen",
        description: "AI tutors and teacher tools that guide learners step by step instead of simply handing over finished answers.",
      },
    ],
  },
  process: {
    heading: "Our AI Product Design <span>Process</span>",
    text: "A design process built around what the model can reliably do, tested with users before it is built at scale.",
    items: [
      {
        heading: "Use Case & Risk Mapping",
        description: "We identify the jobs where AI adds real value, the cost of a wrong answer and where people must stay in control.",
      },
      {
        heading: "Model & Data Reality Check",
        description: "With our engineers, we review model options, latency, retrieval sources and likely failure modes before designing screens.",
      },
      {
        heading: "Interaction Concepts",
        description: "Chat, copilot, agent or generative UI concepts compared side by side, with the trade-offs of each made explicit.",
      },
      {
        heading: "Prototype With Real Output",
        description: "Prototypes wired to a live model or realistic sample outputs, so testing reflects variability rather than perfect scripted answers.",
      },
      {
        heading: "Evaluate & Refine",
        description: "Usability sessions and output reviews measure task success, trust and error recovery, then we refine prompts and patterns together.",
      },
      {
        heading: "Handoff & Feedback Loops",
        description: "Specs for every AI state, plus thumbs, corrections and analytics events that feed evaluation and model improvement after launch.",
      },
    ],
  },
  stack: {
    text: "Design, prototyping and AI tooling we use to design and validate AI product experiences.",
    groups: [
      { name: "Design & prototyping", items: ["Figma", "FigJam", "ProtoPie", "Framer", "Rive"] },
      { name: "Models & AI platforms", items: ["Claude", "OpenAI", "Gemini", "Llama", "ElevenLabs"] },
      { name: "AI front-end frameworks", items: ["Vercel AI SDK", "LangChain", "LlamaIndex", "React", "Next.js"] },
      { name: "Evaluation & analytics", items: ["Langfuse", "LangSmith", "Mixpanel", "PostHog", "Maze"] },
    ],
  },
  why: {
    heading: "Why Teams Choose Us for <span>AI Product Design</span>",
    text: "A design team inside a studio that ships AI products, so the UX matches how models really behave.",
    items: [
      {
        heading: "We Build the AI Too",
        icon: "FiCpu",
        description: "Our engineers ship AI apps and automations, so designs account for latency, context limits, retrieval and cost from the start.",
      },
      {
        heading: "Every State Is Designed",
        icon: "FiLayers",
        description: "Loading, streaming, partial, empty, refused and failed states are specified, not left for developers to improvise.",
      },
      {
        heading: "Control Stays With Users",
        icon: "FiSliders",
        description: "Approvals, undo, edit-before-send and clear scope limits keep people confident when an agent acts for them.",
      },
      {
        heading: "Testing With Real Output",
        icon: "FiActivity",
        description: "We test prototypes against real model responses, including bad ones, so surprises appear in research rather than production.",
      },
      {
        heading: "Accessible AI Interfaces",
        icon: "FiEye",
        description: "Streaming text, live regions, voice and generated layouts are designed to meet WCAG 2.2 AA for keyboard and screen reader users.",
      },
      {
        heading: "Feedback Built for Learning",
        icon: "FiRefreshCw",
        description: "Ratings, corrections and usage events are designed to produce data your team can use to evaluate and tune the model.",
      },
    ],
  },
  work: ["pauseitive", "classcalc", "orderpay"],
  related: [
    { href: "/ai-app-development", text: "AI App Development" },
    { href: "/ai-automation", text: "AI Automation" },
    { href: "/saas-design", text: "SaaS Design" },
    { href: "/ui-ux-design", text: "UI/UX Design" },
  ],
  cta: {
    heading: "Ready to design an AI product people trust?",
    text: "Share the AI feature you are planning or the one users are ignoring. We will suggest the right design approach and send a fixed, milestone-based proposal.",
  },
  faqs: [
    {
      question: "What is AI product design?",
      answer:
        "AI product design is the practice of designing interfaces and workflows for products powered by machine learning or large language models. Unlike traditional UX, it has to handle outputs that vary and are sometimes wrong. That means designing expectation-setting, prompt guidance, citations, confidence cues, editable results, human approvals and feedback loops, so users understand what the AI can do and stay in control.",
    },
    {
      question: "How is UX design for AI products different from regular UX design?",
      answer:
        "In regular UX, the same input produces the same screen. In AI products, the same request can produce different answers, take variable time and occasionally fail in new ways. UX design for AI products therefore covers streaming and progress states, uncertainty, error recovery, trust and transparency, and ways for users to correct the system. It also involves closer work with engineers on prompts, retrieval and evaluation.",
    },
    {
      question: "How much does AI product design cost?",
      answer:
        "Cost depends on the number of AI features and user roles, whether you need chat, copilot, agent or voice interfaces, how much research and testing is involved, and whether we prototype against a live model. Designing one copilot feature for an existing product is a smaller project than a new agent platform. We offer a free consultation and then send a written, fixed, milestone-based proposal.",
    },
    {
      question: "How long does it take to design an AI feature or product?",
      answer:
        "A single AI feature, such as a copilot panel or AI search, typically takes 3 to 6 weeks to research, design and test. A new AI-first product with agents, approvals and an admin side usually takes 8 to 16 weeks. Prototyping against a live model can add time up front but tends to remove costly rework later.",
    },
    {
      question: "Should our AI feature be a chatbot or a copilot?",
      answer:
        "Often neither a blank chat box nor a fully autonomous agent is the right answer. Chat suits open-ended questions and support. Copilots work better when users already have a workflow and need help drafting, summarizing or filling data in context. Agents suit repeatable multi-step tasks with clear approval points. We map your use cases and recommend the pattern, or mix, that fits.",
    },
    {
      question: "How do you design AI agents that act safely on behalf of users?",
      answer:
        "We show the agent's plan before it acts, require approval for actions that are costly or hard to reverse, keep a readable activity log, and make undo and pause easy to find. Permissions limit what an agent can touch, and escalation paths hand work to a person when confidence is low. This human-in-the-loop design keeps people accountable for important decisions.",
    },
    {
      question: "Can you also build the AI product you design?",
      answer:
        "Yes. Digital Frog is an AI-first product studio, so the same team can take your AI product design into development, including model integration, retrieval, agents, evaluation and the web or mobile front end. You can also take our Figma files, specs and prompt notes to your own engineers. Either way, you own all design files and intellectual property once the project is paid for.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
