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

export async function generateMetadata({ params }: PageProps<"/blog/[id]">) {
  const { id } = await params;
  const post = getPost(id);
  if (!post) return {};
  const description = post.description.length > 158 ? post.description.slice(0, 155).replace(/\s+\S*$/, "") + "..." : post.description;
  return pageMeta(`/blog/${post.id}`, {
    title: post.title,
    description,
    ogType: "article",
    image: post.image,
    publishedTime: post.date ?? undefined,
  });
}

export default async function Page({ params }: PageProps<"/blog/[id]">) {
  const { id } = await params;
  const post = getPost(id);
  if (!post) notFound();
  return <BlogDetail post={post} />;
}
