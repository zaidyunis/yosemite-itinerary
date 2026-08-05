"use client";

import { useEffect, useMemo, useState } from "react";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import { pins, pinTypeLabels, type PinType } from "@/data/pins";
import { formatShortDate } from "@/lib/dates";

const typeGlyph: Record<PinType, string> = {
  lodging: "⌂",
  hike: "▲",
  food: "◉",
  viewpoint: "◎",
  drive: "→",
};

function makeIcon(type: PinType) {
  return L.divIcon({
    className: "",
    html: `<div class="yt-pin yt-pin--${type} animate-pin">${typeGlyph[type]}</div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -14],
  });
}

function FitBounds({ ids }: { ids: string[] }) {
  const map = useMap();
  const key = ids.slice().sort().join(",");

  useEffect(() => {
    const filtered = pins.filter((p) => ids.includes(p.id));
    if (filtered.length === 0) return;
    const bounds = L.latLngBounds(filtered.map((p) => [p.lat, p.lng]));
    map.fitBounds(bounds.pad(0.18));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- key captures ids
  }, [map, key]);

  return null;
}

const allTypes = Object.keys(pinTypeLabels) as PinType[];
const allDays = Array.from(
  new Set(pins.flatMap((p) => p.dayTags)),
).sort();

export function TripMap() {
  const [typeFilter, setTypeFilter] = useState<PinType | "all">("all");
  const [dayFilter, setDayFilter] = useState<string | "all">("all");

  const visible = useMemo(() => {
    return pins.filter((pin) => {
      const typeOk = typeFilter === "all" || pin.type === typeFilter;
      const dayOk =
        dayFilter === "all" || pin.dayTags.includes(dayFilter);
      return typeOk && dayOk;
    });
  }, [typeFilter, dayFilter]);

  const icons = useMemo(() => {
    const map = {} as Record<PinType, L.DivIcon>;
    for (const t of allTypes) map[t] = makeIcon(t);
    return map;
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <FilterChip
          active={typeFilter === "all"}
          onClick={() => setTypeFilter("all")}
        >
          All
        </FilterChip>
        {allTypes.map((type) => (
          <FilterChip
            key={type}
            active={typeFilter === type}
            onClick={() => setTypeFilter(type)}
          >
            {pinTypeLabels[type]}
          </FilterChip>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <FilterChip
          active={dayFilter === "all"}
          onClick={() => setDayFilter("all")}
        >
          Every day
        </FilterChip>
        {allDays.map((day) => (
          <FilterChip
            key={day}
            active={dayFilter === day}
            onClick={() => setDayFilter(day)}
          >
            {formatShortDate(day)}
          </FilterChip>
        ))}
      </div>

      <div className="animate-journal overflow-hidden border-2 border-ink/20 shadow-[6px_6px_0_rgba(31,61,43,0.2)]">
        <MapContainer
          center={[38.2, -119.6]}
          zoom={6}
          className="h-[60vh] min-h-[360px] w-full"
          scrollWheelZoom
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <FitBounds ids={visible.map((p) => p.id)} />
          {visible.map((pin) => (
            <Marker
              key={pin.id}
              position={[pin.lat, pin.lng]}
              icon={icons[pin.type]}
            >
              <Popup>
                <div className="space-y-1.5 p-0.5">
                  <p className="font-display text-sm tracking-widest text-pine">
                    {pin.label}
                  </p>
                  <p className="text-sm leading-snug text-ink-soft">
                    {pin.description}
                  </p>
                  <a
                    className="inline-block font-display text-[11px] tracking-widest text-lake underline"
                    href={`https://www.google.com/maps/search/?api=1&query=${pin.lat},${pin.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`font-display px-3 py-1.5 text-[11px] tracking-[0.14em] transition-colors ${
        active
          ? "bg-lake text-paper-warm"
          : "border border-ink/15 bg-paper-warm/80 text-ink-soft hover:border-ink/30"
      }`}
    >
      {children}
    </button>
  );
}
