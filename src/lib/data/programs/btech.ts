// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).

import type { ProgramDetail } from "./programs";
import { catalogue as catalogueSource } from "../../../data/programs/catalogue.js";
import { details as detailsSource } from "../../../data/programs/details.js";

export const btech: ProgramDetail | null = {
  ...catalogueSource.find((p) => p.slug === "btech"),
  ...detailsSource.btech,
} as ProgramDetail;
