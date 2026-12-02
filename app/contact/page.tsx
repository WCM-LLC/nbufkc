import type { Metadata } from "next";
import client from "@/tina/__generated__/client";
import ContactForm from "@/components/contact-form";
import PageBanner from "@/components/page-banner";
import h from "@/components/home-content.module.css";
import p from "@/components/pages.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the National Black United Front – Kansas City. Visit us at 7714 Prospect Ave., Kansas City, MO.",
  alternates: { canonical: "/contact" },
};

const icon = (d: React.ReactNode) => (
  <svg
    width="32"
    height="32"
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

export default async function ContactPage() {
  const settings = (
    await client.queries.siteSettings({ relativePath: "index.json" })
  ).data.siteSettings;

  const addressText =
    [settings.address?.line1, settings.address?.line2]
      .filter(Boolean)
      .join(", ") || "7714 Prospect Ave, Kansas City, MO";
  const addressQuery = encodeURIComponent(addressText);
  const mapSrc =
    settings.address?.mapEmbedUrl ||
    `https://www.google.com/maps?q=${addressQuery}&output=embed`;
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${addressQuery}`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${addressQuery}`;

  return (
    <div className={`${h.page} -mb-16`}>
      <PageBanner
        banner={settings.contactPage}
        crumb="Contact"
        fallbackHeading="Contact Us"
      />

      {/* Visit / Call / Email tiles (from Site Settings) */}
      <section className={p.tiles3} aria-label="Ways to reach us">
        <a
          className={`${p.tile3} ${p.cRed}`}
          href={mapsLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          {icon(
            <>
              <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" />
              <circle cx="12" cy="9" r="2.5" />
            </>,
          )}
          <b>Visit</b>
          <span>
            {settings.address?.line1}
            {settings.address?.line2 && (
              <>
                <br />
                {settings.address.line2}
              </>
            )}
          </span>
        </a>
        {settings.phone ? (
          <a
            className={`${p.tile3} ${p.cBlack}`}
            href={`tel:${settings.phone}`}
          >
            {icon(
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
            )}
            <b>Call</b>
            <span>{settings.phone}</span>
          </a>
        ) : (
          <div className={`${p.tile3} ${p.cBlack}`} />
        )}
        {settings.email ? (
          <a
            className={`${p.tile3} ${p.cGreen}`}
            href={`mailto:${settings.email}`}
          >
            {icon(
              <>
                <rect x="3" y="5" width="18" height="14" rx="1" />
                <path d="M3 7l9 6 9-6" />
              </>,
            )}
            <b>Email</b>
            <span>{settings.email}</span>
          </a>
        ) : (
          <div className={`${p.tile3} ${p.cGreen}`} />
        )}
      </section>

      <section className={p.sec}>
        <div className={`${h.wrap} ${p.cgrid}`}>
          <div className={p.formcard}>
            <p className={h.kicker}>Send a Message</p>
            <h2>
              We&apos;d love to <span className={p.formAccent}>hear</span> from
              you
            </h2>
            <p className={p.formSub}>
              Fill out the form and someone from NBUF-KC will get back to you.
            </p>
            <ContactForm />
          </div>

          <div>
            <h3 className={p.sideTitle}>Find Us</h3>
            <div className={p.map}>
              <iframe
                title="Map to NBUF-KC"
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              {settings.address?.line1 && (
                <div className={p.pin}>
                  <b>NBUF-KC</b>
                  {settings.address.line1}
                </div>
              )}
            </div>
            <a
              className={p.dirs}
              href={directions}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions →
            </a>

            {(settings.hours || settings.nextForumDate) && (
              <div className={p.hours}>
                <h3 className={p.sideTitle}>Hours</h3>
                <dl>
                  {settings.hours && (
                    <>
                      <dt>Office</dt>
                      <dd>{settings.hours}</dd>
                    </>
                  )}
                  {settings.nextForumDate && (
                    <>
                      <dt>Forum</dt>
                      <dd>Next: {settings.nextForumDate}</dd>
                    </>
                  )}
                </dl>
              </div>
            )}

            <div className={p.forumbox}>
              <p className={p.forumKicker}>Every Month · Free</p>
              <p className={p.forumBig}>Liberation Forum</p>
              <p>Free and open to the public. Everyone is welcome.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
