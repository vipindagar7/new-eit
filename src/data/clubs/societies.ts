// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: clubs.societies
// File: src/data/content/clubs/societies.js

import { clubs as clubsData } from "../data.js";
import type { ImageAsset } from "@/types";

export interface ProfessionalSociety {
  id: string;
  name: string;
  summary?: string;
  logo?: ImageAsset;
}

export const professionalSocieties: ProfessionalSociety[] = clubsData.societies as ProfessionalSociety[];
