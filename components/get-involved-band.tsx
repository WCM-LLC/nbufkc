"use client";

import Link from "next/link";
import { tinaField } from "tinacms/dist/react";
import type { SiteSettingsQuery } from "@/tina/__generated__/types";
import s from "./home-content.module.css";

type Cta = {
  scriptLine?: string | null;
  heading?: string | null;
  body?: string | null;
};

/**
 * Black "Get Involved" band with the green and red circle patterns.
 * Used at the bottom of the homepage and the About page.
 * Social links come from Site Settings.
 */
export default function GetInvolvedBand({
  cta,
  settings,
}: {
  // Tina content object (used for click-to-edit in /admin)
  cta: Cta & Record<string, unknown>;
  settings: SiteSettingsQuery["siteSettings"];
}) {
  return (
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
          {cta.scriptLine && (
            <span
              className={s.involveScript}
              data-tina-field={tinaField(cta, "scriptLine")}
            >
              {cta.scriptLine}
            </span>
          )}
          <span data-tina-field={tinaField(cta, "heading")}>{cta.heading}</span>
        </h2>
        {cta.body && (
          <p className={s.involveBody} data-tina-field={tinaField(cta, "body")}>
            {cta.body}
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
  );
}
