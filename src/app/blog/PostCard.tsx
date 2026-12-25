// Post card + date/reading-time line, shared by /blog, article pages ("Related posts").
import Link from "next/link";
import { FiArrowRight, FiCalendar, FiClock } from "react-icons/fi";
import type { Post } from "./posts";
import b from "@/styles/blog.module.css";

export function PostMeta({ post }: { post: Post }) {
  return (
    <span className={b.meta}>
      <span>
        <FiCalendar aria-hidden="true" /> <time dateTime={post.date || undefined}>{post.dateLabel}</time>
      </span>
      <span>
        <FiClock aria-hidden="true" /> {post.readingTime} min read
      </span>
    </span>
  );
}

export default function PostCard({ post }: { post: Post }) {
  return (
    <Link href={post.href} className={b.card}>
      <div className={b.cardImg}>
        <img src={post.image} alt={post.title} loading="lazy" />
      </div>
      <div className={b.cardBody}>
        <PostMeta post={post} />
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <div className={b.tags}>
          {post.tags.slice(0, 3).map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <em className={b.readMore}>
          Read article <FiArrowRight />
        </em>
      </div>
    </Link>
  );
}
