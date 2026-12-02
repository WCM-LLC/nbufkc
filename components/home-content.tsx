"use client";

import Link from "next/link";
import Image from "next/image";
import { useTina, tinaField } from "tinacms/dist/react";
import type { HomeQuery, SiteSettingsQuery } from "@/tina/__generated__/types";
import RichText from "@/components/rich-text";
import { formatDate } from "@/lib/format";
import s from "./home-content.module.css";

type UpdateLink = {
  slug: string;
  title: string;
  date: string;
  excerpt: string | null;
  coverImage: string | null;
};

type Props = {
  data: HomeQuery;
  query: string;
  variables: { relativePath: string };
  settings: SiteSettingsQuery["siteSettings"];
  updates: UpdateLink[];
};

const SLOTS = [s.slot0, s.slot1, s.slot2, s.slot3, s.slot4, s.slot5];
const CARD_COLORS = [s.tRed, s.tBlack, s.tGreen];

/* Line icons for the color blocks (stroke = currentColor). */
const ICONS: Record<string, React.ReactNode> = {
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="1" />
      <path d="M3 10h18M8 3v4M16 3v4M8 14h3v3H8z" />
    </>
  ),
  book: (
    <path d="M3 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3zM21 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7z" />
  ),
  handshake: (
    <>
      <path d="M7 11l3-3 4 1 3-3 4 4-5 5-3-1-2 2-4-1z" />
      <path d="M3 10l4 1M10 16l-2 2M13 17l-2 2" />
    </>
  ),
};

function Icon({ name, size = 44 }: { name?: string | null; size?: number }) {
  const body = ICONS[name ?? ""] ?? ICONS.calendar;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {body}
    </svg>
  );
}

function Badge({ text }: { text: string }) {
  return (
    <div className={s.badge} aria-hidden="true">
      <svg viewBox="0 0 140 140">
        <defs>
          <path
            id="nbuf-badge-ring"
            d="M70,70 m-52,0 a52,52 0 1,1 104,0 a52,52 0 1,1 -104,0"
          />
        </defs>
        <circle cx="70" cy="70" r="68" fill="rgba(29,26,22,.55)" />
        <text
          fontFamily="var(--font-heading)"
          fontSize="11"
          fontWeight="700"
          letterSpacing="2.1"
          fill="#fff"
        >
          <textPath href="#nbuf-badge-ring">{text}</textPath>
        </text>
        <g transform="translate(70 70)">
          <rect x="-15" y="-13" width="8" height="26" fill="#B3261E" />
          <rect x="-4" y="-13" width="8" height="26" fill="#F6F0E6" />
          <rect x="7" y="-13" width="8" height="26" fill="#1F6B3A" />
        </g>
      </svg>
    </div>
  );
}

export default function HomeContent(props: Props) {
  const { data } = useTina({
    query: props.query,
    variables: props.variables,
    data: props.data,
  });
  const home = data.home;
  const settings = props.settings;
  const hero = home.hero;
  const heroImages = (hero?.images ?? []).slice(0, 6);

  return (
    <div className={`${s.page} -mb-16`}>
      {/* ───────── HERO PHOTO BANNER ───────── */}
      {hero && (
        <section className={s.hero} aria-label="Welcome">
          {heroImages.map((img, i) =>
            img?.src ? (
              <div
                key={i}
                className={`${s.cell} ${SLOTS[i]}`}
                data-tina-field={tinaField(img, "src")}
              >
                <Image
                  src={img.src}
                  alt={img.alt ?? ""}
                  fill
                  priority={i === 2 || i === 3}
                  sizes={
                    i === 2 || i === 3
                      ? "(max-width: 640px) 100vw, 34vw"
                      : "17vw"
                  }
                />
              </div>
            ) : null,
          )}
          <div className={s.heroShade} aria-hidden="true" />
          <div className={s.heroCopy}>
            <h1 className={s.heroTitle}>
              {hero.scriptLine && (
                <span
                  className={s.heroScript}
                  data-tina-field={tinaField(hero, "scriptLine")}
                >
                  {hero.scriptLine}
                </span>
              )}
              <span data-tina-field={tinaField(hero, "heading")}>
                {hero.heading}
              </span>
            </h1>
            {hero.subheading && (
              <p
                className={s.heroSub}
                data-tina-field={tinaField(hero, "subheading")}
              >
                {hero.subheading}
              </p>
            )}
            <div className={s.ctas}>
              {hero.primaryCtaLabel && (
                <Link
                  href={hero.primaryCtaHref || "/contact"}
                  className={`${s.btn} ${s.btnRed}`}
                  data-tina-field={tinaField(hero, "primaryCtaLabel")}
                >
                  {hero.primaryCtaLabel}
                </Link>
              )}
              {hero.secondaryCtaLabel && (
                <Link
                  href={hero.secondaryCtaHref || "/about"}
                  className={`${s.btn} ${s.btnLight}`}
                  data-tina-field={tinaField(hero, "secondaryCtaLabel")}
                >
                  {hero.secondaryCtaLabel}
                </Link>
              )}
            </div>
          </div>
          {hero.badgeText && <Badge text={hero.badgeText} />}
        </section>
      )}

      {hero?.stripText && (
        <div className={s.strip} data-tina-field={tinaField(hero, "stripText")}>
          {hero.stripText}
        </div>
      )}

      {/* ───────── THREE COLOR BLOCKS ───────── */}
      {home.actionCards && home.actionCards.length > 0 && (
        <section className={s.trio} aria-label="Ways to connect">
          {home.actionCards.map((card, i) =>
            card ? (
              <article
                key={i}
                className={`${s.trioCard} ${CARD_COLORS[i % 3]}`}
                data-tina-field={tinaField(card)}
              >
                <Icon name={card.icon} />
                <h3>{card.title}</h3>
                {card.description && <p>{card.description}</p>}
                {card.href && card.ctaLabel && (
                  <Link
                    href={card.href}
                    className={`${s.btn} ${s.btnLineLight}`}
                  >
                    {card.ctaLabel}
                  </Link>
                )}
              </article>
            ) : null,
          )}
        </section>
      )}

      {/* ───────── MISSION ───────── */}
      {home.mission && (
        <section className={s.mission}>
          <div className={`${s.wrap} ${s.split}`}>
            <div
              className={s.splitPhoto}
              data-tina-field={tinaField(home.mission, "image")}
            >
              {home.mission.image && (
                <Image
                  src={home.mission.image}
                  alt={home.mission.imageAlt ?? ""}
                  fill
                  sizes="(max-width: 1000px) 100vw, 640px"
                />
              )}
            </div>
            <div className={s.splitCard}>
              {home.mission.kicker && (
                <p
                  className={s.kicker}
                  data-tina-field={tinaField(home.mission, "kicker")}
                >
                  {home.mission.kicker}
                </p>
              )}
              <h2 data-tina-field={tinaField(home.mission, "heading")}>
                {home.mission.heading}
              </h2>
              <div
                className={s.splitBody}
                data-tina-field={tinaField(home.mission, "body")}
              >
                <RichText content={home.mission.body} />
              </div>
              {home.mission.buttonLabel && (
                <Link
                  href={home.mission.buttonHref || "/about"}
                  className={`${s.btn} ${s.btnRed}`}
                  data-tina-field={tinaField(home.mission, "buttonLabel")}
                >
                  {home.mission.buttonLabel}
                </Link>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ───────── OUR WORK ───────── */}
      {home.ourWork && (
        <section className={s.work}>
          <div className={s.wrap}>
            {home.ourWork.kicker && (
              <p
                className={s.kicker}
                data-tina-field={tinaField(home.ourWork, "kicker")}
              >
                {home.ourWork.kicker}
              </p>
            )}
            <h2
              className={s.title}
              data-tina-field={tinaField(home.ourWork, "heading")}
            >
              {home.ourWork.heading}
            </h2>
            {home.ourWork.intro && (
              <p
                className={s.lede}
                data-tina-field={tinaField(home.ourWork, "intro")}
              >
                {home.ourWork.intro}
              </p>
            )}
            {home.ourWork.focusAreas && home.ourWork.focusAreas.length > 0 && (
              <div className={s.tiles}>
                {home.ourWork.focusAreas.map((area, i) => {
                  if (!area) return null;
                  const inner = (
                    <>
                      {area.image && (
                        <Image
                          src={area.image}
                          alt={area.imageAlt ?? ""}
                          fill
                          sizes="(max-width: 1000px) 100vw, 380px"
                        />
                      )}
                      <div className={s.tileLabel}>
                        <h3>{area.title}</h3>
                        {area.description && <p>{area.description}</p>}
                      </div>
                    </>
                  );
                  return area.href ? (
                    <Link
                      key={i}
                      href={area.href}
                      className={s.tile}
                      data-tina-field={tinaField(area)}
                    >
                      {inner}
                    </Link>
                  ) : (
                    <div
                      key={i}
                      className={s.tile}
                      data-tina-field={tinaField(area)}
                    >
                      {inner}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ───────── UPCOMING FORUM ───────── */}
      {home.upcomingForum && (
        <section className={s.forum} aria-labelledby="forum-title">
          {home.upcomingForum.backgroundImage && (
            <div
              className={s.forumBg}
              aria-hidden="true"
              data-tina-field={tinaField(home.upcomingForum, "backgroundImage")}
            >
              <Image
                src={home.upcomingForum.backgroundImage}
                alt=""
                fill
                sizes="100vw"
              />
            </div>
          )}
          <div className={`${s.wrap} ${s.forumInner}`}>
            <div>
              {home.upcomingForum.kicker && (
                <p
                  className={s.kicker}
                  data-tina-field={tinaField(home.upcomingForum, "kicker")}
                >
                  {home.upcomingForum.kicker}
                </p>
              )}
              <h2 id="forum-title">
                {home.upcomingForum.scriptLine && (
                  <span
                    className={s.forumScript}
                    data-tina-field={tinaField(
                      home.upcomingForum,
                      "scriptLine",
                    )}
                  >
                    {home.upcomingForum.scriptLine}
                  </span>
                )}
                <span
                  data-tina-field={tinaField(home.upcomingForum, "heading")}
                >
                  {home.upcomingForum.heading}
                </span>
              </h2>
              {home.upcomingForum.body && (
                <p
                  className={s.forumLede}
                  data-tina-field={tinaField(home.upcomingForum, "body")}
                >
                  {home.upcomingForum.body}
                </p>
              )}
              <div className={s.icons}>
                <div>
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="1.4"
                    aria-hidden="true"
                  >
                    <circle cx="9" cy="8" r="3" />
                    <circle cx="17" cy="9" r="2.4" />
                    <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.5c3 0 6 1.8 6 5.5" />
                  </svg>
                  Learn
                </div>
                <div>
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="1.4"
                    aria-hidden="true"
                  >
                    <path d="M4 5h16v10H9l-5 4z" />
                  </svg>
                  Connect
                </div>
                <div>
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="1.4"
                    aria-hidden="true"
                  >
                    <path d="M8 13V5a2 2 0 0 1 4 0v6M12 11V4a2 2 0 0 1 4 0v7M16 11V6a2 2 0 0 1 4 0v8a7 7 0 0 1-7 7h-1a7 7 0 0 1-6-3l-2-4a2 2 0 0 1 3-2l2 2" />
                  </svg>
                  Organize
                </div>
              </div>
            </div>
            <div className={s.details}>
              <dl>
                <div>
                  <dt>Date</dt>
                  <dd>{settings.nextForumDate}</dd>
                </div>
                <div>
                  <dt>Location</dt>
                  <dd>
                    {settings.address?.line1}
                    {settings.address?.line2 && (
                      <>
                        <br />
                        {settings.address.line2}
                      </>
                    )}
                  </dd>
                </div>
              </dl>
              <Link href="/contact" className={`${s.btn} ${s.btnRed}`}>
                Get Forum Details
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ───────── LATEST UPDATES ───────── */}
      {props.updates.length > 0 && (
        <section className={s.updates}>
          <div className={s.wrap}>
            <div className={s.updatesHead}>
              <div>
                <p
                  className={s.kicker}
                  data-tina-field={
                    home.latestUpdates
                      ? tinaField(home.latestUpdates, "kicker")
                      : undefined
                  }
                >
                  {home.latestUpdates?.kicker || "Latest Updates"}
                </p>
                <h2
                  className={s.title}
                  data-tina-field={
                    home.latestUpdates
                      ? tinaField(home.latestUpdates, "heading")
                      : undefined
                  }
                >
                  {home.latestUpdates?.heading || "Latest Updates"}
                </h2>
              </div>
              <Link href="/updates" className={`${s.btn} ${s.btnLine}`}>
                All Updates
              </Link>
            </div>
            <div className={s.posts}>
              {props.updates.map((u) => (
                <article key={u.slug} className={s.post}>
                  <div className={s.thumb}>
                    {u.coverImage && (
                      <Image
                        src={u.coverImage}
                        alt=""
                        fill
                        sizes="(max-width: 1000px) 100vw, 380px"
                      />
                    )}
                    <time className={s.date} dateTime={u.date}>
                      {formatDate(u.date)}
                    </time>
                  </div>
                  <div className={s.postBody}>
                    <h3>
                      <Link href={`/updates/${u.slug}`}>{u.title}</Link>
                    </h3>
                    {u.excerpt && <p>{u.excerpt}</p>}
                    <Link
                      href={`/updates/${u.slug}`}
                      className={s.more}
                      aria-label={`Read more: ${u.title}`}
                    >
                      Read More →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ───────── GET INVOLVED ───────── */}
      {home.contactCta && (
        <section className={s.involve}>
          <svg
            className={`${s.rings} ${s.ringsLeft}`}
            viewBox="0 0 300 220"
            aria-hidden="true"
            fill="none"
            stroke="#1F6B3A"
            strokeWidth="9"
          >
            <circle cx="50" cy="50" r="26" />
            <circle cx="130" cy="50" r="26" />
            <circle cx="90" cy="120" r="26" />
            <circle cx="170" cy="120" r="26" />
            <circle cx="50" cy="190" r="26" />
          </svg>
          <svg
            className={`${s.rings} ${s.ringsRight}`}
            viewBox="0 0 300 220"
            aria-hidden="true"
            fill="none"
            stroke="#B3261E"
            strokeWidth="9"
          >
            <circle cx="250" cy="30" r="26" />
            <circle cx="170" cy="100" r="26" />
            <circle cx="250" cy="110" r="26" />
            <circle cx="210" cy="180" r="26" />
          </svg>
          <div className={s.wrap}>
            <h2>
              {home.contactCta.scriptLine && (
                <span
                  className={s.involveScript}
                  data-tina-field={tinaField(home.contactCta, "scriptLine")}
                >
                  {home.contactCta.scriptLine}
                </span>
              )}
              <span data-tina-field={tinaField(home.contactCta, "heading")}>
                {home.contactCta.heading}
              </span>
            </h2>
            {home.contactCta.body && (
              <p
                className={s.involveBody}
                data-tina-field={tinaField(home.contactCta, "body")}
              >
                {home.contactCta.body}
              </p>
            )}
            <div className={s.ctas}>
              <Link href="/contact" className={`${s.btn} ${s.btnRed}`}>
                Contact Us
              </Link>
              {settings.social?.facebook && (
                <a
                  href={settings.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${s.btn} ${s.btnLight}`}
                >
                  Facebook
                </a>
              )}
              {settings.social?.instagram && (
                <a
                  href={settings.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${s.btn} ${s.btnLight}`}
                >
                  Instagram
                </a>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
