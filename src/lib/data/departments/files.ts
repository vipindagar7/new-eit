// Builds the per-department data (content + HoD messages) from the seven department files in src/data/departments/.
import { department as cse } from "../../../data/departments/cse.js";
import { department as dca } from "../../../data/departments/dca.js";
import { department as has } from "../../../data/departments/has.js";
import { department as dms } from "../../../data/departments/dms.js";
import { department as me } from "../../../data/departments/me.js";
import { department as ece } from "../../../data/departments/ece.js";
import { department as civil } from "../../../data/departments/civil.js";

export const departmentFiles = [cse, dca, has, dms, me, ece, civil];

type Hod = { name: string; designation: string; message?: string[] | null; photo?: unknown; phone?: string; email?: string };

export const content: Record<string, Record<string, unknown>> = {};
export const messages: { id: string; departmentSlug: string; name: string; designation: string; message: string[]; photo?: unknown; phone?: string; email?: string }[] = [];
for (const d of departmentFiles as unknown as ({ slug: string; hod: Hod } & Record<string, unknown>)[]) {
  const { slug, hod, ...sections } = d;
  content[slug] = sections;
  messages.push({ id: `hod-${slug}`, departmentSlug: slug, name: hod.name, designation: hod.designation, message: hod.message ?? [], photo: hod.photo, phone: hod.phone, email: hod.email });
}
