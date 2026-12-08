"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getRoutesInGroup } from "@/lib/data/site/routes";
import type { RouteGroup } from "@/types";
import { cn } from "@/lib/utils";

interface SectionSidebarProps {
  group: RouteGroup;
  /** aria-label for the nav, e.g. "About EIT sections". */
  label: string;
  /** CMS-edited links (Sidebar Items). When given they replace the links built from the route registry. */
  items?: { path: string; title: string }[];
  /** Paths to leave out (pages with no data yet). */
  exclude?: string[];
  /** Optional heading shown above the links. */
  title?: string;
}

/**
 * Generalizes DepartmentSidebar to any static route group (About, Admissions, Placements,
 * Research, Campus Life, ...) — the one navigation for browsing a multi-page section, shared by
 * its hub page and every one of its sub-pages, so moving between them never loses your place.
 * Department pages keep their own DepartmentSidebar (per-department data, not a static route
 * group), but the visual language and responsive behavior are identical on purpose.
 *
 * A client component (not a prop passed down from each page) so it can read the current path via
 * usePathname() itself — the route list already lives in src/data/site/routes.ts, so every page
 * in a group gets the sidebar for free just by rendering <SectionPageShell group="...">, with no
 * per-page "which item is active" bookkeeping to keep in sync.
 */
export function SectionSidebar({ group, label, items: cmsItems, title, exclude = [] }: SectionSidebarProps) {
  const pathname = usePathname();
  const items = (cmsItems ?? getRoutesInGroup(group)).filter((i) => !exclude.includes(i.path));

  return (
    <nav aria-label={label} className="lg:sticky lg:top-24 lg:self-start">
      {title && <p className="mb-3 hidden text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase lg:block">{title}</p>}
      <ol className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:hidden">
        {items.map((item) => {
          const active = pathname === item.path;
          return (
            <li key={item.path} className="shrink-0">
              <Link
                href={item.path}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "block rounded-full border px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors",
                  active ? "border-primary bg-primary text-white" : "border-primary/20 text-primary hover:bg-primary/5",
                )}
              >
                {item.title}
              </Link>
            </li>
          );
        })}
      </ol>

      <ol className="hidden border-l border-primary/10 lg:block">
        {items.map((item) => {
          const active = pathname === item.path;
          return (
            <li key={item.path}>
              <Link
                href={item.path}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "-ml-px block border-l-2 py-2.5 pl-4 text-sm transition-colors",
                  active ? "border-primary font-semibold text-primary" : "border-transparent text-muted-foreground hover:border-primary/30 hover:text-primary",
                )}
              >
                {item.title}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
