import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { itinerary } from "@/data/itinerary";
import { pins } from "@/data/pins";
import { formatDayLabel } from "@/lib/dates";

const periodLabel = {
  morning: "Morning",
  afternoon: "Afternoon",
  evening: "Evening",
} as const;

export default function ItineraryPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <PageHeader
        eyebrow="day by day"
        title="Itinerary"
        description="Seeded defaults — edit src/data/itinerary.ts when plans get sharper. Timed holds live on the calendar."
      />

      <ol className="space-y-12">
        {itinerary.map((day, index) => (
          <li
            key={day.date}
            className="animate-journal relative border-l border-ink/20 pl-6"
            style={{ animationDelay: `${index * 70}ms` }}
          >
            <span className="absolute -left-[5px] top-1 size-2.5 bg-film" />
            <p className="font-display text-xs tracking-[0.2em] text-lake">
              Day {index + 1} · {formatDayLabel(day.date)}
            </p>
            <h2 className="font-display mt-2 text-3xl tracking-[0.06em] text-pine">
              {day.title}
            </h2>
            <p className="mt-2 text-ink-soft">{day.summary}</p>

            <div className="mt-6 space-y-5">
              {day.blocks.map((block) => {
                const pin = block.mapPinId
                  ? pins.find((p) => p.id === block.mapPinId)
                  : null;
                return (
                  <article
                    key={`${day.date}-${block.period}`}
                    className="map-fold bg-paper-warm/50 px-4 py-4"
                  >
                    <p className="font-stamp text-xl text-stamp">
                      {periodLabel[block.period]}
                    </p>
                    <h3 className="mt-1 text-lg font-medium text-ink">
                      {block.title}
                    </h3>
                    <p className="mt-1 leading-relaxed text-ink-soft">
                      {block.detail}
                    </p>
                    {pin ? (
                      <Link
                        href="/map"
                        className="font-display mt-2 inline-block text-[11px] tracking-[0.14em] text-lake underline"
                      >
                        Pin: {pin.label}
                      </Link>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
}
