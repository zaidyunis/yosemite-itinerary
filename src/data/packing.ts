export type PackingItem = {
  id: string;
  label: string;
};

export type PackingCategory = {
  id: string;
  title: string;
  items: PackingItem[];
};

export const packing: PackingCategory[] = [
  {
    id: "car",
    title: "Car & road",
    items: [
      { id: "car-charger", label: "Phone chargers / car cables" },
      { id: "car-aux", label: "Aux / Bluetooth ready playlist" },
      { id: "car-cash", label: "Cash for tolls / random fees" },
      { id: "car-sun", label: "Windshield sun shade" },
      { id: "car-trash", label: "Trash bags for the road" },
    ],
  },
  {
    id: "hiking",
    title: "Hiking",
    items: [
      { id: "hike-shoes", label: "Broken-in hiking shoes" },
      { id: "hike-socks", label: "Wool / hiking socks" },
      { id: "hike-daypack", label: "Daypack" },
      { id: "hike-water", label: "Water bottles / bladder" },
      { id: "hike-layers", label: "Sun shirt + warm layer" },
      { id: "hike-firstaid", label: "Small first-aid kit" },
    ],
  },
  {
    id: "swim",
    title: "Swim & Tahoe",
    items: [
      { id: "swim-suit", label: "Swimsuits" },
      { id: "swim-towel", label: "Quick-dry towels" },
      { id: "swim-slides", label: "Slides / sandals" },
      { id: "swim-sunscreen", label: "High-SPF sunscreen" },
    ],
  },
  {
    id: "bear-food",
    title: "Food & wildlife",
    items: [
      { id: "food-cooler", label: "Cooler + ice plan" },
      { id: "food-snacks", label: "Trail snacks" },
      { id: "food-bear", label: "No food left in car overnight (Yosemite)" },
      { id: "food-bags", label: "Reusable grocery bags" },
    ],
  },
  {
    id: "docs",
    title: "Docs & misc",
    items: [
      { id: "docs-id", label: "IDs / wallets" },
      { id: "docs-airbnb", label: "Airbnb confirmations screenshot" },
      { id: "docs-park", label: "Park entry / America the Beautiful pass if you have one" },
      { id: "docs-meds", label: "Meds + toiletries" },
      { id: "docs-camera", label: "Camera / disposable / extra battery" },
    ],
  },
];
