// Shared content types for Digital Frog pages.
// Data files declare `satisfies <Type>` so a missing field, a misspelled icon name,
// an unknown page path or a link to a page that does not exist fails the build.
import type { Route } from "next";
import type * as Fi from "react-icons/fi";
import type { PagePath } from "@/config/seo";

/** Any icon exported by react-icons/fi, e.g. "FiZap". */
export type FiIconName = Exclude<keyof typeof Fi, "default">;

/** HTML strings may contain a single <span> for the gradient accent, nothing else. */
export type AccentHtml = string;

export interface ContentItem {
  heading: string;
  description: string;
  icon?: FiIconName;
}

export interface Faq {
  questionId: string;
  question: string;
  answer: string;
}

export interface RelatedLink {
  href: Route;
  text: string;
}

export interface ServiceOffer {
  name: string;
  tagline: string;
  duration: string;
  /** Leave empty until the price is confirmed; priceNote is shown instead. */
  price?: string;
  priceNote: string;
  includes: string[];
  addOn?: string;
  cta?: string;
}

export interface StackGroup {
  name: string;
  items: string[];
}

/** Data for one "What We Do" service page, rendered by components/ServicePage. */
export interface ServicePageData {
  path: PagePath;
  /** Used in Service / Breadcrumb structured data. */
  schemaName: string;
  shortName: string;
  bannerHeading: string;
  visualChips: string[];
  visualLabel?: string;
  hero?: { eyebrow?: string; title?: AccentHtml; text?: string };
  intro: {
    heading: AccentHtml;
    text: string;
    more?: string;
    image?: { src: string; alt: string };
    points?: string[];
  };
  offer?: ServiceOffer;
  services: { heading: AccentHtml; text?: string; items: ContentItem[] };
  industries: { heading: AccentHtml; text?: string; items: ContentItem[] };
  process: { heading?: AccentHtml; text?: string; items: ContentItem[] };
  stack: { text?: string; groups?: StackGroup[]; items?: string[] };
  why: { heading?: AccentHtml; text?: string; items: ContentItem[] };
  /** Case study slugs to feature; defaults to the first three. */
  work?: string[];
  related?: RelatedLink[];
  cta?: { heading?: string; text?: string };
  faqs: Faq[];
}

export interface CaseStudyResult {
  value: string;
  label: string;
}

export interface CaseStudyTestimonial {
  quote: string;
  name: string;
  role: string;
}

/** Hand-written details merged onto an achievements card. Only add facts you can stand behind. */
export interface CaseStudyDetails {
  name?: string;
  industry?: string;
  platform?: string;
  challenge?: string;
  deliverables?: string[];
  results?: CaseStudyResult[];
  testimonial?: CaseStudyTestimonial;
  tech?: string[];
}

export interface CaseStudy extends CaseStudyDetails {
  slug: string;
  name: string;
  summary: string;
  description: string;
  services: string[];
  cover: string;
  gallery: string[];
}

export interface AchievementCard {
  heading: string;
  showFull?: boolean;
  tags: string[];
  description: string;
  imageUrl: string;
  popupImages?: string[];
}

/** Raw blog article as stored in blog/[id]/data.ts; normalised by blog/posts.ts. */
export interface RawBlogPost {
  id: number;
  section1: { date: string; heading: string; description: string; hashtag: string[]; imgUrl: string };
  section2: {
    heading: string;
    description: string;
    blogList: { heading: string; description: string; points?: string[] }[];
  };
  section3: { heading: string; benefits: { heading: string; description: string }[]; imgUrl: string };
}

/**
 * Shape check for page constants (`[...] satisfies Linked[]`): any `icon` must exist in
 * react-icons/fi and any `href` must be a real route. Other fields are left as written.
 */
export type Linked = { icon?: FiIconName; href?: Route; [key: string]: unknown };
