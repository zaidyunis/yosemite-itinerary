"use client";

import { useEffect, useState } from "react";
import {
  fetchWeather,
  weatherLabel,
  weatherLocations,
  type WeatherBundle,
} from "@/lib/weather";
import { activeRegion, formatShortDate, todayIsoInTz } from "@/lib/dates";

export function WeatherPanel({ compact = false }: { compact?: boolean }) {
  const [yose, setYose] = useState<WeatherBundle | null>(null);
  const [tahoe, setTahoe] = useState<WeatherBundle | null>(null);
  const [error, setError] = useState<string | null>(null);
  const today = todayIsoInTz();
  const focus = activeRegion(today);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [y, t] = await Promise.all([
          fetchWeather(
            weatherLocations.yosemite.lat,
            weatherLocations.yosemite.lng,
            weatherLocations.yosemite.label,
          ),
          fetchWeather(
            weatherLocations.tahoe.lat,
            weatherLocations.tahoe.lng,
            weatherLocations.tahoe.label,
          ),
        ]);
        if (!cancelled) {
          setYose(y);
          setTahoe(t);
        }
      } catch {
        if (!cancelled) setError("Weather unavailable.");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    return <p className="text-sage">{error}</p>;
  }

  if (!yose || !tahoe) {
    return <p className="label">Loading forecast</p>;
  }

  const bundles = [
    { key: "yosemite" as const, data: yose },
    { key: "tahoe" as const, data: tahoe },
  ];

  return (
    <div className={`grid gap-8 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"}`}>
      {bundles.map(({ key, data }) => {
        const emphasized = focus === key;
        return (
          <section
            key={key}
            className={`border-t pt-6 ${
              emphasized ? "border-accent" : "border-line"
            }`}
          >
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="label text-ink">{data.label}</h3>
              {emphasized ? (
                <span className="label text-accent">Today</span>
              ) : null}
            </div>
            <p className="font-display mt-3 text-5xl tracking-tight text-ink">
              {data.currentTemp != null ? `${data.currentTemp}°` : "—"}
              <span className="ml-3 text-lg font-normal text-sage">
                {data.currentCode != null
                  ? weatherLabel(data.currentCode)
                  : ""}
              </span>
            </p>
            <ul className="mt-6 space-y-2 text-sm">
              {data.days.slice(0, compact ? 3 : 5).map((day) => (
                <li
                  key={day.date}
                  className="flex items-center justify-between gap-3 border-t border-line pt-2 text-ink"
                >
                  <span>{formatShortDate(day.date)}</span>
                  <span className="text-sage">
                    {weatherLabel(day.weatherCode)}
                  </span>
                  <span>
                    {day.high}° / {day.low}°
                  </span>
                  <span className="tabular-nums text-sage">
                    {day.precipChance}%
                  </span>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
