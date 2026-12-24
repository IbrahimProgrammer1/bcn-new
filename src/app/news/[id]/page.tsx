import SiteShell from "@/components/SiteShell";
import NewsDetailClient from "@/components/news/NewsDetailClient";
import { NEWS_ARTICLES } from "@/data/college";

export async function generateStaticParams() {
  return [
    ...NEWS_ARTICLES.map((a) => ({ id: a.slug })),
    ...NEWS_ARTICLES.map((a) => ({ id: a.id })),
  ];
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <SiteShell>
      <NewsDetailClient articleParam={id} />
    </SiteShell>
  );
}
