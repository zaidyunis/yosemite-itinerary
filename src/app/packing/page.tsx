import { PageHeader } from "@/components/PageHeader";
import { PackingList } from "@/components/PackingList";

export default function PackingPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <PageHeader
        eyebrow="don't forget the socks"
        title="Packing"
        description="Checks stay on this device (localStorage). Each phone keeps its own list — perfect for four people packing in parallel."
      />
      <PackingList />
    </main>
  );
}
