import { PageHeader } from "@/components/PageHeader";
import { GalleryClient } from "@/components/GalleryClient";

export default function GalleryPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <PageHeader
        eyebrow="disposable energy"
        title="Gallery"
        description="Mood board up top, live trip roll below. Upload mid-drive or mid-swim — film grain optional, vibes mandatory."
      />
      <GalleryClient />
    </main>
  );
}
