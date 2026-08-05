"use client";

import dynamic from "next/dynamic";

const TripMap = dynamic(
  () => import("@/components/TripMap").then((m) => m.TripMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[60vh] min-h-[360px] items-center justify-center border-2 border-ink/20 bg-paper-warm/60">
        <p className="font-stamp text-2xl text-stamp">Unfolding the atlas…</p>
      </div>
    ),
  },
);

export function MapPageClient() {
  return <TripMap />;
}
