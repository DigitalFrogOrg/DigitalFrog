// /faqs content, grouped by category. Answers: 40–90 words, specific, no prices or unverified numbers.
import type { Linked } from "@/types/content";


export const categories = [
  {
    id: "general",
    icon: "FiHelpCircle",
    name: "General",
    faqs: [
      {
        question: "What does Digital Frog do?",
        answer:
          "We are an AI-first product studio. We design, build and support mobile apps, web apps and custom software, and we add AI and automation where it creates real value: assistants, document processing, workflow automation and predictive features. Most clients come to us to launch a new product, rebuild an aging one, or automate manual work inside their business.",
      },
      {
        question: "Who do you typically work with?",
        answer:
          "Founders validating a new product, startups moving from MVP to scale, and established companies modernizing software or adding AI to existing workflows. We work with product leaders, CTOs and operations teams, and we are comfortable being either the whole product team or an extension of your in-house engineers.",
      },
      {
        question: "Where are you based, and do you work with clients worldwide?",
        answer:
          "We work remotely with clients worldwide, with the US and UK as our main markets. Every project gets overlapping working hours for calls and decisions, a shared Slack or Teams channel, sprint demos and written progress reports, so time zones rarely slow anything down. Meetings are by video unless we agree otherwise.",
      },
      {
        question: "Should I hire a freelancer, an agency or build an in-house team?",
        answer:
          "A freelancer suits a small, well-defined task. An in-house team makes sense once the product is proven and you need long-term ownership. A studio fits in between: you get design, engineering, QA and project management working together from day one, without hiring delays. Many clients start with us and later transition the product to an internal team, which we help with.",
      },
      {
        question: "Where can I see your previous work?",
        answer:
          "Our case studies cover products in hospitality, payments, education technology, fintech and marketing, with the problem, the approach and what we delivered. You can browse them on our Achievements page. On a consultation call we can also walk you through work that is closest to your project, where client confidentiality allows.",
      },
    ],
  },
  {
    id: "process",
    icon: "FiClock",
    name: "Process & Timeline",
    faqs: [
      {
        question: "What does your development process look like?",
        answer:
          "Six phases: discovery and strategy, UX and UI design, architecture and planning, development in two-week sprints, QA and launch, then growth and support. Each phase ends with deliverables you review and sign off before the next one starts. You see working software at every sprint demo, not just at the end.",
      },
      {
        question: "How long does it take to build an app or web platform?",
        answer:
          "It depends on scope, platforms and integrations. A focused MVP typically takes 8 to 16 weeks from discovery to launch. Larger platforms with many roles, integrations or compliance needs take longer and are usually released in stages. You get a milestone-based timeline after discovery, before any development budget is committed.",
      },
      {
        question: "How involved do I need to be?",
        answer:
          "Expect a kickoff workshop, a short demo every two weeks and quick answers to questions in a shared channel. Your input matters most during discovery and design, when key product decisions are made. We handle day-to-day delivery, raise decisions that need you early, and keep a project board you can check at any time.",
      },
      {
        question: "Do you use Agile or Waterfall?",
        answer:
          "Most projects use a hybrid: discovery, design and budget are agreed up front, then development runs in Agile sprints within that plan. That gives you budget predictability with room to adjust priorities. For fixed-scope or compliance-heavy work we can run Waterfall, and for fast-moving products pure Agile. We recommend a model during discovery.",
      },
      {
        question: "Can you take over a project another team started?",
        answer:
          "Yes. We start with a technical audit of the codebase, infrastructure and documentation, then give you a clear report on what to keep, fix or rebuild, with priorities. Once you agree the plan, we stabilize the product first, then move on to new features. Access to repositories and cloud accounts is all we need to begin.",
      },
    ],
  },
  {
    id: "pricing",
    icon: "FiDollarSign",
    name: "Pricing & Engagement",
    faqs: [
      {
        question: "How much does it cost to build an app or software product?",
        answer:
          "Cost depends on scope, number of platforms, integrations, design complexity and any compliance needs, so a fixed number without context would be misleading. After a free consultation we give you a written, milestone-based estimate. If budget is tight, we help you cut scope to a focused first release rather than cut quality.",
      },
      {
        question: "What engagement models do you offer?",
        answer:
          "Three. Fixed price suits a clearly defined scope, with milestones you sign off one by one. A dedicated team gives you engineers, designers and a project lead working as an extension of your company. Time and materials suits evolving requirements, billed for actual time spent in flexible sprints. You can switch models as the product matures.",
      },
      {
        question: "Is the consultation and estimate really free?",
        answer:
          "Yes. The first consultation and the written estimate that follows are free and come with no obligation. We use that time to understand your goals, users and constraints, recommend an approach and technology, and tell you honestly if we think the project is not a good fit or not ready to build yet.",
      },
      {
        question: "How do you handle changes in scope?",
        answer:
          "Change is normal in product work. On fixed-price projects, new requests are estimated and agreed in writing before any work starts, so the budget never moves without your approval. On time-and-materials or dedicated-team engagements, you reprioritize the backlog at each sprint planning session and see the effect on timeline and budget straight away.",
      },
      {
        question: "Can you work with a startup budget?",
        answer:
          "Often, yes. The most effective way to fit a smaller budget is to narrow the first release to the one workflow that proves your idea, then build on real user feedback. Cross-platform frameworks and no-code tools can also reduce cost when they fit. We will tell you what is realistic for your budget on the first call.",
      },
    ],
  },
  {
    id: "technology",
    icon: "FiCode",
    name: "Technology & Platforms",
    faqs: [
      {
        question: "Which technologies do you use?",
        answer:
          "We pick the stack per project, not per habit. Common choices include Swift and Kotlin for native mobile, Flutter and React Native for cross-platform, React and Next.js for the web, Node.js and Python on the back end, and AWS, Google Cloud or Azure for hosting. We explain the trade-offs and avoid technology that locks you in.",
      },
      {
        question: "Should I build a native, cross-platform or web app?",
        answer:
          "Native suits apps that depend on top performance, complex animations or deep device features. Cross-platform with Flutter or React Native shares one codebase across iOS and Android and suits most business apps. A progressive web app is the fastest path when you do not need app store presence. We recommend one based on your users and roadmap.",
      },
      {
        question: "Do you build for tablets, wearables and the web too?",
        answer:
          "Yes. We design layouts that adapt properly to iPad and Android tablets rather than simply stretching a phone screen, and we build companion web apps and admin dashboards alongside mobile apps. For wearables, TV or AR and VR experiences, we assess feasibility during discovery and recommend the right approach for your use case.",
      },
      {
        question: "Do you handle App Store and Google Play submission?",
        answer:
          "Yes. We prepare builds, store listings, screenshots, privacy disclosures and review notes, and submit under your developer accounts so you keep ownership. If a store review raises issues, we resolve them and resubmit. We also set up release processes so future updates ship smoothly through TestFlight, internal testing tracks and phased rollouts.",
      },
      {
        question: "How do you keep user data secure?",
        answer:
          "Security is planned in from the architecture stage. We follow OWASP practices, encrypt data in transit and at rest, apply least-privilege access, scan dependencies and peer-review every change. When GDPR, HIPAA or PCI requirements apply, we design for them from the start rather than retrofit them. Penetration testing can be added before launch.",
      },
    ],
  },
  {
    id: "ai",
    icon: "FiCpu",
    name: "AI & Automation",
    faqs: [
      {
        question: "What kinds of AI projects do you take on?",
        answer:
          "Practical ones with a measurable outcome: AI assistants and chatbots grounded in your own data, document and email processing, workflow automation across your existing tools, recommendation and prediction features, and AI-powered products built from scratch. We start by finding the processes where AI saves the most time or adds the most value, then build from there.",
      },
      {
        question: "How do I know whether AI is right for my business?",
        answer:
          "Look for repetitive work that follows patterns: answering similar questions, reading documents, moving data between systems or triaging requests. If your team spends hours on tasks like that, AI or automation is likely to help. We run a short feasibility review that maps the opportunity, the data you need and the expected impact before you commit to a build.",
      },
      {
        question: "Can you add AI features to an existing app or system?",
        answer:
          "Yes, and it is often the fastest route to value. We integrate AI into your current product or internal tools through APIs, without a rebuild: smart search, summaries, assistants, classification or automated workflows. We review your architecture and data first, so new features fit cleanly and do not compromise performance, cost or security.",
      },
      {
        question: "What happens to our data when you use AI models?",
        answer:
          "We design for data privacy first. Sensitive data can be masked, kept inside your own cloud, or processed through providers that do not train on your inputs. Access is restricted to what each feature needs, and we document exactly where data flows. When stricter control is required, we can evaluate self-hosted or open-source models.",
      },
      {
        question: "How do you make sure AI outputs are reliable?",
        answer:
          "We ground models in your own content, set clear guardrails on what they can and cannot do, and test against real examples before launch. Where accuracy matters, we add human review steps, confidence thresholds and fallbacks. After launch we monitor quality and cost, and refine prompts, data and models based on how people actually use the feature.",
      },
    ],
  },
  {
    id: "support",
    icon: "FiLifeBuoy",
    name: "Support & Ownership",
    faqs: [
      {
        question: "Who owns the code and intellectual property?",
        answer:
          "You do. Source code, designs, documentation and accounts are transferred to you, and repositories and cloud accounts can live in your organization from day one. We sign an NDA on request before you share any details. Nothing is held back, so you are never locked in to our team.",
      },
      {
        question: "Do you offer support and maintenance after launch?",
        answer:
          "Yes. Support plans cover bug fixes, OS and security updates, dependency upgrades, monitoring and small improvements, with the level of cover agreed up front. We also review analytics and user feedback with you and turn them into a roadmap for the next release, so the product keeps improving rather than just staying online.",
      },
      {
        question: "Do you provide QA and testing?",
        answer:
          "Yes. Testing runs throughout the project, not only at the end. We combine manual QA on real devices with automated unit, integration and end-to-end tests that run on every build. Before launch we run regression, performance and accessibility checks. We also offer testing as a standalone service for products built by other teams.",
      },
      {
        question: "What happens if we want to move the product in-house later?",
        answer:
          "We plan for it. Every project includes architecture notes, setup guides and runbooks, and the code follows conventions your engineers will recognize. When you are ready, we run a structured handover: walkthrough sessions, paired work on live tickets and a transition period where we stay available for questions while your team takes ownership.",
      },
      {
        question: "Will you sign a confidentiality agreement?",
        answer:
          "Yes. We are happy to sign your NDA, or put one in place, before you share anything confidential. Until an NDA is signed, a short, non-sensitive summary of the problem you want to solve is enough for us to judge fit and suggest next steps.",
      },
    ],
  },
] satisfies Linked[];

export const allFaqs = categories.flatMap((c) => c.faqs);
