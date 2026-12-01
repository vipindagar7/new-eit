// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: campus.library
// File: src/data/content/campus/library.js

import { campus as campusData } from "../data.js";
export interface LibraryResource {
  id: string;
  title: string;
  description?: string;
  href?: string;
}

export const libraryResources: LibraryResource[] = campusData.library as LibraryResource[];

/** Campus life intro, chairman's quote, student societies and Star Night (data.js campus.intro). */
export const campusIntro = (campusData as unknown as {
  intro?: { text: string; quote: string; quoteBy: string; societies: string; starNight: { title: string; text: string; performers: string }; tagline: string };
}).intro;
