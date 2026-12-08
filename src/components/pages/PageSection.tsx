import { Fragment, isValidElement, type ReactNode } from "react";
import { SectionHeading } from "@/components/home/SectionHeading";
import { Container } from "@/components/layout/Container";
import { BlueprintTexture } from "@/components/decor/BlueprintTexture";
import { cn } from "@/lib/utils";
import type { RouteGroup } from "@/types";
import { SectionPageShell } from "./SectionPageShell";
import { SectionNote } from "./SectionNote";
import { reportMissing } from "@/lib/missing-data";

/**
 * True when everything inside is "missing data" placeholders (SectionNote) — then the section has nothing to show.
 * Looks through fragments, arrays and plain wrapper elements (div, etc.); collects the placeholders' titles.
 */
function onlyPlaceholders(node: ReactNode, found: string[]): boolean {
  if (node == null || typeof node === "boolean") return true;
  if (Array.isArray(node)) return node.every((n) => onlyPlaceholders(n, found));
  if (!isValidElement(node)) return false;
  if (node.type === SectionNote) {
    found.push(String((node.props as { title?: string }).title ?? "content"));
    return true;
  }
  if (node.type === Fragment || typeof node.type === "string") return onlyPlaceholders((node.props as { children?: ReactNode }).children, found);
  return false;
}

const backgrounds = {
  white: "bg-card text-primary",
  surface: "bg-eit-surface text-primary",
  mist: "bg-eit-wash-mint text-primary",
  sage: "bg-eit-wash-sage text-primary",
  navy: "bg-primary text-white",
  /** The warm sand wash with a faint architectural sketch layer — used for the deeper "featured" sections. */
  parchment: "bg-eit-parchment text-primary",
} as const;

interface PageSectionProps {
  /** Unique name within the page: drives the ScrollAnimator preset lookup (falls back to "default") and the section-card CSS. */
  name: string;
  bg?: keyof typeof backgrounds;
  eyebrow?: string;
  /** One entry per line. */
  title?: string[];
  description?: string;
  /** Extra content next to the heading (e.g. an action link). */
  aside?: ReactNode;
  className?: string;
  containerClassName?: string;
  /** Puts the route group's sidebar (editable in the CMS: Sidebar Items) beside this section's content. */
  shell?: { group: RouteGroup; label: string };
  children: ReactNode;
}

/**
 * The "card" every inner-page section is built from: it overlaps the section above it (see the
 * `[data-scroll-section]` rule in globals.css) and picks up scroll-in motion from ScrollAnimator's
 * "default" preset automatically, via the shared `data-anim` vocabulary.
 */
export function PageSection({ name, bg = "white", eyebrow, title, description, aside, className, containerClassName, shell, children: content }: PageSectionProps) {
  let children = content;
  const dark = bg === "navy";
  const missing: string[] = [];
  if (onlyPlaceholders(children, missing) && missing.length > 0) {
    // Nothing but missing-data placeholders: skip the whole section (heading included), log what is missing.
    for (const what of missing) reportMissing(title?.join(" ") || eyebrow || name, what);
    if (!shell) return null;
    children = null;
  }
  return (
    <section data-scroll-section={name} className={cn("relative overflow-x-clip py-16 lg:py-24", backgrounds[bg], className)}>
      {bg === "parchment" && <BlueprintTexture variant="panel" />}
      <Container className={cn("relative", containerClassName)}>
        {(eyebrow || title) && (
          <div className={cn("flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between", (children || aside) && "mb-12 lg:mb-16")}>
            <SectionHeading eyebrow={eyebrow ?? ""} title={title ?? []} description={description} tone={dark ? "dark" : "light"} className="max-w-4xl" />
            {aside}
          </div>
        )}
        {shell && children ? <SectionPageShell group={shell.group} label={shell.label}>{children}</SectionPageShell> : children}
      </Container>
    </section>
  );
}
