// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).
//
// The Vision & Mission block on the About page: one vision statement, a list of mission points and a few core values.
import { visionMission as visionMissionSource } from "../../../data/about/vision-mission.js";


export interface VisionMissionContent {
  eyebrow: string;
  title: string[];
  vision: { heading: string; text: string };
  mission: { heading: string; points: string[] };
  values: { id: string; title: string; text: string }[];
}

export const visionMission = visionMissionSource as VisionMissionContent;
