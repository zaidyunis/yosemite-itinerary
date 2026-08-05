import { PageHeader } from "@/components/PageHeader";
import { MapPageClient } from "@/components/MapPageClient";

export default function MapPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <PageHeader
        eyebrow="folded atlas"
        title="Map"
        description="Lodging, hikes, food, viewpoints, and drive anchors. Filter by type or day, then open a pin in Google Maps."
      />
      <MapPageClient />
    </main>
  );
}
