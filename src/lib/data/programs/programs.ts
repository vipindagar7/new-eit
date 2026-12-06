// Program catalogue. Add duration, eligibility, specialisations etc. only once verified by the institute.

import type { ImageAsset } from "@/types";
import { catalogue as catalogueSource } from "../../../data/programs/catalogue.js";

export type ProgramSlug = "btech" | "mtech" | "bca" | "mca" | "bba" | "mba";

/** Which lucide icon a program uses (mapped in components/home/program-icons.ts). */
export type ProgramIconKey = "cpu" | "graduation-cap" | "code" | "laptop" | "chart" | "users";

export interface ProgramDetail {
  slug: ProgramSlug;
  /** Short name, e.g. "B.Tech". */
  name: string;
  fullName: string;
  level: "undergraduate" | "postgraduate";
  /** Small label under the name, e.g. "Engineering". */
  category: string;
  /** Short line on the program card. */
  tagline?: string;
  icon: ProgramIconKey;
  /** Pastel accent for this program (used on the card when no photograph exists yet). */
  accent: string;
  /** TODO: supply the photograph (see public/images/programs/README.md). */
  image?: ImageAsset;
  /** Department slug from data/departments/departments.ts. */
  departmentSlug?: string;
  duration?: string;
  summary?: string;
  eligibility?: string[];
  specialisations?: string[];
  careerPaths?: string[];
}

/** A program plus whether its photograph exists on disk, resolved on the server (see lib/assets.ts). */
export interface ResolvedProgram extends ProgramDetail {
  imageReady: boolean;
}

export const programLevelLabel: Record<ProgramDetail["level"], string> = {
  undergraduate: "Undergraduate",
  postgraduate: "Postgraduate",
};

// The catalogue is listed in src/data/programs/.
export const programs: ProgramDetail[] = catalogueSource as ProgramDetail[];