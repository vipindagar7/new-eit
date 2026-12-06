// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).
import { process as processSource } from "../../../data/placements/process.js";

export interface PlacementStep {
  id: string;
  title: string;
  description: string;
}

export const placementProcess: PlacementStep[] = processSource as PlacementStep[];
