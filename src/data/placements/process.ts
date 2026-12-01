// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: placements.process
// File: src/data/content/placements/process.js

import { placements as placementsData } from "../data.js";
export interface PlacementStep {
  id: string;
  title: string;
  description: string;
}

export const placementProcess: PlacementStep[] = placementsData.process as PlacementStep[];
