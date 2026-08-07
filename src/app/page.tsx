import Link from "next/link";
import Image from "next/image";
import { lodging } from "@/data/lodging";
import { trip } from "@/data/trip";
import { formatRange } from "@/lib/dates";

const chapters = [
  {
    href: "/itinerary",
    label: "01 / Route",
    title: "Itinerary",
    copy: "Day by day from Irvine to the Sierra.",
    image:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1200&q=80",
    alt: "Yosemite valley vista",
  },
  {
    href: "/map",
    label: "02 / Ground",
    title: "Map",
    copy: "Lodging, trailheads, and stops.",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
    alt: "Alpine lake shoreline",
  },
  {
    href: "/gallery",
    label: "03 / Film",
    title: "Gallery",
    copy: "Mood board and trip roll.",
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
    alt: "Sunlight through pine forest",
  },
];

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="hero-grain relative min-h-[100svh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1515404929826-76fff9fef6fe?auto=format&fit=crop&w=2000&q=80"
          alt="El Capitan in Yosemite Valley"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/15 to-ink/20" />
        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1200px] flex-col justify-end px-6 pb-16 pt-28 md:px-8 md:pb-24">
          <p className="animate-rise label text-bone/80">
            Aug 8–13, 2026 · {trip.crew.join(" · ")}
          </p>
          <h1
            className="animate-rise font-display mt-4 max-w-xl text-6xl text-bone md:text-8xl"
            style={{ animationDelay: "60ms" }}
          >
            YoseTahoe
          </h1>
          <Link
            href="/itinerary"
            className="animate-rise link-underline mt-8 w-fit text-sm text-bone"
            style={{ animationDelay: "120ms" }}
          >
            Open itinerary
          </Link>
        </div>
      </section>

      {/* Statement */}
      <section className="section-pad px-6 md:px-8">
        <p className="animate-rise mx-auto max-w-2xl text-center font-display text-3xl leading-[1.15] tracking-tight text-ink md:text-5xl">
          Four days in granite and alpine water. Irvine to the Outpost, then north to Tahoe Vista.
        </p>
        <p className="label mx-auto mt-8 text-center">
          {formatRange(trip.startDate, trip.endDate)}
        </p>
      </section>

      {/* Chapters */}
      <section className="border-t border-line bg-sand/50 section-pad">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-6 md:grid-cols-3 md:gap-8 md:px-8">
          {chapters.map((chapter, i) => (
            <Link
              key={chapter.href}
              href={chapter.href}
              className="animate-rise group block"
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={chapter.image}
                  alt={chapter.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <p className="label mt-5">{chapter.label}</p>
              <h2 className="font-display mt-2 text-3xl tracking-tight text-ink">
                {chapter.title}
              </h2>
              <p className="mt-2 text-sage">{chapter.copy}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Forest band */}
      <section className="bg-forest px-6 py-24 text-bone md:px-8 md:py-32">
        <blockquote className="mx-auto max-w-3xl text-center font-display text-3xl leading-[1.15] tracking-tight md:text-5xl">
          Leave no food in the car. Arrive early for parking. Share the driving.
        </blockquote>
      </section>

      {/* Editorial row — lodging */}
      <section className="section-pad">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 md:grid-cols-12 md:gap-12 md:px-8">
          <div className="relative aspect-[4/5] md:col-span-7 md:aspect-[5/4]">
            <Image
              src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=80"
              alt="Alpine mountains and lake"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 58vw"
            />
          </div>
          <div className="md:col-span-5">
            <p className="label">04 / Bases</p>
            <h2 className="font-display mt-3 text-4xl tracking-tight text-ink md:text-5xl">
              Two stays
            </h2>
            <ul className="mt-8 space-y-8">
              {lodging.map((spot) => (
                <li key={spot.id} className="border-t border-line pt-6">
                  <p className="label">
                    {spot.region === "yosemite" ? "Yosemite" : "Tahoe"}
                  </p>
                  <p className="mt-2 text-xl text-ink">{spot.name}</p>
                  <p className="mt-1 text-sm text-sage">{spot.address}</p>
                  <p className="mt-2 text-sm text-ink">
                    In {spot.checkInTime.toLowerCase()} · Out{" "}
                    {spot.checkOutTime.toLowerCase()}
                  </p>
                </li>
              ))}
            </ul>
            <Link href="/logistics" className="link-underline mt-8 inline-block text-sm">
              Full logistics
            </Link>
          </div>
        </div>
      </section>

      {/* Secondary links row */}
      <section className="topo-bg border-t border-line bg-sand/40 section-pad">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-6 md:flex-row md:items-end md:justify-between md:px-8">
          <div>
            <p className="label">Also</p>
            <h2 className="font-display mt-3 text-4xl tracking-tight">
              Calendar & packing
            </h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/calendar" className="btn-ghost">
              Calendar
            </Link>
            <Link href="/packing" className="btn-ghost">
              Packing
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
