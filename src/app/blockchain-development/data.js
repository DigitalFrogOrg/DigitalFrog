const q = (i) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/blockchain-development",
  schemaName: "Blockchain Development",
  shortName: "Blockchain",
  bannerHeading: "Blockchain Development",
  visualChips: ["Ethereum", "Solidity", "Polygon", "Solana", "Hyperledger", "Web3.js"],
  visualLabel: "Smart contracts · dApps · Tokenization · Enterprise",
  intro: {
    heading: "Blockchain Development<br /> Company",
    text:
      "Digital Frog builds secure, practical blockchain solutions for startups and enterprises: smart contracts, decentralized apps, tokenization platforms, crypto payments and private ledgers that bring transparency and automation to real business processes. We start with the business case, not the hype, and choose the right chain, architecture and security practices so your product is safe, scalable and ready for real users.",
  },
  services: {
    heading: 'Our Blockchain <span style="color:#2b90c3">Development Services</span>',
    text: "End-to-end Web3 and enterprise blockchain engineering, from architecture to audit-ready code.",
    items: [
      {
        heading: "Smart Contract Development",
        description:
          "Secure, gas-efficient smart contracts in Solidity and Rust, with thorough automated testing and preparation for independent third-party audits before anything touches mainnet.",
      },
      {
        heading: "dApp Development",
        description:
          "Decentralized web and mobile apps with polished front ends, wallet connection, on-chain and off-chain data, and a user experience that feels as smooth as any modern app.",
      },
      {
        heading: "Tokenization & Digital Assets",
        description:
          "Fungible tokens, NFTs and real-world asset tokenization for loyalty programs, memberships, ticketing, ownership records and fractional investment platforms.",
      },
      {
        heading: "Crypto Payments & Wallets",
        description:
          "Crypto payment gateways, stablecoin payouts and custodial or non-custodial wallets with secure key management, integrated into your existing checkout or platform.",
      },
      {
        heading: "Enterprise & Private Blockchains",
        description:
          "Permissioned ledgers on Hyperledger Fabric and other enterprise frameworks for supply-chain traceability, audit trails, document verification and secure data sharing between partners.",
      },
      {
        heading: "Blockchain Consulting",
        description:
          "Feasibility studies, chain selection, tokenomics review and architecture design that tell you honestly whether blockchain is the right fit, and how to get there with the least risk.",
      },
    ],
  },
  industries: {
    heading: "Blockchain Use Cases We Deliver",
    text: "Where a shared, tamper-proof ledger creates real business value.",
    items: [
      {
        heading: "Fintech & Payments",
        description: "Cross-border payments, stablecoin rails, DeFi integrations and transparent settlement.",
      },
      {
        heading: "Supply Chain & Logistics",
        description: "End-to-end traceability, provenance records and automated partner settlement.",
      },
      {
        heading: "Real Estate",
        description: "Tokenized property, fractional ownership and transparent transaction records.",
      },
      {
        heading: "Healthcare",
        description: "Consent management and secure, auditable sharing of records between providers.",
      },
      {
        heading: "Gaming & Entertainment",
        description: "In-game assets, digital collectibles and fan rewards that players truly own.",
      },
      {
        heading: "Loyalty & Retail",
        description: "Token-based rewards that customers can trade, combine or redeem across partner brands.",
      },
    ],
  },
  process: {
    text: "Security and clarity at every step, from idea to mainnet.",
    items: [
      {
        heading: "Discovery & Feasibility",
        description: "We validate the business case and decide if blockchain is the right fit before writing code.",
      },
      {
        heading: "Architecture & Tokenomics",
        description: "Chain selection, on-chain vs off-chain design, token model and security requirements.",
      },
      {
        heading: "UX & Product Design",
        description: "Wallet flows and interfaces that hide complexity and make Web3 feel familiar.",
      },
      {
        heading: "Smart Contract & dApp Build",
        description: "Agile sprints with test-driven contracts, front end and backend integrations.",
      },
      {
        heading: "Testing & Audit Readiness",
        description: "Unit, integration and testnet testing, static analysis and support for external audits.",
      },
      {
        heading: "Deployment & Monitoring",
        description: "Mainnet launch, contract verification, monitoring and ongoing upgrades and support.",
      },
    ],
  },
  stack: {
    text: "Leading chains, languages and tooling for public and private networks.",
    items: [
      "Ethereum",
      "Polygon",
      "Solana",
      "BNB Chain",
      "Arbitrum",
      "Base",
      "Hyperledger Fabric",
      "Solidity",
      "Rust",
      "Hardhat",
      "Foundry",
      "OpenZeppelin",
      "ethers.js",
      "IPFS",
      "The Graph",
      "Chainlink",
    ],
  },
  why: {
    text: "A blockchain partner that puts security and business value first.",
    items: [
      {
        heading: "Security-First Engineering",
        description: "Battle-tested libraries, strict testing and audit-ready code to protect your users and assets.",
      },
      {
        heading: "Honest Advice",
        description: "If a regular database is a better fit, we will tell you. We only recommend blockchain where it adds value.",
      },
      {
        heading: "Full Product Team",
        description: "Smart contracts, web, mobile, backend and design together, so you get a complete product.",
      },
      {
        heading: "Multi-Chain Expertise",
        description: "EVM chains, Solana and enterprise frameworks, chosen for cost, speed and ecosystem fit.",
      },
      {
        heading: "Web2-Grade UX",
        description: "Simple onboarding, gas abstraction and familiar flows that mainstream users understand.",
      },
      {
        heading: "Ongoing Support",
        description: "Monitoring, upgrades and new features after launch as your platform grows.",
      },
    ],
  },
  related: [
    { href: "/web-app-development", text: "Web App Development" },
    { href: "/devops-mlops", text: "DevOps & MLOps" },
    { href: "/ai-ml-development", text: "AI & ML Development" },
  ],
  faqs: [
    {
      question: "How much does blockchain development cost?",
      answer:
        "Cost depends on the type of solution, the number of smart contracts, integrations and security requirements. A token or simple smart contract project is much smaller than a full dApp or enterprise platform. After a short discovery we give you a fixed, milestone-based estimate.",
    },
    {
      question: "How long does it take to build a blockchain application?",
      answer:
        "A proof of concept usually takes 4 to 8 weeks. A production-ready dApp or enterprise blockchain solution typically takes 3 to 6 months, including testing and audit preparation.",
    },
    {
      question: "Which blockchain platform should I choose?",
      answer:
        "It depends on your users, transaction volume, cost and ecosystem needs. Ethereum and its layer-2 networks suit most public apps, Solana suits high-throughput use cases, and Hyperledger Fabric suits private enterprise networks. We recommend the best fit during discovery.",
    },
    {
      question: "How do you keep smart contracts secure?",
      answer:
        "We use audited open-source libraries such as OpenZeppelin, follow established security patterns, write extensive automated tests, run static analysis tools and prepare the code for independent third-party audits before mainnet deployment.",
    },
    {
      question: "Do we really need blockchain for our product?",
      answer:
        "Not always. Blockchain makes sense when several parties need a shared, tamper-proof record, or when digital ownership and transparency matter. If a traditional database solves the problem better, we will tell you during consulting.",
    },
    {
      question: "Can you integrate blockchain into our existing system?",
      answer:
        "Yes. We can connect smart contracts, wallets and crypto payments to your existing web or mobile app, ERP or backend through secure APIs, without rebuilding your platform.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
};
