#!/usr/bin/env node
/**
 * EIT content & asset audit.
 *
 *   npm run audit                      scan the project, write audit-report/ (html + json + csv)
 *   npm run audit -- --live            ALSO open every page of a running site and check that each
 *                                      image / video / PDF really loads (default http://localhost:3000)
 *   npm run audit -- --live http://localhost:3401
 *   npm run audit -- --baseline        (re)create scripts/audit-baseline.json  (see "How 'updated' works")
 *   npm run audit -- --open            print the report path at the end (no browser is launched)
 *
 * What it scans (everything, from the logo to the last PDF):
 *   1. Logo and brand files: eit-logo, white logo, favicon, apple icon, web-app manifest icons, social share image
 *   2. Every image / video / icon / file path written in src/data/data.js (+ typed src/data/**)
 *   3. Every /images, /videos, /documents path written in the code (src/**)
 *   4. The PDF registry (src/data/site/documents.ts)
 *   5. Every file that sits in /public, even when nothing uses it (UNUSED)
 *   6. Text in data.js that still reads like a placeholder ("Placeholder", "Lorem", "TBD", "#" links ...)
 *   7. Optional --live crawl: the real page-by-page check of what the browser loads
 *
 * How "updated" works:
 *   scripts/audit-baseline.json is a fingerprint (SHA-1) of every file and every data.js section as they
 *   were when the placeholders were generated. A file / section whose fingerprint still matches the
 *   baseline = NOT UPDATED (still the placeholder). A different fingerprint, or a file that is not in
 *   the baseline = UPDATED (you replaced / added it).
 *
 * Statuses:
 *   UPDATED   you changed or added it
 *   PLACEHOLDER   file/section exists but is still the original placeholder
 *   MISSING   the site points to a file that is not there (404 on the page)
 *   ERROR     the file is there but broken (empty, corrupt, truncated, wrong type, wrong name case)
 *   WARN      loads, but something is off (huge file, tiny image, extension doesn't match, ...)
 *   UNUSED    file is in /public but no page uses it
 *
 * Node >= 18, no dependencies.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join, relative, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

/* ------------------------------------------------------------------ setup */
const ROOT = fileURLToPath(new URL("..", import.meta.url));
const PUBLIC = join(ROOT, "public");
const SRC = join(ROOT, "src");
const BASELINE_FILE = join(ROOT, "scripts", "audit-baseline.json");
const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const liveIdx = args.indexOf("--live");
const LIVE = liveIdx >= 0 ? (args[liveIdx + 1] && !args[liveIdx + 1].startsWith("--") ? args[liveIdx + 1] : "http://localhost:3000").replace(/\/$/, "") : null;
const outIdx = args.indexOf("--out");
const OUT_DIR = join(ROOT, outIdx >= 0 ? args[outIdx + 1] : "audit-report");
const tty = process.stdout.isTTY;
const c = (code, s) => (tty ? `\x1b[${code}m${s}\x1b[0m` : s);
const color = { UPDATED: 32, PLACEHOLDER: 33, MISSING: 31, ERROR: 31, WARN: 35, UNUSED: 90, OK: 32 };

const rel = (p) => relative(ROOT, p).split(sep).join("/");
const sha1 = (buf) => createHash("sha1").update(buf).digest("hex");
const IGNORE_NAMES = new Set(["README.md", ".gitkeep", ".DS_Store", "Thumbs.db"]);
const MEDIA_EXT = /\.(webp|png|jpe?g|gif|avif|svg|ico|mp4|webm|mov|pdf|docx?|xlsx?|pptx?|zip)$/i;
const PUBLIC_PREFIX = /^\/(images|videos|documents|icons|files|fonts)\//;


function walkDir(dir, filter = () => true, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) {
      if (name === "node_modules" || name === ".next") continue;
      walkDir(full, filter, out);
    } else if (filter(full, name)) out.push(full);
  }
  return out;
}

/* ------------------------------------------------------------------ routes (which pages exist) */
const routes = walkDir(join(SRC, "app"), (_, n) => n === "page.tsx" || n === "page.ts" || n === "page.js").map((f) => {
  const r = "/" + relative(join(SRC, "app"), dirname(f)).split(sep).filter((s) => !/^\(.*\)$/.test(s)).join("/");
  return r === "/." || r === "/" ? "/" : r;
});
const routeRegexes = routes.map((r) => new RegExp("^" + r.replace(/\[\.\.\.[^\]]+\]/g, ".+").replace(/\[[^\]]+\]/g, "[^/]+") + "$"));
const routeExists = (p) => routeRegexes.some((rx) => rx.test(p.replace(/<[^>]+>/g, "x")));
const routeOfAppFile = (file) => {
  const r = "/" + relative(join(SRC, "app"), dirname(file)).split(sep).filter((s) => !/^\(.*\)$/.test(s)).join("/");
  return r === "/." ? "/" : r;
};

/* ------------------------------------------------------------------ which data.js section feeds which page */
const SECTION_PAGES = {
  "site": ["All pages (header, footer, SEO)"],
  "home.heroSlides": ["/"],
  "home.campusMoments": ["/", "/campus-life"],
  "home": ["/"],
  "centres.centres": ["/", "/centres", "/centres/<slug>", "/training"],
  "training": ["/", "/training", "/training/<slug>", "/centres/<slug>"],
  "team": ["/development-team"],
  "about.whyEit": ["/about/why-eit", "/"],
  "about.visionMission": ["/about"],
  "about.history": ["/about"],
  "about.governingBody": ["/about/governing-body"],
  "about.approvals": ["/about/approvals"],
  "about.leadershipMessages": ["/about/chairman-message", "/about/director-message"],
  "about.mandatoryDisclosure": ["/about/mandatory-disclosure"],
  "about.committees": ["/about/iqac", "/about/internal-committee-women-cell", "/about/sc-st-cell", "/about/grievance-redressal"],
  "about": ["/about"],
  "departments": ["/departments", "/departments/<department>", "/departments/<department>/<section>"],
  "programs.catalogue": ["/", "/programs", "/programs/<slug>"],
  "programs": ["/programs/<slug>"],
  "admissions.procedure": ["/admissions/procedure"],
  "admissions.checklist": ["/admissions/document-checklist"],
  "admissions.entranceExams": ["/admissions/ipu-cet"],
  "admissions.fees": ["/admissions/fees-structure"],
  "admissions.policies": ["/admissions/refund-policy", "/admissions/fee-reimbursement"],
  "admissions.scholarships": ["/admissions/scholarship"],
  "admissions": ["/admissions"],
  "academics.calendars": ["/academics/calendar"],
  "academics.circulars": ["/academics/circulars"],
  "academics": ["/academics"],
  "placements.gallery": ["/placements", "/placements/gallery"],
  "placements.recruiters": ["/placements/recruiters", "/placements"],
  "placements.successStories": ["/placements", "/placements/placed-students"],
  "placements.process": ["/placements/process"],
  "placements.policy": ["/placements/policy"],
  "placements.mous": ["/placements/mous"],
  "placements.studentsSpeak": ["/placements/students-speak"],
  "placements.recruitersSpeak": ["/placements/recruiters-speak"],
  "placements.messages": ["/placements/message-hod-tp"],
  "placements.activities": ["/placements/expert-lectures", "/placements/hr-conclave", "/placements/industrial-visits", "/placements/job-fair", "/placements/skill-development"],
  "placements.highestPerformers": ["/placements/highest-performers"],
  "placements": ["/placements"],
  "research.patents": ["/research/patents"],
  "research.journalPapers": ["/research/journal-papers"],
  "research.conferencePapers": ["/research/conference-papers"],
  "research.booksAndChapters": ["/research/books"],
  "research.mous": ["/research/mous"],
  "research.committee": ["/research/r-and-d-committee"],
  "research.fdp": ["/research/fdp"],
  "research.cells": ["/research/edc", "/research/iic", "/research/ipr"],
  "research": ["/research"],
  "campus.facilities": ["/campus-life"],
  "campus.locations": ["/campus-life"],
  "campus.galleries": ["/gallery", "/gallery/<id>", "/campus-life"],
  "campus.library": ["/campus-life/library"],
  "campus.antiRagging": ["/campus-life/anti-ragging"],
  "campus": ["/campus-life"],
  "events.events": ["/", "/events", "/events/<slug>", "/events/upcoming", "/events/archive"],
  "events.announcements": ["/", "/events/notices"],
  "events": ["/events"],
  "clubs.clubs": ["/clubs"],
  "clubs.societies": ["/clubs/professional-societies"],
  "clubs": ["/clubs"],
  "podcasts": ["/podcasts"],
  "students": ["/student-work"],
  "celebrities": ["/celebrities"],
  "careers": ["/careers", "/careers/<id>"],
};
function pagesForPath(dataPath, slug) {
  const key = dataPath.replace(/\[\d+\]/g, "");
  const parts = key.split(".");
  for (let n = Math.min(parts.length, 2); n >= 1; n--) {
    const k = parts.slice(0, n).join(".");
    if (SECTION_PAGES[k]) return SECTION_PAGES[k].map((p) => (slug ? p.replace(/<[^>]+>/, slug) : p));
  }
  return ["(page not mapped)"];
}
const sectionOf = (dataPath) => dataPath.replace(/\[\d+\]/g, "").split(".").slice(0, 2).join(".");

/* ------------------------------------------------------------------ load data.js */
// data.js is the central re-export; the content lives in src/data/content/<area>/<block>.js.
// For line numbers we rebuild one virtual text in the old "export const area = { key: ... }" shape and remember
// which content file and line each virtual line came from.
const dataPath = join(SRC, "data", "data.js");
process.removeAllListeners("warning"); // ESM .js files in a package without "type": "module"
const dataModule = await import(pathToFileURL(dataPath).href);
const roots = Object.fromEntries(Object.entries(dataModule).filter(([k, v]) => k !== "default" && v && typeof v === "object"));
const kebabCase = (k) => k.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const dataLines = [];
const lineOrigin = []; // virtual line index -> "src/data/content/x/y.js:N"
for (const area of Object.keys(roots)) {
  const dir = join(SRC, "data", "content", kebabCase(area));
  if (!existsSync(dir)) continue;
  dataLines.push(`export const ${area} = {`);
  lineOrigin.push(`src/data/content/${kebabCase(area)}/index.js:1`);
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".js") && f !== "index.js").sort()) {
    const text = readFileSync(join(dir, file), "utf8").split("\n");
    const key = (text[0].match(/^\/\/ \w+\.(\S+)/) ?? [])[1] ?? file.replace(/\.js$/, "");
    text.forEach((line, j) => {
      const e = line.match(/^export const \w+ = (.*)$/);
      dataLines.push(e ? `  ${key}: ${e[1]}` : `  ${line}`);
      lineOrigin.push(`src/data/content/${kebabCase(area)}/${file}:${j + 1}`);
    });
  }
  dataLines.push("};");
  lineOrigin.push(`src/data/content/${kebabCase(area)}/index.js:1`);
}
const dataSource = dataLines.join("\n");
const originOf = (line) => (line ? lineOrigin[line - 1] : undefined);

// line lookup: nth occurrence of a quoted string -> line number
const occurrence = new Map();
function lineOf(str) {
  const needle = JSON.stringify(str);
  const n = (occurrence.get(needle) ?? 0) + 1;
  occurrence.set(needle, n);
  let seen = 0;
  for (let i = 0; i < dataLines.length; i++) {
    if (dataLines[i].includes(needle)) if (++seen === n) return i + 1;
  }
  return undefined;
}

/* ------------------------------------------------------------------ walk data.js */
const TEXT_PLACEHOLDER = [
  /placeholder/i,
  /lorem ipsum/i,
  /\btbd\b/i,
  /\bto be (added|updated|announced|confirmed|decided)\b/i,
  /\bcoming soon\b/i,
  /\breplace (with|this)\b/i,
  /\b(your|insert) (text|name|content|description) here\b/i,
  /example\.(com|org|net)/i,
  /\bxxx+\b/i,
  /\bdummy\b/i,
  /\b(sample|illustrative) (text|data|content)\b/i,
  /(0{7,}|1234567)/,
  /Students work on hands-on tasks, mentored projects and short trainings/, // the 16 placeholder labs
];
const assetRefs = []; // {value, where, label, pages, line, field}
const externalRefs = [];
const textHits = []; // {where, snippet, pages, line, section}
const emptySlots = []; // objects lacking image where siblings have one
const badLinks = [];
const itemFingerprints = {}; // section -> {hash, items:{id:hash}}

const labelOf = (o) => (o && typeof o === "object" ? o.name ?? o.title ?? o.heading ?? o.id ?? o.slug ?? undefined : undefined);
function walk(value, p, ctx) {
  if (typeof value === "string") {
    const isPublic = PUBLIC_PREFIX.test(value) || (value.startsWith("/") && MEDIA_EXT.test(value) && !value.startsWith("//"));
    const pages = pagesForPath(p, ctx.slug);
    if (isPublic) {
      assetRefs.push({ value, where: `${p}`, file: (originOf(lineOf(value)) ?? "src/data/data.js").split(":")[0], line: lineOf(value), label: ctx.label, pages, section: sectionOf(p) });
    } else if (/^https?:\/\//.test(value) && MEDIA_EXT.test(value.split("?")[0])) {
      externalRefs.push({ value, where: p, line: lineOf(value), label: ctx.label, pages });
    }
    const key = p.split(".").pop().replace(/\[\d+\]/, "");
    if (/^(href|url|link|cta|ctaHref)$/i.test(key) && (value === "#" || value.trim() === "")) {
      badLinks.push({ where: p, value, line: lineOf(value), label: ctx.label, pages });
    }
    if (value.length > 2 && !isPublic && TEXT_PLACEHOLDER.some((rx) => rx.test(value))) {
      textHits.push({ where: p, snippet: value.length > 120 ? value.slice(0, 117) + "..." : value, line: lineOf(value), label: ctx.label, pages, section: sectionOf(p) });
    }
    return;
  }
  if (Array.isArray(value)) {
    // objects in this array with / without an image slot
    const objs = value.filter((v) => v && typeof v === "object" && !Array.isArray(v));
    const hasImg = (o) => ["image", "photo", "src", "logo", "poster", "thumbnail", "avatar", "banner"].some((k) => o[k] != null && o[k] !== "");
    const looksVisual = (o) => ["image", "photo", "logo", "poster", "thumbnail", "avatar", "banner"].some((k) => k in o);
    if (objs.length > 1 && objs.some(hasImg) && objs.some((o) => !hasImg(o))) {
      objs.filter((o) => !hasImg(o)).forEach((o) => emptySlots.push({ where: p, label: labelOf(o) ?? "(item)", pages: pagesForPath(p, o.slug ?? o.id), section: sectionOf(p), withSiblings: objs.filter(hasImg).length }));
    } else if (objs.length && objs.every((o) => looksVisual(o) && !hasImg(o))) {
      objs.forEach((o) => emptySlots.push({ where: p, label: labelOf(o) ?? "(item)", pages: pagesForPath(p, o.slug ?? o.id), section: sectionOf(p), withSiblings: 0 }));
    }
    value.forEach((v, i) => walk(v, `${p}[${i}]`, v && typeof v === "object" ? { slug: v.slug ?? v.id ?? ctx.slug, label: labelOf(v) ?? ctx.label } : ctx));
    return;
  }
  if (value && typeof value === "object") {
    for (const k of Object.keys(value)) {
      const v = value[k];
      // an `image: ""` / `src: ""` slot that was deliberately left blank
      if (typeof v === "string" && v.trim() === "" && /^(image|photo|src|logo|poster|thumbnail|video|file|pdf)$/i.test(k)) {
        emptySlots.push({ where: `${p}.${k}`, label: ctx.label ?? labelOf(value) ?? "(item)", pages: pagesForPath(p, ctx.slug), section: sectionOf(p), withSiblings: 0, blank: true });
      }
      walk(v, p ? `${p}.${k}` : k, ctx);
    }
  }
}
for (const [name, obj] of Object.entries(roots)) walk(obj, name, { slug: undefined, label: undefined });

// labs that have no real content yet (no PDF sections) and were not already caught by wording
(roots.centres?.centres ?? []).forEach((lab, i) => {
  const where = `centres.centres[${i}]`;
  if (!lab.sections && !textHits.some((h) => h.where.startsWith(where + "."))) {
    textHits.push({ where: `${where} (lab has no content sections)`, snippet: `${lab.name ?? lab.slug}: ${(lab.description ?? "").slice(0, 80)}`, line: lineOf(lab.slug ?? lab.id ?? ""), label: lab.name, pages: pagesForPath("centres.centres", lab.slug), section: "centres.centres" });
  }
});

// comments in data.js that flag placeholder wording ("Placeholder wording: replace with ...")
{
  let exp = "";
  dataLines.forEach((line, i) => {
    const e = line.match(/^export const (\w+)/);
    if (e) exp = e[1];
    if (/^\s*(\/\/|\*)/.test(line) && /placeholder|replace (with|this)/i.test(line) && i > 20) {
      for (let j = i + 1; j < dataLines.length; j++) {
        const k = dataLines[j].match(/^ {2}"?(\w+)"?\s*:/);
        if (k) {
          const section = `${exp}.${k[1]}`;
          textHits.push({ where: `${section} (comment)`, snippet: line.trim().replace(/^\/\/\s*/, ""), line: i + 1, label: undefined, pages: pagesForPath(section), section });
          break;
        }
      }
    }
  });
}

// section fingerprints (depth 2, plus per item for id/slug arrays)
const stable = (v) => JSON.stringify(v, (k, x) => (x && typeof x === "object" && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map((kk) => [kk, x[kk]])) : x));
for (const [name, obj] of Object.entries(roots)) {
  for (const [k, v] of Object.entries(obj)) {
    const entry = { hash: sha1(stable(v)), items: {} };
    if (Array.isArray(v)) v.forEach((it, i) => (entry.items[(it && (it.id ?? it.slug ?? it.key)) ?? `#${i}`] = sha1(stable(it))));
    itemFingerprints[`${name}.${k}`] = entry;
  }
  if (!Object.keys(obj).length) itemFingerprints[name] = { hash: sha1(stable(obj)), items: {} };
}

/* ------------------------------------------------------------------ scan the code */
const codeFiles = walkDir(SRC, (_, n) => /\.(ts|tsx|js|jsx|css|mjs)$/.test(n));
const codeRefs = []; // {value, file, line, pages, dynamic}
const codeRx = /["'`](\/(?:images|videos|documents|icons|files|fonts)\/[^"'`\s)]*)["'`]?/g;
function pagesForCodeFile(file) {
  const r = rel(file);
  if (r.startsWith("src/app/")) {
    if (/\/(icon\.svg|apple-icon\.tsx|manifest\.ts|robots\.ts|sitemap\.ts|layout\.tsx)$/.test(r)) return ["All pages"];
    return [routeOfAppFile(file)];
  }
  if (/components\/layout\//.test(r)) return ["All pages (header / footer)"];
  if (/components\/home\//.test(r)) return ["/"];
  if (/components\/centres\//.test(r)) return ["/centres/<slug>"];
  if (/components\/training\//.test(r)) return ["/training", "/training/<slug>"];
  if (/^src\/data\//.test(r)) return pagesForPath(r.replace(/^src\/data\//, "").replace(/\.(ts|js)$/, "").replace(/\//g, "."));
  return [`(shared component ${r})`];
}
for (const f of codeFiles) {
  if (f === dataPath || rel(f).startsWith("src/types/")) continue; // types only hold example paths in comments
  const src = readFileSync(f, "utf8");
  src.split("\n").forEach((line, i) => {
    if (/^\s*(\/\/|\*|\/\*)/.test(line)) return; // comments are not real references
    for (const m of line.matchAll(codeRx)) {
      const value = m[1].replace(/[,;]$/, "");
      const dynamic = value.includes("${");
      if (!dynamic && !MEDIA_EXT.test(value)) continue; // a folder name, not a file
      if (/\/x\.[a-z]+$/.test(value)) continue; // doc example
      codeRefs.push({ value: dynamic ? value.split("${")[0] : value, file: rel(f), line: i + 1, pages: pagesForCodeFile(f), dynamic });
    }
  });
}

/* ------------------------------------------------------------------ PDF registry */
const docsFile = join(SRC, "data", "site", "documents.ts");
const registry = [];
if (existsSync(docsFile)) {
  const docsSrc = readFileSync(docsFile, "utf8");
  const forcedAvailable = /available:\s*true/.test(docsSrc.replace(/available: false,/, ""));
  docsSrc.split("\n").forEach((line, i) => {
    const m = line.match(/\bdoc\(\s*"([^"]+)",\s*"([^"]+)",\s*"([^"]+)",\s*"([^"]+)",\s*"([^"]+)"/);
    if (m) registry.push({ id: m[1], title: m[2], category: m[3], legacy: decodeURI(m[4]), file: `/documents/${m[3]}/${m[5]}`, line: i + 1, available: forcedAvailable });
  });
}
const docPages = {};
for (const f of walkDir(join(SRC, "app"), (_, n) => n === "page.tsx")) {
  for (const m of readFileSync(f, "utf8").matchAll(/getDocumentsByCategory\(\s*"([a-z]+)"/g)) (docPages[m[1]] ??= []).push(routeOfAppFile(f));
}
const docCategoryDefault = {};

/* ------------------------------------------------------------------ inspect a file on disk */
function inspect(buf, ext) {
  const info = { valid: true, problems: [], width: undefined, height: undefined, kind: undefined };
  const bad = (m) => { info.valid = false; info.problems.push(m); };
  if (buf.length === 0) { bad("file is empty (0 bytes)"); return info; }
  const sig = (s, off = 0) => buf.slice(off, off + s.length).toString("latin1") === s;
  const detect = () => {
    if (sig("\x89PNG\r\n\x1a\n")) return "png";
    if (buf[0] === 0xff && buf[1] === 0xd8) return "jpg";
    if (sig("GIF8")) return "gif";
    if (sig("RIFF") && sig("WEBP", 8)) return "webp";
    if (sig("%PDF-")) return "pdf";
    if (sig("ftyp", 4)) return "mp4";
    if (sig("\x1a\x45\xdf\xa3")) return "webm";
    if (sig("\x00\x00\x01\x00")) return "ico";
    if (/^\s*(<\?xml|<svg|<!--|<!DOCTYPE svg)/i.test(buf.slice(0, 400).toString("utf8"))) return "svg";
    if (sig("PK\x03\x04")) return "zip/office";
    return undefined;
  };
  const real = detect();
  info.kind = real;
  const e = ext.replace(".", "").toLowerCase().replace("jpeg", "jpg");
  if (real && real !== e && !(e.match(/^(docx?|xlsx?|pptx?)$/) && real === "zip/office") && !(e === "mov" && real === "mp4")) info.problems.push(`extension is .${e} but the content is really ${real}`);
  if (!real && ["png", "jpg", "gif", "webp", "pdf", "mp4", "webm", "svg", "ico"].includes(e)) bad(`content is not a valid .${e} file (corrupt or wrong file saved with this name)`);
  try {
    if (real === "png") { info.width = buf.readUInt32BE(16); info.height = buf.readUInt32BE(20); if (!buf.slice(-12).toString("latin1").includes("IEND")) bad("PNG looks truncated (no end marker)"); }
    if (real === "gif") { info.width = buf.readUInt16LE(6); info.height = buf.readUInt16LE(8); }
    if (real === "jpg") {
      let i = 2;
      while (i < buf.length - 9) {
        if (buf[i] !== 0xff) { i++; continue; }
        const m = buf[i + 1];
        if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) { info.height = buf.readUInt16BE(i + 5); info.width = buf.readUInt16BE(i + 7); break; }
        i += 2 + buf.readUInt16BE(i + 2);
      }
      if (!(buf[buf.length - 2] === 0xff && buf[buf.length - 1] === 0xd9)) info.problems.push("JPEG has no end marker (may be truncated)");
    }
    if (real === "webp") {
      const riffSize = buf.readUInt32LE(4) + 8;
      if (riffSize > buf.length) bad(`WebP is truncated (header says ${riffSize} bytes, file has ${buf.length})`);
      const fmt = buf.slice(12, 16).toString("latin1");
      if (fmt === "VP8X") { info.width = 1 + buf.readUIntLE(24, 3); info.height = 1 + buf.readUIntLE(27, 3); }
      else if (fmt === "VP8 ") { info.width = buf.readUInt16LE(26) & 0x3fff; info.height = buf.readUInt16LE(28) & 0x3fff; }
      else if (fmt === "VP8L") { const b = buf.readUInt32LE(21); info.width = (b & 0x3fff) + 1; info.height = ((b >> 14) & 0x3fff) + 1; }
    }
    if (real === "svg") {
      const t = buf.toString("utf8");
      if (!/<svg[\s>]/i.test(t)) bad("SVG has no <svg> element");
      else if (!/<\/svg>\s*$/i.test(t.trim())) bad("SVG is not closed (</svg> missing, file cut off)");
      const vb = t.match(/viewBox="[\d.\-]+[ ,]+[\d.\-]+[ ,]+([\d.]+)[ ,]+([\d.]+)"/i);
      if (vb) { info.width = Math.round(+vb[1]); info.height = Math.round(+vb[2]); }
    }
    if (real === "pdf") { if (!buf.slice(-2048).toString("latin1").includes("%%EOF")) bad("PDF is truncated (no %%EOF end marker)"); }
    if (real === "mp4" && buf.length < 2048) bad("video is too small to be real");
  } catch { info.problems.push("could not read the image header"); }
  return info;
}

/* ------------------------------------------------------------------ disk inventory */
const baseline = existsSync(BASELINE_FILE) ? JSON.parse(readFileSync(BASELINE_FILE, "utf8")) : null;
const diskFiles = new Map(); // publicPath -> info
for (const f of walkDir(PUBLIC, (_, n) => !IGNORE_NAMES.has(n))) {
  const url = "/" + relative(PUBLIC, f).split(sep).join("/");
  const buf = readFileSync(f);
  diskFiles.set(url, { url, abs: f, relPath: rel(f), size: buf.length, hash: sha1(buf), ...inspect(buf, extname(f)) });
}
const lowerIndex = new Map([...diskFiles.keys()].map((k) => [k.toLowerCase(), k]));

/* ------------------------------------------------------------------ build the per-file report */
const files = new Map(); // publicPath -> row
const row = (url) => {
  if (!files.has(url)) files.set(url, { url, group: groupOf(url), refs: [], pages: new Set(), notes: [], status: undefined });
  return files.get(url);
};
function groupOf(url) {
  if (/^\/images\/logo\//.test(url)) return "Logo & brand";
  if (/^\/(icons)\//.test(url) || /icon|favicon|manifest/i.test(url)) return "Logo & brand";
  if (/^\/documents\//.test(url) || /\.pdf$/i.test(url)) return "Documents (PDF)";
  if (/^\/videos\//.test(url) || /\.(mp4|webm|mov)$/i.test(url)) return "Videos";
  return "Images";
}
const addRef = (url, ref) => {
  const r = row(url);
  r.refs.push(ref);
  ref.pages.forEach((p) => r.pages.add(p));
  return r;
};
const decode = (u) => { try { return decodeURI(u); } catch { return u; } };
for (const a of assetRefs) addRef(decode(a.value), { type: "data", where: a.where, source: `${a.file}${a.line ? ":" + a.line : ""}`, label: a.label, pages: a.pages });
for (const a of codeRefs) {
  if (a.dynamic) {
    if (a.value.endsWith("/")) continue; // only a folder prefix (e.g. the PDF registry helper): too loose to count as a use
    // template literal such as `/images/campus/campus-moment-${n}.webp`: match everything that starts with the prefix
    for (const k of diskFiles.keys()) if (k.startsWith(a.value)) addRef(k, { type: "code", where: `built in code (${a.value}…)`, source: `${a.file}:${a.line}`, pages: a.pages });
  } else addRef(decode(a.value), { type: "code", where: "written in code", source: `${a.file}:${a.line}`, pages: a.pages });
}
for (const d of registry) {
  const pages = (docPages[d.category] ?? docCategoryDefault[d.category] ?? ["(no page lists this PDF yet)"]).concat(`${d.legacy} (old-site link)`);
  const r = addRef(d.file, { type: "registry", where: `PDF registry "${d.title}"`, source: `src/data/site/documents.ts:${d.line}`, label: d.title, pages });
  r.registry = d;
}
for (const u of diskFiles.keys()) row(u); // unused files too

// brand slots the app looks for by NAME (src/lib/assets.ts) and fixed brand files
const brand = [];
const logoDir = "/images/logo";
const anyOf = (names) => names.flatMap((n) => ["svg", "png", "webp"].map((e) => `${logoDir}/${n}.${e}`));
const slot = (name, candidates, pages, source, note, required = true) => {
  const found = candidates.find((c) => diskFiles.has(c));
  brand.push({ name, candidates, found, pages, source, note, required });
  if (found) { const r = row(found); r.refs.push({ type: "slot", where: name, source, pages }); pages.forEach((p) => r.pages.add(p)); }
};
slot("Main logo (full colour)", anyOf(["eit-logo"]), ["All pages (navbar on scroll, footer, login)"], "src/lib/assets.ts getLogoAssets()", "Save as public/images/logo/eit-logo.svg (or .png/.webp). Until then a text wordmark shows.");
slot("White logo (over hero video)", anyOf(["eit-logo-white", "eit-logo-light"]), ["/ (navbar over the hero)", "All pages with a dark header"], "src/lib/assets.ts getLogoAssets()", "Save as public/images/logo/eit-logo-white.svg. If missing the colour logo is turned white automatically.", false);
const brandFile = (name, relFile, pages, urlForPublic) => {
  const p = join(ROOT, relFile);
  const ok = existsSync(p);
  const buf = ok ? readFileSync(p) : null;
  brand.push({ name, fixed: relFile, found: ok ? relFile : undefined, size: buf?.length, hash: buf ? sha1(buf) : undefined, pages, source: relFile, required: true, info: buf ? inspect(buf, extname(p)) : undefined, publicUrl: urlForPublic });
};
brandFile("Favicon (browser tab)", "src/app/icon.svg", ["All pages (browser tab)"], "/icon.svg");
brandFile("Apple home-screen icon", "src/app/apple-icon.tsx", ["All pages (iOS home screen)"], "/apple-icon");
brandFile("Web-app manifest", "src/app/manifest.ts", ["All pages (install to home screen)"], "/manifest.webmanifest");
const ogFound = existsSync(join(SRC, "app", "opengraph-image.png")) || existsSync(join(SRC, "app", "opengraph-image.jpg")) || existsSync(join(SRC, "app", "opengraph-image.tsx")) || /openGraph:\s*\{[^}]*images/s.test(readFileSync(join(SRC, "app", "layout.tsx"), "utf8"));
brand.push({ name: "Social share image (WhatsApp / LinkedIn preview)", found: ogFound ? "configured" : undefined, pages: ["All pages when a link is shared"], source: "src/app/layout.tsx", note: "Add src/app/opengraph-image.png (1200x630). Without it shared links show no picture.", required: false });

/* ------------------------------------------------------------------ status of every file row */
const filesInBaseline = baseline?.files ?? {};
const heavy = { Images: 1.5 * 1024 * 1024, Videos: 25 * 1024 * 1024, "Documents (PDF)": 15 * 1024 * 1024, "Logo & brand": 512 * 1024 };
for (const r of files.values()) {
  const disk = diskFiles.get(r.url);
  const used = r.refs.length > 0;
  r.abs = disk?.relPath ?? `public${r.url}`;
  r.size = disk?.size;
  r.dimensions = disk?.width ? `${disk.width}×${disk.height}` : undefined;
  r.pagesList = [...r.pages].sort();
  if (!disk) {
    // referenced but not on disk -> look for a case-only mismatch
    const alt = lowerIndex.get(r.url.toLowerCase());
    r.status = "MISSING";
    r.notes.push(alt ? `a file named ${alt} exists: the NAME CASE differs (works on Windows/Mac, breaks on the live Linux server)` : `no file at public${r.url}`);
    if (r.registry && !alt) r.notes = [`PDF not uploaded yet. Save it as public${r.url}, then in documents.ts the entry needs available: true`];
    continue;
  }
  const baseHash = filesInBaseline[r.url]?.sha1;
  if (!disk.valid) { r.status = "ERROR"; r.notes.push(...disk.problems); }
  else {
    if (disk.problems.length) r.notes.push(...disk.problems);
    if (!baseline) r.status = "UNKNOWN";
    else if (!baseHash) { r.status = "UPDATED"; r.notes.unshift("new file (was not in the placeholder set)"); }
    else if (baseHash === disk.hash) r.status = "PLACEHOLDER";
    else r.status = "UPDATED";
    if (!used) { r.unused = true; r.notes.push("no page uses this file"); }
    if (disk.size > (heavy[r.group] ?? Infinity)) r.notes.push(`heavy file (${(disk.size / 1048576).toFixed(1)} MB): will load slowly, compress it`);
    if (disk.width && disk.width < 600 && r.group === "Images" && /hero|campus|centres|programs/.test(r.url)) r.notes.push(`low resolution (${disk.width}px wide) for a large image`);
    if (/[A-Z\s]/.test(r.url.split("/").pop())) r.notes.push("file name has capital letters or spaces: use lowercase-with-dashes");

  }
  if (r.registry && disk && disk.valid && !r.registry.available) r.notes.push("file is uploaded but the registry entry still says available: false (src/data/site/documents.ts), so the old /pdf link does not redirect to it yet");
  if (r.notes.length && r.status === "UPDATED" && !r.notes.every((n) => n.startsWith("new file"))) r.warn = true;
  if (r.status === "PLACEHOLDER" && r.notes.length) r.warn = true;
}
// a registered/used reference that is NOT a valid file path format
const externals = externalRefs.map((e) => ({ ...e, status: "EXTERNAL", note: "outside link: checked only with --live --external" }));

/* ------------------------------------------------------------------ brand rows */
for (const b of brand) {
  if (b.fixed) {
    const baseHash = baseline?.code?.[b.fixed]?.sha1;
    b.status = !b.found ? "MISSING" : b.info && !b.info.valid ? "ERROR" : !baseline ? "UNKNOWN" : !baseHash ? "UPDATED" : baseHash === b.hash ? "PLACEHOLDER" : "UPDATED";
    b.note = b.status === "PLACEHOLDER" ? "generated stand-in mark; replace with the official logo artwork when you have it" : b.note;
  } else if (b.name.startsWith("Social share")) {
    b.status = b.found ? "UPDATED" : "MISSING";
  } else {
    const r = b.found ? files.get(b.found) : undefined;
    b.status = r ? r.status : b.required ? "MISSING" : "WARN";
    if (!b.found && !b.required) { b.status = "MISSING"; }
    b.size = r?.size; b.dimensions = r?.dimensions; b.pathShown = r?.abs;
  }
}

/* ------------------------------------------------------------------ content (data.js) status */
const contentRows = [];
const baseSections = baseline?.sections ?? {};
for (const [key, fp] of Object.entries(itemFingerprints)) {
  const base = baseSections[key];
  const changedItems = [];
  if (base && base.hash !== fp.hash) {
    const ids = new Set([...Object.keys(fp.items), ...Object.keys(base.items ?? {})]);
    for (const id of ids) if (fp.items[id] !== base.items?.[id]) changedItems.push(!base.items?.[id] ? `+ ${id}` : !fp.items[id] ? `- ${id}` : id);
  }
  const hits = textHits.filter((h) => h.section === key);
  const slots = emptySlots.filter((s) => s.section === key);
  const links = badLinks.filter((l) => sectionOf(l.where) === key);
  contentRows.push({
    section: key,
    pages: pagesForPath(key),
    status: !baseline ? "UNKNOWN" : !base ? "UPDATED" : base.hash === fp.hash ? "PLACEHOLDER" : "UPDATED",
    changedItems,
    placeholderText: hits.length,
    emptyImageSlots: slots.length,
    badLinks: links.length,
    items: Object.keys(fp.items).length,
  });
}

/* ------------------------------------------------------------------ code (data/*.ts) changes */
const dataTsFiles = walkDir(join(SRC, "data"), (f) => /\.(ts|js)$/.test(f)).map((f) => ({ file: rel(f), hash: sha1(readFileSync(f)) }));
const changedCode = baseline ? dataTsFiles.filter((f) => baseline.code?.[f.file]?.sha1 !== f.hash).map((f) => ({ file: f.file, status: baseline.code?.[f.file] ? "UPDATED" : "UPDATED (new)" })) : [];

/* ------------------------------------------------------------------ baseline writer */
if (flag("--baseline")) {
  if (existsSync(BASELINE_FILE) && !flag("--force")) {
    console.error(c(31, "scripts/audit-baseline.json already exists. Creating it again would mark EVERY file as 'not updated'.\nIf that's what you want, add --force:  npm run audit -- --baseline --force"));
    process.exit(2);
  }
  const snap = {
    note: "SHA-1 fingerprints of the project as the placeholders were delivered. A file or data.js section that still matches = NOT UPDATED.",
    created: new Date().toISOString(),
    files: Object.fromEntries([...diskFiles.values()].map((d) => [d.url, { sha1: d.hash, size: d.size }])),
    code: Object.fromEntries([...dataTsFiles.map((f) => [f.file, { sha1: f.hash }]), ...["src/app/icon.svg", "src/app/apple-icon.tsx", "src/app/manifest.ts"].filter((f) => existsSync(join(ROOT, f))).map((f) => [f, { sha1: sha1(readFileSync(join(ROOT, f))) }])]),
    sections: itemFingerprints,
  };
  writeFileSync(BASELINE_FILE, JSON.stringify(snap, null, 1));
  console.log(c(32, `Baseline written: ${rel(BASELINE_FILE)} (${diskFiles.size} files, ${Object.keys(itemFingerprints).length} data.js sections).`));
  process.exit(0);
}

/* ------------------------------------------------------------------ live crawl */
let live = null;
if (LIVE) live = await liveCrawl(LIVE);
async function liveCrawl(base) {
  const result = { base, pages: [], assets: new Map(), pageErrors: [], note: undefined };
  const get = async (path, opts) => { try { return await fetch(base + path, { redirect: "follow", signal: AbortSignal.timeout(30000), ...opts }); } catch (e) { return { ok: false, status: 0, error: String(e.cause?.code ?? e.message), headers: new Headers() }; } };
  const sm = await get("/sitemap.xml");
  if (!sm.ok) { result.note = `could not open ${base}/sitemap.xml (${sm.status || sm.error}): is the site running?  Start it with  npm run dev  (or  npm run build && npm start).`; return result; }
  const urls = [...(await sm.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  const uniq = [...new Set(["/", ...urls])];
  const queue = [...uniq];
  const assetPages = new Map(); // asset url -> Set(pages)
  const worker = async () => {
    while (queue.length) {
      const path = queue.shift();
      const res = await get(path);
      const entry = { path, status: res.status, error: res.error };
      if (res.ok) {
        const html = await res.text();
        const found = new Set();
        for (const m of html.matchAll(/(?:src|poster|href|data-src)="([^"]+)"/g)) found.add(m[1]);
        for (const m of html.matchAll(/srcSet="([^"]+)"|srcset="([^"]+)"/g)) for (const part of (m[1] ?? m[2]).split(",")) found.add(part.trim().split(" ")[0]);
        for (const u of found) {
          const clean = u.replace(/&amp;/g, "&");
          if (clean.startsWith("/_next/image")) {
            const orig = new URL(clean, base).searchParams.get("url");
            if (!orig || !orig.startsWith("/")) continue;
            const key = decode(orig);
            const e = assetPages.get(clean) ?? { origin: key, pages: new Set() };
            e.pages.add(path); assetPages.set(clean, e);
          } else if (PUBLIC_PREFIX.test(clean) || /^\/[^"]*\.(mp4|webm|pdf|svg|ico|png|webp|jpe?g)$/i.test(clean)) {
            const e = assetPages.get(clean) ?? { origin: decode(clean), pages: new Set() };
            e.pages.add(path); assetPages.set(clean, e);
          }
        }
      } else result.pageErrors.push(entry);
      result.pages.push(entry);
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
  // load every distinct asset URL the pages actually asked for
  const list = [...assetPages.entries()];
  const q2 = [...list];
  const worker2 = async () => {
    while (q2.length) {
      const [u, meta] = q2.shift();
      const res = await get(u, { method: "GET", headers: { range: "bytes=0-1023", accept: "image/avif,image/webp,*/*" } });
      const status = res.status === 206 ? 200 : res.status;
      const o = result.assets.get(meta.origin) ?? { origin: meta.origin, statuses: [], pages: new Set(), types: new Set() };
      o.statuses.push(status || res.error);
      meta.pages.forEach((p) => o.pages.add(p));
      if (res.headers?.get) o.types.add(res.headers.get("content-type") ?? "");
      result.assets.set(meta.origin, o);
    }
  };
  await Promise.all(Array.from({ length: 8 }, worker2));
  return result;
}
if (live && !live.note) {
  const NEXT_META = { "/icon.svg": "Favicon", "/apple-icon": "Apple home-screen icon", "/manifest.webmanifest": "Web-app manifest", "/favicon.ico": "Favicon" };
  for (const [origin0, o] of live.assets) {
    const origin = origin0.split("?")[0];
    const bad = o.statuses.filter((s) => s !== 200);
    const metaName = Object.entries(NEXT_META).find(([k]) => origin === k || origin.startsWith(k + "-"))?.[1];
    if (metaName) { // Next builds these from src/app/icon.svg etc.: attach the live result to the brand row
      const b = brand.find((x) => x.name.startsWith(metaName));
      if (b) { b.live = bad.length ? `FAILED on live site (HTTP ${[...new Set(bad)].join(", ")})` : "loads fine on live site"; if (bad.length) b.status = "ERROR"; }
      continue;
    }
    const r = files.get(origin) ?? row(origin);
    o.pages.forEach((p) => r.pages.add(p));
    r.pagesList = [...r.pages].sort();
    if (!r.refs.length) r.refs.push({ type: "live", where: "found on the live page", source: LIVE, pages: [...o.pages] });
    r.live = bad.length ? `FAILED on live site (HTTP ${[...new Set(bad)].join(", ")})` : "loads fine on live site";
    if (bad.length) {
      if (r.status === "UPDATED" || r.status === "PLACEHOLDER" || !r.status) { r.notes.push(r.live); r.status = "ERROR"; }
      else if (!diskFiles.has(origin) && !r.status) r.status = "MISSING";
    }
    if (!r.status) { r.status = diskFiles.has(origin) ? "UNKNOWN" : "MISSING"; r.abs = r.abs ?? `public${origin}`; }
  }
}

/* ------------------------------------------------------------------ assemble the report object */
const rows = [...files.values()]
  .sort((a, b) => a.group.localeCompare(b.group) || a.url.localeCompare(b.url));
const counts = { UPDATED: 0, PLACEHOLDER: 0, MISSING: 0, ERROR: 0, UNUSED: 0, WARN: 0, UNKNOWN: 0 };
for (const r of rows) {
  if (r.unused && r.status !== "ERROR") counts.UNUSED++;
  else counts[r.status] = (counts[r.status] ?? 0) + 1;
  if (r.warn || (r.notes.length && ["UPDATED", "PLACEHOLDER"].includes(r.status) && !r.notes.every((n) => /^new file|no page uses/.test(n)))) counts.WARN++;
}
const report = {
  generated: new Date().toISOString(),
  project: rel(ROOT) || ".",
  baseline: baseline ? { created: baseline.created } : null,
  liveCheck: live ? { base: live.base, pages: live.pages.length, pageErrors: live.pageErrors, note: live.note, assets: live.assets.size } : null,
  summary: { files: rows.length, ...counts, brandMissing: brand.filter((b) => b.status === "MISSING").length, placeholderTextItems: textHits.length, emptyImageSlots: emptySlots.length, placeholderLinks: badLinks.length, contentSectionsUpdated: contentRows.filter((r) => r.status === "UPDATED").length, contentSections: contentRows.length },
  brand,
  files: rows.map((r) => ({ file: r.url, group: r.group, status: r.unused && r.status !== "ERROR" ? "UNUSED" : r.status, locatedAt: r.abs, size: r.size, dimensions: r.dimensions, pages: r.pagesList, usedBy: r.refs.map((x) => ({ type: x.type, where: x.where, source: x.source, label: x.label })), live: r.live, notes: r.notes })),
  content: contentRows,
  changedCodeFiles: changedCode,
  placeholderText: textHits.map(({ where, snippet, line, pages, label }) => ({ where, snippet, line: originOf(line), pages, label })),
  emptyImageSlots: emptySlots,
  placeholderLinks: badLinks,
  externalAssets: externals,
  routesWithoutMapping: [],
};
// sanity: mapped pages that don't exist as routes
const unknownRoutes = new Set();
for (const r of rows) for (const p of r.pagesList) if (p.startsWith("/") && !p.includes("(old-site") && !routeExists(p)) unknownRoutes.add(p);
report.routesWithoutMapping = [...unknownRoutes];

/* ------------------------------------------------------------------ write outputs */
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "audit-report.json"), JSON.stringify(report, (k, v) => (v instanceof Set ? [...v] : v), 2));
const csvEsc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
const csvRows = [["Status", "Type", "File on site", "Located at (project path)", "Used on page(s)", "Referenced from", "Size KB", "Dimensions", "Notes"]];
for (const b of brand) csvRows.push([b.status, "Logo & brand", b.name, b.fixed ?? b.pathShown ?? b.candidates?.[0] ? `public${b.candidates?.[0] ?? ""}` : "", b.pages.join(" | "), b.source, b.size ? (b.size / 1024).toFixed(1) : "", b.dimensions ?? "", b.note ?? ""]);
for (const r of report.files) csvRows.push([r.status, r.group, r.file, r.locatedAt, r.pages.join(" | "), r.usedBy.map((u) => `${u.where} (${u.source})`).join(" | "), r.size ? (r.size / 1024).toFixed(1) : "", r.dimensions ?? "", r.notes.join("; ")]);
writeFileSync(join(OUT_DIR, "audit-report.csv"), "﻿" + csvRows.map((r) => r.map(csvEsc).join(",")).join("\n"));
writeFileSync(join(OUT_DIR, "audit-report.html"), renderHtml(report));

/* ------------------------------------------------------------------ console summary */
const S = report.summary;
const pad = (s, n) => String(s).padEnd(n);
console.log("\n" + c(1, "EIT content & asset audit") + c(90, `  (${new Date().toLocaleString()})`));
if (!baseline) console.log(c(33, "No baseline found: run  npm run audit -- --baseline  once on a fresh copy so 'updated' can be detected.\n"));
else console.log(c(90, `Compared with the placeholder set of ${new Date(baseline.created).toLocaleString()}`));
console.log(`\n${c(1, "LOGO & BRAND")}`);
for (const b of brand) console.log(`  ${c(color[b.status] ?? 0, pad(b.status, 12))} ${pad(b.name, 48)} ${c(90, b.fixed ?? (b.found ?? b.candidates?.[0]?.replace(/^/, "public") ?? ""))}`);
console.log(`\n${c(1, "FILES")} (${S.files} in /public or referenced by the site)`);
console.log(`  ${c(32, pad("UPDATED", 12))} ${S.UPDATED}   files you replaced or added`);
console.log(`  ${c(33, pad("PLACEHOLDER", 12))} ${S.PLACEHOLDER}   files that are still the original placeholder`);
console.log(`  ${c(31, pad("MISSING", 12))} ${S.MISSING}   the site points to them but they are not there`);
console.log(`  ${c(31, pad("ERROR", 12))} ${S.ERROR}   present but broken / failing to load`);
console.log(`  ${c(35, pad("WARN", 12))} ${S.WARN}   load, but have a note (heavy, wrong extension, low resolution ...)`);
console.log(`  ${c(90, pad("UNUSED", 12))} ${S.UNUSED}   in /public but no page uses them`);
for (const g of ["Images", "Videos", "Documents (PDF)", "Logo & brand"]) {
  const gr = rows.filter((r) => r.group === g);
  if (!gr.length) continue;
  const n = (s) => gr.filter((r) => (r.unused && r.status !== "ERROR" ? "UNUSED" : r.status) === s).length;
  console.log(c(90, `    ${pad(g, 16)} total ${gr.length}: updated ${n("UPDATED")}, placeholder ${n("PLACEHOLDER")}, missing ${n("MISSING")}, error ${n("ERROR")}, unused ${n("UNUSED")}`));
}
const problems = rows.filter((r) => ["MISSING", "ERROR"].includes(r.status));
if (problems.length) {
  console.log(`\n${c(1, "PROBLEMS")} (fix these first)`);
  const pageShort = (r) => r.pagesList.filter((p) => !p.includes("old-site")).slice(0, 3).join(", ") || "-";
  for (const r of problems.filter((r) => r.group !== "Documents (PDF)").slice(0, 40)) console.log(`  ${c(31, pad(r.status, 8))} ${r.url}\n           at ${r.abs}  ·  used on ${pageShort(r)}\n           ${c(90, r.notes.join("; "))}`);
  const pdfs = problems.filter((r) => r.group === "Documents (PDF)");
  if (pdfs.length) {
    console.log(`  ${c(31, "PDFs not uploaded yet")} (${pdfs.length}), save each at the path shown, then set available: true in src/data/site/documents.ts`);
    for (const r of pdfs) console.log(`    ${pad(r.abs, 78)} ${c(90, pageShort(r))}`);
  }
}
console.log(`\n${c(1, "CONTENT in src/data/data.js")} (${S.contentSectionsUpdated} of ${S.contentSections} sections edited)`);
for (const r of contentRows.filter((r) => r.status === "UPDATED")) console.log(`  ${c(32, "UPDATED")}  ${pad(r.section, 28)} ${r.changedItems.length ? c(90, r.changedItems.slice(0, 6).join(", ") + (r.changedItems.length > 6 ? ` +${r.changedItems.length - 6}` : "")) : ""}`);
console.log(`  ${c(33, "PLACEHOLDER TEXT")}: ${S.placeholderTextItems} text items still read like placeholders, ${S.placeholderLinks} links are "#", ${S.emptyImageSlots} items have no image slot filled`);
const hitBySection = {};
for (const h of textHits) hitBySection[h.section] = (hitBySection[h.section] ?? 0) + 1;
for (const [s, n] of Object.entries(hitBySection)) console.log(c(90, `    ${pad(s, 28)} ${n}  → ${pagesForPath(s).slice(0, 3).join(", ")}`));
if (changedCode.length) console.log(c(90, `  Also changed since baseline: ${changedCode.map((f) => f.file).join(", ")}`));
if (live) {
  console.log(`\n${c(1, "LIVE CHECK")} ${live.base}`);
  if (live.note) console.log("  " + c(31, live.note));
  else {
    console.log(`  ${live.pages.length} pages opened, ${live.pageErrors.length} failed, ${live.assets.size} distinct files requested by pages`);
    for (const p of live.pageErrors.slice(0, 15)) console.log(`  ${c(31, "PAGE")} ${p.path} → ${p.status || p.error}`);
    for (const [u, o] of live.assets) if (o.statuses.some((s) => s !== 200)) console.log(`  ${c(31, "FILE")} ${u} → HTTP ${[...new Set(o.statuses)].join("/")}  on ${[...o.pages].slice(0, 3).join(", ")}`);
  }
}
if (report.routesWithoutMapping.length) console.log(c(90, `\n(note: page names not found as real routes: ${report.routesWithoutMapping.join(", ")}; the script's page map needs a tweak)`));
console.log(`\nFull report (open in browser): ${c(1, rel(join(OUT_DIR, "audit-report.html")))}\n   also: audit-report.csv (Excel), audit-report.json\n`);
process.exit(S.MISSING + S.ERROR > 0 && flag("--strict") ? 1 : 0);

/* ------------------------------------------------------------------ HTML report */
function renderHtml(rep) {
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]);
  const badge = (s) => `<span class="b ${esc(s)}">${esc(s === "PLACEHOLDER" ? "NOT UPDATED" : s)}</span>`;
  const kb = (n) => (n == null ? "" : n > 1048576 ? (n / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(n / 1024)) + " KB");
  const pageLinks = (pages) => pages.map((p) => `<code>${esc(p)}</code>`).join(" ") || "<span class=mut>-</span>";
  const brandRows = rep.brand.map((b) => `<tr data-s="${b.status}"><td>${badge(b.status)}</td><td><b>${esc(b.name)}</b></td><td><code>${esc(b.fixed ?? b.pathShown ?? (b.found && b.found !== "configured" ? "public" + b.found : b.candidates ? "public" + b.candidates[0].replace(/\.svg$/, ".(svg|png|webp)") : ""))}</code></td><td>${pageLinks(b.pages)}</td><td>${esc(b.source ?? "")}</td><td>${kb(b.size)} ${esc(b.dimensions ?? "")}</td><td>${esc(b.note ?? "")}</td></tr>`).join("");
  const fileRows = rep.files.map((r) => `<tr data-s="${r.status}" data-g="${esc(r.group)}"><td>${badge(r.status)}</td><td class=f><code>${esc(r.file)}</code><div class=mut>${esc(r.group)}</div></td><td><code>${esc(r.locatedAt)}</code></td><td>${pageLinks(r.pages)}</td><td class=sm>${r.usedBy.slice(0, 4).map((u) => `${esc(u.where)} <span class=mut>${esc(u.source)}</span>`).join("<br>")}${r.usedBy.length > 4 ? `<br><span class=mut>+${r.usedBy.length - 4} more</span>` : ""}</td><td>${kb(r.size)}<div class=mut>${esc(r.dimensions ?? "")}</div></td><td class=sm>${esc(r.notes.join("; "))}${r.live ? `<div class=mut>${esc(r.live)}</div>` : ""}</td></tr>`).join("");
  const contentRowsHtml = rep.content.map((r) => `<tr data-s="${r.status}" data-hot="${r.status === "UPDATED" || r.placeholderText || r.emptyImageSlots || r.badLinks ? 1 : 0}"><td>${badge(r.status)}</td><td><code>${esc(r.section)}</code><div class=mut>${r.items} items</div></td><td>${pageLinks(r.pages)}</td><td class=sm>${r.changedItems.length ? esc(r.changedItems.slice(0, 12).join(", ") + (r.changedItems.length > 12 ? ` +${r.changedItems.length - 12}` : "")) : "<span class=mut>-</span>"}</td><td>${r.placeholderText || "<span class=mut>0</span>"}</td><td>${r.emptyImageSlots || "<span class=mut>0</span>"}</td><td>${r.badLinks || "<span class=mut>0</span>"}</td></tr>`).join("");
  const textRows = rep.placeholderText.slice(0, 400).map((h) => `<tr><td><code>${esc(h.where)}</code><div class=mut>${esc(h.line ?? "")}</div></td><td class=sm>${esc(h.snippet)}</td><td>${pageLinks(h.pages)}</td></tr>`).join("");
  const slotRows = rep.emptyImageSlots.map((s) => `<tr><td><code>${esc(s.where)}</code></td><td>${esc(s.label)}</td><td>${pageLinks(s.pages)}</td><td class=sm>${s.blank ? "blank string left in data.js" : s.withSiblings ? `${s.withSiblings} sibling item(s) have an image, this one has none` : "no image set"}</td></tr>`).join("");
  const linkRows = rep.placeholderLinks.map((s) => `<tr><td><code>${esc(s.where)}</code><div class=mut>${s.line ? originOf(s.line) : "src/data/content"}</div></td><td>${esc(s.label ?? "")}</td><td>${pageLinks(s.pages)}</td><td>${esc(JSON.stringify(s.value))}</td></tr>`).join("");
  const s = rep.summary;
  const tile = (n, label, cls, filter) => `<button class="tile ${cls}" data-filter="${filter}"><b>${n}</b><span>${label}</span></button>`;
  const liveHtml = rep.liveCheck ? `<section><h2>Live check</h2><p>${rep.liveCheck.note ? esc(rep.liveCheck.note) : `Opened <b>${rep.liveCheck.pages}</b> pages of <code>${esc(rep.liveCheck.base)}</code>, <b>${rep.liveCheck.pageErrors.length}</b> failed. <b>${rep.liveCheck.assets}</b> distinct files were requested by the pages; any that failed show as <b>ERROR</b>/<b>MISSING</b> in the file table below.`}</p>${rep.liveCheck.pageErrors.length ? `<table><tr><th>Page</th><th>Result</th></tr>${rep.liveCheck.pageErrors.map((p) => `<tr><td><code>${esc(p.path)}</code></td><td>${esc(p.status || p.error)}</td></tr>`).join("")}</table>` : ""}</section>` : `<section><h2>Live check</h2><p class=mut>Not run. Start the site (<code>npm run dev</code>) and run <code>npm run audit -- --live</code> to also open every page and check that each file really loads.</p></section>`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>EIT audit report</title>
<style>
:root{--bg:#f6f8fb;--card:#fff;--ink:#17324d;--mut:#6b7c8f;--line:#e2e8ef;--ok:#1f8a5b;--okbg:#e4f5ec;--ph:#a86a00;--phbg:#fff2d8;--bad:#c0392b;--badbg:#fde8e6;--warn:#7a4bb8;--warnbg:#efe8fa;--un:#5d6b7a;--unbg:#eceff3;--code:#eef2f7}
@media(prefers-color-scheme:dark){:root{--bg:#0b1621;--card:#132334;--ink:#e8eff6;--mut:#93a4b6;--line:#243a50;--ok:#5fd3a0;--okbg:#10382a;--ph:#f3c25f;--phbg:#3a2d0c;--bad:#ff8f84;--badbg:#44191a;--warn:#c9a6ff;--warnbg:#2c2342;--un:#aab7c4;--unbg:#1e3044;--code:#1b2f44}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:14px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
header{padding:28px 24px 8px;max-width:1500px;margin:auto}h1{margin:0 0 4px;font-size:26px}h2{font-size:18px;margin:28px 0 10px}.mut{color:var(--mut);font-size:12px}
main{max-width:1500px;margin:auto;padding:0 24px 60px}.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:16px 0}
.tile{all:unset;box-sizing:border-box;cursor:pointer;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px 16px;display:flex;flex-direction:column;gap:2px}.tile b{font-size:28px}.tile span{color:var(--mut);font-size:12px}.tile:focus-visible,.tile.on{outline:2px solid var(--ink)}
.tile.UPDATED b{color:var(--ok)}.tile.PLACEHOLDER b{color:var(--ph)}.tile.MISSING b,.tile.ERROR b{color:var(--bad)}.tile.UNUSED b{color:var(--un)}.tile.WARN b{color:var(--warn)}
.bar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:8px 0}input[type=search]{padding:9px 12px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);min-width:260px;font:inherit}
select{padding:9px 10px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);font:inherit}
.wrap{overflow-x:auto;background:var(--card);border:1px solid var(--line);border-radius:14px}table{border-collapse:collapse;width:100%}th,td{text-align:left;vertical-align:top;padding:9px 12px;border-bottom:1px solid var(--line)}th{position:sticky;top:0;background:var(--card);font-size:12px;color:var(--mut);text-transform:uppercase;letter-spacing:.04em}tr:last-child td{border-bottom:0}
code{background:var(--code);padding:1px 6px;border-radius:6px;font:12px ui-monospace,Menlo,Consolas,monospace;overflow-wrap:anywhere;display:inline-block;margin:1px 2px 1px 0}.sm{font-size:12px;max-width:340px}.f{min-width:240px}
.b{display:inline-block;padding:2px 9px;border-radius:99px;font-size:11px;font-weight:700;white-space:nowrap}.b.UPDATED{background:var(--okbg);color:var(--ok)}.b.PLACEHOLDER{background:var(--phbg);color:var(--ph)}.b.MISSING,.b.ERROR{background:var(--badbg);color:var(--bad)}.b.UNUSED,.b.UNKNOWN{background:var(--unbg);color:var(--un)}.b.WARN{background:var(--warnbg);color:var(--warn)}
details{margin:8px 0}summary{cursor:pointer;font-weight:600}p{max-width:900px}.legend{display:flex;gap:14px;flex-wrap:wrap;font-size:12px;color:var(--mut)}
</style></head><body><header><h1>EIT website: content &amp; file audit</h1>
<div class=mut>Generated ${esc(new Date(rep.generated).toLocaleString())} · ${rep.baseline ? "compared with the placeholder set from " + esc(new Date(rep.baseline.created).toLocaleString()) : "no baseline, so 'updated' cannot be told"} · ${rep.liveCheck && !rep.liveCheck.note ? "live check on" : "live check off"}</div></header><main>
<div class=tiles>
${tile(s.UPDATED, "Updated by you", "UPDATED", "UPDATED")}${tile(s.PLACEHOLDER, "Not updated (still placeholder)", "PLACEHOLDER", "PLACEHOLDER")}${tile(s.MISSING, "Missing files", "MISSING", "MISSING")}${tile(s.ERROR, "Broken / failing to load", "ERROR", "ERROR")}${tile(s.WARN, "Loads, but has a note", "WARN", "WARN")}${tile(s.UNUSED, "Unused in /public", "UNUSED", "UNUSED")}
</div>
<div class=legend><span>${badge("UPDATED")} file changed or added since the placeholders</span><span>${badge("PLACEHOLDER")} still the original stand-in</span><span>${badge("MISSING")} page points to a file that isn't there</span><span>${badge("ERROR")} empty, corrupt, wrong type or 404 on the live site</span></div>
<section><h2>1. Logo &amp; brand files</h2><div class=wrap><table><tr><th>Status</th><th>Item</th><th>Where it lives</th><th>Shown on</th><th>Read by</th><th>Size</th><th>What to do</th></tr>${brandRows}</table></div></section>
<section><h2>2. Every file (images, videos, PDFs)</h2>
<div class=bar><input type=search id=q placeholder="Search file, page or path…"><select id=g><option value="">All types</option><option>Images</option><option>Videos</option><option>Documents (PDF)</option><option>Logo &amp; brand</option></select><span class=mut id=count></span></div>
<div class=wrap><table id=ft><tr><th>Status</th><th>File</th><th>Located at</th><th>Used on page(s)</th><th>Referenced from</th><th>Size</th><th>Notes</th></tr>${fileRows}</table></div></section>
<section><h2>3. Text content (src/data/data.js)</h2><p class=mut>UPDATED means that section's text differs from the placeholder set. "Placeholder text" counts lines that still read like stand-ins (the word placeholder, Lorem, TBD, example.com, the generic lab description …).</p>
<label class=mut><input type=checkbox id=allc> show all ${rep.content.length} sections (default: only edited ones or ones with placeholder text / empty image slots)</label>
<div class=wrap><table id=ct><tr><th>Status</th><th>Section</th><th>Shown on</th><th>Changed items</th><th>Placeholder text</th><th>Empty image slots</th><th>"#" links</th></tr>${contentRowsHtml}</table></div>
<details><summary>Placeholder text lines (${rep.placeholderText.length})</summary><div class=wrap><table><tr><th>Where</th><th>Text</th><th>Shown on</th></tr>${textRows}</table></div></details>
<details><summary>Items with no image set (${rep.emptyImageSlots.length})</summary><div class=wrap><table><tr><th>Where</th><th>Item</th><th>Shown on</th><th>Why listed</th></tr>${slotRows}</table></div></details>
<details><summary>Links that are still "#" or empty (${rep.placeholderLinks.length})</summary><div class=wrap><table><tr><th>Where</th><th>Item</th><th>Shown on</th><th>Value</th></tr>${linkRows}</table></div></details></section>
${rep.changedCodeFiles.length ? `<section><h2>4. Other data files you changed</h2><div class=wrap><table><tr><th>Status</th><th>File</th></tr>${rep.changedCodeFiles.map((f) => `<tr><td>${badge("UPDATED")}</td><td><code>${esc(f.file)}</code></td></tr>`).join("")}</table></div></section>` : ""}
${liveHtml}
</main><script>
const rows=[...document.querySelectorAll('#ft tr[data-s]')];let sf='';const q=document.getElementById('q'),g=document.getElementById('g'),cnt=document.getElementById('count');
function apply(){const t=q.value.toLowerCase(),gv=g.value.replace('&amp;','&');let n=0;rows.forEach(r=>{const okS=!sf||r.dataset.s===sf||(sf==='WARN'&&/heavy|low resolution|extension is|capital letters|case differs/i.test(r.textContent));const ok=okS&&(!gv||r.dataset.g===gv)&&(!t||r.textContent.toLowerCase().includes(t));r.hidden=!ok;if(ok)n++});cnt.textContent=n+' of '+rows.length+' files'}
document.querySelectorAll('.tile').forEach(b=>b.onclick=()=>{const f=b.dataset.filter;document.querySelectorAll('.tile').forEach(x=>x.classList.remove('on'));if(sf===f){sf=''}else{sf=f;b.classList.add('on')}apply();document.getElementById('ft').scrollIntoView({behavior:'smooth'})});
q.oninput=g.onchange=apply;apply();
const allc=document.getElementById('allc'),crow=[...document.querySelectorAll('#ct tr[data-hot]')];allc.onchange=()=>crow.forEach(r=>r.hidden=!allc.checked&&r.dataset.hot==='0');allc.onchange();
</script></body></html>`;
}
