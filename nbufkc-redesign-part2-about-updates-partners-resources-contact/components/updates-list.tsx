"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { SiteSettingsQuery } from "@/tina/__generated__/types";
import { formatDate } from "@/lib/format";
import UpdateCard, { type UpdateSummary } from "@/components/update-card";
import ForumSidebar from "@/components/forum-sidebar";
import h from "./home-content.module.css";
import u from "./updates.module.css";

const PAGE_SIZE = 8;

/** Updates page body: newest post featured, the rest in a grid with "Load more". */
export default function UpdatesList({
  posts,
  settings,
}: {
  posts: UpdateSummary[];
  settings: SiteSettingsQuery["siteSettings"];
}) {
  const [shown, setShown] = useState(PAGE_SIZE);
  const [featured, ...rest] = posts;
  const visible = rest.slice(0, shown);

  if (!featured) {
    return (
      <section className={u.list}>
        <div className={h.wrap}>
          <p className={u.empty}>
            No updates have been published yet. Check back soon.
          </p>
        </div>
      </section>
    );
  }

  const href = `/updates/${featured.slug}`;
  return (
    <section className={u.list}>
      <div className={h.wrap}>
        <article className={u.featured}>
          <div className={u.featuredImg}>
            {featured.coverImage && (
              <Image
                src={featured.coverImage}
                alt=""
                fill
                priority
                sizes="(max-width: 1000px) 100vw, 640px"
              />
            )}
            <span className={u.flag}>Latest</span>
          </div>
          <div className={u.featuredBody}>
            <div className={u.meta}>
              <time dateTime={featured.date}>{formatDate(featured.date)}</time>
              <span className={u.dot} aria-hidden="true" />
              <span>{featured.readTime}</span>
            </div>
            <h2>
              <Link href={href}>{featured.title}</Link>
            </h2>
            {featured.excerpt && <p>{featured.excerpt}</p>}
            <Link href={href} className={`${h.btn} ${h.btnRed}`}>
              Read the Update
            </Link>
          </div>
        </article>

        <div className={u.layout}>
          <div>
            {rest.length > 0 && (
              <>
                <div className={u.layoutHead}>
                  <p className={h.kicker}>More Updates</p>
                  <h2 className={h.title}>Recent news</h2>
                </div>
                <div className={u.grid2}>
                  {visible.map((post) => (
                    <UpdateCard key={post.slug} post={post} />
                  ))}
                </div>
                {rest.length > shown && (
                  <div className={u.loadMore}>
                    <button
                      type="button"
                      className={`${h.btn} ${h.btnLine}`}
                      onClick={() => setShown((n) => n + PAGE_SIZE)}
                    >
                      Load more updates
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
          <ForumSidebar settings={settings} />
        </div>
      </div>
    </section>
  );
}
