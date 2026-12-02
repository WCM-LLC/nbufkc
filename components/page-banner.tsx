import Image from "next/image";
import Link from "next/link";
import u from "./updates.module.css";

type Banner =
  | {
      scriptLine?: string | null;
      heading?: string | null;
      subheading?: string | null;
      bannerImage?: string | null;
    }
  | null
  | undefined;

/**
 * Photo banner at the top of the Updates, Partners, Resources and Contact pages.
 * Text and photo are edited in /admin → Site Settings → "<Page> Page Banner".
 */
export default function PageBanner({
  banner,
  crumb,
  fallbackHeading,
}: {
  banner: Banner;
  crumb: string;
  fallbackHeading: string;
}) {
  return (
    <section className={u.banner} aria-labelledby="page-title">
      {banner?.bannerImage && (
        <Image src={banner.bannerImage} alt="" fill priority sizes="100vw" />
      )}
      <div className={u.shade} aria-hidden="true" />
      <div className={u.bannerCopy}>
        <p className={u.crumb}>
          <Link href="/">Home</Link> &nbsp;/&nbsp; {crumb}
        </p>
        <h1 id="page-title" className={u.bannerTitle}>
          {banner?.scriptLine && (
            <span className={u.bannerScript}>{banner.scriptLine}</span>
          )}
          {banner?.heading || fallbackHeading}
        </h1>
        {banner?.subheading && (
          <p className={u.bannerSub}>{banner.subheading}</p>
        )}
      </div>
    </section>
  );
}
