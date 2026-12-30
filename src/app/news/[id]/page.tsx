import { Suspense } from "react";
import SiteShell from "@/components/SiteShell";
import NewsDetailClient from "@/components/news/NewsDetailClient";

function NewsDetailSkeleton() {
  return (
    <div className="min-h-[65vh] bg-[#FAF9FC]">
      <section className="border-b border-[#151126]/10 pt-14 pb-12 sm:pt-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="h-7 w-40 animate-pulse rounded-full bg-[#151126]/8" />
          <div className="mt-6 h-12 max-w-3xl animate-pulse rounded-2xl bg-[#151126]/10 sm:h-16" />
          <div className="mt-5 h-6 max-w-2xl animate-pulse rounded-xl bg-[#151126]/8" />
        </div>
      </section>
      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="aspect-[16/9] w-full animate-pulse rounded-3xl bg-[#151126]/8" />
        </div>
      </section>
    </div>
  );
}

async function NewsDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <NewsDetailClient articleParam={id} />;
}

export default function NewsDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <SiteShell>
      <Suspense fallback={<NewsDetailSkeleton />}>
        <NewsDetailContent params={params} />
      </Suspense>
    </SiteShell>
  );
}
