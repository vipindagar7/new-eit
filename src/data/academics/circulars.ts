// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: academics.circulars
// File: src/data/content/academics/circulars.js

import { academics as academicsData } from "../data.js";
export interface Circular {
  id: string;
  title: string;
  /** ISO date (YYYY-MM-DD). */
  date: string;
  documentId?: string;
  href?: string;
}

export const circulars: Circular[] = academicsData.circulars as Circular[];
