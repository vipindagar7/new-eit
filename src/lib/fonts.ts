/**
 * Typography foundation — the single place fonts are configured.
 *
 * Manrope (variable, weights 200–800) is bundled locally in /src/fonts and loaded
 * through next/font/local: no runtime request to Google, no layout shift.
 * To swap the family, change this file and the --font-sans token in globals.css.
 */
import localFont from "next/font/local";

export const fontSans = localFont({
  src: "../fonts/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  style: "normal",
  display: "swap",
  variable: "--font-manrope",
  fallback: ["system-ui", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
});

/**
 * Handwritten accent (Caveat). Used sparingly for short signature phrases such as
 * "More Than A Campus" and "Real People, Real Impact". Never for body text or headings.
 */
export const fontScript = localFont({
  src: "../fonts/caveat-latin-wght-normal.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
  variable: "--font-script",
  preload: false,
  fallback: ["Segoe Script", "Bradley Hand", "cursive"],
});

/**
 * Admin-selectable typeface presets for the "Theme" CMS module (see lib/content.ts's
 * getSiteTheme() and app/layout.tsx, which applies the chosen preset's value as an inline
 * `--font-sans` override on <html>). Deliberately system font stacks, not custom webfonts: this
 * project self-hosts Manrope via next/font/local specifically to avoid a runtime request to
 * Google (see the file doc comment above), and a typed-in family name from the CMS would either
 * silently fail to load or require fetching an arbitrary font at request time — exactly what that
 * choice avoids. Each preset is already installed on effectively every device, so switching is
 * instant with zero network cost. The default/unset case (no override) keeps --font-sans as
 * Manrope, defined in globals.css.
 */
export const FONT_STACK_PRESETS = {
  "modern-sans": `ui-sans-serif, system-ui, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`,
  serif: `Georgia, "Times New Roman", Times, serif`,
  "elegant-serif": `"Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif`,
} as const;

export type FontStackPreset = keyof typeof FONT_STACK_PRESETS;

export function resolveFontStack(preset?: string | null): string | undefined {
  if (!preset) return undefined;
  return FONT_STACK_PRESETS[preset as FontStackPreset] ?? undefined;
}
