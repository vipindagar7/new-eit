import DOMPurify from "isomorphic-dompurify";

/**
 * Makes Root's promo banner HTML and CSS safe to draw. The CMS already refuses unsafe input when
 * it is saved; this runs again on the way out so nothing reaches a visitor's browser unchecked.
 * No scripts, forms, iframes or event handlers survive, and every CSS rule is confined to the
 * banner's own wrapper, so a banner can never restyle the rest of the site.
 */
export function cleanPromoHtml(html: string): string {
  return DOMPurify.sanitize(html, {
    FORBID_TAGS: ["script", "style", "iframe", "object", "embed", "form", "link", "meta", "base"],
    FORBID_ATTR: ["style"],
  });
}

const UNSAFE_DECLARATION = /expression\s*\(|behavior\s*:|-moz-binding|javascript\s*:|position\s*:\s*(fixed|sticky)|url\s*\(\s*['"]?\s*(?!https:|\/uploads\/|data:image\/)/i;

/** Splits on a separator that is not inside parentheses or quotes. */
function splitTop(input: string, sep: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let quote = "";
  let current = "";
  for (const ch of input) {
    if (quote) {
      if (ch === quote) quote = "";
    } else if (ch === '"' || ch === "'") quote = ch;
    else if (ch === "(") depth++;
    else if (ch === ")") depth = Math.max(0, depth - 1);
    if (ch === sep && depth === 0 && !quote) {
      out.push(current);
      current = "";
    } else current += ch;
  }
  out.push(current);
  return out;
}

/** The index of the "}" that closes the "{" at `open`, or -1. */
function matchBrace(css: string, open: number): number {
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === "{") depth++;
    else if (css[i] === "}" && --depth === 0) return i;
  }
  return -1;
}

function scopeSelector(selector: string, scope: string): string {
  const sel = selector.trim();
  if (!sel) return "";
  // A rule aimed at the page itself can only ever mean "this banner".
  if (/^(:root|html|body)$/i.test(sel)) return scope;
  return `${scope} ${sel.replace(/^(:root|html|body)\s+/i, "")}`;
}

function scopeRules(css: string, scope: string): string {
  let out = "";
  let i = 0;
  while (i < css.length) {
    const open = css.indexOf("{", i);
    if (open === -1) break;
    const close = matchBrace(css, open);
    if (close === -1) break;
    const prelude = css.slice(i, open).trim();
    const inner = css.slice(open + 1, close);
    i = close + 1;

    if (prelude.startsWith("@")) {
      const name = prelude.slice(1).split(/[\s(]/)[0].toLowerCase();
      if (name === "media" || name === "supports") out += `${prelude}{${scopeRules(inner, scope)}}`;
      else if (name === "keyframes" || name === "-webkit-keyframes") out += `${prelude}{${inner}}`;
      // Every other at-rule (@import, @font-face, @charset, ...) is dropped.
      continue;
    }
    const selectors = splitTop(prelude, ",").map((s) => scopeSelector(s, scope)).filter(Boolean);
    const declarations = splitTop(inner, ";").filter((d) => d.trim() && !UNSAFE_DECLARATION.test(d));
    if (selectors.length > 0 && declarations.length > 0) out += `${selectors.join(",")}{${declarations.join(";")}}`;
  }
  return out;
}

/** `scope` is a class selector such as ".promo-12". */
export function scopePromoCss(css: string, scope: string): string {
  const cleaned = css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/<\/?\s*style[^>]*>/gi, "")
    // Statement at-rules (@import, @charset, @namespace) end at ";" and have no block: drop them so the rule after one is not swallowed.
    .replace(/@(import|charset|namespace)\b[^;{}]*;/gi, "");
  return scopeRules(cleaned, scope);
}
