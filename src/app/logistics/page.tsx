import { PageHeader } from "@/components/PageHeader";
import { WeatherPanel } from "@/components/WeatherPanel";
import { lodging } from "@/data/lodging";
import { trip } from "@/data/trip";
import { formatDayLabel } from "@/lib/dates";

export default function LogisticsPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <PageHeader
        eyebrow="keys, codes, vibes"
        title="Logistics"
        description="Lodging facts, check-in windows, and weather for both bases. Keep screenshots of Airbnb messages handy offline."
      />

      <div className="space-y-8">
        {lodging.map((spot, index) => (
          <section
            key={spot.id}
            className="animate-journal map-fold border border-ink/10 bg-paper-warm/70 p-6"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <p className="font-display text-xs tracking-[0.2em] text-lake">
              {spot.region === "yosemite" ? "Yosemite base" : "Tahoe base"}
            </p>
            <h2 className="font-display mt-2 text-3xl tracking-[0.08em] text-pine">
              {spot.name}
            </h2>
            <p className="font-stamp mt-1 text-2xl text-stamp">
              hosted by {spot.host}
            </p>
            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="font-display text-[11px] tracking-[0.16em] text-granite">
                  Address
                </dt>
                <dd className="mt-1">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(spot.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink underline decoration-lake/40 underline-offset-2"
                  >
                    {spot.address}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-display text-[11px] tracking-[0.16em] text-granite">
                  Check-in
                </dt>
                <dd className="mt-1">
                  {formatDayLabel(spot.checkIn)} · {spot.checkInTime}
                </dd>
              </div>
              <div>
                <dt className="font-display text-[11px] tracking-[0.16em] text-granite">
                  Checkout
                </dt>
                <dd className="mt-1">
                  {formatDayLabel(spot.checkOut)} · {spot.checkOutTime}
                </dd>
              </div>
              <div>
                <dt className="font-display text-[11px] tracking-[0.16em] text-granite">
                  Notes
                </dt>
                <dd className="mt-1 text-ink-soft">{spot.notes}</dd>
              </div>
            </dl>
          </section>
        ))}
      </div>

      <section className="mt-14">
        <h2 className="font-display mb-4 text-3xl tracking-[0.1em] text-pine">
          Weather desks
        </h2>
        <WeatherPanel />
      </section>

      <section className="animate-journal mt-14 border border-ink/10 bg-pine px-6 py-6 text-paper-warm">
        <h2 className="font-display text-xl tracking-[0.12em]">
          Quick notes
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-paper-warm/90">
          <li>
            Starting from {trip.startCity}. Yosemite first, Tahoe second, home
            Thursday.
          </li>
          <li>
            Never leave food or scented stuff in the car overnight in Yosemite.
          </li>
          <li>
            Sand Harbor and popular Tahoe lots can need early arrival or timed
            entry — have a beach backup.
          </li>
          <li>
            Emergency: 911 · Yosemite emergency in-park also via rangers /
            visitor centers.
          </li>
        </ul>
      </section>
    </main>
  );
}
