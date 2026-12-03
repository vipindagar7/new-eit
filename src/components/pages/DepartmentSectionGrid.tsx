import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RichHtml } from "@/components/ui/RichHtml";
import type { Department } from "@/types/data/departments/departments";
import { sectionIcons } from "./section-icons";

interface DepartmentSectionGridProps {
  department: Department;
  className?: string;
}

/**
 * A card per section (Faculty, Labs, Newsletter, ...), each with an icon and a one-line description,
 * linking to that section's own page. This is what the department overview uses to surface every
 * section instead of a bare list of links — the sidebar (DepartmentSidebar) covers quick in-page
 * navigation once you're already browsing a department, this covers first discovery from the
 * overview itself.
 */
export function DepartmentSectionGrid({ department, className }: DepartmentSectionGridProps) {
  if (department.sections.length === 0) return null;

  return (
    <ul className={className ? `grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${className}` : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"}>
      {department.sections.map((sectionItem) => {
        const Icon = sectionIcons[sectionItem.icon];
        return (
          <li key={sectionItem.slug} data-anim="card">
            <Link
              href={`/departments/${department.slug}/${sectionItem.slug}`}
              className="group flex h-full flex-col gap-3 rounded-2xl border border-primary/10 bg-card p-6 transition-colors hover:border-primary/25 hover:bg-eit-surface"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <Icon aria-hidden className="size-5" />
              </span>
              <span>
                <span className="block text-base font-semibold text-primary">{sectionItem.title}</span>
                <RichHtml as="span" html={sectionItem.description} className="mt-1 block text-sm leading-relaxed text-muted-foreground" />
              </span>
              <span className="mt-auto inline-flex items-center gap-2 pt-1 text-sm font-semibold text-primary">
                View
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
