// Types for @/data/clubs/societies (moved out of the data folder; the data itself is plain JS/JSON).
import type { ImageAsset } from "@/types";

export interface ProfessionalSociety {
  id: string;
  name: string;
  summary?: string;
  logo?: ImageAsset;
}
