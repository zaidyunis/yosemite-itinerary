export type PinType = "lodging" | "hike" | "food" | "viewpoint" | "drive";

export type MapPin = {
  id: string;
  label: string;
  type: PinType;
  lat: number;
  lng: number;
  dayTags: string[];
  description: string;
};

export const pins: MapPin[] = [
  {
    id: "irvine",
    label: "Irvine (start)",
    type: "drive",
    lat: 33.6846,
    lng: -117.8265,
    dayTags: ["2026-08-08", "2026-08-13"],
    description: "Trip start and finish line.",
  },
  {
    id: "outpost",
    label: "The Outpost",
    type: "lodging",
    lat: 37.3655,
    lng: -119.726,
    dayTags: ["2026-08-08", "2026-08-09", "2026-08-10"],
    description: "Yosemite base — check in Sat after 4pm, out Mon by 10am.",
  },
  {
    id: "oakhurst-food",
    label: "Oakhurst groceries / dinner",
    type: "food",
    lat: 37.328,
    lng: -119.6493,
    dayTags: ["2026-08-08"],
    description: "Stock up and grab dinner before settling at The Outpost.",
  },
  {
    id: "tunnel-view",
    label: "Tunnel View",
    type: "viewpoint",
    lat: 37.7156,
    lng: -119.6772,
    dayTags: ["2026-08-09"],
    description: "Classic El Cap / Half Dome frame. Pull over early if busy.",
  },
  {
    id: "bridalveil",
    label: "Bridalveil Fall",
    type: "hike",
    lat: 37.7167,
    lng: -119.6463,
    dayTags: ["2026-08-09"],
    description: "Short paved walk to the mist. Expect spray in spring/early summer.",
  },
  {
    id: "mist-trail",
    label: "Mist Trail (lite)",
    type: "hike",
    lat: 37.7325,
    lng: -119.558,
    dayTags: ["2026-08-09"],
    description: "Vernal Fall footbridge or beyond if legs feel good. Bring water.",
  },
  {
    id: "valley-view",
    label: "Valley View / Gates of the Valley",
    type: "viewpoint",
    lat: 37.7161,
    lng: -119.6856,
    dayTags: ["2026-08-09"],
    description: "Golden-hour classic looking back into the valley.",
  },
  {
    id: "comfy-studio",
    label: "Comfy Studio (Tahoe Vista)",
    type: "lodging",
    lat: 39.2465,
    lng: -120.054,
    dayTags: ["2026-08-10", "2026-08-11", "2026-08-12", "2026-08-13"],
    description: "North shore studio — check in Mon after 4pm, out Thu by 11am.",
  },
  {
    id: "kings-beach",
    label: "Kings Beach",
    type: "viewpoint",
    lat: 39.2377,
    lng: -120.0265,
    dayTags: ["2026-08-10", "2026-08-11"],
    description: "Swim, stroll, and dinner options right on the north shore.",
  },
  {
    id: "sand-harbor",
    label: "Sand Harbor",
    type: "viewpoint",
    lat: 39.199,
    lng: -119.927,
    dayTags: ["2026-08-11"],
    description: "Jewel beaches and boulder swimming. Check timed entry / parking.",
  },
  {
    id: "emerald-bay",
    label: "Emerald Bay Overlook",
    type: "viewpoint",
    lat: 38.9535,
    lng: -120.1005,
    dayTags: ["2026-08-12"],
    description: "Postcard overlook. Eagle Lake trail optional from nearby.",
  },
  {
    id: "eagle-lake",
    label: "Eagle Lake Trail",
    type: "hike",
    lat: 38.9518,
    lng: -120.113,
    dayTags: ["2026-08-12"],
    description: "Short alpine hike above Emerald Bay if you want legs moving.",
  },
];

export const pinTypeLabels: Record<PinType, string> = {
  lodging: "Lodging",
  hike: "Hikes",
  food: "Food",
  viewpoint: "Viewpoints",
  drive: "Drive",
};
