import type { Metadata } from "next";
import { notFound } from "next/navigation";
import client from "@/tina/__generated__/client";
import UpdateContent from "@/components/update-content";
import { readTime } from "@/lib/read-time";

export async function generateStaticParams() {
  const res = await client.queries.updateConnection();
  return (res.data.updateConnection.edges ?? [])
    .map((e) => e?.node?._sys.filename)
    .filter((slug): slug is string => Boolean(slug))
    .map((slug) => ({ slug }));
}

async function getPost(slug: string) {
  try {
    return await client.queries.update({ relativePath: `${slug}.mdx` });
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Update not found" };
  return {
    title: post.data.update.title,
    description: post.data.update.excerpt ?? undefined,
    alternates: { canonical: `/updates/${slug}` },
    openGraph: {
      title: post.data.update.title,
      description: post.data.update.excerpt ?? undefined,
      type: "article",
      images: post.data.update.coverImage
        ? [{ url: post.data.update.coverImage }]
        : undefined,
    },
  };
}

export default async function UpdateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post || post.data.update.draft) notFound();

  const [settingsRes, homeRes, allRes] = await Promise.all([
    client.queries.siteSettings({ relativePath: "index.json" }),
    client.queries.home({ relativePath: "index.json" }),
    client.queries.updateConnection({ sort: "date" }),
  ]);

  // Two newest other published posts, for "More updates" under the article.
  const morePosts = (allRes.data.updateConnection.edges ?? [])
    .map((e) => e?.node)
    .filter((n): n is NonNullable<typeof n> => Boolean(n))
    .filter((n) => !n.draft && n._sys.filename !== slug)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 2)
    .map((n) => ({
      slug: n._sys.filename,
      title: n.title,
      date: n.date,
      excerpt: n.excerpt ?? null,
      coverImage: n.coverImage ?? null,
      readTime: readTime(n.body),
    }));

  return (
    <UpdateContent
      data={post.data}
      query={post.query}
      variables={post.variables}
      settings={settingsRes.data.siteSettings}
      morePosts={morePosts}
      cta={homeRes.data.home.contactCta ?? null}
    />
  );
}
