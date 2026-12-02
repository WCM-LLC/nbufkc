"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTina, tinaField } from "tinacms/dist/react";
import type {
  SiteSettingsQuery,
  UpdateQuery,
} from "@/tina/__generated__/types";
import RichText from "@/components/rich-text";
import ForumSidebar from "@/components/forum-sidebar";
import GetInvolvedBand from "@/components/get-involved-band";
import UpdateCard, { type UpdateSummary } from "@/components/update-card";
import { formatDate } from "@/lib/format";
import { readTime } from "@/lib/read-time";
import h from "./home-content.module.css";
import u from "./updates.module.css";

type Props = {
  data: UpdateQuery;
  query: string;
  variables: { relativePath: string };
  settings: SiteSettingsQuery["siteSettings"];
  morePosts: UpdateSummary[];
  cta: {
    scriptLine?: string | null;
    heading?: string | null;
    body?: string | null;
  } | null;
};

export default function UpdateContent(props: Props) {
  const { data } = useTina({
    query: props.query,
    variables: props.variables,
    data: props.data,
  });
  const post = data.update;

  // Share links use the page's own address once it is open in the browser.
  const [pageUrl, setPageUrl] = useState("");
  const [copied, setCopied] = useState(false);
  useEffect(() => setPageUrl(window.location.href), []);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl || window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — ignore */
    }
  };

  return (
    <div className={`${h.page} -mb-16`}>
      <article>
        <header className={u.postHero}>
          {post.coverImage && (
            <Image
              src={post.coverImage}
              alt=""
              fill
              priority
              sizes="100vw"
              data-tina-field={tinaField(post, "coverImage")}
            />
          )}
          <div className={u.shade} aria-hidden="true" />
          <div className={u.postHeroInner}>
            <p className={u.crumb}>
              <Link href="/">Home</Link> &nbsp;/&nbsp;{" "}
              <Link href="/updates">Updates</Link>
            </p>
            <h1 data-tina-field={tinaField(post, "title")}>{post.title}</h1>
            <div className={u.meta}>
              <time
                dateTime={post.date}
                data-tina-field={tinaField(post, "date")}
              >
                {formatDate(post.date)}
              </time>
              <span className={u.dot} aria-hidden="true" />
              <span>{readTime(post.body)}</span>
              <span className={u.dot} aria-hidden="true" />
              <span>NBUF-KC</span>
            </div>
          </div>
        </header>
        <div className={u.stripe} aria-hidden="true" />

        <section className={u.article}>
          <div className={u.articleInner}>
            <div>
              {post.excerpt && (
                <p
                  className={u.lede}
                  data-tina-field={tinaField(post, "excerpt")}
                >
                  {post.excerpt}
                </p>
              )}
              <div
                className={u.prose}
                data-tina-field={tinaField(post, "body")}
              >
                <RichText content={post.body} />
              </div>

              <div className={u.share}>
                <span className={u.shareLabel}>Share</span>
                <div className={u.outline}>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Facebook
                  </a>
                  <button type="button" onClick={copyLink} aria-live="polite">
                    {copied ? "Link copied" : "Copy link"}
                  </button>
                </div>
              </div>
              <Link href="/updates" className={u.back}>
                ← All updates
              </Link>
            </div>
            <ForumSidebar settings={props.settings} showAbout={false} sticky />
          </div>
        </section>
      </article>

      {props.morePosts.length > 0 && (
        <section className={u.moreUpdates} aria-labelledby="more-title">
          <div className={h.wrap}>
            <div className={u.moreHead}>
              <div>
                <p className={h.kicker}>Keep Reading</p>
                <h2 className={h.title} id="more-title">
                  More updates
                </h2>
              </div>
              <Link href="/updates" className={`${h.btn} ${h.btnLine}`}>
                All Updates
              </Link>
            </div>
            <div className={u.grid2}>
              {props.morePosts.map((p) => (
                <UpdateCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {props.cta && (
        <GetInvolvedBand cta={props.cta} settings={props.settings} />
      )}
    </div>
  );
}
