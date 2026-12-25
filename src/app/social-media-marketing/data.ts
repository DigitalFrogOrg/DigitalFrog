import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/social-media-marketing",
  schemaName: "Social Media Marketing",
  shortName: "Social Media",
  bannerHeading: "Social Media Marketing",
  visualChips: ["LinkedIn", "Instagram", "TikTok", "YouTube Shorts", "X", "Meta Ads"],
  visualLabel: "Content · Community · Creators · Paid",
  hero: {
    eyebrow: "Social Media Marketing Agency",
    title: "Social Media Marketing <span>That Builds Demand</span>",
    text: "Strategy, short-form video, community and paid social for tech brands, measured by sign-ups, pipeline and retained users rather than likes alone.",
  },
  intro: {
    heading: "A Social Media Marketing Agency <span>for Tech Brands</span>",
    text:
      "Digital Frog is a social media marketing agency for SaaS companies, app publishers and digital brands that need social to drive growth, not just fill a content calendar. We define where your audience actually spends time, then plan and produce content for it: short-form video for TikTok, Instagram Reels and YouTube Shorts, founder and employee programs on LinkedIn, and community management that turns followers into users and advocates. Organic work is paired with paid social and creator partnerships, and everything is tracked with UTMs, GA4 and the Meta Conversions API so you see which posts and campaigns lead to sign-ups.",
    more:
      "AI tools help us monitor conversations, draft variations and spot trends quickly, while strategists and creators own the voice, judgment and final output. Our designers and developers build the landing pages, AR filters and link hubs that social traffic arrives on.",
    image: { src: "/images/232343.webp", alt: "Social media content plan with short-form video, community posts and campaign analytics" },
    points: [
      "Platform strategy based on where buyers are",
      "Short-form video produced in regular batches",
      "LinkedIn programs for founders and B2B teams",
      "Organic and paid social planned together",
      "Social traffic tracked to sign-ups and revenue",
    ],
  },
  services: {
    heading: "Our Social Media Marketing <span>Services</span>",
    text: "From strategy to daily community work, run as one program with shared goals.",
    items: [
      {
        heading: "Social Media Strategy",
        icon: "FiCompass",
        description:
          "Audience research, competitor and channel analysis, positioning, content pillars and a posting plan for each platform, with clear KPIs so everyone knows what social is expected to deliver and how it will be judged.",
      },
      {
        heading: "Content & Short-Form Video",
        icon: "FiVideo",
        description:
          "Reels, TikToks, Shorts, carousels and product demos scripted around hooks that hold attention, produced in monthly batches and adapted natively for each platform instead of posting the same asset everywhere at once.",
      },
      {
        heading: "Community Management",
        icon: "FiMessageSquare",
        description:
          "Replies, comment moderation, DMs and community programs on Discord, Reddit or social groups, with clear escalation paths for support and sales questions so no customer conversation falls through the cracks.",
      },
      {
        heading: "Paid Social",
        icon: "FiTarget",
        description:
          "Meta, TikTok, LinkedIn and Reddit ad campaigns that amplify your best organic content, retarget engaged audiences and drive measurable sign-ups, installs or demo requests at a cost per acquisition you agree to.",
      },
      {
        heading: "Influencer & Creator Partnerships",
        icon: "FiStar",
        description:
          "Creator sourcing, briefing, contracts, usage rights and whitelisting for authentic product content, with tracked links and codes that show which partnerships actually drive new users and which ones only drive views.",
      },
      {
        heading: "LinkedIn for B2B",
        icon: "FiLinkedin",
        description:
          "Company page management, founder and executive ghostwriting, employee advocacy and thought leadership that builds trust with buyers long before they fill in a form or take a call with your sales team.",
      },
    ],
  },
  industries: {
    heading: "Social Programs for <span>Every Growth Model</span>",
    text: "Platform mix and content formats chosen for how each audience discovers products.",
    items: [
      {
        heading: "B2B SaaS",
        icon: "FiBriefcase",
        description:
          "LinkedIn-led thought leadership, product demos and paid social that warm up target accounts and support the sales cycle.",
      },
      {
        heading: "Consumer Apps",
        icon: "FiSmartphone",
        description:
          "TikTok and Reels content, creator partnerships and app install campaigns that reach users where they discover new apps.",
      },
      {
        heading: "E-commerce & DTC",
        icon: "FiShoppingBag",
        description:
          "Social commerce, user-generated content and paid social creative testing tied to revenue and repeat purchases.",
      },
      {
        heading: "Hospitality & Food",
        icon: "FiCoffee",
        description:
          "Location-based content, local creators and community management that fill tables, drive orders and grow loyalty program sign-ups.",
      },
      {
        heading: "Web3 & Fintech",
        icon: "FiLayers",
        description:
          "Community-first programs on X, Discord and Telegram, with careful moderation and compliance review for financial messaging.",
      },
      {
        heading: "Education & Edtech",
        icon: "FiBookOpen",
        description:
          "Helpful short-form education content and teacher or student communities that build trust before a sign-up or purchase.",
      },
    ],
  },
  process: {
    heading: "How We Run <span>Your Social Channels</span>",
    text: "A steady cycle of planning, production, engagement and learning.",
    items: [
      {
        heading: "Social Audit",
        description: "We review your channels, content performance, audience and competitors to see what is working and where attention is going.",
      },
      {
        heading: "Strategy & Pillars",
        description: "Platform priorities, content pillars, tone of voice and KPIs agreed with you and written into a practical playbook.",
      },
      {
        heading: "Content Production",
        description: "Monthly content calendars, scripts, shoots and edits, with drafts shared for approval before anything is published.",
      },
      {
        heading: "Publish & Engage",
        description: "Scheduled publishing, daily community management and social listening so we respond to trends and conversations quickly.",
      },
      {
        heading: "Amplify",
        description: "Paid social and creator partnerships push proven content to new audiences and retarget people who already engaged.",
      },
      {
        heading: "Measure & Refine",
        description: "Monthly reporting on reach, engagement, traffic and conversions, with formats and topics adjusted to what performs.",
      },
    ],
  },
  stack: {
    text: "Platforms and tools for planning, publishing, listening and measurement. Naming a tool is not a claim of partnership.",
    groups: [
      { name: "Platforms", items: ["LinkedIn", "Instagram", "TikTok", "YouTube", "X", "Facebook", "Reddit"] },
      { name: "Publishing & listening", items: ["Sprout Social", "Hootsuite", "Buffer", "Brandwatch"] },
      { name: "Creative", items: ["Figma", "Adobe Premiere Pro", "CapCut", "Canva"] },
      { name: "Paid & measurement", items: ["Meta Ads", "TikTok Ads", "LinkedIn Ads", "GA4", "Meta Conversions API"] },
    ],
  },
  why: {
    heading: "Why Brands <span>Choose Us for Social</span>",
    text: "Social media marketing connected to product, data and the rest of your funnel.",
    items: [
      {
        heading: "Growth Over Vanity Metrics",
        icon: "FiTrendingUp",
        description: "We report sign-ups, demos and installs from social alongside reach and engagement, so you can judge its real business value.",
      },
      {
        heading: "We Understand Tech Products",
        icon: "FiCpu",
        description: "Our team builds apps and software, so we explain complex products clearly and create demos that show real value.",
      },
      {
        heading: "Organic and Paid Together",
        icon: "FiShare2",
        description: "Proven organic posts become paid ads, and paid results shape the next round of content, in one coordinated plan.",
      },
      {
        heading: "Video-First Production",
        icon: "FiFilm",
        description: "A repeatable short-form video workflow, from hook writing to editing, built for the formats that platforms favor today.",
      },
      {
        heading: "Listening Powered by AI",
        icon: "FiHeadphones",
        description: "AI-assisted social listening surfaces trends, sentiment shifts and customer questions early, and people decide how the brand responds.",
      },
      {
        heading: "Brand Safety",
        icon: "FiShield",
        description: "Approval workflows, moderation rules and escalation paths protect your brand, especially in regulated industries like finance.",
      },
    ],
  },
  work: ["coopers-hawk", "philcoin", "ontapp"],
  related: [
    { href: "/digital-marketing", text: "Digital Marketing" },
    { href: "/content-marketing", text: "Content Marketing" },
    { href: "/ppc-management", text: "PPC Management" },
    { href: "/ui-ux-design", text: "UI/UX Design" },
  ],
  cta: {
    heading: "Ready to make social a real growth channel?",
    text: "Book a free social media audit. We will review your channels and content and send a written proposal with a platform plan and KPIs.",
  },
  faqs: [
    {
      question: "What does a social media marketing agency do?",
      answer:
        "A social media marketing agency plans, creates and manages your presence across platforms such as LinkedIn, Instagram, TikTok, YouTube and X. That includes strategy, content and video production, publishing, community management, paid social, influencer partnerships and reporting. Our focus for tech brands is turning social attention into measurable outcomes like sign-ups, demos and app installs.",
    },
    {
      question: "How much do social media marketing services cost?",
      answer:
        "Cost depends on the number of platforms, how much content and video you need each month, the level of community management, whether influencer partnerships are included and how much paid social spend we manage. Ad spend and creator fees are separate from our management fee. We start with a free audit or consultation and send a written proposal with scope and KPIs.",
    },
    {
      question: "Which social media platforms should my business be on?",
      answer:
        "The ones where your buyers already spend time and pay attention. B2B software usually starts with LinkedIn and YouTube, consumer apps with TikTok and Instagram, and crypto or developer communities with X, Discord and Reddit. We recommend focusing on two or three platforms done well rather than spreading thin across every network.",
    },
    {
      question: "How do you measure social media ROI?",
      answer:
        "We set KPIs at the start and track them with UTMs, GA4, the Meta Conversions API and your CRM. Reports show reach and engagement, but also clicks, sign-ups, demos, installs and revenue influenced by social. For organic content we also track share of voice and audience growth among your target segments, so you can see brand impact as well as direct response.",
    },
    {
      question: "Do you create short-form video content?",
      answer:
        "Yes. We script, film or animate and edit Reels, TikToks, YouTube Shorts and LinkedIn videos, including product demos, founder clips, explainers and user-generated style content. We produce in batches to keep a consistent publishing rhythm, and test hooks and formats to learn what holds your audience before scaling it with paid spend.",
    },
    {
      question: "Can you manage LinkedIn for our founders and executives?",
      answer:
        "Yes. We interview founders and leaders, then ghostwrite posts in their voice, manage scheduling and engagement, and turn their expertise into articles, carousels and video. Combined with company page management and employee advocacy, this is often the most effective social media marketing approach for B2B companies selling to other businesses.",
    },
    {
      question: "How do influencer and creator partnerships work?",
      answer:
        "We identify creators whose audience matches your buyers, check their engagement quality, negotiate fees and usage rights, and write clear briefs that leave room for their own style. Every partnership gets tracked links or codes, and the best-performing content can be run as paid ads through whitelisting so it reaches far more people.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
