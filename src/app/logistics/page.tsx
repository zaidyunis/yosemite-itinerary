import { PageHeader } from "@/components/PageHeader";
import { WeatherPanel } from "@/components/WeatherPanel";
import { lodging } from "@/data/lodging";
import { trip } from "@/data/trip";
import { formatDayLabel } from "@/lib/dates";

export default function LogisticsPage() {
  return (
    <main className="mx-auto max-w-[1200px] px-6 pb-24 md:px-8">
      <PageHeader label="05 / Stay" title="Logistics" />

      <div className="grid gap-12 md:grid-cols-2">
        {lodging.map((spot) => (
          <section key={spot.id} className="border-t border-line pt-8">
            <p className="label">
              {spot.region === "yosemite" ? "Yosemite" : "Tahoe"}
            </p>
            <h2 className="font-display mt-3 text-3xl tracking-tight text-ink">
              {spot.name}
            </h2>
            <p className="mt-2 text-sm text-sage">Hosted by {spot.host}</p>

            <dl className="mt-8 space-y-5 text-sm">
              <div>
                <dt className="label">Address</dt>
                <dd className="mt-2">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(spot.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline"
                  >
                    {spot.address}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="label">Check-in</dt>
                <dd className="mt-2">
                  {formatDayLabel(spot.checkIn)} · {spot.checkInTime}
                </dd>
              </div>
              <div>
                <dt className="label">Checkout</dt>
                <dd className="mt-2">
                  {formatDayLabel(spot.checkOut)} · {spot.checkOutTime}
                </dd>
              </div>
              <div>
                <dt className="label">Notes</dt>
                <dd className="mt-2 text-sage">{spot.notes}</dd>
              </div>
            </dl>
          </section>
        ))}
      </div>

      <section className="mt-24 border-t border-line pt-16">
        <p className="label">Weather</p>
        <h2 className="font-display mt-3 mb-8 text-3xl tracking-tight">
          Forecast
        </h2>
        <WeatherPanel />
      </section>

      <section className="mt-24 border-t border-line pt-12">
        <p className="label">Field notes</p>
        <ul className="measure mt-6 space-y-3 text-sage">
          <li>
            Start in {trip.startCity}. Crew: {trip.crew.join(", ")}.
          </li>
          <li>No food left in the car overnight in Yosemite.</li>
          <li>Busy Tahoe lots fill early. Have a backup beach.</li>
          <li>Emergency: 911</li>
        </ul>
      </section>
    </main>
  );
}
