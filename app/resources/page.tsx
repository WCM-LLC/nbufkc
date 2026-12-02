import type { Metadata } from "next";
import Image from "next/image";
import client from "@/tina/__generated__/client";
import PageBanner from "@/components/page-banner";
import ResourceList from "@/components/resource-list";
import GetInvolvedBand from "@/components/get-involved-band";
import h from "@/components/home-content.module.css";
import p from "@/components/pages.module.css";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Documents, flyers, and materials from the National Black United Front – Kansas City.",
  alternates: { canonical: "/resources" },
};

// Background photo for the "Follow NBUF-KC" band (shown in green tint).
const FOLLOW_PHOTO =
  "https://images.pexels.com/photos/33636663/pexels-photo-33636663.jpeg?auto=compress&cs=tinysrgb&w=1800";

/** Readable handle from a profile URL, e.g. "@nationalblackunitedfront_kc". */
const handle = (url: string, at = true) => {
  const last = url.replace(/\/+$/, "").split("/").pop() ?? url;
  return at ? `@${last}` : url.replace(/^https?:\/\/(www\.)?/, "");
};

export default async function ResourcesPage() {
  const [res, settingsRes, homeRes] = await Promise.all([
    client.queries.resourceConnection(),
    client.queries.siteSettings({ relativePath: "index.json" }),
    client.queries.home({ relativePath: "index.json" }),
  ]);
  const settings = settingsRes.data.siteSettings;
  const social = settings.social;

  const items = (res.data.resourceConnection.edges ?? [])
    .map((e) => e?.node)
    .filter((n): n is NonNullable<typeof n> => Boolean(n))
    .sort((a, b) => {
      const ao = a.order ?? 9999;
      const bo = b.order ?? 9999;
      if (ao !== bo) return ao - bo;
      return (a.title ?? "").localeCompare(b.title ?? "");
    })
    .map((r) => ({
      id: r._sys.filename,
      title: r.title,
      description: r.description ?? null,
      file: r.file ?? null,
      type: r.type ?? null,
    }));

  return (
    <div className={`${h.page} -mb-16`}>
      <PageBanner
        banner={settings.resourcesPage}
        crumb="Resources"
        fallbackHeading="Resources"
      />

      <section className={p.sec}>
        <div className={h.wrap}>
          <div className={p.secHead}>
            <div>
              <p className={h.kicker}>Downloads</p>
              <h2 className={h.title}>Materials &amp; reading</h2>
            </div>
            <p>
              Flyers, documents, and recommended reading — free to download,
              print, and share.
            </p>
          </div>
          <ResourceList items={items} />
        </div>
      </section>

      {(social?.instagram || social?.facebook) && (
        <section className={p.follow} aria-labelledby="follow-title">
          <div className={p.followBg} aria-hidden="true">
            <Image src={FOLLOW_PHOTO} alt="" fill sizes="100vw" />
          </div>
          <div className={`${h.wrap} ${p.followInner}`}>
            <div>
              <p className={h.kicker} style={{ color: "#cdebd7" }}>
                Stay Connected
              </p>
              <h2 id="follow-title">
                <span className={p.followScript}>See the work</span>
                Follow NBUF-KC
              </h2>
              <p className={p.followText}>
                See photos and updates from our events and organizing.
              </p>
            </div>
            <div className={p.sbtns}>
              {social?.instagram && (
                <a
                  className={p.sbtn}
                  href={social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                  </svg>
                  <span>
                    Instagram<small>{handle(social.instagram)}</small>
                  </span>
                </a>
              )}
              {social?.facebook && (
                <a
                  className={p.sbtn}
                  href={social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    aria-hidden="true"
                  >
                    <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />
                  </svg>
                  <span>
                    Facebook<small>{handle(social.facebook, false)}</small>
                  </span>
                </a>
              )}
            </div>
          </div>
        </section>
      )}

      {homeRes.data.home.contactCta && (
        <GetInvolvedBand
          cta={homeRes.data.home.contactCta}
          settings={settings}
        />
      )}
    </div>
  );
}
