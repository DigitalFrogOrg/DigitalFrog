import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/web-app-development",
  schemaName: "Web App Development",
  shortName: "web app",
  bannerHeading: "Web App Development",
  visualChips: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "AWS"],
  visualLabel: "Dashboards · Portals · SaaS front ends",
  hero: {
    eyebrow: "Web App Development Company",
    title: "Web App Development <span>For Products People Use Daily</span>",
    text: "We design and build fast, secure browser-based applications, from customer dashboards to booking and e-commerce platforms, using React, Next.js and a cloud back end built to scale.",
  },
  intro: {
    heading: "Web Applications That <span>Work Hard in the Browser</span>",
    image: {
      src: "/images/image82.webp",
      alt: "Responsive web application dashboard shown on desktop and laptop screens",
    },
    points: [
      "Responsive on desktop, tablet and mobile",
      "Role-based access and secure authentication",
      "Fast loads with server rendering and caching",
      "Analytics and AI features built in from day one",
      "Clean, documented code you own outright",
    ],
    text:
      "Digital Frog is a web application development company that builds interactive software people log in to and use every day: analytics dashboards, booking and ordering flows, admin panels, client portals and e-commerce platforms. Unlike a marketing website, a web app handles accounts, data, payments and business logic, so we treat it as a product. Our team covers UX design, React and Next.js front ends, Node.js or Python APIs, databases and cloud hosting, then ships in short sprints you can review in a live staging environment, with your feedback shaping each next release.",
    more:
      "Need AI in the browser? We add search, summarization, recommendations and chat assistants on top of your own data, with clear controls on cost and privacy. Everything runs on any modern browser, with no install or app store approval standing between your users and the next release.",
  },
  services: {
    heading: 'Our Web App <span style="color:#2b90c3">Development Services</span>',
    text: "Browser-based products for customers, partners and internal teams, designed and engineered by one team.",
    items: [
      {
        heading: "Custom Web Application Development",
        icon: "FiMonitor",
        description:
          "Full-stack web apps built around your workflows: user accounts, permissions, forms, search, notifications and payments, delivered as a responsive product that works in any modern browser and grows with new features over time.",
      },
      {
        heading: "Dashboards & Data Visualization",
        icon: "FiBarChart2",
        description:
          "Real-time dashboards and reporting tools that turn raw data into decisions: KPI views, filters, exports and charts connected to your database, analytics warehouse or third-party APIs, with access controls for every role.",
      },
      {
        heading: "Customer & Partner Portals",
        icon: "FiUsers",
        description:
          "Secure self-service portals where customers, vendors or members can sign in, manage accounts, track orders, upload documents and get support around the clock, reducing email back-and-forth and manual admin for your team.",
      },
      {
        heading: "E-commerce & Booking Web Apps",
        icon: "FiShoppingCart",
        description:
          "Ordering, booking and checkout experiences that go beyond a template store: custom catalogs, subscriptions, reservations and Stripe payments, tuned for speed on mobile browsers where most of your buyers arrive.",
      },
      {
        heading: "Single-Page App & Front-End Engineering",
        icon: "FiLayout",
        description:
          "Interactive single-page applications and front ends in React, Next.js or Vue, with a shared component library, accessible UI and state management that keeps complex, data-heavy screens responsive without full page reloads.",
      },
      {
        heading: "Web App Modernization & Performance",
        icon: "FiRefreshCw",
        description:
          "Slow or dated web app? We audit Core Web Vitals, security and code quality, then rebuild screens incrementally on a modern stack, so users get a faster product without a risky big-bang relaunch.",
      },
    ],
  },
  industries: {
    heading: "Web Apps Across Industries",
    text: "Browser-based products we design for sectors with demanding users and data.",
    items: [
      {
        heading: "Hospitality & Food Service",
        icon: "FiCoffee",
        description:
          "Online ordering, reservations, loyalty and location management that work smoothly on a guest’s phone browser.",
      },
      {
        heading: "Education & EdTech",
        icon: "FiBookOpen",
        description:
          "Learning platforms, classroom tools and progress dashboards that students, teachers and administrators can use on any school device.",
      },
      {
        heading: "Fintech & Payments",
        icon: "FiDollarSign",
        description:
          "Account dashboards, payment flows and transaction histories built with strong authentication, encryption and complete audit trails.",
      },
      {
        heading: "Healthcare",
        icon: "FiHeart",
        description:
          "Patient portals, scheduling and clinical dashboards designed around privacy rules such as HIPAA and GDPR.",
      },
      {
        heading: "Retail & E-commerce",
        icon: "FiShoppingBag",
        description:
          "Custom storefronts, product configurators and back-office tools that keep catalogs, stock levels and orders in sync.",
      },
      {
        heading: "Logistics & Field Operations",
        icon: "FiTruck",
        description:
          "Tracking dashboards, dispatch boards and job management screens that operations teams keep open and rely on all day.",
      },
    ],
  },
  process: {
    text: "A structured path from idea to a live, monitored web application.",
    items: [
      {
        heading: "Scoping & Requirements",
        description:
          "We map users, roles, core tasks and integrations, then agree on a prioritized feature list and milestones.",
      },
      {
        heading: "UX & Wireframes",
        description:
          "Wireframes and clickable flows for key screens, tested with stakeholders before any visual design or code.",
      },
      {
        heading: "UI Design System",
        description:
          "A responsive visual design and reusable component set that keeps every screen consistent and accessible.",
      },
      {
        heading: "Front-End & Back-End Build",
        description:
          "Sprint-based development of the interface, APIs and database, deployed to a staging link you can review weekly.",
      },
      {
        heading: "Testing & Security Review",
        description:
          "Automated and manual testing across browsers and devices, plus checks for common web vulnerabilities and load.",
      },
      {
        heading: "Launch & Ongoing Support",
        description:
          "Production deployment, monitoring and error tracking, followed by maintenance and new features as usage grows.",
      },
    ],
  },
  stack: {
    text: "Modern, widely supported technologies that are easy to hire for and maintain.",
    groups: [
      { name: "Front end", items: ["React", "Next.js", "Vue.js", "TypeScript", "Tailwind CSS"] },
      { name: "Back end", items: ["Node.js", "NestJS", "Python", "Django", "GraphQL"] },
      { name: "Data", items: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch"] },
      { name: "Cloud & delivery", items: ["AWS", "Vercel", "Google Cloud", "Docker", "GitHub Actions"] },
    ],
  },
  why: {
    heading: "Why Build Your Web App <span>With Digital Frog</span>",
    text: "What makes a web application succeed after launch, not just on demo day.",
    items: [
      {
        heading: "Product Thinking, Not Page Building",
        icon: "FiTarget",
        description:
          "We design around the tasks users repeat daily, so the app saves time instead of adding clicks.",
      },
      {
        heading: "Performance as a Requirement",
        icon: "FiZap",
        description:
          "Core Web Vitals budgets, server rendering and caching are planned from the first sprint, not patched later.",
      },
      {
        heading: "Security by Default",
        icon: "FiLock",
        description:
          "Role-based access, encrypted data, input validation and dependency scanning are standard parts of every web app we build.",
      },
      {
        heading: "Weekly Working Releases",
        icon: "FiGitBranch",
        description:
          "You review real features on a staging link every sprint, so feedback shapes the product early.",
      },
      {
        heading: "AI Where It Helps",
        icon: "FiCpu",
        description:
          "Search, summaries and assistants added only where they shorten a real workflow, with costs kept visible.",
      },
      {
        heading: "Full Code Ownership",
        icon: "FiFileText",
        description:
          "Your repository, your cloud accounts and documented handover, so you are never locked in to us.",
      },
    ],
  },
  work: ["classcalc", "orderpay", "ontapp"],
  related: [
    { href: "/pwa-development", text: "PWA Development" },
    { href: "/custom-software-development", text: "Custom Software Development" },
    { href: "/ui-ux-design", text: "UI/UX Design" },
    { href: "/devops-mlops", text: "DevOps & MLOps" },
  ],
  faqs: [
    {
      question: "What are web application development services?",
      answer:
        "Web application development services cover the design, engineering and hosting of interactive software that runs in a browser, such as dashboards, portals, booking systems and e-commerce platforms. A full-service team handles UX and UI design, front-end and back-end development, databases, integrations, testing, deployment and ongoing maintenance, so you get one accountable partner from first wireframe to live product.",
    },
    {
      question: "How much does web app development cost?",
      answer:
        "Cost depends on the number of user roles and screens, the complexity of business logic, third-party integrations such as payments or CRMs, and any AI or real-time features. A focused internal dashboard is a very different budget from a multi-tenant customer platform. After a free consultation we give you a fixed, milestone-based estimate so you know the scope and cost before development starts.",
    },
    {
      question: "How long does it take to build a web application?",
      answer:
        "A focused web app with a handful of core features typically takes 8 to 14 weeks from kickoff to launch. Larger platforms with several user roles, integrations and reporting usually take 4 to 8 months. We release in sprints, so you see working software on a staging link within the first few weeks rather than waiting for a single launch date.",
    },
    {
      question: "Is a web application the same as a website?",
      answer:
        "No. A website mainly presents information, such as pages about your company and services. A web application lets users do things: sign in, manage data, place orders, book appointments or analyze reports. Web apps need user accounts, a database, business logic and stronger security, which is why they are planned and tested like software products rather than marketing pages.",
    },
    {
      question: "Which framework do you recommend for web app development?",
      answer:
        "For most products we recommend React with Next.js on the front end and Node.js or Python on the back end, backed by PostgreSQL. This stack is fast, well supported and easy to hire for. We choose Vue, Django or other options when they fit your existing team or systems better, and explain the trade-offs before committing.",
    },
    {
      question: "Should I build a web app, a PWA or a native mobile app?",
      answer:
        "Build a web app when most use happens on desktop or across many devices, and you want instant updates without app store reviews. Add PWA features if users need installation, offline access or push notifications on mobile. Choose native iOS and Android apps when you need deep device features or a strong app store presence. We often start web-first and extend later.",
    },
    {
      question: "Who owns the code and do you provide support after launch?",
      answer:
        "You own the source code, designs and data, and everything lives in your own repository and cloud accounts. After launch we offer ongoing support covering monitoring, security patches, dependency updates, bug fixes and new features, either as a monthly plan or on demand. We also provide documentation and handover if your in-house team takes over.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
