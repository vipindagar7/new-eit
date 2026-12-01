// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: programs.catalogue and programs.details.bba
// File: src/data/content/programs/catalogue.js, src/data/content/programs/details.js

import { programs as programsData } from "../data.js";
import type { ProgramDetail } from "./programs";

export const bba: ProgramDetail | null = {
  ...programsData.catalogue.find((p) => p.slug === "bba"),
  ...programsData.details.bba,
} as ProgramDetail;
