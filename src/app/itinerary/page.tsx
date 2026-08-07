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
    <main className="mx-auto max-w-[1200px] px-6 pb-24 md:px-8">
      <PageHeader
        label="01 / Route"
        title="Itinerary"
        detail="Six days. Edit the plan in src/data/itinerary.ts when things change."
      />

      <ol className="mx-auto max-w-2xl space-y-16">
        {itinerary.map((day, index) => (
          <li key={day.date} className="animate-rise">
            <p className="label">
              {String(index + 1).padStart(2, "0")} / {formatDayLabel(day.date)}
            </p>
            <h2 className="font-display mt-3 text-3xl tracking-tight text-ink md:text-4xl">
              {day.title}
            </h2>
            <p className="measure mt-3 text-sage">{day.summary}</p>

            <div className="mt-8 space-y-6 border-t border-line">
              {day.blocks.map((block) => {
                const pin = block.mapPinId
                  ? pins.find((p) => p.id === block.mapPinId)
                  : null;
                return (
                  <article
                    key={`${day.date}-${block.period}`}
                    className="border-b border-line py-6"
                  >
                    <p className="label">{periodLabel[block.period]}</p>
                    <h3 className="mt-2 text-xl text-ink">{block.title}</h3>
                    <p className="mt-2 text-sage">{block.detail}</p>
                    {pin ? (
                      <Link
                        href="/map"
                        className="link-underline mt-3 inline-block text-sm text-ink"
                      >
                        {pin.label}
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
