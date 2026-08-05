import Link from "next/link";
import { WeatherPanel } from "@/components/WeatherPanel";
import { lodging } from "@/data/lodging";
import { trip } from "@/data/trip";
import { formatRange } from "@/lib/dates";

export default function HomePage() {
  return (
    <main>
      <section className="relative min-h-[100svh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(20,38,26,0.35) 0%, rgba(20,38,26,0.55) 45%, rgba(20,38,26,0.88) 100%), url('https://images.unsplash.com/photo-1515404929826-76fff9fef6fe?auto=format&fit=crop&w=2000&q=80')",
          }}
        />
        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-4 pb-16 pt-28 sm:px-6 sm:pb-20">
          <p className="animate-journal font-stamp text-3xl text-film-soft">
            road journal · summer &apos;26
          </p>
          <h1
            className="animate-journal font-display mt-2 text-6xl leading-none tracking-[0.08em] text-paper-warm sm:text-8xl"
            style={{ animationDelay: "80ms" }}
          >
            {trip.name}
          </h1>
          <p
            className="animate-journal mt-4 max-w-md text-lg text-paper-warm/90"
            style={{ animationDelay: "140ms" }}
          >
            {trip.tagline}
          </p>
          <p
            className="animate-journal font-display mt-3 text-sm tracking-[0.2em] text-film-soft"
            style={{ animationDelay: "180ms" }}
          >
            {formatRange(trip.startDate, trip.endDate)} · {trip.partySize}{" "}
            humans
          </p>
          <div
            className="animate-journal mt-8 flex flex-wrap gap-3"
            style={{ animationDelay: "220ms" }}
          >
            <Link
              href="/itinerary"
              className="font-display bg-film px-5 py-3 text-xs tracking-[0.18em] text-ink transition-colors hover:bg-film-soft"
            >
              Open the itinerary
            </Link>
            <Link
              href="/map"
              className="font-display border border-paper-warm/50 px-5 py-3 text-xs tracking-[0.18em] text-paper-warm transition-colors hover:bg-paper-warm/10"
            >
              See the map
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="animate-journal flex flex-wrap items-center justify-between gap-4 border-y border-ink/15 py-6">
          {trip.route.map((stop, i) => (
            <div key={stop.short} className="flex items-center gap-4">
              <div>
                <p className="font-display text-2xl tracking-[0.14em] text-pine">
                  {stop.short}
                </p>
                <p className="font-stamp text-xl text-stamp">{stop.label}</p>
              </div>
              {i < trip.route.length - 1 ? (
                <span className="hidden text-granite-light sm:inline">——</span>
              ) : null}
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="animate-journal" style={{ animationDelay: "100ms" }}>
            <h2 className="font-display text-3xl tracking-[0.1em] text-pine">
              Bases
            </h2>
            <ul className="mt-6 space-y-6">
              {lodging.map((spot) => (
                <li
                  key={spot.id}
                  className="map-fold border-l-4 border-lake pl-4"
                >
                  <p className="font-display text-sm tracking-[0.16em] text-lake">
                    {spot.region === "yosemite" ? "Yosemite" : "Tahoe"}
                  </p>
                  <p className="mt-1 text-xl text-ink">{spot.name}</p>
                  <p className="mt-1 text-ink-soft">{spot.address}</p>
                  <p className="font-stamp mt-2 text-xl text-stamp">
                    in {spot.checkInTime.toLowerCase()} · out{" "}
                    {spot.checkOutTime.toLowerCase()}
                  </p>
                </li>
              ))}
            </ul>
            <Link
              href="/logistics"
              className="font-display mt-6 inline-block text-xs tracking-[0.16em] text-pine underline"
            >
              Full logistics →
            </Link>
          </div>

          <div>
            <h2 className="font-display mb-4 text-3xl tracking-[0.1em] text-pine">
              Skies
            </h2>
            <WeatherPanel compact />
          </div>
        </div>
      </section>
    </main>
  );
}
