import SiteShell from "@/components/SiteShell";
import EventsListingClient from "@/components/events/EventsListingClient";

export default function EventsPage() {
  return (
    <SiteShell>
      <EventsListingClient />
    </SiteShell>
  );
}
