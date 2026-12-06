// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).

import type { ImageAsset } from "@/types";
import { societies as societiesSource } from "../../../data/clubs/societies.js";

export interface ProfessionalSociety {
  id: string;
  name: string;
  summary?: string;
  logo?: ImageAsset;
}

export const professionalSocieties: ProfessionalSociety[] = societiesSource as ProfessionalSociety[];
