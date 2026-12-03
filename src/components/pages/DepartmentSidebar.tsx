import Link from "next/link";
import type { Department } from "@/types/data/departments/departments";
import { cn } from "@/lib/utils";

interface DepartmentSidebarProps {
  department: Department;
  /** The current section's slug, or undefined when on the department's own overview page. */
  activeSectionSlug?: string;
  /** CMS-edited links (Sidebar Items). When given they replace the built-in list. */
  cmsItems?: { path: string; title: string }[];
  /** Optional heading shown above the links. */
  title?: string;
}

interface NavItem {
  href: string;
  label: string;
  active: boolean;
}

function buildItems(department: Department, activeSectionSlug?: string): NavItem[] {
  const base = `/departments/${department.slug}`;
  const items: NavItem[] = [{ href: base, label: "Overview", active: !activeSectionSlug }];
  for (const section of department.sections) {
    items.push({ href: `${base}/${section.slug}`, label: section.title, active: section.slug === activeSectionSlug });
  }
  if (department.journalPapersLegacyPath) {
    items.push({ href: `/research/journal-papers/${department.slug}`, label: "Journal Papers", active: false });
  }
  return items;
}

/**
 * The one navigation for browsing a department: shared by its overview page and every one of its
 * section pages (HoD's Message, Faculty, Labs, ...), so moving between them never loses your place.
 *
 * Large screens: a sticky vertical sidebar with a left accent border marking the active item (the
 * same "accent border/underline = current" language used for the Programs strip on the homepage).
 * Small/medium screens: a horizontally scrollable pill row instead — CSE alone has eleven items,
 * too many to stack above the actual content on a phone.
 */
export function DepartmentSidebar({ department, activeSectionSlug, cmsItems, title }: DepartmentSidebarProps) {
  const base = `/departments/${department.slug}`;
  const current = activeSectionSlug ? `${base}/${activeSectionSlug}` : base;
  const items: NavItem[] = cmsItems
    ? cmsItems.map((i) => ({ href: i.path, label: i.title, active: i.path.replace(/\/+$/, "") === current }))
    : buildItems(department, activeSectionSlug);

  return (
    <nav aria-label={`${department.shortName} sections`} className="lg:sticky lg:top-24 lg:self-start">
      {title && <p className="mb-3 hidden text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase lg:block">{title}</p>}
      <ol className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:hidden">
        {items.map((item) => (
          <li key={item.href} className="shrink-0">
            <Link
              href={item.href}
              aria-current={item.active ? "true" : undefined}
              className={cn(
                "block rounded-full border px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors",
                item.active ? "border-primary bg-primary text-white" : "border-primary/20 text-primary hover:bg-primary/5",
              )}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ol>

      <ol className="hidden border-l border-primary/10 lg:block">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={item.active ? "true" : undefined}
              className={cn(
                "-ml-px block border-l-2 py-2.5 pl-4 text-sm transition-colors",
                item.active ? "border-primary font-semibold text-primary" : "border-transparent text-muted-foreground hover:border-primary/30 hover:text-primary",
              )}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
