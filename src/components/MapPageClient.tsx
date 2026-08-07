"use client";

import dynamic from "next/dynamic";

const TripMap = dynamic(
  () => import("@/components/TripMap").then((m) => m.TripMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[60vh] min-h-[360px] items-center justify-center border border-line bg-sand/40">
        <p className="label">Loading map</p>
      </div>
    ),
  },
);

export function MapPageClient() {
  return <TripMap />;
}
