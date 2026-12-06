// Campus Life ("Beyond Classrooms") section.

import type { CallToAction, ImageAsset } from "@/types";
import { campusMoments as campusMomentsSource } from "../../../data/home/campus-moments.js";
import { campusLifeSection as campusLifeSectionSource } from "../../../data/home/sections/campus-life-section.js";

export interface CampusMoment {
  id: string;
  title: string;
  caption?: string;
  image: ImageAsset;
}

export const campusLifeSection = campusLifeSectionSource;

/** Photographs for the collage. The collage shows five at a time and rotates through the rest. */
export const campusMoments: CampusMoment[] = campusMomentsSource as CampusMoment[];
