export type WeatherDay = {
  date: string;
  high: number;
  low: number;
  precipChance: number;
  weatherCode: number;
};

export type WeatherBundle = {
  label: string;
  currentTemp: number | null;
  currentCode: number | null;
  days: WeatherDay[];
};

export const weatherLocations = {
  yosemite: {
    label: "Ahwahnee / Yosemite",
    lat: 37.3655,
    lng: -119.726,
  },
  tahoe: {
    label: "Tahoe Vista",
    lat: 39.2465,
    lng: -120.054,
  },
} as const;

export function weatherLabel(code: number): string {
  if (code === 0) return "Clear";
  if (code <= 3) return "Partly cloudy";
  if (code <= 48) return "Fog";
  if (code <= 67) return "Rain";
  if (code <= 77) return "Snow";
  if (code <= 82) return "Showers";
  if (code <= 99) return "Thunder";
  return "Mixed";
}

export async function fetchWeather(
  lat: number,
  lng: number,
  label: string,
): Promise<WeatherBundle> {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lng),
    current: "temperature_2m,weather_code",
    daily:
      "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
    temperature_unit: "fahrenheit",
    timezone: "America/Los_Angeles",
    forecast_days: "5",
  });

  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?${params.toString()}`,
  );
  if (!res.ok) throw new Error("Weather fetch failed");
  const data = await res.json();

  const days: WeatherDay[] = (data.daily?.time ?? []).map(
    (date: string, i: number) => ({
      date,
      high: Math.round(data.daily.temperature_2m_max[i]),
      low: Math.round(data.daily.temperature_2m_min[i]),
      precipChance: data.daily.precipitation_probability_max[i] ?? 0,
      weatherCode: data.daily.weather_code[i],
    }),
  );

  return {
    label,
    currentTemp:
      data.current?.temperature_2m != null
        ? Math.round(data.current.temperature_2m)
        : null,
    currentCode: data.current?.weather_code ?? null,
    days,
  };
}
