// Types for @/data/students/projects (moved out of the data folder; the data itself is plain JS/JSON).
import type { ImageAsset } from "@/types";

export interface StudentProject {
  id: string;
  title: string;
  team: string[];
  departmentSlug?: string;
  year?: number;
  summary?: string;
  images?: ImageAsset[];
  url?: string;
}
