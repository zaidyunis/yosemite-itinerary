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
        if (!cancelled) setError("Weather unavailable right now.");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    return (
      <p className="font-stamp text-xl text-stamp">{error}</p>
    );
  }

  if (!yose || !tahoe) {
    return (
      <p className="text-ink-soft">Checking the skies over granite and lake…</p>
    );
  }

  const bundles = [
    { key: "yosemite" as const, data: yose },
    { key: "tahoe" as const, data: tahoe },
  ];

  return (
    <div className={`grid gap-4 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"}`}>
      {bundles.map(({ key, data }, index) => {
        const emphasized = focus === key;
        return (
          <section
            key={key}
            className={`animate-journal map-fold border border-ink/10 p-4 ${
              emphasized
                ? "bg-pine text-paper-warm"
                : "bg-paper-warm/70 text-ink"
            }`}
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-display text-sm tracking-[0.16em]">
                {data.label}
              </h3>
              {emphasized ? (
                <span className="font-stamp text-lg text-film-soft">
                  today&apos;s base
                </span>
              ) : null}
            </div>
            <p className="mt-2 font-display text-4xl tracking-wide">
              {data.currentTemp != null ? `${data.currentTemp}°` : "—"}
              <span className="ml-2 text-base tracking-normal opacity-80">
                {data.currentCode != null
                  ? weatherLabel(data.currentCode)
                  : ""}
              </span>
            </p>
            <ul className="mt-4 space-y-1.5 text-sm">
              {data.days.slice(0, compact ? 3 : 5).map((day) => (
                <li
                  key={day.date}
                  className="flex items-center justify-between gap-2 border-t border-current/15 pt-1.5"
                >
                  <span>{formatShortDate(day.date)}</span>
                  <span className="opacity-80">
                    {weatherLabel(day.weatherCode)}
                  </span>
                  <span>
                    {day.high}° / {day.low}°
                  </span>
                  <span className="tabular-nums opacity-80">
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
