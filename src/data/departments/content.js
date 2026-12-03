// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: departments.content
// Files: src/data/content/departments/<dept>.json (one per department, same fields — see _fields.js)
//
// What every department sub-page shows, keyed by department slug, then by the kind of section.
/** @typedef {import("@/types/data/departments/content").DepartmentContent} DepartmentContent */
import { departments as departmentsData } from "../data.js";
/** @type {Record<string, DepartmentContent>} */
export const departmentContent = departmentsData.content;
