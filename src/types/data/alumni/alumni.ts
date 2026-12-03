// Types for @/data/alumni/alumni (moved out of the data folder; the data itself is plain JS/JSON).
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
