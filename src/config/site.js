// Single source of truth for site-wide SEO / brand settings.
// Set NEXT_PUBLIC_SITE_URL at build time to override the domain (no trailing slash).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://digitalfrog.io").replace(/\/$/, "");

// Google Analytics 4 measurement id (e.g. G-XXXXXXXXXX). Analytics is only loaded when this is set.
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";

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
