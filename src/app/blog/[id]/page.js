import BlogDetail from "./BlogDetail";
import { data } from "./data";
import { pageMeta } from "@/config/seo";

export async function generateStaticParams() {
  return data.map((item) => ({
    id: item.id.toString(),
  }));
}

export function generateMetadata({ params }) {
  const post = data.find((item) => item.id.toString() === params.id);
  const s = post?.section1 || {};
  const description = (s.description || "").replace(/\s+/g, " ").slice(0, 155);
  return pageMeta(`/blog/${params.id}`, {
    title: s.heading || "Blog",
    description: description || undefined,
    ogType: "article",
    image: s.imgUrl ? `/images/${s.imgUrl.split("/").pop()}` : undefined,
  });
}

export default function Page({ params }) {
  return <BlogDetail id={params.id} />;
}
