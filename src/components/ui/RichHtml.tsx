import DOMPurify from "isomorphic-dompurify";
import { cn } from "@/lib/utils";

/**
 * Renders a "description"-style field written with the CMS's WYSIWYG editor (richHtml field
 * type — see eit-cms-portal's ModuleForm.tsx/RichTextEditor.tsx). The CMS already sanitizes on
 * write, but sanitizing again here means this component is safe even against a value that
 * reached it some other way (a stale cache, a future write path) — defense in depth, not trust.
 *
 * A legacy plain-text value (no markup at all, from before the WYSIWYG editor existed) sanitizes
 * and renders unchanged, so this is a drop-in replacement for `{description}` everywhere a
 * module's "description" field is shown — nothing needs a one-time data migration.
 *
 * Renders nothing for an empty/missing value, so call sites can drop their own `{x && (...)}` guard.
 */
export function RichHtml({ html, className, as: Tag = "div" }: { html?: string | null; className?: string; as?: "div" | "span" }) {
  if (!html || !html.trim()) return null;
  const clean = DOMPurify.sanitize(html);
  if (!clean.trim()) return null;
  return <Tag className={cn("rich-html", className)} dangerouslySetInnerHTML={{ __html: clean }} />;
}
