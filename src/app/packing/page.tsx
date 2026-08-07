import { PageHeader } from "@/components/PageHeader";
import { PackingList } from "@/components/PackingList";

export default function PackingPage() {
  return (
    <main className="mx-auto max-w-[720px] px-6 pb-24 md:px-8">
      <PageHeader
        label="07 / Kit"
        title="Packing"
        detail="Checks stay on this device."
      />
      <PackingList />
    </main>
  );
}
