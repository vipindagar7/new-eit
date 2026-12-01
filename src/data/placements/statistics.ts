// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: placements.statistics
// File: src/data/content/placements/statistics.js

import { placements as placementsData } from "../data.js";
export interface PlacementStatistic {
  id: string;
  label: string;
  value: string;
  academicYear?: string;
  note?: string;
}

export const placementStatistics: PlacementStatistic[] = placementsData.statistics as PlacementStatistic[];
