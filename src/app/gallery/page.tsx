import { PageHeader } from "@/components/PageHeader";
import { GalleryClient } from "@/components/GalleryClient";

export default function GalleryPage() {
  return (
    <main className="mx-auto max-w-[1200px] px-6 pb-24 md:px-8">
      <PageHeader label="03 / Film" title="Gallery" />
      <GalleryClient />
    </main>
  );
}
