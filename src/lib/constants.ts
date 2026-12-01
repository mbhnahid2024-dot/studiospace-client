import type { Category } from "@/types";

export const CATEGORY_CARDS: {
  value: Category;
  label: string;
  blurb: string;
}[] = [
  {
    value: "Photo Studio",
    label: "Photo Studios",
    blurb: "Cyclorama walls and natural light",
  },
  {
    value: "Film Stage",
    label: "Sound Stages",
    blurb: "Large stages for film and video",
  },
  {
    value: "Podcast Lounge",
    label: "Podcast Rooms",
    blurb: "Treated rooms for clear audio",
  },
  {
    value: "Music Suite",
    label: "Music Suites",
    blurb: "Recording and rehearsal spaces",
  },
  {
    value: "Art Workshop",
    label: "Art Workshops",
    blurb: "Open studios for makers",
  },
];

export const AMENITIES = [
  "Wi-Fi",
  "Air conditioning",
  "Parking",
  "Natural light",
  "Backdrops",
  "Lighting kit",
  "Soundproofing",
  "Green screen",
  "Changing room",
  "Kitchenette",
  "Microphones",
  "Instruments",
] as const;
