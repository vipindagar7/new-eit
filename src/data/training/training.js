// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: training
//
// The Training page, its domains (groups) and every training. Each training belongs to one domain and one centre.
/** @typedef {import("@/types/data/training/training").TrainingDomain} TrainingDomain */
/** @typedef {import("@/types/data/training/training").Training} Training */

import { training as trainingData } from "../data.js";
/** @type {{ eyebrow: string; title: string[]; description: string }} */
export const trainingPage = trainingData.page;
/**
 * @type {TrainingDomain[]}
 */
export const trainingDomains = trainingData.domains;
/**
 * @type {Training[]}
 */
export const trainings = trainingData.trainings;
/** Semester-wise training modules, shown as a table on /training. */
export const trainingPathways = trainingData.pathways;
