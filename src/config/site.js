// Single source of truth for site-wide SEO / brand settings.
// Set NEXT_PUBLIC_SITE_URL at build time to override the domain (no trailing slash).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://digitalfrog.io").replace(/\/$/, "");

// Google Tag Manager container. GA4 and other tags (ads, pixels) are configured inside GTM.
// Override with NEXT_PUBLIC_GTM_ID, or set it to "off" to disable tracking (e.g. on staging).
const gtmEnv = process.env.NEXT_PUBLIC_GTM_ID;
export const GTM_ID = gtmEnv === "off" ? "" : gtmEnv || "GTM-NKQ4Z7DZ";

// Lead form API (Digital Frog backend). Override with NEXT_PUBLIC_LEAD_API_URL at build time.
export const LEAD_API_URL = (process.env.NEXT_PUBLIC_LEAD_API_URL || "https://api.digitalfrog.io/api").replace(/\/$/, "");

export const site = {
  name: "Digital Frog",
  url: SITE_URL,
  tagline: "AI, App & Automation Development Agency",
  description:
    "Digital Frog designs and builds mobile apps, web platforms and AI-powered automation that help businesses grow faster and run smarter.",
  email: "info@digitalfrog.com",
  ogImage: "/images/og-image.png",
  logo: "/images/black-Logo.png",
  socials: [
    "https://www.facebook.com/digitalfrog.io",
    "https://www.instagram.com/digitalfrog.io",
    "https://www.linkedin.com/company/digitalfrog.co",
  ],
};
