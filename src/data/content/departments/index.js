// DEPARTMENTS: one file per department, all with the same fields (./_fields.js lists them).
// This index turns them into departments.content (per-slug sections) and departments.messages (HoD messages),
// which is what the rest of the site reads through src/data/data.js.

import cse from "./cse.json" with { type: "json" };
import dca from "./dca.json" with { type: "json" };
import has from "./has.json" with { type: "json" };
import dms from "./dms.json" with { type: "json" };
import me from "./me.json" with { type: "json" };
import ece from "./ece.json" with { type: "json" };
import civil from "./civil.json" with { type: "json" };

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
