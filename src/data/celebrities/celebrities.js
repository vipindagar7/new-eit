// Celebrity Corner: notable alumni, chief guests and speakers.
// Intentionally empty until real people (with their permission and photographs) are supplied.
/** @typedef {import("@/types/data/celebrities/celebrities").Celebrity} Celebrity */

import { celebrities as celebritiesData } from "../data.js";
/**
 * @type {Celebrity[]}
 */
export const celebrities = celebritiesData.celebrities;
/** Intro line and the "Filming at Echelon" block (data.js celebrities.intro / celebrities.filming). */
export const celebritiesIntro = celebritiesData.intro;
export const filmingAtEchelon = celebritiesData.filming;
