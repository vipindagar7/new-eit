// About section shown right under the hero. Edit copy here — never inside components.
// Do not add statistics or claims that have not been verified by the institute.
/** @typedef {import("@/types/data/home/about").AboutContent} AboutContent */

import { home as homeData } from "../data.js";
// The copy is in src/data/data.js (home.about).
/**
 * @type {AboutContent}
 */
export const aboutContent = homeData.about;
