import { PageHeader } from "@/components/PageHeader";
import { MapPageClient } from "@/components/MapPageClient";

export default function MapPage() {
  return (
    <main className="mx-auto max-w-[1200px] px-6 pb-24 md:px-8">
      <PageHeader
        label="02 / Ground"
        title="Map"
        detail="Filter by type or day. Open a pin in Google Maps."
      />
      <MapPageClient />
    </main>
  );
}
