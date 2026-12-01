// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: alumni (records = Alumni Placement Record 2026, batches 2011–2023; spotlight = alumni poster images)

import { alumni as alumniData } from "../data.js";
import type { ImageAsset } from "@/types";

export interface AlumniRecord {
  id: string;
  batch: string;
  name: string;
  /** e.g. "60 LPA". */
  package: string;
  role: string;
  company: string;
  location: string;
}

export interface AlumniSummary {
  alumniPlaced: string;
  companies: string;
  batches: string;
  range: string;
  quote: string;
  placedAt: string[];
}

export const alumniRecords: AlumniRecord[] = alumniData.records as AlumniRecord[];
export const alumniSummary: AlumniSummary = alumniData.summary as AlumniSummary;
export const alumniSpotlight: ImageAsset[] = alumniData.spotlight as ImageAsset[];
/** "60 LPA" -> 60 */
export const packageLpa = (value: string) => {
  const n = Number.parseFloat(value);
  return Number.isFinite(n) ? n : undefined;
};
