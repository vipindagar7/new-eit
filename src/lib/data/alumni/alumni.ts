// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).

import type { ImageAsset } from "@/types";
import { records as recordsSource } from "../../../data/alumni/records.js";
import { summary as summarySource } from "../../../data/alumni/summary.js";
import { spotlight as spotlightSource } from "../../../data/alumni/spotlight.js";
import { throughTheYears as throughTheYearsSource } from "../../../data/alumni/through-the-years.js";

export interface AlumniRecord {
  id: string;
  batch: string;
  name: string;
  /** e.g. "60 LPA". */
  package: string;
  role: string;
  company: string;
  location: string;
  /** Profile cards in the magazine: programme, photo and featured flag. */
  programme?: string | null;
  featured?: boolean;
  photo?: ImageAsset;
}

export interface AlumniProfile {
  id: string;
  name: string;
  programme?: string | null;
  package: string;
  role: string;
  company: string;
  photo?: ImageAsset;
}

export interface AlumniSummary {
  alumniPlaced: string;
  companies: string;
  batches: string;
  range: string;
  quote: string;
  placedAt: string[];
}

export const alumniRecords: AlumniRecord[] = recordsSource as AlumniRecord[];
export const alumniSummary: AlumniSummary = summarySource as AlumniSummary;
export const alumniSpotlight: ImageAsset[] = spotlightSource as ImageAsset[];
export const alumniThroughTheYears: AlumniProfile[] = throughTheYearsSource as AlumniProfile[];
/** "60 LPA" -> 60 */
export const packageLpa = (value: string) => {
  const n = Number.parseFloat(value);
  if (!Number.isFinite(n)) return undefined;
  return /\bcr/i.test(value) ? n * 100 : n; // "1.5 Cr" -> 150 LPA; ranges ("30-50 LPA") count from the lower figure
};
