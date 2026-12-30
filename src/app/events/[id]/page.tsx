import { Suspense } from "react";
import SiteShell from "@/components/SiteShell";
import EventDetailClient from "@/components/events/EventDetailClient";

function EventDetailSkeleton() {
  return (
    <div className="min-h-[65vh] bg-[#FAF9FC]">
      <section className="border-b border-[#151126]/10 bg-[#151126] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="h-7 w-44 animate-pulse rounded-full bg-white/10" />
          <div className="mt-6 h-12 max-w-3xl animate-pulse rounded-2xl bg-white/15 sm:h-16" />
          <div className="mt-5 h-6 max-w-2xl animate-pulse rounded-xl bg-white/10" />
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="aspect-[16/9] w-full animate-pulse rounded-3xl bg-[#151126]/8" />
        </div>
      </section>
    </div>
  );
}

async function EventDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <EventDetailClient eventParam={id} />;
}

export default function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <SiteShell>
      <Suspense fallback={<EventDetailSkeleton />}>
        <EventDetailContent params={params} />
      </Suspense>
    </SiteShell>
  );
}
