// The data set every department file must have. Same keys, same shapes, in every department.
// A value of null means "not available yet": the page shows a "Not available yet" note for that section,
// and `npm run check:data` lists it so nothing is forgotten.
//
//   hod            { name, designation, phone, email, photo: { src, alt }, message: [paragraphs] | null }
//   vision         { vision: "…", mission: ["…"] } | null
//   peo            ["…"] | null                   Program Educational Objectives
//   pos            ["…"] | null                   Program Outcomes
//   psos           ["…"] | null                   Program Specific Outcomes
//   facultySession "2026-27"
//   faculty        [{ name, designation, qualification? }] | null
//   dqac           { intro, members: [{ name, role }], activities: ["…"] } | null
//   labs           [{ name, description?, equipment: ["…"] }] | null
//   magazines      [{ id, title, issue, summary?, file? }] | null
//   newsletter     [{ id, title, issue, summary?, file? }] | null
//   teachingLearning { intro, points: [{ title, text }] } | null
//   innovation     { intro, points: [{ title, text }] } | null
//   about          "…" | null                     overview paragraph (brochure)
//   duration       "4 Years" | null   semesters  "08" | null
//   highlights     ["…"] | null
//   careers        "…" | null      careerPoints ["…"] (optional bullets under it)
//   programmesOffered ["…"] | null   ([] = none)

export const DEPARTMENT_FIELDS = [
  "hod",
  "vision",
  "peo",
  "pos",
  "psos",
  "facultySession",
  "faculty",
  "dqac",
  "labs",
  "magazines",
  "newsletter",
  "teachingLearning",
  "innovation",
  "about",
  "duration",
  "semesters",
  "highlights",
  "careers",
  "careerPoints",
  "programmesOffered",
];

/** Standard NBA Program Outcome titles (engineering). Full statements can replace these strings. */
export const NBA_PO_TITLES = [
  "PO1 – Engineering knowledge",
  "PO2 – Problem analysis",
  "PO3 – Design/development of solutions",
  "PO4 – Conduct investigations of complex problems",
  "PO5 – Modern tool usage",
  "PO6 – The engineer and society",
  "PO7 – Environment and sustainability",
  "PO8 – Ethics",
  "PO9 – Individual and team work",
  "PO10 – Communication",
  "PO11 – Project management and finance",
  "PO12 – Life-long learning",
];

export const HOD_PHONE = "+91-9999753763";

/** Faculty rows from a compact "Name|Designation|Qualification" list. */
export const facultyList = (rows) =>
  rows.map((row) => {
    const [name, designation, qualification] = row.split("|").map((s) => s.trim());
    return qualification ? { name, designation, qualification } : { name, designation };
  });

/** Newsletter / magazine issues from "Title|Issue|url" rows. */
export const issues = (prefix, rows) =>
  rows.map((row, index) => {
    const [title, issue, file] = row.split("|").map((s) => s.trim());
    return { id: `${prefix}-${index + 1}`, title, issue, ...(file ? { file: encodeURI(file) } : {}) };
  });
