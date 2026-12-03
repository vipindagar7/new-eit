import type { ReactNode } from "react";
import type { Department } from "@/types/data/departments/departments";
import { getPageSettings, getSidebarItems } from "@/lib/page-config";
import { DepartmentSidebar } from "./DepartmentSidebar";

interface DepartmentPageShellProps {
  department: Department;
  activeSectionSlug?: string;
  children: ReactNode;
}

/**
 * Two-column body shared by a department's overview page and every section page: the persistent
 * DepartmentSidebar on the left, the page's own content on the right. Meant to sit inside a
 * PageSection (which already provides the surrounding Container/background), not on its own.
 */
export async function DepartmentPageShell({ department, activeSectionSlug, children }: DepartmentPageShellProps) {
  // Each department has its own sidebar: links edited in the CMS (Sidebar Items for
  // "/departments/<slug>") replace the built-in list, and a page can switch it off in Page Settings.
  const base = `/departments/${department.slug}`;
  const [items, settings] = await Promise.all([getSidebarItems(base), getPageSettings(activeSectionSlug ? `${base}/${activeSectionSlug}` : base)]);
  if (!settings.sidebarEnabled) return <div className="min-w-0">{children}</div>;

  return (
    // grid-cols-1 (not just "grid") on purpose below lg: an implicit "auto" column sizes itself to
    // its widest child's max-content, and the sidebar's mobile pill row (all sections in one
    // scrollable line) is far wider than the viewport — that inflated the whole column and clipped
    // Notices/section-card text off the right edge. minmax(0,1fr) via grid-cols-1 keeps the track
    // pinned to the container's actual width instead.
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[15rem_1fr] lg:gap-14">
      <DepartmentSidebar department={department} activeSectionSlug={activeSectionSlug} cmsItems={items ?? undefined} title={settings.sidebarTitle} />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
