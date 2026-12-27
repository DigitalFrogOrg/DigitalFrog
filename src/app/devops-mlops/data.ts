import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/devops-mlops",
  schemaName: "DevOps & MLOps Services",
  shortName: "DevOps & MLOps",
  bannerHeading: "DevOps & MLOps Services",
  visualChips: ["AWS", "Kubernetes", "Terraform", "GitHub Actions", "MLflow", "Docker"],
  visualLabel: "CI/CD · Cloud · Kubernetes · ML pipelines",
  hero: {
    eyebrow: "DevOps & MLOps Services Company",
    title: "DevOps & MLOps Services <span>for Faster, Safer Releases</span>",
    text: "CI/CD automation, cloud infrastructure, Kubernetes and production ML pipelines that make releases routine, cut cloud waste and keep your AI models accurate after launch.",
  },
  intro: {
    heading: "DevOps & MLOps Services <span>That Your Team Can Own</span>",
    points: [
      "Automated pipelines with one-click rollbacks",
      "Every environment defined as code",
      "Monitoring that alerts before customers notice",
      "Models deployed, versioned and retrained on schedule",
      "Cloud spend reviewed and right-sized",
    ],
    text:
      "Digital Frog helps teams ship faster and sleep better. Our DevOps engineers automate builds, tests and deployments, move workloads to secure, cost-efficient cloud infrastructure and add the monitoring that catches problems before customers do. For AI teams, our MLOps services take models from notebooks to reliable production pipelines with versioning, automated retraining and drift monitoring, so your AI keeps delivering value after launch. We work across AWS, Google Cloud and Azure, start with an assessment of what slows you down today, and deliver quick wins first so your developers feel the difference within weeks.",
    more:
      "Everything we build is documented and handed over: Terraform modules, pipeline definitions, dashboards and runbooks. Your team can run it on their own from day one, or we can stay on as a managed DevOps and MLOps partner that handles upgrades and incidents.",
  },
  services: {
    heading: 'Our DevOps & MLOps <span style="color:#2b90c3">Services</span>',
    text: "Engineering practices and platforms that make releases routine and AI dependable.",
    items: [
      {
        heading: "CI/CD Pipeline Automation",
        icon: "FiGitBranch",
        description:
          "Automated build, test and deployment pipelines with GitHub Actions, GitLab CI or Jenkins, including preview environments and mobile app builds, so every change ships safely in minutes instead of days, with easy rollbacks.",
      },
      {
        heading: "Cloud Infrastructure & Migration",
        icon: "FiCloud",
        description:
          "Secure, scalable architecture on AWS, Google Cloud or Azure, and low-risk migration from on-premise or legacy hosting with minimal downtime, planned service by service with tested rollback steps at every stage.",
      },
      {
        heading: "Kubernetes & Containerization",
        icon: "FiBox",
        description:
          "Docker and Kubernetes setups (EKS, GKE, AKS) with autoscaling, zero-downtime deployments and Helm or GitOps workflows with Argo CD, sized to your workload so your team can run them confidently without a dedicated platform team.",
      },
      {
        heading: "Infrastructure as Code",
        icon: "FiTerminal",
        description:
          "Reproducible environments with Terraform and Ansible: every server, network and permission versioned, peer reviewed and recreated in minutes, so staging truly matches production and disaster recovery is a tested script, not a hope.",
      },
      {
        heading: "MLOps & Model Deployment",
        icon: "FiCpu",
        description:
          "Production ML pipelines with experiment tracking, model registry, automated training and scalable model serving for classic ML and LLM applications, plus GPU scheduling and inference cost controls for AI workloads.",
      },
      {
        heading: "Monitoring, Security & Cost Optimization",
        icon: "FiActivity",
        description:
          "Observability with Prometheus, Grafana and alerting, DevSecOps checks such as dependency and container scanning in every pipeline, and regular cloud cost reviews that cut waste without hurting performance or reliability for your users.",
      },
    ],
  },
  industries: {
    heading: "Problems <span>We Solve</span>",
    text: "The common pain points that bring teams to us.",
    items: [
      {
        heading: "Slow, Risky Releases",
        icon: "FiClock",
        description: "Manual deployments that break things and need a weekend. We automate them so you can release daily with confidence.",
      },
      {
        heading: "Rising Cloud Bills",
        icon: "FiTrendingUp",
        description: "Over-provisioned servers and idle resources. We right-size, add autoscaling and tag spend so every team sees what it costs.",
      },
      {
        heading: "Downtime & Firefighting",
        icon: "FiAlertTriangle",
        description: "Outages found by customers first. We add monitoring, alerting, health checks and self-healing infrastructure that recovers on its own.",
      },
      {
        heading: "Models Stuck in Notebooks",
        icon: "FiPackage",
        description: "AI prototypes that never reach users. We build the pipeline to package, deploy and serve them reliably behind a versioned API.",
      },
      {
        heading: "Model Drift",
        icon: "FiBarChart2",
        description: "Accuracy that quietly drops as real-world data changes. We monitor data and predictions and retrain automatically when it slips.",
      },
      {
        heading: "Security & Compliance Gaps",
        icon: "FiLock",
        description: "Secrets in code and open ports. We bake scanning, least-privilege access and audit logs into every step for SOC 2 or GDPR readiness.",
      },
    ],
  },
  process: {
    text: "A practical roadmap from assessment to a platform your team owns.",
    items: [
      {
        heading: "Assessment",
        description: "We review your code, infrastructure, pipelines, costs and ML workflows to find the biggest wins and the riskiest gaps.",
      },
      {
        heading: "Roadmap",
        description: "A prioritized plan with quick wins first, target architecture and clear success metrics such as deployment frequency and recovery time.",
      },
      {
        heading: "Foundation",
        description: "Infrastructure as code, containerization, separate environments, secrets management and secure access set up properly from the start.",
      },
      {
        heading: "Automation",
        description: "CI/CD and ML pipelines that build, test, scan, deploy and retrain automatically, with approvals where your process requires them.",
      },
      {
        heading: "Observability",
        description: "Logging, metrics, tracing, alerts and model monitoring, with dashboards and on-call routing your team actually understands.",
      },
      {
        heading: "Handover & Support",
        description: "Documentation, runbooks, team training and optional managed support to keep everything patched, monitored and running.",
      },
    ],
  },
  stack: {
    text: "Cloud-native tools we use to build reliable delivery and ML platforms.",
    groups: [
      { name: "Cloud", items: ["AWS", "Google Cloud", "Azure", "Cloudflare"] },
      { name: "Containers & IaC", items: ["Docker", "Kubernetes", "Helm", "Terraform", "Ansible", "Argo CD"] },
      { name: "CI/CD", items: ["GitHub Actions", "GitLab CI", "Jenkins", "Fastlane"] },
      { name: "Observability & security", items: ["Prometheus", "Grafana", "OpenTelemetry", "Sentry", "Trivy", "Vault"] },
      { name: "MLOps", items: ["MLflow", "Kubeflow", "SageMaker", "Vertex AI", "Airflow", "BentoML"] },
    ],
  },
  why: {
    text: "Engineers who build products, so we know what reliable delivery really needs.",
    items: [
      {
        heading: "Product Engineers, Not Just Ops",
        icon: "FiCode",
        description: "We build apps and AI ourselves, so our pipelines fit how your developers actually write, test and release code.",
      },
      {
        heading: "Measurable Outcomes",
        icon: "FiBarChart2",
        description: "We track deployment frequency, lead time, change failure rate, recovery time and cloud spend before and after our work.",
      },
      {
        heading: "Cloud-Agnostic",
        icon: "FiCloud",
        description: "AWS, Google Cloud or Azure, chosen for your workload, team skills and budget, with portable tooling and no vendor lock-in.",
      },
      {
        heading: "Security Built In",
        icon: "FiShield",
        description: "Least-privilege access, secrets management and automated scanning from day one, not bolted on before an audit.",
      },
      {
        heading: "AI-Ready Platforms",
        icon: "FiCpu",
        description: "Infrastructure designed to serve ML models and LLM workloads alongside your apps, with GPU capacity and inference costs under control.",
      },
      {
        heading: "Flexible Engagement",
        icon: "FiSettings",
        description: "One-off setup projects, team augmentation or ongoing managed DevOps support, adjusted as your product and team grow.",
      },
    ],
  },
  work: ["orderpay", "ontapp", "pauseitive"],
  related: [
    { href: "/project-rescue", text: "Project Rescue" },
    { href: "/ai-ml-development", text: "AI & ML Development" },
    { href: "/ai-automation", text: "AI & Automation" },
    { href: "/web-app-development", text: "Web App Development" },
    { href: "/custom-software-development", text: "Custom Software Development" },
  ],
  faqs: [
    {
      question: "What is the difference between DevOps and MLOps?",
      answer:
        "DevOps automates how software is built, tested, deployed and run. MLOps applies the same principles to machine learning, adding data and model versioning, automated training, model serving and monitoring for drift, so AI models stay accurate in production. Most AI products need both, and we set them up as one connected platform.",
    },
    {
      question: "How much do DevOps and MLOps services cost?",
      answer:
        "It depends on the size of your infrastructure, the number of services and environments, compliance needs and what you want: a one-off CI/CD and cloud setup, a migration, an ML platform or ongoing managed support. We start with a free consultation and assessment, then give you a fixed, milestone-based proposal or a monthly support plan.",
    },
    {
      question: "How long does a DevOps transformation take?",
      answer:
        "Quick wins such as automated pipelines often land within 2 to 4 weeks. A full cloud migration or Kubernetes platform typically takes 2 to 4 months, depending on the number of services and environments. MLOps pipelines for an existing model usually take 4 to 8 weeks.",
    },
    {
      question: "Can you reduce our cloud costs?",
      answer:
        "In most cases, yes. We review usage, right-size resources, add autoscaling, use reserved or spot capacity where it makes sense, schedule non-production environments to shut down out of hours and remove idle resources and unused storage, while keeping performance and reliability intact.",
    },
    {
      question: "Which cloud providers do you work with?",
      answer:
        "We work with AWS, Google Cloud and Microsoft Azure, as well as hybrid and on-premise environments. We recommend the provider that best fits your workload, team and budget, and use portable tools like Terraform and Kubernetes so you are not locked in.",
    },
    {
      question: "Do we need Kubernetes?",
      answer:
        "Not always. Kubernetes pays off when you run many services, need fine-grained autoscaling or want one platform across clouds. For a single app or small team, managed services such as AWS ECS, Cloud Run or a platform-as-a-service are often simpler and cheaper. We recommend what fits your scale today with a clear path to grow.",
    },
    {
      question: "Do you offer ongoing DevOps support?",
      answer:
        "Yes. After setup we can provide managed DevOps and MLOps support, including monitoring, incident response, upgrades, security patching, model retraining and cost reviews, or train your team to run it all themselves with the runbooks and documentation we hand over.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
