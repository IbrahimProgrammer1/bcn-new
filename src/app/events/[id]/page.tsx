import SiteShell from "@/components/SiteShell";
import EventDetailClient from "@/components/events/EventDetailClient";
import { EVENTS } from "@/data/college";

export async function generateStaticParams() {
  return [
    ...EVENTS.map((e) => ({ id: e.slug })),
    ...EVENTS.map((e) => ({ id: e.id })),
  ];
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <SiteShell>
      <EventDetailClient eventParam={id} />
    </SiteShell>
  );
}
