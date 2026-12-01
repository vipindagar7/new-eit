# EIT website, standalone edition (no CMS)

Every section reads its content from `src/data/data.js`, through the files in `src/data`. There is no CMS, no database and no
`CMS_API_URL`. To change the site, edit the matching file and save.

## Run it
```bash
npm install
cp .env.example .env.local
npm run dev          # http://localhost:3000
# production:
npm run build && npm run start
```

## One file controls the content: `src/data/data.js`
`data.js` is organised page by page (`site`, `home`, `centres`, `about`, `departments`, `programs`,
`admissions`, `academics`, `placements`, `research`, `campus`, `events`, `clubs`, `podcasts`,
`students`, `celebrities`, `careers`). Each file in `src/data/**` takes its own slice from it, for
example `src/data/about/history.ts` exports `history` from `about.history` in `data.js`.

```
data.js  ->  src/data/<page>/<file>.ts  ->  src/lib/*  ->  pages and components
```

Edit `data.js`, save, and the pages that use that slice update (run `npm run dev`; for production,
rebuild).

| What you see | Section in `data.js` |
| --- | --- |
| Hero slides, About block, Why EIT cards, Breaking News strip, campus collage, admissions band | `home` |
| Centres ring ("The Magnificent 07") | `centres.centres` |
| Journey / history timeline, governing body, approvals, Chairman and Director messages, committees | `about` |
| Programs (cards and detail pages) | `programs.catalogue`, `programs.details` |
| Head of Department messages | `departments.messages` |
| Placement numbers, recruiters, stories, activities | `placements` |
| Events and notices | `events` |
| Clubs, societies | `clubs` |
| Podcasts | `podcasts` |
| Student work, voices, achievements | `students` |
| Admissions procedure, fees, scholarships, policies | `admissions` |
| Research (patents, papers, FDP, cells) | `research` |
| Facilities, galleries, library, anti-ragging | `campus` |
| Job openings | `careers.openings` |
| Institute details, contact, social links | `site` |

Not in `data.js` (structure rather than content): the menu and footer (`src/data/site/navigation.ts`,
`footer.ts`), the department list and its sub-pages (`src/data/departments/departments.ts`), the
headings of homepage sections (for example `centresSection` in `src/data/home/centres.ts`), and PDFs
(`src/data/site/documents.ts`).

## Pictures
Every picture the data files point to is a generated placeholder in `public/images/...`. Replace a
file with a real photograph of the same name and it appears. The hero videos in `public/videos/hero`
are optional.

## Forms
Contact, careers, alumni, complaint, registration and admission enquiry forms save to
`./submissions/<form>.jsonl` (uploaded files go to `./submissions/files`). This needs a server with
a writable disk. On read-only hosting (for example Vercel) replace `src/lib/submissions.ts` with an
email or database call.

## Placeholder content
Names, numbers, dates, fees and messages in `src/data` are illustrative. Replace them with the
institute's real, approved details before the site goes live.

## What changed in this version (redesign)

All of it is still controlled from `src/data/data.js`.

| Page / section | Where its content is in `data.js` |
| --- | --- |
| About page: timeline (hanging cards) | `about.history` |
| About page: Vision & Mission | `about.visionMission` (vision, mission points, values) |
| Training page and `/training/<slug>` | `training.domains` (the 6 groups) and `training.trainings` (each has a `domain` and a `centre`) |
| Lab pages `/centres/<slug>` | `centres.centres` (each has `slug`, `tagline`, `domain`); the trainings listed on a lab page are the ones whose `centre` equals its slug |
| Development Team page `/development-team` | `team.members` — add one line `{ name: "...", role: "..." }` per person. The page is linked from the footer on every page. |
| Department sub-pages (Vision, PEO, PO, Faculty, DQAC, Labs, Magazines, Newsletter, Teaching-Learning, Innovation, Placement Data) | `departments.content["<department-slug>"]` |

To add a magazine or newsletter PDF: put the file in `public/files/` and add `file: "/files/name.pdf"` to that issue in `departments.content`. The "Download PDF" button appears by itself.

### Homepage behaviour
- On screens at least 1024px wide and 640px tall (and without "reduce motion"), every homepage section is exactly one screen and scrolling snaps from one to the next; the section you leave scrolls up and dims, the next one scales up into place. Smaller screens and reduced motion scroll normally.
- A section that is taller than the screen is scaled down a little to fit (never below 80%). The wrappers are `src/components/home/HomeSnapItem.tsx` and the `home-snap` rules in `src/app/globals.css`.
- The hero and About are two plain sections (no pinned morph). The About picture is cut into 4 slanted panels and follows the hero carousel.

### Page transition
`src/components/layout/PageCurlTransition.tsx` is a 3D double-door transition: the doors swing shut on the current page, the route changes, the doors swing open on the new page. It is an overlay (never a wrapper around the page). It is skipped for reduced motion and phones under 640px wide. To switch it off, set `pageCurlEnabled: false` in `src/lib/site-data.ts`.

### Placeholders
All wording for training, departments, vision/mission and the pictures under `public/images` are placeholders (pictures are generated artwork). Replace them with the institute's approved text and photographs; file names can stay the same.

## Update: 27 labs, 24 reasons, home Training

- **Labs:** `centres.centres` in `data.js` now holds 27 labs. Each has its own page `/centres/<slug>`. Put `featured: true` on the seven you want in the home page's Magnificent 07 (keep it to seven). `/centres` ("Explore all labs") lists all 27 with a domain filter and search.
- **Trainings:** `training.trainings` holds 61 trainings (every lab has 2 or 3). Each has its own page `/training/<slug>`. The home page has a Training section (domain tabs that rotate by themselves, trainings as cards).
- **Why EIT:** `about.whyEit` has the 24 reasons shown on `/about/why-eit`. The home page's 6 reasons are separate (`home.whyEitPoints`).
- **Timeline:** only on the About page now. Hanging cards glide along a rail in an endless loop (hover pauses), sway on their strings and swing in on scroll.
- Lab names, descriptions, trainings and the 24 reasons are placeholders; the 20 new lab pictures are generated artwork named `public/images/centres/<slug>.webp` (replace the files, keep the names).

## Light and dark theme (follows the system)

The site follows the visitor's system setting (`prefers-color-scheme`); there is no manual toggle.
Everything lives in `src/app/globals.css`:

- `:root` holds the light tokens. The `@media (prefers-color-scheme: dark)` block swaps only the neutrals
  (`--background`, `--eit-white` = card surface, `--eit-surface`, `--eit-parchment*`, `--primary`/`--foreground` = text,
  `--muted-foreground`, borders, section washes `--eit-wash-*`, `--eit-brick`).
- **Pastels never change** (`--eit-mist/sage/lilac/blush/butter/peach/rose/sand`, `--eit-accent`).
- Anything with a pastel or navy fill keeps the light tokens inside it (the long selector list at the top of the
  file, or add the `light-ctx` class to any element), so navy text stays navy on a pastel card and `bg-card` stays white there.
- Use `bg-card` (not `bg-white`) for surfaces, `bg-eit-wash-*` for pale section backgrounds, `text-eit-brick` for the red
  emphasis text. `bg-white/10–30` are intentional glass overlays on dark panels.
- Navbar colours are classes (not animated inline colours) so they follow the theme; `theme-color` meta has both values;
  a full-colour logo file is turned white on dark.
- To preview: browser DevTools → Rendering → "Emulate CSS prefers-color-scheme".

## Labs and trainings from the labs PDF

- `centres.centres` in `src/data/data.js` now holds **27 labs**: 11 real industry labs first (NVIDIA, Orangewood, Pearson, KPMG, Apple, Cisco, Google, IBM, Oracle, NASSCOM, Amazon — text taken from the labs PDF) and 16 placeholders. 7 real labs are `featured` (home orbit).
- A real lab has `partner`, `vision`, `closing` and `sections`; each section is `{ id, title, nav, kind?, blocks?, groups? }` and `blocks` are `{p}` (paragraph, `**bold**` allowed), `{ul}`, `{h}` or `{links}`. The lab page (`components/centres/LabContent.tsx`) renders whatever sections exist, with a sticky section nav; a lab with no `sections` uses the older simple page.
- `training.trainings` has **132 trainings** from the PDF: each lab's flagship programme (`kind: "program"`), its certification table rows (`"certification"`) and plain course lists (`"course"`, with `group` or `link` when the PDF gave one). The old placeholder trainings and their level/duration fields are gone; duration/level were not in the PDF.
- New training domains: Cloud Computing, Software & App Development, Communication & Career Skills, Future Skills. Domains with no labs are hidden from the labs filter.
- Lab images for the 11 real labs are procedural placeholders in `public/images/centres/<slug>.webp` — replace with real photos.
- Why EIT is now a pastel card grid (no accordion); the Breaking News strip is a numbered stepper.

## Audit script: which files are updated, missing or broken

```bash
npm run audit                                   # scan everything, write audit-report/
npm run audit -- --live http://localhost:3000   # ALSO open every page of the running site and check each file loads
```

Open `audit-report/audit-report.html` in a browser (also `audit-report.csv` for Excel and `audit-report.json`).

It scans the logo, favicon, apple icon, manifest, social share image, every image / video / PDF path in
`src/data/data.js` and in the code, the PDF registry (`src/data/site/documents.ts`) and every file in `/public`.
For each file it shows: status, where it is on disk, which page(s) use it, which data path / code line refers to it,
size and pixel size.

| Status | Meaning |
| --- | --- |
| UPDATED | you replaced or added it since the placeholders |
| NOT UPDATED | still the original placeholder |
| MISSING | the site points to a file that is not there (also catches NAME-CASE mistakes such as `Logo.PNG` vs `logo.png`, which work on Windows/Mac and break on the live server) |
| ERROR | file is there but empty, truncated, corrupt, or its content does not match its extension; or it returned an error on the live site |
| WARN | loads, but is huge, low resolution, has capital letters/spaces in its name, or a PDF is uploaded but still `available: false` |
| UNUSED | in `/public` but no page uses it |

It also lists `data.js` sections you have edited, text that still reads like a placeholder (with line numbers and pages),
items that have no image, and links that are still `#`.

"Updated" is judged against `scripts/audit-baseline.json` (SHA-1 of every file and data section as delivered).
Do not delete it. `npm run audit -- --baseline --force` resets it, after which everything counts as NOT UPDATED again.
`--strict` makes the command exit with an error when anything is MISSING or ERROR (useful in CI).

## Real content (28 Nov 2026)

`src/data/data.js` now carries real content from the "Website Content" document (.pages), the DCA / ECE / HAS
newsletters, the Alumni Placement Record 2026 and eitfaridabad.com:

| Area | Source | Where |
| --- | --- | --- |
| 11 labs (approved COE booklet + Robotics & IoT, Embedded, Advanced Drone Lab) | Website Content §1 | `centres.centres`, /centres |
| 78 lab certifications + 44 campus/online trainings + semester pathways | §1, §2 | `training.*`, /training |
| 44 student projects + 2 startups | §3 | `students.projects`, /student-work |
| 7 societies, sub-societies, 19 activities | §4 | `clubs.*`, /clubs |
| 36 dated events, notices | newsletters, site | `events.*`, /events, /gallery |
| Video testimonials (4 YouTube Shorts, 3 Instagram reels), 16 quotes | §6, site | `students.*` |
| Podcast episodes 1 and 4 | §7 | `podcasts.episodes` |
| Celebrities, Filming at Echelon | §8, site | `celebrities.*` |
| Campus life text, quote, Star Night | §9 | `campus.intro` |
| Programmes, intakes, eligibility, fees 2026-27 | §10, site | `programs.details`, `admissions.fees` |
| Alumni Placement Record: 661 alumni, batches 2011–2023, 139 spotlight posters | Alumni PDF | `alumni.*`, /alumni, /placements/placed-students |
| Placement stats, 52 recruiters, policy, CDOD message | §12, site | `placements.*` |
| Chairman/Director messages, Governing Body (14), Vision/Mission, IQAC | site, §15 | `about.*` |
| Department HODs, ECE vision/PEO/PSO/DQAC, HAS DQAC, CSE faculty, newsletters (PDF) | §16–20, newsletters | `departments.*`, `/documents/newsletters/` |

"Division of Training and Placement" is renamed "Career Development and Outreach Division" (CDOD) everywhere.
Without a CMS the alumni directory, placed students, events, notices and galleries now read data.js.
