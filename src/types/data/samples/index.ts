// Types for @/data/samples/index (moved out of the data folder; the data itself is plain JS/JSON).
import type { ProgramDetail } from "@/types/data/programs/programs";

/** Extra fields for the program detail pages — the base name/tagline/image etc. already come from programs.ts. */
export type ProgramSampleDetail = Pick<ProgramDetail, "duration" | "summary" | "eligibility" | "specialisations" | "careerPaths">;
