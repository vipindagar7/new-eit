// Hero content. Edit copy, links and slides here — never inside components.
// Do not add statistics or claims that have not been verified by the institute.

import type { CallToAction } from "@/types";
import { heroSlides as heroSlidesSource } from "../../../data/home/hero-slides.js";
import { heroTimeThemes as heroTimeThemesSource } from "../../../data/home/sections/hero-time-themes.js";
import { heroSettings as heroSettingsSource } from "../../../data/home/sections/hero-settings.js";

/** Visual mood of a slide. The hero progresses through these as the carousel advances. */
export type TimeTheme = "morning" | "afternoon" | "evening" | "night";

export interface HeroSlide {
  id: string;
  timeTheme: TimeTheme;
  /** Short label for the slide index, e.g. "Academics". */
  label: string;
  /** Small caption in the bottom-left corner. */
  caption?: string;
  /** Path under /public. TODO: supply the real photograph (see public/images/hero/README.md). */
  image: string;
  imageAlt: string;
  /** Optional looping background video, path under /public. The image is used as poster and fallback. */
  video?: string;
  eyebrow?: string;
  /** Headline. Use "\n" to break it into lines. */
  title: string;
  description?: string;
  primaryAction?: CallToAction;
  secondaryAction?: CallToAction;
}

/** A slide plus what actually exists on disk, resolved on the server (see lib/assets.ts). */
export interface ResolvedHeroSlide extends HeroSlide {
  imageReady: boolean;
  videoReady: boolean;
}

export interface TimeThemeStyle {
  name: string;
  /** Pastel accent used for the progress bar, index dot and small details. */
  accent: string;
  /** Opacity (0–1) of the navy scrim over the photograph: behind the text, at the top/bottom edges. */
  scrim: { side: number; edge: number };
  /** Background shown when the photograph is not available. */
  fallback: string;
}

export const heroTimeThemes: Record<TimeTheme, TimeThemeStyle> = heroTimeThemesSource;

export const heroSettings = heroSettingsSource;

// Slides are listed in src/data/home/.
export const heroSlides: HeroSlide[] = heroSlidesSource as HeroSlide[];