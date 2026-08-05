const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

/** Parse YYYY-MM-DD as a local calendar date (no UTC shift). */
export function parseDate(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function formatDayLabel(iso: string): string {
  const date = parseDate(iso);
  return `${WEEKDAYS[date.getDay()]}, ${MONTHS[date.getMonth()]} ${date.getDate()}`;
}

export function formatShortDate(iso: string): string {
  const date = parseDate(iso);
  return `${MONTHS[date.getMonth()]} ${date.getDate()}`;
}

export function formatRange(startIso: string, endIso: string): string {
  return `${formatShortDate(startIso)} – ${formatShortDate(endIso)}, 2026`;
}

export function todayIsoInTz(timeZone = "America/Los_Angeles"): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

/** Which lodging region is "home base" for weather emphasis. */
export function activeRegion(
  todayIso: string,
): "yosemite" | "tahoe" | "travel" {
  if (todayIso < "2026-08-08" || todayIso > "2026-08-13") return "travel";
  // Checkout morning Aug 10 → Tahoe becomes the focus for the rest of the trip.
  if (todayIso >= "2026-08-10") return "tahoe";
  return "yosemite";
}
