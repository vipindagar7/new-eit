// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).
import { fees as feesSource } from "../../../data/admissions/fees.js";

export interface FeeLine {
  label: string;
  amount?: string;
}

export interface FeeStructure {
  id: string;
  programSlug: string;
  academicYear: string;
  lines: FeeLine[];
}

export const feeStructures: FeeStructure[] = feesSource as FeeStructure[];
