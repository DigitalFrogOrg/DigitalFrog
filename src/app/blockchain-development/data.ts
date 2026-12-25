import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/blockchain-development",
  schemaName: "Blockchain Development",
  shortName: "Blockchain",
  bannerHeading: "Blockchain Development",
  visualChips: ["Ethereum", "Solidity", "Polygon", "Solana", "Hyperledger", "Web3.js"],
  visualLabel: "Smart contracts · dApps · Tokenization · Enterprise",
  hero: {
    eyebrow: "Blockchain Development Company",
    title: "Secure Blockchain Development <span>Built for Real Users</span>",
    text: "Smart contracts, dApps, tokenization, crypto payments and private ledgers, engineered security-first and designed so mainstream users never have to think about the chain.",
  },
  intro: {
    heading: "Blockchain Development Company, <span>Business Case First</span>",
    points: [
      "Honest advice on whether blockchain fits",
      "Audit-ready smart contracts with full test coverage",
      "Wallet and gas flows that feel like Web2",
      "Public chains, layer 2s and private ledgers",
      "Contracts, front end and backend from one team",
    ],
    text:
      "Digital Frog builds secure, practical blockchain solutions for startups and enterprises: smart contracts, decentralized apps, tokenization platforms, crypto payments and private ledgers that bring transparency and automation to real business processes. We start with the business case, not the hype, and choose the right chain, architecture and security practices so your product is safe, scalable and ready for real users. Our blockchain development team covers the full stack, from Solidity and Rust contracts to indexers, APIs and the web or mobile app people actually touch, so ownership never gets lost between a contract vendor and a front-end agency.",
    more:
      "Security is designed in rather than checked at the end. We build on audited libraries, test every contract path, run static analysis and prepare a clean, well-documented handover package for independent auditors before anything is deployed to mainnet or real funds are at stake.",
  },
  services: {
    heading: 'Our Blockchain <span style="color:#2b90c3">Development Services</span>',
    text: "End-to-end Web3 and enterprise blockchain engineering, from architecture to audit-ready code.",
    items: [
      {
        heading: "Smart Contract Development",
        icon: "FiFileText",
        description:
          "Secure, gas-efficient smart contracts in Solidity and Rust, with thorough automated testing, upgrade and access-control patterns chosen deliberately, and documented preparation for independent third-party audits before anything touches mainnet or holds user funds.",
      },
      {
        heading: "dApp Development",
        icon: "FiLayout",
        description:
          "Decentralized web and mobile apps with polished front ends, wallet connection, on-chain and off-chain data, and indexed queries through The Graph, delivering a user experience that feels as smooth as any modern app.",
      },
      {
        heading: "Tokenization & Digital Assets",
        icon: "FiBox",
        description:
          "Fungible tokens, NFTs and real-world asset tokenization for loyalty programs, memberships, ticketing, ownership records and fractional investment platforms, with token standards, vesting and transfer rules modeled before a single contract is written.",
      },
      {
        heading: "Crypto Payments & Wallets",
        icon: "FiCreditCard",
        description:
          "Crypto payment gateways, stablecoin payouts and custodial or non-custodial wallets with secure key management, embedded wallets and account abstraction, integrated into your existing checkout, marketplace or platform without disrupting card payments.",
      },
      {
        heading: "Enterprise & Private Blockchains",
        icon: "FiServer",
        description:
          "Permissioned ledgers on Hyperledger Fabric and other enterprise frameworks for supply-chain traceability, audit trails, document verification and secure data sharing between partners, connected to your ERP and existing systems through APIs.",
      },
      {
        heading: "Blockchain Consulting",
        icon: "FiCompass",
        description:
          "Feasibility studies, chain selection, tokenomics review and architecture design that tell you honestly whether blockchain is the right fit, and how to get there with the least risk, cost and regulatory exposure.",
      },
    ],
  },
  industries: {
    heading: "Blockchain Use Cases <span>We Deliver</span>",
    text: "Where a shared, tamper-proof ledger creates real business value.",
    items: [
      {
        heading: "Fintech & Payments",
        icon: "FiDollarSign",
        description: "Cross-border payments, stablecoin rails, DeFi integrations and transparent settlement that reduce intermediaries and reconciliation work.",
      },
      {
        heading: "Supply Chain & Logistics",
        icon: "FiTruck",
        description: "End-to-end traceability, provenance records and automated partner settlement that every party in the chain can verify independently.",
      },
      {
        heading: "Real Estate",
        icon: "FiHome",
        description: "Tokenized property, fractional ownership and transparent transaction records that open investment to a wider pool of buyers.",
      },
      {
        heading: "Healthcare",
        icon: "FiHeart",
        description: "Consent management and secure, auditable sharing of records between providers, with personal data kept off-chain for privacy compliance.",
      },
      {
        heading: "Gaming & Entertainment",
        icon: "FiPlay",
        description: "In-game assets, digital collectibles and fan rewards that players truly own and can trade, with gas costs hidden from players.",
      },
      {
        heading: "Loyalty & Retail",
        icon: "FiAward",
        description: "Token-based rewards that customers can trade, combine or redeem across partner brands, without needing to understand crypto.",
      },
    ],
  },
  process: {
    text: "Security and clarity at every step, from idea to mainnet.",
    items: [
      {
        heading: "Discovery & Feasibility",
        description: "We validate the business case, users and regulatory context, and decide whether blockchain is the right fit before writing code.",
      },
      {
        heading: "Architecture & Tokenomics",
        description: "Chain selection, on-chain versus off-chain design, token model, upgrade strategy and security requirements, documented and agreed with you.",
      },
      {
        heading: "UX & Product Design",
        description: "Wallet flows, onboarding and interfaces that hide complexity and make Web3 feel familiar to people who have never used crypto.",
      },
      {
        heading: "Smart Contract & dApp Build",
        description: "Agile sprints with test-driven contracts, front end and backend integrations, deployed to a testnet you can try every sprint.",
      },
      {
        heading: "Testing & Audit Readiness",
        description: "Unit, integration, fuzz and testnet testing, static analysis and a documented handover package that supports external security audits.",
      },
      {
        heading: "Deployment & Monitoring",
        description: "Mainnet launch, contract verification, on-chain monitoring and alerts, followed by ongoing upgrades and support as usage grows.",
      },
    ],
  },
  stack: {
    text: "Leading chains, languages and tooling for public and private networks.",
    groups: [
      { name: "Chains & networks", items: ["Ethereum", "Polygon", "Arbitrum", "Base", "BNB Chain", "Solana", "Hyperledger Fabric"] },
      { name: "Smart contracts", items: ["Solidity", "Rust", "OpenZeppelin", "Hardhat", "Foundry", "Slither"] },
      { name: "Web3 front end", items: ["ethers.js", "viem", "wagmi", "WalletConnect", "React", "Next.js"] },
      { name: "Data & infrastructure", items: ["The Graph", "Chainlink", "IPFS", "Alchemy", "Node.js"] },
    ],
  },
  why: {
    text: "A blockchain partner that puts security and business value first.",
    items: [
      {
        heading: "Security-First Engineering",
        icon: "FiShield",
        description: "Battle-tested libraries, strict testing, static analysis and audit-ready code to protect your users, treasury and reputation.",
      },
      {
        heading: "Honest Advice",
        icon: "FiCheckCircle",
        description: "If a regular database is a better fit, we will tell you. We only recommend blockchain where it adds real value.",
      },
      {
        heading: "Full Product Team",
        icon: "FiUsers",
        description: "Smart contracts, web, mobile, backend and design together, so you get a complete, launch-ready product rather than loose parts.",
      },
      {
        heading: "Multi-Chain Expertise",
        icon: "FiGlobe",
        description: "EVM chains, layer 2 networks, Solana and enterprise frameworks, chosen for transaction cost, speed and ecosystem fit.",
      },
      {
        heading: "Web2-Grade UX",
        icon: "FiSmartphone",
        description: "Simple onboarding, embedded wallets, gas abstraction and familiar flows that mainstream users understand from the first screen.",
      },
      {
        heading: "Ongoing Support",
        icon: "FiRefreshCw",
        description: "Monitoring, contract upgrades, new chain deployments and new features after launch as your platform and community grow.",
      },
    ],
  },
  work: ["philcoin", "orderpay", "pauseitive"],
  related: [
    { href: "/web-app-development", text: "Web App Development" },
    { href: "/custom-software-development", text: "Custom Software Development" },
    { href: "/devops-mlops", text: "DevOps & MLOps" },
    { href: "/mvp-development", text: "MVP Development" },
  ],
  faqs: [
    {
      question: "How much does blockchain development cost?",
      answer:
        "Cost depends on the type of solution, the number of smart contracts, integrations, target chains and security requirements, including whether you need an external audit. A token or simple smart contract project is much smaller than a full dApp or enterprise platform. After a free consultation and short discovery, we give you a fixed, milestone-based estimate.",
    },
    {
      question: "How long does it take to build a blockchain application?",
      answer:
        "A proof of concept usually takes 4 to 8 weeks. A production-ready dApp or enterprise blockchain solution typically takes 3 to 6 months, including testing and audit preparation. Independent audits add time on top, so we plan them into the schedule from the start rather than leaving them until the end.",
    },
    {
      question: "Which blockchain platform should I choose?",
      answer:
        "It depends on your users, transaction volume, cost and ecosystem needs. Ethereum and its layer-2 networks such as Arbitrum, Base and Polygon suit most public apps, Solana suits high-throughput use cases, and Hyperledger Fabric suits private enterprise networks. We recommend the best fit during discovery.",
    },
    {
      question: "How do you keep smart contracts secure?",
      answer:
        "We use audited open-source libraries such as OpenZeppelin, follow established security patterns, write extensive unit and fuzz tests with Foundry or Hardhat, run static analysis tools like Slither and prepare the code and documentation for independent third-party audits before mainnet deployment.",
    },
    {
      question: "Do we really need blockchain for our product?",
      answer:
        "Not always. Blockchain makes sense when several parties need a shared, tamper-proof record, when digital ownership and transferability matter, or when settlement should happen without a trusted middleman. If a traditional database solves the problem better, we will tell you during consulting and suggest the simpler route.",
    },
    {
      question: "Can you integrate blockchain into our existing system?",
      answer:
        "Yes. We can connect smart contracts, wallets and crypto payments to your existing web or mobile app, ERP or backend through secure APIs, without rebuilding your platform. Users can keep familiar logins while embedded wallets and gas sponsorship handle the on-chain steps behind the scenes.",
    },
    {
      question: "Who owns the smart contracts and code?",
      answer:
        "You do. Contracts are deployed from wallets you control, admin and upgrade keys are handed to you, ideally behind a multisig, and you receive the full source code, tests, deployment scripts and documentation. We can sign an NDA before discovery begins.",
    },
    {
      question: "Can smart contracts be updated after launch?",
      answer:
        "Deployed contract code cannot change, but upgradeable proxy patterns, modular contracts and governance controls make updates possible when planned from the start. We decide the upgrade strategy with you during architecture, balancing flexibility against the trust users place in immutable code, and support upgrades after launch.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
