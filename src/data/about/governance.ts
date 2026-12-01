// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: about.governingBody
// File: src/data/content/about/governing-body.js

import { about as aboutData } from "../data.js";
import type { ImageAsset } from "@/types";

export interface GoverningBodyMember {
  id: string;
  name: string;
  role: string;
  organisation?: string;
  photo?: ImageAsset;
}

export const governingBody: GoverningBodyMember[] = aboutData.governingBody as GoverningBodyMember[];
