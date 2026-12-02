"use client";

import Link from "next/link";
import Image from "next/image";
import { useTina, tinaField } from "tinacms/dist/react";
import type { AboutQuery, SiteSettingsQuery } from "@/tina/__generated__/types";
import RichText from "@/components/rich-text";
import GetInvolvedBand from "@/components/get-involved-band";
import h from "./home-content.module.css";
import s from "./about-content.module.css";

type Props = {
  data: AboutQuery;
  query: string;
  variables: { relativePath: string };
  settings: SiteSettingsQuery["siteSettings"];
};

/** Renders a heading with one word (the accent word) in red script. */
function withAccent(text?: string | null, accent?: string | null) {
  if (!text) return null;
  if (!accent) return text;
  const i = text.toLowerCase().indexOf(accent.toLowerCase());
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <em className={s.accent} style={{ fontStyle: "normal" }}>
        {text.slice(i, i + accent.length)}
      </em>
      {text.slice(i + accent.length)}
    </>
  );
}

export default function AboutContent(props: Props) {
  const { data } = useTina({
    query: props.query,
    variables: props.variables,
    data: props.data,
  });
  const about = data.about;
  const hero = about.hero;
  const banner = (hero?.images ?? []).slice(0, 3);
  const facts = (about.facts ?? []).filter(Boolean).slice(0, 3);
  const leaders = (about.leadership ?? []).filter(Boolean);
  const mvBlocks = [
    { section: about.mission, color: s.mvRed },
    { section: about.vision, color: s.mvBlack },
  ];

  return (
    <div className={`${h.page} -mb-16`}>
      {/* ───────── PHOTO BANNER ───────── */}
      <section className={s.banner} aria-labelledby="about-title">
        {banner.map((img, i) =>
          img?.src ? (
            <div
              key={i}
              className={`${s.cell} ${i === 1 ? "" : s.side}`}
              data-tina-field={tinaField(img, "src")}
            >
              <Image
                src={img.src}
                alt={img.alt ?? ""}
                fill
                priority={i === 1}
                sizes={i === 1 ? "(max-width: 1000px) 100vw, 50vw" : "25vw"}
              />
            </div>
          ) : null,
        )}
        <div className={s.shade} aria-hidden="true" />
        <div className={s.bannerCopy}>
          <p className={s.crumb}>
            <Link href="/">Home</Link> &nbsp;/&nbsp; About
          </p>
          <h1 id="about-title" className={s.bannerTitle}>
            {hero?.scriptLine && (
              <span
                className={s.bannerScript}
                data-tina-field={tinaField(hero, "scriptLine")}
              >
                {hero.scriptLine}
              </span>
            )}
            <span
              data-tina-field={hero ? tinaField(hero, "heading") : undefined}
            >
              {hero?.heading ?? "About Us"}
            </span>
          </h1>
          {hero?.subheading && (
            <p
              className={s.bannerSub}
              data-tina-field={tinaField(hero, "subheading")}
            >
              {hero.subheading}
            </p>
          )}
        </div>
      </section>

      {/* ───────── AT-A-GLANCE STRIP ───────── */}
      {facts.length > 0 && (
        <section className={s.facts} aria-label="At a glance">
          {facts.map((fact, i) =>
            fact ? (
              <div key={i} className={s.fact} data-tina-field={tinaField(fact)}>
                <b className={s.factValue}>{fact.value}</b>
                <span className={s.factLabel}>{fact.label}</span>
              </div>
            ) : null,
          )}
        </section>
      )}

      {/* ───────── MISSION + VISION ───────── */}
      {(about.mission || about.vision) && (
        <section className={s.mv} aria-label="Mission and vision">
          {mvBlocks.map(({ section, color }, i) =>
            section ? (
              <article key={i} className={`${s.mvBlock} ${color}`}>
                <span className={s.quoteMark} aria-hidden="true">
                  “
                </span>
                {section.kicker && (
                  <p
                    className={s.mvKicker}
                    data-tina-field={tinaField(section, "kicker")}
                  >
                    {section.kicker}
                  </p>
                )}
                <h2
                  className={s.mvHeading}
                  data-tina-field={tinaField(section, "heading")}
                >
                  {section.heading}
                </h2>
                <div
                  className={s.statement}
                  data-tina-field={tinaField(section, "body")}
                >
                  <RichText content={section.body} />
                </div>
              </article>
            ) : null,
          )}
        </section>
      )}

      {/* ───────── HISTORY ───────── */}
      {about.history && (
        <section className={s.history}>
          <div className={`${h.wrap} ${s.hist}`}>
            <div
              className={s.histPhoto}
              data-tina-field={tinaField(about.history, "image")}
            >
              {about.history.image && (
                <Image
                  src={about.history.image}
                  alt={about.history.imageAlt ?? ""}
                  fill
                  sizes="(max-width: 1000px) 100vw, 540px"
                />
              )}
            </div>
            <div>
              {about.history.kicker && (
                <p
                  className={h.kicker}
                  data-tina-field={tinaField(about.history, "kicker")}
                >
                  {about.history.kicker}
                </p>
              )}
              <h2
                className={s.histHeading}
                data-tina-field={tinaField(about.history, "heading")}
              >
                {withAccent(about.history.heading, about.history.accentWord)}
              </h2>
              <div
                className={s.histBody}
                data-tina-field={tinaField(about.history, "body")}
              >
                <RichText content={about.history.body} />
              </div>
              {about.history.timeline && about.history.timeline.length > 0 && (
                <ol className={s.timeline}>
                  {about.history.timeline.map((m, i) =>
                    m ? (
                      <li key={i} data-tina-field={tinaField(m)}>
                        {m.year && <span className={s.year}>{m.year}</span>}
                        <h3>{m.title}</h3>
                        {m.description && <p>{m.description}</p>}
                      </li>
                    ) : null,
                  )}
                </ol>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ───────── WHAT WE DO ───────── */}
      {about.whatWeDo && (
        <section className={s.wwd}>
          <div className={h.wrap}>
            <div className={s.wwdHead}>
              <div>
                {about.whatWeDo.kicker && (
                  <p
                    className={h.kicker}
                    data-tina-field={tinaField(about.whatWeDo, "kicker")}
                  >
                    {about.whatWeDo.kicker}
                  </p>
                )}
                <h2
                  className={h.title}
                  data-tina-field={tinaField(about.whatWeDo, "heading")}
                >
                  {about.whatWeDo.heading}
                </h2>
              </div>
              <div
                className={s.wwdIntro}
                data-tina-field={tinaField(about.whatWeDo, "body")}
              >
                <RichText content={about.whatWeDo.body} />
              </div>
            </div>
            {about.whatWeDo.items && about.whatWeDo.items.length > 0 && (
              <div className={s.programs}>
                {about.whatWeDo.items.map((item, i) =>
                  item ? (
                    <article
                      key={i}
                      className={s.program}
                      data-tina-field={tinaField(item)}
                    >
                      <div className={s.programImg}>
                        {item.image && (
                          <Image
                            src={item.image}
                            alt=""
                            fill
                            sizes="(max-width: 640px) 100vw, 220px"
                          />
                        )}
                        <span className={s.num} aria-hidden="true">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <div className={s.programBody}>
                        <h3>{item.title}</h3>
                        {item.description && <p>{item.description}</p>}
                        {item.href && (
                          <Link href={item.href} className={s.programLink}>
                            {item.linkLabel || "Learn more →"}
                          </Link>
                        )}
                      </div>
                    </article>
                  ) : null,
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ───────── LEADERSHIP (only when leaders are added) ───────── */}
      {leaders.length > 0 && (
        <section className={s.leaders}>
          <div className={h.wrap}>
            <p
              className={h.kicker}
              data-tina-field={
                about.leadershipIntro
                  ? tinaField(about.leadershipIntro, "kicker")
                  : undefined
              }
            >
              {about.leadershipIntro?.kicker || "Leadership"}
            </p>
            <h2
              className={h.title}
              data-tina-field={
                about.leadershipIntro
                  ? tinaField(about.leadershipIntro, "heading")
                  : undefined
              }
            >
              {about.leadershipIntro?.heading || "Leadership"}
            </h2>
            {about.leadershipIntro?.intro && (
              <p
                className={s.leadersIntro}
                data-tina-field={tinaField(about.leadershipIntro, "intro")}
              >
                {about.leadershipIntro.intro}
              </p>
            )}
            <div className={s.people}>
              {leaders.map((person, i) =>
                person ? (
                  <div
                    key={i}
                    className={s.person}
                    data-tina-field={tinaField(person)}
                  >
                    <div className={s.face}>
                      {person.photo && (
                        <Image
                          src={person.photo}
                          alt={person.name ?? "Leadership photo"}
                          fill
                          sizes="220px"
                        />
                      )}
                    </div>
                    <h3>{person.name}</h3>
                    {person.role && <p className={s.role}>{person.role}</p>}
                    {person.bio && <p className={s.bio}>{person.bio}</p>}
                  </div>
                ) : null,
              )}
            </div>
          </div>
        </section>
      )}

      {/* ───────── GET INVOLVED ───────── */}
      {about.contactCta && (
        <GetInvolvedBand cta={about.contactCta} settings={props.settings} />
      )}
    </div>
  );
}
