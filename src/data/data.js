/**
 * data.js — the central data file. Every component and page gets its content through here.
 *
 * The content itself lives in src/data/content/, one folder per area and one file per page or block:
 *   src/data/content/<area>/<block>.json   (e.g. content/about/committees.json, content/departments/cse.json)
 *   src/data/content/<area>/index.js     (puts the area's blocks together)
 * To change something on the site, open its block file, edit it, save. Nothing else needs to change.
 *
 *   content/<area>/<block>.json -> content/<area>/index.js -> data.js -> src/data/<page>/*.js -> src/lib/* -> pages
 *
 * Run `npm run check:data` (it also runs automatically with `npm run dev`) to check that every department has the
 * same fields and that facts shown on several pages (placement figures, HoD names, fees, contact details) agree.
 */

import { site } from "./content/site/index.js";
import { home } from "./content/home/index.js";
import { centres } from "./content/centres/index.js";
import { about } from "./content/about/index.js";
import { departments } from "./content/departments/index.js";
import { programs } from "./content/programs/index.js";
import { admissions } from "./content/admissions/index.js";
import { academics } from "./content/academics/index.js";
import { placements } from "./content/placements/index.js";
import { research } from "./content/research/index.js";
import { campus } from "./content/campus/index.js";
import { events } from "./content/events/index.js";
import { clubs } from "./content/clubs/index.js";
import { podcasts } from "./content/podcasts/index.js";
import { students } from "./content/students/index.js";
import { celebrities } from "./content/celebrities/index.js";
import { careers } from "./content/careers/index.js";
import { training } from "./content/training/index.js";
import { team } from "./content/team/index.js";
import { alumni } from "./content/alumni/index.js";
import { pdd } from "./content/pdd/index.js";

export { site, home, centres, about, departments, programs, admissions, academics, placements, research, campus, events, clubs, podcasts, students, celebrities, careers, training, team, alumni, pdd };

const data = { site, home, centres, about, departments, programs, admissions, academics, placements, research, campus, events, clubs, podcasts, students, celebrities, careers, training, team, alumni, pdd };
export default data;
