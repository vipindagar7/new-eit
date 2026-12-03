/**
 * Does a file exist in /public? Answered from src/data/generated/public-files.json (written by
 * scripts/public-manifest.mjs before every dev start and build), never from the disk — on Vercel, server-rendered
 * pages run without /public on disk, so a disk check would wrongly report every photo and the logo as missing.
 */
import files from "@/data/generated/public-files.json";

const PUBLIC_FILES = new Set<string>(files as string[]);

export function publicFileExists(publicPath: string): boolean {
  if (!publicPath) return false;
  const clean = publicPath.split(/[?#]/)[0];
  if (PUBLIC_FILES.has(clean)) return true;
  try {
    return PUBLIC_FILES.has(decodeURI(clean));
  } catch {
    return false;
  }
}
