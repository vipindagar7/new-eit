// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).
import { library as librarySource } from "../../../data/campus/library.js";
import { intro as introSource } from "../../../data/campus/intro.js";

const campusData = { library: librarySource, intro: introSource };

export interface LibraryResource {
  id: string;
  title: string;
  description?: string;
  href?: string;
}

export const libraryResources: LibraryResource[] = librarySource as LibraryResource[];

/** Campus life intro, chairman's quote, student societies and Star Night (src/data/campus/. */
export const campusIntro = (campusData as unknown as {
  intro?: { text: string; quote: string; quoteBy: string; societies: string; starNight: { title: string; text: string; performers: string }; tagline: string };
}).intro;
