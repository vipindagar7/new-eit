# Site content — how to edit it

All text, people, numbers and links on the website live in **`src/data/content/`** as **JSON files**, one folder per
area and one file per block. Components never hold content. The data folder holds only JSON and JavaScript — no
TypeScript.

```
src/data/content/<area>/<block>.json   ← you edit these (plain JSON)
src/data/content/<area>/index.js       ← puts an area's JSON files together (rarely touched)
src/data/data.js                       ← the central file: every page and component reads content through here
src/data/<area>/*.js                   ← small helpers on top of data.js (sorting, look-ups) — developers only
src/types/data/<area>/*.ts             ← the TypeScript types for those helpers (outside the data folder)
```

JSON rules: keys and text in "double quotes", a comma between items but **no comma after the last one**, no
comments. `npm run check:data` (and the build) stop with the file name if a JSON file is broken.

## Common edits

| To change… | Open |
|---|---|
| A department (HoD, message, vision, PEO/PO/PSO, faculty, DQAC, labs, newsletters, overview, programmes) | `content/departments/<cse|dca|has|dms|me|ece|civil>.json` |
| HoD photo | put the image at `public/images/hod/<cse|dca|has|dms|me|ece|civil>.png` |
| Home section headings (titles, descriptions, timings) | `content/home/sections.json` |
| Chairman's quote on Home | `content/home/chairman-quote.json` |
| "Why Echelon?" tiles | `content/home/why-eit-points.json` (home) and `content/about/why-eit.json` (Why EIT page) |
| 3-way partnership and placement offers (Home) | `content/home/placement-highlights.json` |
| Our journey (timeline) | `content/about/history.json` |
| Labs / Centres of Excellence (27 labs, logos, Magnificent 07) | `content/centres/centres.json` |
| Recruiters (logos) | `content/placements/recruiters.json` (logos in `public/images/recruiters/`) |
| Training partner logos | `content/training/partners.json` (logos in `public/images/partners/`) |
| Placement policy (full CDOD policy) | `content/placements/policy-document.json` |
| Batch-wise placement table | `content/placements/batch-placements.json` |
| Placement figures | `content/placements/statistics.json` |
| Students' achievements / academic distinctions | `content/students/achievements.json`, `content/students/academic-distinctions.json` |
| Prashasti 2K26 award list | `content/students/prashasti-2026.json` |
| Events (and Google Photos album links: `albumUrl`) | `content/events/events.json` |
| Alumni record, summary, "through the years" | `content/alumni/records.json`, `summary.json`, `through-the-years.json` |
| Research publication summary, department-wise publications, consultancy | `content/research/publication-summary.json`, `department-publications.json`, `consultancy.json` |
| Committees (IQAC, grievance, anti-ragging, ICC, SC/ST) | `content/about/committees.json` |
| Mandatory disclosure | `content/about/mandatory-disclosure.json` |
| Fees | `content/admissions/fees.json` |
| Academic calendar (EIT 5th/7th, EIT 1st/3rd, GGSIPU) | `content/academics/academic-calendar.json` (PDFs in `public/files/academics/`) |
| Clubs | `content/clubs/clubs.json` |
| PDD | `content/pdd/division.json` |
| Address, phone, email | `content/site/contact.json` |

## Departments: one data set for all

Every department file has exactly the same fields (listed in `content/departments/_fields.js`).
If something is not available, set it to `null` — the page then shows **"not available yet"** instead of
leaving a gap or showing made-up text. Never delete a field.

## Adding a new JSON block

1. Create `content/<area>/<name>.json`.
2. In `content/<area>/index.js` add `import <name> from "./<name>.json" with { type: "json" };` and add `<name>` to the
   exported object. It is then available everywhere as `data.<area>.<name>`.

## The data check

```
npm run check:data
```

It also runs by itself while `npm run dev` is running, and again every time you save a file in `src/data`.
It reports:

- what each department is still missing ("not available yet"),
- facts that differ between pages (highest package, HoD names, PIN code, phone, founding year),
- the same person spelled differently on different pages,
- fee tables whose lines do not add up to the totals.

`npm run check:data -- --strict` fails (exit code 1) when there are errors — useful in CI.
Set `DATA_CHECK=off` to skip it during `npm run dev`.
