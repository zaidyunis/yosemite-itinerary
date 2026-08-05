export type DayBlock = {
  period: "morning" | "afternoon" | "evening";
  title: string;
  detail: string;
  mapPinId?: string;
};

export type ItineraryDay = {
  date: string;
  title: string;
  summary: string;
  blocks: DayBlock[];
};

export const itinerary: ItineraryDay[] = [
  {
    date: "2026-08-08",
    title: "Roll out — Irvine to the Outpost",
    summary:
      "Long drive day. Aim to clear LA traffic early, stock up in Oakhurst, and land at The Outpost after 4pm.",
    blocks: [
      {
        period: "morning",
        title: "Leave Irvine",
        detail:
          "Target an early departure. Roughly 5.5–7 hours depending on traffic and stops. Share driving.",
        mapPinId: "irvine",
      },
      {
        period: "afternoon",
        title: "Oakhurst pit stop",
        detail:
          "Groceries, ice, and a real meal before check-in. Last easy full-service stop before cabin mode.",
        mapPinId: "oakhurst-food",
      },
      {
        period: "evening",
        title: "Check in — The Outpost",
        detail:
          "Arrive after 4:00 PM. Unpack, walk the property, set tomorrow’s alarm for an early valley push.",
        mapPinId: "outpost",
      },
    ],
  },
  {
    date: "2026-08-09",
    title: "Yosemite Valley classics",
    summary:
      "Full park day: Tunnel View, Bridalveil, a Mist Trail lite push, and golden hour in the valley.",
    blocks: [
      {
        period: "morning",
        title: "Tunnel View → Bridalveil",
        detail:
          "Enter via the south / Wawona side if that routes clean. Tunnel View first for the postcard, then Bridalveil for spray and photos.",
        mapPinId: "tunnel-view",
      },
      {
        period: "afternoon",
        title: "Mist Trail lite",
        detail:
          "Hike to the Vernal Fall footbridge or continue if energy is high. Water, snacks, and sun protection non-negotiable.",
        mapPinId: "mist-trail",
      },
      {
        period: "evening",
        title: "Valley View sunset",
        detail:
          "Catch warm light at Valley View / Gates of the Valley, then cruise back to Ahwahnee for dinner and recovery.",
        mapPinId: "valley-view",
      },
    ],
  },
  {
    date: "2026-08-10",
    title: "Checkout → north to Tahoe",
    summary:
      "Out of The Outpost by 10am, scenic drive north, and Tahoe Vista check-in after 4pm.",
    blocks: [
      {
        period: "morning",
        title: "Checkout by 10:00 AM",
        detail:
          "Pack the car clean, double-check chargers and cooler, and get on the road toward the Sierra crest / Tahoe.",
        mapPinId: "outpost",
      },
      {
        period: "afternoon",
        title: "Drive to Tahoe Vista",
        detail:
          "Expect ~4–5.5 hours with stops. Stretch legs; hydrate. No need to rush past 4pm check-in.",
      },
      {
        period: "evening",
        title: "Settle + Kings Beach",
        detail:
          "Check in at Comfy Studio after 4:00 PM. Walk to Kings Beach for a swim or shoreline dinner.",
        mapPinId: "kings-beach",
      },
    ],
  },
  {
    date: "2026-08-11",
    title: "North shore swim day",
    summary:
      "Kings Beach morning energy, Sand Harbor if parking/timed entry works, overlooks for the rest.",
    blocks: [
      {
        period: "morning",
        title: "Kings Beach",
        detail:
          "Coffee, cold plunge, and lazy shoreline time. Perfect recovery after the Yosemite grind.",
        mapPinId: "kings-beach",
      },
      {
        period: "afternoon",
        title: "Sand Harbor",
        detail:
          "Aim for Sand Harbor if entry/parking cooperates — boulder swimming and that unreal turquoise. Backup: more north-shore beach hopping.",
        mapPinId: "sand-harbor",
      },
      {
        period: "evening",
        title: "Rim light + dinner",
        detail:
          "Catch late light along the shore, then a casual dinner near Tahoe Vista / Kings Beach.",
      },
    ],
  },
  {
    date: "2026-08-12",
    title: "Emerald Bay or beach mode",
    summary:
      "Choose your own adventure: Emerald Bay overlook + Eagle Lake, or a full chill beach day with optional paddle.",
    blocks: [
      {
        period: "morning",
        title: "Emerald Bay overlook",
        detail:
          "Drive the west shore for the postcard view of Fannette Island. Go early for parking.",
        mapPinId: "emerald-bay",
      },
      {
        period: "afternoon",
        title: "Eagle Lake or paddle",
        detail:
          "Short hike to Eagle Lake if legs want it — otherwise rent a paddleboard / kayak or claim a beach towel.",
        mapPinId: "eagle-lake",
      },
      {
        period: "evening",
        title: "Last Tahoe night",
        detail:
          "Sunset somewhere with a horizon, group dinner, and a soft packing pass so Thursday is easy.",
      },
    ],
  },
  {
    date: "2026-08-13",
    title: "Checkout → Irvine",
    summary:
      "Out by 11am and a long southbound drive home. Swap drivers and celebrate with something cold at the end.",
    blocks: [
      {
        period: "morning",
        title: "Checkout by 11:00 AM",
        detail:
          "Final sweep of the studio, cooler check, and get on the road before midday heat.",
        mapPinId: "comfy-studio",
      },
      {
        period: "afternoon",
        title: "Drive home",
        detail:
          "Roughly 7–9 hours to Irvine with traffic and stops. Podcasts, snacks, no heroics.",
        mapPinId: "irvine",
      },
      {
        period: "evening",
        title: "Home base",
        detail:
          "Unload, laundry truce optional, upload the trip roll while the photos still feel hot.",
      },
    ],
  },
];
