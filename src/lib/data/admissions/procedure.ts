// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).
import { procedure as procedureSource } from "../../../data/admissions/procedure.js";

export interface AdmissionStep {
  id: string;
  title: string;
  description: string;
}

export const admissionProcedure: AdmissionStep[] = procedureSource as AdmissionStep[];
