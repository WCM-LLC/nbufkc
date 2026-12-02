import Link from "next/link";
import Image from "next/image";
import { formatDate } from "@/lib/format";
import h from "./home-content.module.css";
import u from "./updates.module.css";

export type UpdateSummary = {
  slug: string;
  title: string;
  date: string;
  excerpt: string | null;
  coverImage: string | null;
  readTime: string;
};

/** Photo card for one Updates post (used on the Updates page and under posts). */
export default function UpdateCard({ post }: { post: UpdateSummary }) {
  const href = `/updates/${post.slug}`;
  return (
    <article className={h.post}>
      <div className={h.thumb}>
        {post.coverImage && (
          <Image
            src={post.coverImage}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, 400px"
          />
        )}
      </div>
      <div className={h.postBody}>
        <div className={u.meta}>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span className={u.dot} aria-hidden="true" />
          <span>{post.readTime}</span>
        </div>
        <h3>
          <Link href={href}>{post.title}</Link>
        </h3>
        {post.excerpt && <p>{post.excerpt}</p>}
        <Link
          href={href}
          className={h.more}
          aria-label={`Read more: ${post.title}`}
        >
          Read More →
        </Link>
      </div>
    </article>
  );
}
