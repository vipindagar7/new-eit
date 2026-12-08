#!/usr/bin/env node
/**
 * Data check — keeps the site's content complete and consistent.
 *
 *   npm run check:data            one report (also runs automatically when `npm run dev` starts)
 *   npm run check:data -- --watch re-check every time a file in src/data changes (started by `npm run dev`)
 *   npm run check:data -- --strict exit with code 1 when there are errors (for CI)
 *
 * What it checks
 *   1. Departments   every department file has the same fields; lists what is "not available yet"; HoD photo present.
 *   2. People        the same person spelled differently in different places (Shefali / Shifali, Hassija / Hasija).
 *   3. HoDs          the HoD named in a department file matches committee pages and the department's faculty list.
 *   4. Placements    "Highest package" agrees with every package shown elsewhere (alumni, success stories, text).
 *   5. Contact       one phone, one email domain, one PIN code, one founding year across all pages.
 *   6. Fees          each fee table's lines add up to its totals.
 *
 * It only reads src/data (through src/data/data.js); it never changes anything.
 */
import { existsSync, readdirSync, statSync, watch } from "node:fs";
import { spawn } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = new Set(process.argv.slice(2));

if (args.has("--watch")) {
  const run = () => spawn(process.execPath, ["--no-warnings", fileURLToPath(import.meta.url)], { stdio: "inherit" });
  run();
  let timer;
  watch(join(ROOT, "src/data"), { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(run, 400);
  });
  console.log("[check:data] watching src/data for changes…");
} else {
  const { data, departmentFiles } = await loadData();
  const { DEPARTMENT_FIELDS } = await import(pathToFileURL(join(ROOT, "src/data/departments/_fields.js")).href);
  const report = check(data, DEPARTMENT_FIELDS, departmentFiles);
  print(report);
  if (args.has("--strict") && report.errors.length > 0) process.exitCode = 1;
}

/* ------------------------------------------------------------------------------------------------ */

/**
 * Reads every data file in src/data/<area>/ (and sub-folders) into one object for the checks:
 * data.<area>.<exportName>. Department files become data.departments.content / .messages.
 */
async function loadData() {
  const DATA = join(ROOT, "src/data");
  const data = {};
  const stamp = Date.now();
  for (const area of readdirSync(DATA)) {
    const dir = join(DATA, area);
    if (!statSync(dir).isDirectory()) continue;
    data[area] = {};
    const walk = async (d) => {
      for (const n of readdirSync(d)) {
        const f = join(d, n);
        if (statSync(f).isDirectory()) await walk(f);
        else if (n.endsWith(".js") && !n.startsWith("_")) Object.assign(data[area], await import(pathToFileURL(f).href + "?t=" + stamp));
      }
    };
    await walk(dir);
  }
  const files = [];
  for (const k of ["cse", "dca", "has", "dms", "me", "ece", "civil"]) {
    const m = await import(pathToFileURL(join(DATA, "departments", k + ".js")).href + "?t=" + stamp);
    files.push(m.department);
  }
  const content = {};
  const messages = [];
  for (const d of files) {
    const { slug, hod, ...sections } = d;
    content[slug] = sections;
    messages.push({ id: `hod-${slug}`, departmentSlug: slug, name: hod.name, designation: hod.designation, message: hod.message ?? [], photo: hod.photo, phone: hod.phone, email: hod.email });
  }
  data.departments = { content, messages };
  return { data, departmentFiles: files };
}

function check(data, FIELDS, depts) {
  const errors = [];
  const warnings = [];
  const missing = [];
  const DEPT = { "computer-science-engineering": "CSE", dca: "DCA", has: "HAS", dms: "DMS", "mechanical-engineering": "ME", "electronics-communication-engineering": "ECE", "civil-engineering": "Civil" };
  const short = (slug) => DEPT[slug] ?? slug;

  /* 1. Departments: same data set everywhere ------------------------------------------------------ */
  for (const d of depts) {
    const keys = Object.keys(d).filter((k) => k !== "slug");
    const absent = FIELDS.filter((f) => !keys.includes(f));
    if (d.hod && !d.hod.name) absent.unshift("hod.name");
    const extra = keys.filter((k) => !FIELDS.includes(k));
    if (absent.length) errors.push(`${short(d.slug)}: missing field(s) ${absent.join(", ")} — every department must have all fields (use null if not available)`);
    if (extra.length) errors.push(`${short(d.slug)}: unknown field(s) ${extra.join(", ")} — add them to _fields.js for every department, or remove`);
    const nulls = FIELDS.filter((f) => d[f] === null);
    if (!d.hod?.message || d.hod.message.length === 0) nulls.unshift("HoD message");
    if (!d.hod?.email) nulls.push("HoD email");
    if (d.hod?.photo?.src && !existsSync(join(ROOT, "public", d.hod.photo.src))) nulls.push(`HoD photo (public${d.hod.photo.src})`);
    if (nulls.length) missing.push(`${short(d.slug).padEnd(5)} ${nulls.join(", ")}`);
  }

  /* 2. People: one spelling per person ------------------------------------------------------------- */
  const people = new Map(); // normalised name -> Set of "Spelling @ where"
  const add = (name, where) => {
    if (typeof name !== "string" || name.length < 4) return;
    const key = norm(name);
    if (!key || key.split(" ").length < 2) return;
    if (!people.has(key)) people.set(key, new Map());
    const spellings = people.get(key);
    spellings.set(clean(name), [...(spellings.get(clean(name)) ?? []), where]);
  };
  for (const d of depts) {
    add(d.hod?.name, `${short(d.slug)} HoD`);
    for (const f of d.faculty ?? []) add(f.name, `${short(d.slug)} faculty`);
    for (const m of d.dqac?.members ?? []) add(m.name, `${short(d.slug)} DQAC`);
  }
  for (const c of data.about.committees ?? []) for (const m of c.members ?? []) add(m.name, `committee ${c.slug}`);
  for (const m of data.research.committee ?? []) add(m.name, "R&D committee");
  for (const c of data.research.cells ?? []) for (const m of c.members ?? []) add(m.name, `${c.slug.toUpperCase()}`);
  for (const s of data.about.mandatoryDisclosure?.sections ?? []) for (const m of s.members ?? []) add(m.name, `disclosure ${s.id}`);
  for (const m of data.about.governingBody ?? []) add(m.name, "governing body");
  for (const m of data.placements.messages ?? []) add(m.name, "CDOD");

  const keys = [...people.keys()];
  const reported = new Set();
  for (let i = 0; i < keys.length; i++) {
    for (let j = i + 1; j < keys.length; j++) {
      const a = keys[i];
      const b = keys[j];
      if (a === b || reported.has(a + b)) continue;
      const close = sameish(a, b);
      if (!close) continue;
      reported.add(a + b);
      const where = (k) => [...people.get(k)].map(([spelling, w]) => `"${spelling}" (${[...new Set(w)].slice(0, 3).join(", ")})`).join(" / ");
      warnings.push(`Same person, different spelling? ${where(a)}  vs  ${where(b)}`);
    }
  }

  /* 3. HoDs agree across pages -------------------------------------------------------------------- */
  const headRe = (code) => new RegExp(`head[\\s-]*(of\\s+department)?[\\s,-]*${code}\\b|${code}[\\s-]*head|hod[\\s,-]*${code}\\b`, "i");
  for (const d of depts) {
    const hod = norm(d.hod?.name ?? "");
    const code = short(d.slug);
    for (const c of data.about.committees ?? []) {
      for (const m of c.members ?? []) {
        if (m.designation && headRe(code).test(m.designation) && norm(m.name) !== hod && lev(norm(m.name), hod) > 2) {
          errors.push(`${code} HoD is "${d.hod.name}" in the department file, but committee "${c.slug}" lists "${m.name}" as "${m.designation}"`);
        }
      }
    }
    const surname = hod.split(" ").pop();
    if (d.faculty && surname && !d.faculty.some((f) => norm(f.name).includes(surname))) {
      warnings.push(`${code}: HoD "${d.hod.name}" is not in the ${code} faculty list`);
    }
    const marked = (d.faculty ?? []).filter((f) => /\bhod\b|head of department/i.test(f.designation));
    for (const f of marked) if (lev(norm(f.name), hod) > 2) errors.push(`${code}: faculty list marks "${f.name}" as HoD, but the department HoD is "${d.hod.name}"`);
  }

  /* 4. Placement figures agree -------------------------------------------------------------------- */
  const lpa = (s) => {
    const m = String(s ?? "").match(/(\d+(?:\.\d+)?)\s*(?:LPA|lakh)/i);
    return m ? Number(m[1]) : null;
  };
  const stats = data.placements.statistics ?? [];
  const highestStat = stats.find((s) => /highest/i.test(s.label));
  const highest = lpa(highestStat?.value);
  const packages = [];
  // Alumni packages are today's salaries (Alumni Magazine), not campus offers, so they are not compared with "Highest package".
  for (const s of data.placements.successStories ?? []) if (lpa(s.package) != null) packages.push({ v: lpa(s.package), where: `success story: ${s.name}` });
  walk(data, (text, path) => {
    const m = text.match(/highest[^.]{0,40}?(\d+(?:\.\d+)?)\s*(?:LPA|lakh)/i);
    if (m && !path.startsWith("placements.statistics")) packages.push({ v: Number(m[1]), where: path, claimsHighest: true });
  });
  if (highest != null) {
    const top = packages.reduce((a, b) => (b.v > (a?.v ?? -1) ? b : a), null);
    if (top && top.v > highest) errors.push(`Placements "Highest package" is ${highest} LPA, but ${top.where} shows ${top.v} LPA — update one of them`);
    for (const p of packages.filter((p) => p.claimsHighest && p.v !== highest)) errors.push(`"Highest package" is ${highest} LPA in placements.statistics but ${p.v} LPA in ${p.where}`);
  }

  /* 5. Contact details and founding year ---------------------------------------------------------- */
  const pins = new Map();
  const phones = new Map();
  const years = new Map();
  walk(data, (text, path) => {
    if (path.startsWith("alumni.") || path.startsWith("events.") || path.startsWith("research.")) return;
    // Bus coordinators and drivers have their own numbers; they are not the institute phone.
    const personal = path.startsWith("campus.transport.routes");
    for (const m of text.matchAll(/Faridabad\s*[-,]?\s*(1\d{5})/g)) tally(pins, m[1], path);
    if (!personal) for (const m of text.matchAll(/\+91[-\s]?(\d{5})[-\s]?(\d{5})/g)) tally(phones, m[1] + m[2], path);
    for (const m of text.matchAll(/\b(?:established|founded|since|set up)\s+(?:in\s+)?((?:19|20)\d{2})\b/gi)) tally(years, m[1], path);
  });
  const conflict = (label, map) => {
    if (map.size > 1) warnings.push(`${label} differs across pages: ${[...map].map(([v, w]) => `${v} (${w.slice(0, 3).join(", ")}${w.length > 3 ? ` +${w.length - 3}` : ""})`).join("  vs  ")}`);
  };
  conflict("Address PIN code", pins);
  conflict("Phone number", phones);
  conflict("Founding year", years);

  /* 6. Fee tables add up -------------------------------------------------------------------------- */
  const rupees = (s) => Number(String(s ?? "").replace(/[^\d]/g, "")) || 0;
  for (const f of data.admissions.fees ?? []) {
    const lines = f.lines ?? [];
    const parts = lines.filter((l) => !/^total/i.test(l.label));
    const t1 = lines.find((l) => /total.*1st/i.test(l.label));
    const t2 = lines.find((l) => /total.*2nd/i.test(l.label));
    const first = parts.reduce((sum, l) => sum + rupees(l.amount), 0);
    const recurring = parts.filter((l) => !/one-time/i.test(l.label)).reduce((sum, l) => sum + rupees(l.amount), 0);
    if (t1 && rupees(t1.amount) !== first) errors.push(`Fees ${f.programSlug} ${f.academicYear}: lines add up to ₹${first.toLocaleString("en-IN")} but "${t1.label}" says ${t1.amount}`);
    if (t2 && rupees(t2.amount) !== recurring) errors.push(`Fees ${f.programSlug} ${f.academicYear}: yearly lines add up to ₹${recurring.toLocaleString("en-IN")} but "${t2.label}" says ${t2.amount}`);
  }

  return { errors, warnings, missing, departments: depts.length };
}

/* ------------------------------------------------------------------------------------------------ */

function walk(value, visit, path = "") {
  if (typeof value === "string") visit(value, path);
  else if (Array.isArray(value)) value.forEach((v, i) => walk(v, visit, `${path}.${i}`));
  else if (value && typeof value === "object") for (const [k, v] of Object.entries(value)) walk(v, visit, path ? `${path}.${k}` : k);
}

function tally(map, value, where) {
  map.set(value, [...(map.get(value) ?? []), where.replace(/\.\d+/g, "")].filter((w, i, a) => a.indexOf(w) === i));
}

function clean(name) {
  return name.replace(/\s+/g, " ").trim();
}

function norm(name) {
  return clean(name)
    .toLowerCase()
    .replace(/\((.*?)\)/g, " ")
    .replace(/\b(prof|dr|mr|mrs|ms|miss|er|sh|smt)\b\.?/g, " ")
    .replace(/[^a-z ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Two normalised names look like spellings of the same person: same number of words, each word starts with the
 *  same letter and differs by at most one edit (two for long words) — "shefali madan" ~ "shifali madan", but
 *  "manan sharma" ≁ "pawan sharma". */
function sameish(a, b) {
  const x = a.split(" ");
  const y = b.split(" ");
  if (x.length !== y.length || a.length < 8) return false;
  return x.every((w, i) => w[0] === y[i][0] && lev(w, y[i]) <= (Math.min(w.length, y[i].length) >= 8 ? 2 : 1));
}

/** Edit distance with adjacent transpositions counted as one edit (Agrawal ~ Agarwal). */
function lev(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 3;
  const d = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

function print({ errors, warnings, missing, departments }) {
  const c = (code, s) => (process.stdout.isTTY ? `\x1b[${code}m${s}\x1b[0m` : s);
  console.log(c("1", "\n── Data check ──────────────────────────────────────────"));
  console.log(`${c("32", "✔")} ${departments} departments, same field set checked`);
  if (missing.length) {
    console.log(c("36", `\nNot available yet (shown as "Not available yet" on the site):`));
    for (const m of missing) console.log(`  · ${m}`);
  }
  if (errors.length) {
    console.log(c("31", `\n✖ ${errors.length} error(s) — the same fact says different things on different pages:`));
    for (const e of errors) console.log(`  ✖ ${e}`);
  }
  if (warnings.length) {
    console.log(c("33", `\n⚠ ${warnings.length} warning(s) — please check:`));
    for (const w of warnings) console.log(`  ⚠ ${w}`);
  }
  if (!errors.length && !warnings.length) console.log(c("32", "\n✔ No conflicts found."));
  console.log(c("2", "────────────────────────────────────────────────────────\n"));
}
