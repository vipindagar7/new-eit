// DEPARTMENTS: one file per department, all with the same fields (./_fields.js lists them).
// This index turns them into departments.content (per-slug sections) and departments.messages (HoD messages),
// which is what the rest of the site reads through src/data/data.js.

import { department as cse } from "./cse.js";
import { department as dca } from "./dca.js";
import { department as has } from "./has.js";
import { department as dms } from "./dms.js";
import { department as me } from "./me.js";
import { department as ece } from "./ece.js";
import { department as civil } from "./civil.js";

export const departmentFiles = [cse, dca, has, dms, me, ece, civil];

const { content, messages } = departmentFiles.reduce(
  (acc, d) => {
    const { slug, hod, ...sections } = d;
    acc.content[slug] = sections;
    acc.messages.push({ id: `hod-${slug}`, departmentSlug: slug, name: hod.name, designation: hod.designation, message: hod.message ?? [], photo: hod.photo, phone: hod.phone, email: hod.email });
    return acc;
  },
  { content: {}, messages: [] },
);

export const departments = { content, messages };
