// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: about.visionMission
// File: src/data/content/about/vision-mission.js
//
// The Vision & Mission block on the About page: one vision statement, a list of mission points and a few core values.

import { about as aboutData } from "../data.js";

export interface VisionMissionContent {
  eyebrow: string;
  title: string[];
  vision: { heading: string; text: string };
  mission: { heading: string; points: string[] };
  values: { id: string; title: string; text: string }[];
}

export const visionMission = aboutData.visionMission as VisionMissionContent;
