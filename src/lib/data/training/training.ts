// Helpers and types only. The data itself is in src/data/ (one JS file per block, imported below).
//
// The Training page, its domains (groups) and every training. Each training belongs to one domain and one centre.
import { page as pageSource } from "../../../data/training/page.js";
import { domains as domainsSource } from "../../../data/training/domains.js";
import { trainings as trainingsSource } from "../../../data/training/trainings.js";
import { pathways as pathwaysSource } from "../../../data/training/pathways.js";

const trainingData = { page: pageSource, domains: domainsSource, trainings: trainingsSource, pathways: pathwaysSource };


export interface TrainingDomain {
  id: string;
  name: string;
  blurb: string;
  accent: string;
  /** Slug of the centre that mainly runs this domain. */
  centre: string;
}

export interface Training {
  id: string;
  slug: string;
  title: string;
  /** A TrainingDomain id. */
  domain: string;
  /** A centre slug (/centres/<slug>). Empty for trainings run by an outside provider without an EIT lab. */
  centre?: string;
  /** Who runs it, e.g. "SmartBridge", "Google" (campus and online trainings). */
  provider?: string;
  /** Who it is for, e.g. "All branches, years and semesters". */
  audience?: string;
  /** "program" = the lab's flagship programme, "certification" = a certification track, "course" = any other course. */
  kind: "program" | "certification" | "course";
  summary: string;
  /** Skills students gain (programmes only). */
  outcomes?: string[];
  /** What the training covers (programmes only). */
  topics?: string[];
  /** Sub-group inside the lab, e.g. "Communication Skills". */
  group?: string;
  /** External course page, when the course is run by the partner. */
  link?: string;
  order?: number;
}

export const trainingPage = pageSource as { eyebrow: string; title: string[]; description: string };
export const trainingDomains: TrainingDomain[] = domainsSource as TrainingDomain[];
export const trainings: Training[] = trainingsSource as Training[];

export interface TrainingPathway {
  programme: string;
  semester: string;
  modules: string[];
}
/** Semester-wise training modules, shown as a table on /training. */
export const trainingPathways = (trainingData as unknown as { pathways?: { title: string; rows: TrainingPathway[] } }).pathways;
