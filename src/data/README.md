# Site content — how to edit it

Every text, person, number and link on the website is in **`src/data/`**: one folder per area, one plain JavaScript
file per block. Each file holds one export in JSON format:

```js
// src/data/placements/recruiters.js
export const recruiters = [
  { "id": "recruiter-tcs", "name": "TCS", "logo": { "src": "/images/recruiters/tcs.webp", "alt": "TCS logo" } },
  …
];
```

Add, change or remove an entry and save: the page that uses this file shows it automatically. There is no central
file — each page and component imports its own data file directly.

```
src/data/<area>/<block>.js        ← you edit these (data only)
src/data/home/sections/*.js       ← home page section headings, descriptions and buttons
src/data/departments/<dept>.js    ← one file per department (+ _fields.js: the fields every department must have)
src/lib/data/<area>/*.ts          ← helpers and types for developers (sorting, look-ups) — no content here
```

Rules: text in "double quotes", a comma between items but none after the last one. If a file is broken,
`npm run dev` / `npm run build` stop and name the file.

## Common edits

| To change… | Open |
|---|---|
| A department (HoD, message, vision, PEO/PO/PSO, faculty, DQAC, labs, overview, programmes) | `departments/<cse|dca|has|dms|me|ece|civil>.js` |
| HoD photo | put the image at `public/images/hod/<cse|dca|has|dms|me|ece|civil>.png` |
| Home section headings | `home/sections/<section>.js` |
| Home About text and buttons (Director's / Chairman's message) | `home/about.js` |
| "Why Echelon?" tiles | `home/why-eit-points.js` (home), `about/why-eit.js` (Why EIT page) |
| 3-way partnership and placement offers (home) | `home/placement-highlights.js` |
| Our journey | `about/history.js` |
| Chairman / Director messages | `about/leadership-messages.js` |
| Labs / Centres of Excellence | `centres/centres.js` |
| Recruiters | `placements/recruiters.js` (logos in `public/images/recruiters/`) |
| Placement stories (home slider) | `placements/success-stories.js` |
| Placement figures | `placements/statistics.js` |
| Placement policy | `placements/policy-document.js` |
| Training partner logos | `training/partners.js` |
| Students' achievements, academic distinctions, Prashasti 2K26 | `students/achievements.js`, `students/academic-distinctions.js`, `students/prashasti-2026.js` |
| Events (`albumUrl` = Google Photos link) | `events/events.js` |
| Alumni | `alumni/records.js`, `alumni/summary.js`, `alumni/through-the-years.js` |
| Research summary, department publications, consultancy, patents | `research/*.js` |
| Committees | `about/committees.js` |
| Mandatory disclosure | `about/mandatory-disclosure.js` |
| Fees | `admissions/fees.js` |
| Academic calendar | `academics/academic-calendar.js` (PDFs in `public/files/academics/`) |
| Clubs | `clubs/clubs.js` |
| Address, phone, email | `site/contact.js` |

## Adding a brand-new data file

Create `src/data/<area>/<name>.js` with `export const <name> = …;` and import it in the page or component that
shows it: `import { <name> } from "@/data/<area>/<name>";`.

## Departments: one data set for all

Every department file has the same fields (listed in `departments/_fields.js`). If something is not available, set
it to `null` — the page then shows **"not available yet"**. Never delete a field.

## The data check

```
npm run check:data
```

Runs by itself during `npm run dev` (and again on every save in `src/data`). It reports missing department fields,
facts that differ between pages (highest package, HoD names, PIN code, phone, founding year), the same person
spelled differently, and fee tables that do not add up. `npm run check:data -- --strict` fails on errors (CI).
Set `DATA_CHECK=off` to skip it during `npm run dev`.
