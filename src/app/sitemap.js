import { SITE_URL } from "@/config/site";
import { pages } from "@/config/seo";
import { data as posts } from "./blog/[id]/data";
import { caseStudies } from "./achievements/caseStudies";

export const dynamic = "force-static";

export default function sitemap() {
  const now = new Date();
  const staticRoutes = Object.keys(pages).map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified: now,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : ["/privacy-policy", "/terms-condition"].includes(path) ? 0.3 : 0.8,
  }));
  const blogRoutes = posts.map((p) => ({
    url: `${SITE_URL}/blog/${p.id}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.6,
  }));
  const caseRoutes = caseStudies.map((c) => ({
    url: `${SITE_URL}/case-studies/${c.slug}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.7,
  }));
  return [...staticRoutes, ...caseRoutes, ...blogRoutes];
}
