// Types for @/data/about/vision-mission (moved out of the data folder; the data itself is plain JS/JSON).

export interface VisionMissionContent {
  eyebrow: string;
  title: string[];
  vision: { heading: string; text: string };
  mission: { heading: string; points: string[] };
  values: { id: string; title: string; text: string }[];
}
