// Helpers that turn the raw blog data (blog/[id]/data.js) into a uniform post shape
// for the /blog index, the article pages and RecentNews.
import type { RawBlogPost } from "@/types/content";
import { data } from "./[id]/data";

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

/** "15 / Jan / 2025" -> "2025-01-15" (null if it can't be parsed). */
export function isoDate(str = ""): string | null {
  const [d, m, y] = str.split("/").map((x) => x.trim());
  const mi = MONTHS.indexOf((m || "").slice(0, 3).toLowerCase());
  if (!d || mi < 0 || !/^\d{4}$/.test(y || "")) return null;
  return `${y}-${String(mi + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

/** "2025-01-15" -> "Jan 15, 2025" */
export function displayDate(iso: string | null, fallback = ""): string {
  if (!iso) return fallback;
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1][0].toUpperCase()}${MONTHS[m - 1].slice(1)} ${d}, ${y}`;
}

export const anchor = (s = "") =>
  s
    .toLowerCase()
    .replace(/['’:]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const words = (s = "") => s.split(/\s+/).filter(Boolean).length;

/** Split "Label: rest of the sentence" so the label can be bolded. */
export function splitPoint(p: string) {
  const i = p.indexOf(":");
  if (i > 0 && i < 60) return { label: p.slice(0, i), text: p.slice(i + 1).trim() };
  return { label: null, text: p };
}

/** Readable tag label from a hashtag: "AppleVisionPro" -> "Apple Vision Pro" */
const TAG_LABELS: Record<string, string> = {
  arvr: "AR/VR",
  appdevelopment: "App Development",
  softwaredevelopment: "Software Development",
  softwareintegration: "Software Integration",
  ai: "AI",
  chatgpt: "ChatGPT",
  applevisionpro: "Apple Vision Pro",
};
export const tagLabel = (t: string): string => TAG_LABELS[t.toLowerCase()] || t.replace(/([a-z])([A-Z])/g, "$1 $2");

function normalize(raw: RawBlogPost) {
  const { section1: s1, section2: s2, section3: s3 } = raw;
  const sections = s2.blogList.map((b) => ({ ...b, id: anchor(b.heading) }));
  const benefits = s3.benefits.map((b) => ({ ...b, heading: b.heading.replace(/:\s*$/, "") }));

  const allText = [
    s1.heading,
    s1.description,
    s2.heading,
    s2.description,
    ...sections.flatMap((b) => [b.heading, b.description, ...(b.points || [])]),
    s3.heading,
    ...benefits.flatMap((b) => [b.heading, b.description]),
  ].join(" ");

  const date = isoDate(s1.date);
  const description = (s1.description || "").replace(/\s+/g, " ").trim();

  return {
    id: String(raw.id),
    href: `/blog/${raw.id}` as const,
    title: s1.heading,
    description,
    excerpt: description.length > 170 ? description.slice(0, 167).replace(/\s+\S*$/, "") + "..." : description,
    date,
    dateLabel: displayDate(date, s1.date),
    tags: s1.hashtag.map(tagLabel),
    image: s1.imgUrl,
    readingTime: Math.max(1, Math.round(words(allText) / 220)),
    body: {
      heading: s2.heading,
      headingId: anchor(s2.heading),
      intro: s2.description,
      sections,
      benefitsHeading: s3.heading,
      benefitsId: anchor(s3.heading),
      benefits,
      benefitsImage: s3.imgUrl,
    },
  };
}

/** All posts, newest first. */
export const posts = data.map(normalize).sort((a, b) => (b.date || "").localeCompare(a.date || ""));

export type Post = ReturnType<typeof normalize>;

export const getPost = (id: string | number): Post | undefined => posts.find((p) => p.id === String(id));

/** Other posts, ranked by shared tags, then recency. */
export function relatedPosts(post: Post, n = 3): Post[] {
  return posts
    .filter((p) => p.id !== post.id)
    .map((p) => ({ p, score: p.tags.filter((t) => post.tags.includes(t)).length }))
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map((x) => x.p);
}
