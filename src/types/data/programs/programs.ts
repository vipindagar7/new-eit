// Types for @/data/programs/programs (moved out of the data folder; the data itself is plain JS/JSON).
import type { ImageAsset } from "@/types";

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
