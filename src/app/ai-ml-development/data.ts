import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/ai-ml-development",
  schemaName: "AI & Machine Learning Development",
  shortName: "AI & ML",
  bannerHeading: "AI & Machine Learning Development",
  visualChips: ["PyTorch", "TensorFlow", "scikit-learn", "Hugging Face", "OpenAI API", "MLflow"],
  visualLabel: "Custom models · Predictive analytics · LLMs",
  hero: {
    eyebrow: "AI & Machine Learning Development Company",
    title: "Machine Learning Development <span>That Turns Data Into Decisions</span>",
    text: "We build custom ML models, predictive analytics, computer vision, NLP and LLM systems on your data, then ship them to production with the pipelines to keep them accurate.",
  },
  intro: {
    heading: "AI & Machine Learning Development, <span>From Data to Production</span>",
    image: {
      src: "/images/Group1648546.webp",
      alt: "Illustration of a machine learning workflow turning business data into model predictions and dashboards",
    },
    points: [
      "Feasibility checked on your data before a full build",
      "Models measured against a clear business metric",
      "LLM fine-tuning and RAG on your private data",
      "Production APIs, not notebooks left on a laptop",
      "Full ownership of models, code and pipelines",
    ],
    text:
      "Digital Frog is an AI and machine learning development company that builds models around a decision your business needs to make better: which customers will churn, how much stock to order, which transactions look fraudulent, what a document says or what a camera sees. Our machine learning development services cover the whole path, from data audit and feature engineering to model training, evaluation and deployment behind a secure API. We work with classic ML, deep learning and large language models, and we pick the simplest approach that hits the target accuracy, because simpler models are cheaper to run and easier to trust.",
    more:
      "Every project ends with a model in production, monitoring in place and documentation your team can follow, so nothing depends on a single data scientist. When you are ready to scale, our MLOps practice keeps retraining, versioning and drift detection running without manual effort.",
  },
  services: {
    heading: 'Our Machine Learning <span style="color:#2b90c3">Development Services</span>',
    text: "Custom AI and ML systems trained on your data and judged by the business result they move.",
    items: [
      {
        heading: "Custom Machine Learning Models",
        icon: "FiCpu",
        description:
          "Classification, regression, clustering and ranking models built on your own data with scikit-learn, XGBoost or PyTorch, tuned against a metric agreed up front and explained so stakeholders understand why the model decides what it does.",
      },
      {
        heading: "Predictive Analytics & Forecasting",
        icon: "FiTrendingUp",
        description:
          "Demand forecasting, churn and lifetime-value prediction, lead scoring and risk models that feed straight into your CRM, ERP or BI dashboards, so teams act on a forecast instead of reading a report about it.",
      },
      {
        heading: "Computer Vision Solutions",
        icon: "FiCamera",
        description:
          "Object detection, image classification, OCR, defect inspection and video analytics using modern vision architectures, trained on labeled examples from your environment and optimized to run in the cloud, on edge devices or inside a mobile app.",
      },
      {
        heading: "Natural Language Processing",
        icon: "FiFileText",
        description:
          "Text classification, entity extraction, sentiment analysis, summarization and document understanding for contracts, tickets, reviews and forms, turning unstructured text into structured data your systems and teams can search, route and report on.",
      },
      {
        heading: "LLM Fine-Tuning & RAG Systems",
        icon: "FiDatabase",
        description:
          "Retrieval-augmented generation over your knowledge base, fine-tuned open models such as Llama or Mistral, and evaluation suites that measure accuracy and hallucination rates, deployed in your cloud when data must stay private.",
      },
      {
        heading: "MLOps & Model Deployment",
        icon: "FiRefreshCw",
        description:
          "Models packaged as versioned, monitored services with automated retraining, experiment tracking and drift alerts, then handed over with runbooks so your engineers can operate them, or supported by our team after launch.",
      },
    ],
  },
  industries: {
    heading: "Where Machine Learning <span>Pays Off</span>",
    text: "Use cases where a well-trained model changes outcomes, not just dashboards.",
    items: [
      {
        heading: "Fintech & Insurance",
        icon: "FiDollarSign",
        description: "Fraud detection, credit and underwriting risk models, and document extraction for claims and KYC, built with explainability for regulators.",
      },
      {
        heading: "Retail & E-commerce",
        icon: "FiShoppingCart",
        description: "Demand forecasting, dynamic pricing, product recommendations and customer segmentation that improve margins and reduce overstock.",
      },
      {
        heading: "Healthcare & Life Sciences",
        icon: "FiHeart",
        description: "Medical image analysis, clinical text processing and patient risk scoring, designed for HIPAA and GDPR from the first data pipeline.",
      },
      {
        heading: "Manufacturing & Logistics",
        icon: "FiTruck",
        description: "Visual quality inspection, predictive maintenance on sensor data and route or inventory optimization that cut waste and downtime.",
      },
      {
        heading: "Education & EdTech",
        icon: "FiBookOpen",
        description: "Adaptive learning paths, automated assessment and early alerts for students at risk, built with privacy and fairness checks.",
      },
      {
        heading: "SaaS & Marketing",
        icon: "FiBarChart2",
        description: "Churn prediction, lead scoring, attribution modeling and content classification that turn product and campaign data into growth.",
      },
    ],
  },
  process: {
    heading: "Our Machine Learning <span>Delivery Process</span>",
    text: "A milestone-based path that proves value on your data before you commit to the full build.",
    items: [
      {
        heading: "Problem & Data Audit",
        description: "We define the decision to improve, the success metric and the baseline, then audit data quality, volume and access.",
      },
      {
        heading: "Proof of Concept",
        description: "A focused experiment on a sample of your data shows achievable accuracy and expected value before any production spend.",
      },
      {
        heading: "Data Pipeline & Features",
        description: "We build repeatable pipelines for cleaning, labeling and feature engineering so training runs are reproducible and auditable.",
      },
      {
        heading: "Model Training & Evaluation",
        description: "We compare candidate models, tune them and test for bias, edge cases and robustness against held-out data.",
      },
      {
        heading: "Deployment & Integration",
        description: "The model ships as a secure API or batch job and plugs into your apps, CRM, ERP or data warehouse.",
      },
      {
        heading: "Monitoring & Handoff",
        description: "Drift alerts, retraining schedules and documentation go live, and your team gets a walkthrough of every component.",
      },
    ],
  },
  stack: {
    text: "Proven frameworks and platforms, chosen for accuracy, cost and how easily your team can maintain them.",
    groups: [
      { name: "ML & deep learning", items: ["Python", "scikit-learn", "XGBoost", "PyTorch", "TensorFlow", "Keras"] },
      { name: "LLMs & NLP", items: ["Hugging Face", "OpenAI API", "Claude API", "LangChain", "LlamaIndex", "spaCy"] },
      { name: "Computer vision", items: ["OpenCV", "YOLO", "Detectron2", "ONNX Runtime"] },
      { name: "Data & vector stores", items: ["PostgreSQL", "pgvector", "Pinecone", "BigQuery", "Snowflake", "Apache Spark"] },
      { name: "MLOps & cloud", items: ["MLflow", "SageMaker", "Vertex AI", "Azure ML", "Docker", "Kubernetes"] },
    ],
  },
  why: {
    heading: "Why Teams Choose Us <span>for Machine Learning</span>",
    text: "Engineers who ship ML into real products, not research decks.",
    items: [
      {
        heading: "Business Metric First",
        icon: "FiTarget",
        description: "Each model is scoped against a measurable outcome such as fraud caught, forecast error or hours saved, not accuracy alone.",
      },
      {
        heading: "Honest Feasibility",
        icon: "FiSearch",
        description: "If your data cannot support the model you want, we say so early and suggest what to collect or a simpler route.",
      },
      {
        heading: "Simplest Model That Works",
        icon: "FiSliders",
        description: "We benchmark classic ML before deep learning or LLMs, which keeps inference costs, latency and maintenance low.",
      },
      {
        heading: "Production, Not Prototypes",
        icon: "FiServer",
        description: "Our engineers also build web and mobile apps, so models arrive as tested APIs wired into the products people use.",
      },
      {
        heading: "Privacy & Responsible AI",
        icon: "FiShield",
        description: "Private deployments, data minimization, bias testing and explainability reports for teams working under GDPR, HIPAA or internal review.",
      },
      {
        heading: "You Own Everything",
        icon: "FiAward",
        description: "Trained weights, training code, pipelines and documentation are yours, with no proprietary platform lock-in after handoff.",
      },
    ],
  },
  work: ["classcalc", "orderpay", "pauseitive"],
  related: [
    { href: "/ai-app-development", text: "AI App Development" },
    { href: "/ai-automation", text: "AI Automation & Agents" },
    { href: "/devops-mlops", text: "DevOps & MLOps" },
    { href: "/custom-software-development", text: "Custom Software Development" },
  ],
  cta: {
    heading: "Have data and a decision you want to improve?",
    text: "Tell us the problem. We will review your data in a free consultation and tell you honestly what a model can achieve and what it will take.",
  },
  faqs: [
    {
      question: "How much does machine learning development cost?",
      answer:
        "Cost depends on the state of your data, how much labeling is needed, model complexity, accuracy targets and where the model runs. A proof of concept on clean data is far smaller than a production computer vision system with edge deployment. After a free consultation and a short data review, we give you a fixed, milestone-based estimate, usually starting with a proof of concept so you see results before committing to the full build.",
    },
    {
      question: "How long does it take to build a machine learning model?",
      answer:
        "A proof of concept typically takes 3 to 6 weeks. Taking a model to production, with data pipelines, integration, monitoring and retraining, usually takes 2 to 5 months. Data access and labeling are the most common causes of delay, so we check both in the first week.",
    },
    {
      question: "How much data do we need for a machine learning project?",
      answer:
        "It depends on the problem. Forecasting and classification on tabular data can work with a few thousand good records, while computer vision often needs labeled images of each case you want detected. Pretrained and foundation models reduce data needs a lot. Our data audit tells you whether you have enough, and if not, how to collect or label more.",
    },
    {
      question: "Should we fine-tune an LLM or use retrieval-augmented generation (RAG)?",
      answer:
        "For most business use cases, RAG comes first: it grounds an existing model in your documents, stays current as content changes and is cheaper to maintain. Fine-tuning makes sense when you need a specific style, format or domain behavior that prompting and retrieval cannot deliver, or when a smaller model must run privately and cheaply. We often combine both and measure the results with an evaluation set built from your real questions.",
    },
    {
      question: "What is the difference between AI and machine learning development?",
      answer:
        "Machine learning is the part of AI where systems learn patterns from data instead of following hand-written rules. AI and machine learning development covers building those models, plus related work such as LLM applications, computer vision and NLP. If you want AI features inside an app, see our AI app development service; if you want to automate workflows with agents, see AI automation.",
    },
    {
      question: "Who owns the trained models and the data?",
      answer:
        "You do. Your data stays yours, and on completion you receive the trained model weights, training and inference code, pipeline definitions and documentation. We can deploy everything inside your own cloud account and sign an NDA before we see any data.",
    },
    {
      question: "How do you keep models accurate after launch?",
      answer:
        "Data changes over time, so models drift. We set up monitoring for input data, prediction quality and business metrics, with alerts when performance drops and automated or scheduled retraining. After handoff, your team can run it with our runbooks, or we can provide ongoing MLOps support.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
