// Hero content. Edit copy, links and slides here — never inside components.
// Do not add statistics or claims that have not been verified by the institute.
/** @typedef {import("@/types/data/home/hero").TimeTheme} TimeTheme */
/** @typedef {import("@/types/data/home/hero").HeroSlide} HeroSlide */
/** @typedef {import("@/types/data/home/hero").TimeThemeStyle} TimeThemeStyle */

import { home as homeData } from "../data.js";
import homeSections from "../content/home/sections.json" with { type: "json" };
/**
 * @type {Record<TimeTheme, TimeThemeStyle>}
 */
export const heroTimeThemes = homeSections.heroTimeThemes;
export const heroSettings = homeSections.heroSettings;
// Slides are listed in src/data/data.js (home.heroSlides).
/**
 * @type {HeroSlide[]}
 */
export const heroSlides = homeData.heroSlides;
