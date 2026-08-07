export const trip = {
  name: "YoseTahoe",
  tagline: "Irvine to Yosemite to Tahoe.",
  startDate: "2026-08-08",
  endDate: "2026-08-13",
  partySize: 4,
  crew: ["Zaid", "Aidan", "Ryan", "TJ"] as const,
  startCity: "Irvine, CA",
  timezone: "America/Los_Angeles",
  calendarEmbedUrl:
    "https://calendar.google.com/calendar/embed?src=73fb8f95ff5645526b44ee4e36c7814e504430cf65387cb0d695c40d135add98%40group.calendar.google.com&ctz=America%2FLos_Angeles",
  route: [
    { label: "Irvine", short: "IRV" },
    { label: "Yosemite", short: "YOSE" },
    { label: "Tahoe", short: "TAHOE" },
    { label: "Home", short: "HOME" },
  ],
} as const;

export type Trip = typeof trip;
