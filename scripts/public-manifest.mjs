#!/usr/bin/env node
/**
 * Writes src/data/generated/public-files.json: every file under /public, as site paths ("/images/hod/cse.png").
 *
 * Why: pages check whether a photo exists before showing it (initials are shown otherwise). Checking the disk at
 * request time works locally, but on Vercel server-rendered pages run in serverless functions that do NOT contain
 * /public — so every photo looked "missing" and the logo fell back to text. The site now checks this list instead.
 *
 * Runs automatically before `npm run dev` and `npm run build` (predev / prebuild). Run it by hand after adding
 * files to /public while the dev server is running:  npm run manifest
 */
import { mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC = join(ROOT, "public");
const OUT = join(ROOT, "src/data/generated/public-files.json");
const SKIP = /(^|\/)(\.gitkeep|\.DS_Store|README\.md|Thumbs\.db)$/;

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });

const files = walk(PUBLIC)
  .map((full) => "/" + relative(PUBLIC, full).split(sep).join("/"))
  .filter((p) => !SKIP.test(p))
  .sort();

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, JSON.stringify(files, null, 0).replace(/","/g, '",\n"') + "\n");
console.log(`[manifest] ${files.length} public files listed in src/data/generated/public-files.json`);
