const q = (i) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/devops-mlops",
  schemaName: "DevOps & MLOps Services",
  shortName: "DevOps & MLOps",
  bannerHeading: "DevOps & MLOps Services",
  visualChips: ["AWS", "Kubernetes", "Terraform", "GitHub Actions", "MLflow", "Docker"],
  visualLabel: "CI/CD · Cloud · Kubernetes · ML pipelines",
  intro: {
    heading: "DevOps & MLOps<br /> Services Company",
    text:
      "Digital Frog helps teams ship faster and sleep better. Our DevOps engineers automate builds, tests and deployments, move workloads to secure, cost-efficient cloud infrastructure and add the monitoring that catches problems before customers do. For AI teams, our MLOps services take models from notebooks to reliable production pipelines with versioning, automated retraining and drift monitoring, so your AI keeps delivering value after launch.",
  },
  services: {
    heading: 'Our DevOps & MLOps <span style="color:#2b90c3">Services</span>',
    text: "Engineering practices and platforms that make releases routine and AI dependable.",
    items: [
      {
        heading: "CI/CD Pipeline Automation",
        description:
          "Automated build, test and deployment pipelines with GitHub Actions, GitLab CI or Jenkins, so every change ships safely in minutes instead of days, with easy rollbacks.",
      },
      {
        heading: "Cloud Infrastructure & Migration",
        description:
          "Secure, scalable architecture on AWS, Google Cloud or Azure, and low-risk migration from on-premise or legacy hosting with minimal downtime.",
      },
      {
        heading: "Kubernetes & Containerisation",
        description:
          "Docker and Kubernetes setups (EKS, GKE, AKS) with autoscaling, zero-downtime deployments and Helm or GitOps workflows your team can run confidently.",
      },
      {
        heading: "Infrastructure as Code",
        description:
          "Reproducible environments with Terraform and Ansible: every server, network and permission versioned, reviewed and recreated in minutes.",
      },
      {
        heading: "MLOps & Model Deployment",
        description:
          "Production ML pipelines with experiment tracking, model registry, automated training and scalable model serving for classic ML and LLM applications.",
      },
      {
        heading: "Monitoring, Security & Cost Optimisation",
        description:
          "Observability with Prometheus, Grafana and alerting, DevSecOps checks in every pipeline, and cloud cost reviews that cut waste without hurting performance.",
      },
    ],
  },
  industries: {
    heading: "Problems We Solve",
    text: "The common pain points that bring teams to us.",
    items: [
      {
        heading: "Slow, Risky Releases",
        description: "Manual deployments that break things. We automate them so you can release daily with confidence.",
      },
      {
        heading: "Rising Cloud Bills",
        description: "Over-provisioned servers and idle resources. We right-size and automate scaling to reduce spend.",
      },
      {
        heading: "Downtime & Firefighting",
        description: "Outages found by customers first. We add monitoring, alerting and self-healing infrastructure.",
      },
      {
        heading: "Models Stuck in Notebooks",
        description: "AI prototypes that never reach users. We build the pipeline to deploy and serve them reliably.",
      },
      {
        heading: "Model Drift",
        description: "Accuracy that quietly drops over time. We monitor data and predictions and retrain automatically.",
      },
      {
        heading: "Security & Compliance Gaps",
        description: "Secrets in code and open ports. We bake security scanning and access control into every step.",
      },
    ],
  },
  process: {
    text: "A practical roadmap from assessment to a platform your team owns.",
    items: [
      {
        heading: "Assessment",
        description: "We review your code, infrastructure, pipelines, costs and ML workflows to find the biggest wins.",
      },
      {
        heading: "Roadmap",
        description: "A prioritised plan with quick wins first, target architecture and clear success metrics.",
      },
      {
        heading: "Foundation",
        description: "Infrastructure as code, containerisation, environments and secure access set up properly.",
      },
      {
        heading: "Automation",
        description: "CI/CD and ML pipelines that build, test, deploy and retrain automatically.",
      },
      {
        heading: "Observability",
        description: "Logging, metrics, tracing, alerts and model monitoring with dashboards your team understands.",
      },
      {
        heading: "Handover & Support",
        description: "Documentation, team training and optional managed support to keep everything running.",
      },
    ],
  },
  stack: {
    text: "Cloud-native tools we use to build reliable delivery and ML platforms.",
    items: [
      "AWS",
      "Google Cloud",
      "Azure",
      "Docker",
      "Kubernetes",
      "Terraform",
      "Ansible",
      "Helm",
      "Argo CD",
      "GitHub Actions",
      "GitLab CI",
      "Jenkins",
      "Prometheus",
      "Grafana",
      "MLflow",
      "Kubeflow",
      "SageMaker",
      "Vertex AI",
    ],
  },
  why: {
    text: "Engineers who build products, so we know what reliable delivery really needs.",
    items: [
      {
        heading: "Product Engineers, Not Just Ops",
        description: "We build apps and AI ourselves, so our pipelines fit how your developers actually work.",
      },
      {
        heading: "Measurable Outcomes",
        description: "We track deployment frequency, lead time, failure rate and cloud spend before and after.",
      },
      {
        heading: "Cloud-Agnostic",
        description: "AWS, Google Cloud or Azure, chosen for your needs with no vendor lock-in.",
      },
      {
        heading: "Security Built In",
        description: "Least-privilege access, secrets management and automated scanning from day one.",
      },
      {
        heading: "AI-Ready Platforms",
        description: "Infrastructure designed to serve ML models and LLM workloads alongside your apps.",
      },
      {
        heading: "Flexible Engagement",
        description: "One-off setup projects, team augmentation or ongoing managed DevOps support.",
      },
    ],
  },
  related: [
    { href: "/ai-ml-development", text: "AI & ML Development" },
    { href: "/ai-automation", text: "AI & Automation" },
    { href: "/web-app-development", text: "Web App Development" },
  ],
  faqs: [
    {
      question: "What is the difference between DevOps and MLOps?",
      answer:
        "DevOps automates how software is built, tested, deployed and run. MLOps applies the same principles to machine learning, adding data and model versioning, automated training, model serving and monitoring for drift, so AI models stay accurate in production.",
    },
    {
      question: "How much do DevOps services cost?",
      answer:
        "It depends on the size of your infrastructure and what you need: a one-off CI/CD and cloud setup, a migration, or ongoing managed support. We start with an assessment and then give you a fixed-scope proposal or a monthly support plan.",
    },
    {
      question: "How long does a DevOps transformation take?",
      answer:
        "Quick wins such as automated pipelines often land within 2 to 4 weeks. A full cloud migration or Kubernetes platform typically takes 2 to 4 months, depending on the number of services and environments.",
    },
    {
      question: "Can you reduce our cloud costs?",
      answer:
        "In most cases, yes. We review usage, right-size resources, add autoscaling, use reserved or spot capacity where it makes sense and remove idle resources, while keeping performance and reliability intact.",
    },
    {
      question: "Which cloud providers do you work with?",
      answer:
        "We work with AWS, Google Cloud and Microsoft Azure, as well as hybrid and on-premise environments. We recommend the provider that best fits your workload, team and budget.",
    },
    {
      question: "Do you offer ongoing DevOps support?",
      answer:
        "Yes. After setup we can provide managed DevOps and MLOps support, including monitoring, incident response, upgrades, security patching and cost reviews, or train your team to run it themselves.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
};
