export type MoodImage = {
  id: string;
  src: string;
  alt: string;
  caption: string;
};

/** Curated pre-trip mood board (Unsplash). Swap for your own shots anytime. */
export const moodBoard: MoodImage[] = [
  {
    id: "mood-elcap",
    src: "https://images.unsplash.com/photo-1515404929826-76fff9fef6fe?auto=format&fit=crop&w=1200&q=80",
    alt: "El Capitan in Yosemite Valley",
    caption: "Granite wake-up call",
  },
  {
    id: "mood-tunnel",
    src: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1200&q=80",
    alt: "Yosemite valley vista",
    caption: "Tunnel View energy",
  },
  {
    id: "mood-tahoe",
    src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
    alt: "Alpine lake and mountains",
    caption: "Alpine blue shift",
  },
  {
    id: "mood-shore",
    src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
    alt: "Mountain lake shoreline",
    caption: "North shore evenings",
  },
  {
    id: "mood-road",
    src: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80",
    alt: "Road trip highway through mountains",
    caption: "Atlas miles",
  },
  {
    id: "mood-forest",
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
    alt: "Sunlight through pine forest",
    caption: "Pine shade",
  },
];

export const CLOUDINARY_TAG = "yosetahoe";
