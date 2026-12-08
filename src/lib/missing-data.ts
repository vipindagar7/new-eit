/**
 * Missing data is never shown on the site — the part that has no data is skipped. Instead it is written to the
 * server log (terminal running `npm run dev` / `npm run build` / `npm start`) once per item, as:
 *
 *   [data-missing] DMS: PEOs
 *
 * `npm run check:data` lists the same gaps without starting the site.
 */
const seen = new Set<string>();

export function reportMissing(where: string, what: string) {
  const key = `${where}: ${what}`;
  if (seen.has(key)) return;
  seen.add(key);
  console.warn(`[data-missing] ${key}`);
}
