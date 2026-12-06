// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).

import type { ImageAsset } from "@/types";
import { recruiters as recruitersSource } from "../../../data/placements/recruiters.js";

export interface Recruiter {
  id: string;
  name: string;
  sector?: string;
  logo?: ImageAsset;
}

export const recruiters: Recruiter[] = recruitersSource as Recruiter[];
