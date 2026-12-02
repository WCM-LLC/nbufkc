import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import client from "@/tina/__generated__/client";
import PageBanner from "@/components/page-banner";
import GetInvolvedBand from "@/components/get-involved-band";
import h from "@/components/home-content.module.css";
import p from "@/components/pages.module.css";

export const metadata: Metadata = {
  title: "Partners",
  description:
    "Organizations the National Black United Front – Kansas City works alongside.",
  alternates: { canonical: "/partners" },
};

const icon = (d: React.ReactNode) => (
  <svg
    width="30"
    height="30"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {d}
  </svg>
);

export default async function PartnersPage() {
  const [res, settingsRes, homeRes] = await Promise.all([
    client.queries.partnerConnection(),
    client.queries.siteSettings({ relativePath: "index.json" }),
    client.queries.home({ relativePath: "index.json" }),
  ]);
  const settings = settingsRes.data.siteSettings;
  const partners = (res.data.partnerConnection.edges ?? [])
    .map((e) => e?.node)
    .filter((n): n is NonNullable<typeof n> => Boolean(n))
    .sort((a, b) => {
      const ao = a.order ?? 9999;
      const bo = b.order ?? 9999;
      if (ao !== bo) return ao - bo;
      return (a.name ?? "").localeCompare(b.name ?? "");
    });

  return (
    <div className={`${h.page} -mb-16`}>
      <PageBanner
        banner={settings.partnersPage}
        crumb="Partners"
        fallbackHeading="Our Partners"
      />

      <section className={p.sec}>
        <div className={h.wrap}>
          <div className={p.secHead}>
            <div>
              <p className={h.kicker}>Working Together</p>
              <h2 className={h.title}>Organizations we stand with</h2>
            </div>
            <p>
              Each partner strengthens the work of self-determination and
              liberation in Kansas City and across the diaspora.
            </p>
          </div>

          {partners.length === 0 ? (
            <p className={p.empty}>
              Partner organizations will be listed here soon.
            </p>
          ) : (
            <ul
              className={p.pgrid}
              role="list"
              style={{ padding: 0, margin: 0 }}
            >
              {partners.map((partner) => (
                <li key={partner._sys.filename} className={p.pcard}>
                  <div className={p.plogo}>
                    {partner.logo ? (
                      <Image
                        src={partner.logo}
                        alt={`${partner.name} logo`}
                        fill
                        sizes="360px"
                      />
                    ) : (
                      <span className={p.mono} aria-hidden="true">
                        {(partner.name ?? "?").trim().charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div className={p.pbody}>
                    <h3>{partner.name}</h3>
                    {partner.blurb && <p>{partner.blurb}</p>}
                    {partner.url && (
                      <a
                        href={partner.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Visit website →
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className={p.why} aria-labelledby="why-title">
        <div className={`${h.wrap} ${p.whyGrid}`}>
          <div>
            <p className={p.whyKicker}>Partner With Us</p>
            <h2 id="why-title">
              Stronger <span className={p.whyAccent}>together</span>
            </h2>
            <Link href="/contact" className={`${h.btn} ${h.btnRed}`}>
              Become a Partner
            </Link>
          </div>
          <div className={p.ways}>
            <div>
              {icon(
                <>
                  <path d="M7 11l3-3 4 1 3-3 4 4-5 5-3-1-2 2-4-1z" />
                  <path d="M3 10l4 1M10 16l-2 2M13 17l-2 2" />
                </>,
              )}
              <b>Co-host</b>
              <p>Bring a Liberation Forum or event to your community.</p>
            </div>
            <div>
              {icon(<path d="M4 5h16v10H9l-5 4z" />)}
              <b>Share</b>
              <p>Spread the word about each other&apos;s programs.</p>
            </div>
            <div>
              {icon(
                <>
                  <circle cx="9" cy="8" r="3" />
                  <circle cx="17" cy="9" r="2.4" />
                  <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.5c3 0 6 1.8 6 5.5" />
                </>,
              )}
              <b>Organize</b>
              <p>Work side by side on campaigns that matter.</p>
            </div>
          </div>
        </div>
      </section>

      {homeRes.data.home.contactCta && (
        <GetInvolvedBand
          cta={homeRes.data.home.contactCta}
          settings={settings}
        />
      )}
    </div>
  );
}
