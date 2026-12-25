// Content for the AI & Automation page.
// Prices are "starting from" figures: review them before publishing.

export const painPoints = [
  {
    title: "Hours lost to copy-paste work",
    text: "Your team re-types data between email, spreadsheets, CRM and accounting tools instead of serving customers.",
  },
  {
    title: "Leads that go cold",
    text: "Enquiries arrive at night, at weekends and in busy hours. Slow replies hand them straight to your competitors.",
  },
  {
    title: "Tools that don't talk to each other",
    text: "Orders, bookings and customer data live in separate systems, so reports are late and mistakes slip through.",
  },
];

export const services = [
  {
    tag: "Start here",
    title: "AI Automation Audit",
    price: "From $1,500",
    priceNote: "Credited against your build",
    text: "A two-week deep dive into how your business runs. We map your workflows, find where time and money leak, and hand you a costed automation roadmap.",
    points: ["Workflow & systems mapping", "Top automation opportunities ranked by ROI", "Costed roadmap and timeline"],
    featured: false,
  },
  {
    tag: "Most popular",
    title: "Workflow Automation",
    price: "From $3,000",
    priceNote: "Per workflow, fixed price",
    text: "We connect the tools you already use so data flows automatically: lead routing, invoicing, onboarding, reporting and order processing.",
    points: ["CRM, email, sheets & ERP integrations", "n8n, Make, Zapier or custom code", "Error alerts and audit logs"],
    featured: true,
  },
  {
    tag: "AI-powered",
    title: "AI Agents & Assistants",
    price: "From $8,000",
    priceNote: "Scoped after the audit",
    text: "Custom AI agents that answer customers, qualify leads, process documents and search your company knowledge, with a human in the loop where it matters.",
    points: ["Website, WhatsApp & email support agents", "Sales & lead-qualification agents", "Document processing & knowledge assistants"],
    featured: false,
  },
  {
    tag: "Keep improving",
    title: "Automation Care Plan",
    price: "From $500/mo",
    priceNote: "Cancel anytime",
    text: "We monitor, maintain and improve your automations every month, and keep adding new ones as your business grows.",
    points: ["24/7 monitoring & fixes", "AI model and prompt updates", "Monthly improvements and reporting"],
    featured: false,
  },
];

export const steps = [
  { title: "Audit", time: "Week 1-2", text: "We interview your team, map your processes and rank every automation opportunity by effort and return." },
  { title: "Design & Build", time: "Week 3-6", text: "We design each workflow, build and integrate it with your tools, then test it against real-world scenarios." },
  { title: "Launch", time: "Week 6-8", text: "We roll out in stages, train your team and keep a human in the loop until the results are proven." },
  { title: "Optimize", time: "Ongoing", text: "We monitor performance, fix issues before you notice them and keep expanding what is automated." },
];

export const industries = [
  {
    key: "ecommerce",
    label: "E-commerce",
    intro: "Sell more with the same team by automating the work between a click and a delivered order.",
    useCases: [
      { title: "24/7 customer support agent", text: "Answers order-status, returns and product questions on your site and WhatsApp, and hands complex cases to your team." },
      { title: "Order & inventory sync", text: "Keeps stock, orders and fulfilment in sync across your store, marketplaces and warehouse." },
      { title: "AI product content", text: "Generates on-brand product descriptions, SEO metadata and translations at scale for review." },
      { title: "Abandoned-cart & review flows", text: "Personalised follow-ups that recover sales and collect reviews automatically." },
    ],
  },
  {
    key: "realestate",
    label: "Real Estate",
    intro: "Respond to every inquiry in minutes and let agents spend their time on viewings and closing.",
    useCases: [
      { title: "Lead qualification agent", text: "Replies instantly to portal and website inquiries, asks qualifying questions and scores each lead." },
      { title: "Viewing scheduler", text: "Books, confirms and reminds viewings automatically from agents' calendars." },
      { title: "Document processing", text: "Extracts data from IDs, contracts and applications into your CRM, ready for checking." },
      { title: "Listing syndication", text: "Publishes and updates listings across portals and social channels from one place." },
    ],
  },
  {
    key: "services",
    label: "Professional Services",
    intro: "Win back billable hours by taking admin off the plates of your accountants, lawyers and consultants.",
    useCases: [
      { title: "Client onboarding", text: "Collects documents, runs checks and sets up the client in every system without manual data entry." },
      { title: "Document & invoice extraction", text: "Reads invoices, receipts and contracts, and posts structured data to your accounting tools." },
      { title: "Knowledge assistant", text: "Answers your team's questions from internal policies, templates and past work, with sources." },
      { title: "Automated reporting", text: "Builds weekly client and management reports from your data, ready to review and send." },
    ],
  },
];

export const techStack = [
  "OpenAI", "Anthropic Claude", "Google Gemini", "n8n", "Make", "Zapier", "HubSpot", "Salesforce",
  "Shopify", "WhatsApp Business", "Slack", "Google Workspace", "Microsoft 365", "Python", "Node.js", "Supabase",
];

export const trustPoints = [
  { title: "Your data stays yours", text: "We follow data-minimisation principles, use secure, access-controlled environments and can sign a DPA." },
  { title: "Human in the loop", text: "AI drafts and suggests; people approve anything sensitive until you are confident in the results." },
  { title: "Tested before launch", text: "Every agent is tested on real scenarios, with guardrails to stop off-topic or inaccurate answers." },
  { title: "You own everything", text: "Workflows, prompts and code are documented and handed over: no lock-in, no black boxes." },
];

export const faqData = [
  {
    questionId: "01",
    question: "What business processes can be automated?",
    answer:
      "Most repetitive, rules-based work: data entry between systems, lead routing, invoicing, onboarding, reporting, appointment booking and first-line customer support. With AI we can also automate work that involves reading documents or writing replies.",
  },
  {
    questionId: "02",
    question: "How much does AI automation cost?",
    answer:
      "Audits start from $1,500 (credited against your build), single workflow automations from $3,000 and custom AI agents from $8,000. Ongoing care plans start from $500 per month. You get a fixed quote after the audit.",
  },
  {
    questionId: "03",
    question: "How long does it take to see results?",
    answer:
      "A first automation is usually live within 2 to 4 weeks of the audit. Larger AI agent projects typically take 6 to 8 weeks including testing and a staged rollout.",
  },
  {
    questionId: "04",
    question: "Will AI replace my team?",
    answer:
      "No. Automation removes the repetitive parts of the job so your people can focus on customers, sales and decisions. We design every workflow with a human in the loop for anything sensitive.",
  },
  {
    questionId: "05",
    question: "Is my data safe?",
    answer:
      "Yes. We only use the data a workflow needs, keep it in secure, access-controlled systems, and can sign a data processing agreement. We choose AI providers and settings that do not use your data to train their models.",
  },
  {
    questionId: "06",
    question: "Do I need to change the tools I already use?",
    answer:
      "Usually not. We integrate with the CRM, email, accounting and e-commerce tools you already have. If a tool is holding you back, the audit will tell you and show the alternatives.",
  },
];
