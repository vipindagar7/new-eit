// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: research.mous
// File: src/data/content/research/mous.js

import { research as researchData } from "../data.js";
import type { Mou } from "@/types";

export const researchMous: Mou[] = researchData.mous as Mou[];
