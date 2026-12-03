// Content for this area lives here — never inside components.
// The content shown by this area lives in src/data/content/ (file named below) and reaches here through src/data/data.js.
// Section in data.js: departments.messages
// Files: the `hod` block of each src/data/content/departments/<dept>.json
/** @typedef {import("@/types/data/departments/hod-messages").DepartmentMessage} DepartmentMessage */

import { departments as departmentsData } from "../data.js";
/** One HoD's message per department, keyed by departmentSlug. */
/**
 * @type {DepartmentMessage[]}
 */
export const departmentMessages = departmentsData.messages;
