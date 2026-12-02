import type { Metadata } from "next";
import client from "@/tina/__generated__/client";
import UpdatesList from "@/components/updates-list";
import PageBanner from "@/components/page-banner";
import GetInvolvedBand from "@/components/get-involved-band";
import { readTime } from "@/lib/read-time";
import h from "@/components/home-content.module.css";

export const metadata: Metadata = {
  title: "Updates",
  description:
    "News, announcements, and updates from the National Black United Front – Kansas City.",
  alternates: { canonical: "/updates" },
};

export default async function UpdatesPage() {
  const [res, settingsRes, homeRes] = await Promise.all([
    client.queries.updateConnection({ sort: "date" }),
    client.queries.siteSettings({ relativePath: "index.json" }),
    client.queries.home({ relativePath: "index.json" }),
  ]);
  const settings = settingsRes.data.siteSettings;
  const banner = settings.updatesPage;

  const posts = (res.data.updateConnection.edges ?? [])
    .map((e) => e?.node)
    .filter((n): n is NonNullable<typeof n> => Boolean(n))
    .filter((n) => !n.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1)) // newest first
    .map((n) => ({
      slug: n._sys.filename,
      title: n.title,
      date: n.date,
      excerpt: n.excerpt ?? null,
      coverImage: n.coverImage ?? null,
      readTime: readTime(n.body),
    }));

  return (
    <div className={`${h.page} -mb-16`}>
      <PageBanner banner={banner} crumb="Updates" fallbackHeading="Updates" />

      <UpdatesList posts={posts} settings={settings} />

      {homeRes.data.home.contactCta && (
        <GetInvolvedBand
          cta={homeRes.data.home.contactCta}
          settings={settings}
        />
      )}
    </div>
  );
}
