/**
 * Does a file exist in /public? Answered from src/lib/generated/public-files.json (written by
 * scripts/public-manifest.mjs before every dev start and build), never from the disk — on Vercel, server-rendered
 * pages run without /public on disk, so a disk check would wrongly report every photo and the logo as missing.
 */
import { existsSync } from "node:fs";
import { join } from "node:path";
import files from "./generated/public-files.json";

const PUBLIC_FILES = new Set<string>(files as string[]);

export function publicFileExists(publicPath: string): boolean {
  if (!publicPath) return false;
  const clean = publicPath.split(/[?#]/)[0];
  if (PUBLIC_FILES.has(clean)) return true;
  // `next dev` only: a file dropped into /public after the dev server started is found straight from disk,
  // so no restart is needed. (Production keeps using the manifest only — see the note above.)
  if (process.env.NODE_ENV === "development") {
    try {
      if (existsSync(join(process.cwd(), "public", decodeURI(clean)))) return true;
    } catch {
      /* fall through */
    }
  }
  try {
    return PUBLIC_FILES.has(decodeURI(clean));
  } catch {
    return false;
  }
}
