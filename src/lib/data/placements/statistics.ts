// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).
import { statistics as statisticsSource } from "../../../data/placements/statistics.js";

export interface PlacementStatistic {
  id: string;
  label: string;
  value: string;
  academicYear?: string;
  note?: string;
}

export const placementStatistics: PlacementStatistic[] = statisticsSource as PlacementStatistic[];
