export type MoodImage = {
  id: string;
  src: string;
  alt: string;
  caption: string;
};

/** Curated pre-trip mood board (Unsplash). */
export const moodBoard: MoodImage[] = [
  {
    id: "mood-elcap",
    src: "https://images.unsplash.com/photo-1515404929826-76fff9fef6fe?auto=format&fit=crop&w=1200&q=80",
    alt: "El Capitan in Yosemite Valley",
    caption: "El Capitan",
  },
  {
    id: "mood-tunnel",
    src: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1200&q=80",
    alt: "Yosemite valley vista",
    caption: "Valley",
  },
  {
    id: "mood-tahoe",
    src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
    alt: "Alpine lake and mountains",
    caption: "Alpine",
  },
  {
    id: "mood-shore",
    src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
    alt: "Mountain lake shoreline",
    caption: "Shore",
  },
  {
    id: "mood-road",
    src: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80",
    alt: "Road trip highway through mountains",
    caption: "Highway",
  },
  {
    id: "mood-forest",
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
    alt: "Sunlight through pine forest",
    caption: "Forest",
  },
];

export const CLOUDINARY_TAG = "yosetahoe";
