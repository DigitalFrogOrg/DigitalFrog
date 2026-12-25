import { notFound } from "next/navigation";
import BlogDetail from "./BlogDetail";
import { data } from "./data";
import { getPost } from "../posts";
import { pageMeta } from "@/config/seo";

export async function generateStaticParams() {
  return data.map((item) => ({
    id: item.id.toString(),
  }));
}

export function generateMetadata({ params }) {
  const post = getPost(params.id);
  if (!post) return {};
  const description = post.description.length > 158 ? post.description.slice(0, 155).replace(/\s+\S*$/, "") + "..." : post.description;
  const meta = pageMeta(`/blog/${post.id}`, {
    title: post.title,
    description,
    ogType: "article",
    image: post.image,
  });
  if (post.date) meta.openGraph.publishedTime = post.date;
  return meta;
}

export default function Page({ params }) {
  const post = getPost(params.id);
  if (!post) notFound();
  return <BlogDetail post={post} />;
}
