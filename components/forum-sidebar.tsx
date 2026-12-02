import Link from "next/link";
import type { SiteSettingsQuery } from "@/tina/__generated__/types";
import u from "./updates.module.css";

/**
 * Sidebar for the Updates pages: next forum (from Site Settings),
 * an About blurb, and social links.
 */
export default function ForumSidebar({
  settings,
  showAbout = true,
  sticky = false,
}: {
  settings: SiteSettingsQuery["siteSettings"];
  showAbout?: boolean;
  sticky?: boolean;
}) {
  const address = [settings.address?.line1, settings.address?.line2]
    .filter(Boolean)
    .join(", ");
  return (
    <aside
      className={sticky ? u.sticky : undefined}
      aria-label="More from NBUF-KC"
    >
      <div className={`${u.sideCard} ${u.scRed}`}>
        <p className={u.scKicker}>Every Month · Free</p>
        <p className={u.scBig}>Next Liberation Forum</p>
        <p>
          {settings.nextForumDate}
          {address && (
            <>
              <br />
              {address}
            </>
          )}
        </p>
        <Link href="/contact" className={u.scButton}>
          Get Details
        </Link>
      </div>

      {showAbout && (
        <div className={`${u.sideCard} ${u.scBlack}`}>
          <h3>About NBUF-KC</h3>
          <p>
            {settings.tagline ||
              "A chapter of the National Black United Front."}
          </p>
          <Link href="/about" className={u.scLink}>
            Our story →
          </Link>
        </div>
      )}

      {(settings.social?.facebook || settings.social?.instagram) && (
        <div className={`${u.sideCard} ${u.scLine}`}>
          <h3>Follow Along</h3>
          <p>Get updates as they happen.</p>
          <div className={u.outline}>
            {settings.social?.facebook && (
              <a
                href={settings.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook
              </a>
            )}
            {settings.social?.instagram && (
              <a
                href={settings.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            )}
          </div>
        </div>
      )}
    </aside>
  );
}
