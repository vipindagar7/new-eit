# Site content — how to edit it

All text, people, numbers and links on the website live in **`src/data/content/`**, one folder per area and one
file per block. Components never hold content.

```
src/data/content/<area>/<block>.js   ← you edit these (plain JavaScript objects)
src/data/content/<area>/index.js     ← puts an area's blocks together (rarely touched)
src/data/data.js                     ← the central file: every page and component reads content through here
src/data/<area>/*.ts                 ← types + small helpers on top of data.js (developers only)
```

## Common edits

| To change… | Open |
|---|---|
| A department (HoD, message, vision, PEO/PO/PSO, faculty, DQAC, labs, newsletters, placement data) | `content/departments/<cse|dca|has|dms|me|ece|civil>.js` |
| HoD photo | put the image at `public/images/hod/<cse|dca|has|dms|me|ece|civil>.png` |
| Committees (IQAC, grievance, anti-ragging, ICC, SC/ST) | `content/about/committees.js` |
| Mandatory disclosure | `content/about/mandatory-disclosure.js` |
| Placement figures | `content/placements/statistics.js` |
| Fees | `content/admissions/fees.js` |
| Academic calendar | `content/academics/academic-calendar.js` |
| Clubs | `content/clubs/clubs.js` |
| PDD | `content/pdd/division.js` |
| Address, phone, email | `content/site/contact.js` |

## Departments: one data set for all

Every department file has exactly the same fields (listed in `content/departments/_fields.js`).
If something is not available, set it to `null` — the page then shows **"not available yet"** instead of
leaving a gap or showing made-up text. Never delete a field.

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
