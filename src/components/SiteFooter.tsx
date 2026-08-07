import Link from "next/link";
import { trip } from "@/data/trip";

export function SiteFooter() {
  return (
    <footer className="bg-forest text-bone">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-16 md:grid-cols-3 md:px-8 md:py-20">
        <div>
          <p className="font-display text-2xl tracking-tight">YoseTahoe</p>
          <p className="mt-3 text-sm text-bone/70">
            {trip.tagline}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <Link href="/itinerary" className="text-bone/80 hover:text-bone">
            Itinerary
          </Link>
          <Link href="/map" className="text-bone/80 hover:text-bone">
            Map
          </Link>
          <Link href="/gallery" className="text-bone/80 hover:text-bone">
            Gallery
          </Link>
          <Link href="/calendar" className="text-bone/80 hover:text-bone">
            Calendar
          </Link>
          <Link href="/packing" className="text-bone/80 hover:text-bone">
            Packing
          </Link>
          <Link href="/logistics" className="text-bone/80 hover:text-bone">
            Logistics
          </Link>
        </div>
        <div className="text-sm text-bone/70 md:text-right">
          <p>{trip.crew.join(" · ")}</p>
          <p className="mt-2">Aug 8–13, 2026</p>
        </div>
      </div>
    </footer>
  );
}
