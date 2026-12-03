// Types for @/data/about/governance (moved out of the data folder; the data itself is plain JS/JSON).
import type { ImageAsset } from "@/types";

export interface GoverningBodyMember {
  id: string;
  name: string;
  role: string;
  organisation?: string;
  photo?: ImageAsset;
}
