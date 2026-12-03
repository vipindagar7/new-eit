// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: about.visionMission
// File: src/data/content/about/vision-mission.json
//
// The Vision & Mission block on the About page: one vision statement, a list of mission points and a few core values.
/** @typedef {import("@/types/data/about/vision-mission").VisionMissionContent} VisionMissionContent */
import { about as aboutData } from "../data.js";
/** @type {VisionMissionContent} */
export const visionMission = aboutData.visionMission;
