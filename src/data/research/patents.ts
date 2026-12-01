// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: research.patents
// File: src/data/content/research/patents.js

import { research as researchData } from "../data.js";
export interface Patent {
  id: string;
  title: string;
  inventors: string[];
  status?: string;
  applicationNumber?: string;
  year?: number;
  country?: string;
  /** ISO dates (YYYY-MM-DD). */
  filedOn?: string;
  publishedOn?: string;
  grantedOn?: string;
}

export const patents: Patent[] = researchData.patents as Patent[];
