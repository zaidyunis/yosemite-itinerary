export type Lodging = {
  id: string;
  name: string;
  host: string;
  region: "yosemite" | "tahoe";
  address: string;
  checkIn: string;
  checkInTime: string;
  checkOut: string;
  checkOutTime: string;
  lat: number;
  lng: number;
  notes: string;
};

export const lodging: Lodging[] = [
  {
    id: "outpost",
    name: "The Outpost",
    host: "Trudy",
    region: "yosemite",
    address: "44524 Back Rd, Ahwahnee, CA 93601, USA",
    checkIn: "2026-08-08",
    checkInTime: "After 4:00 PM",
    checkOut: "2026-08-10",
    checkOutTime: "By 10:00 AM",
    lat: 37.3655,
    lng: -119.726,
    notes:
      "Entire home near the south entrance. Stock groceries in Oakhurst on the way in — options thin once you're deeper in the park.",
  },
  {
    id: "comfy-studio",
    name: "Comfy Studio, Lake Tahoe Beaches and Ski Resorts",
    host: "Christopher",
    region: "tahoe",
    address: "1300 Regency Way, Tahoe Vista, CA 96148, USA",
    checkIn: "2026-08-10",
    checkInTime: "After 4:00 PM",
    checkOut: "2026-08-13",
    checkOutTime: "By 11:00 AM",
    lat: 39.2465,
    lng: -120.054,
    notes:
      "North shore base near Kings Beach. Great for morning swims and sunset drives along the rim.",
  },
];
