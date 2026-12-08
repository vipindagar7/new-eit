import type { ReactNode } from "react";
import type { RouteGroup } from "@/types";
import { getRoutesInGroup } from "@/lib/data/site/routes";
import { getAllPageSettings, getSidebarItems } from "@/lib/page-config";
import { SectionShellFrame } from "./SectionShellFrame";
import { getEmptyPages } from "@/lib/empty-pages";

interface SectionPageShellProps {
  group: RouteGroup;
  /** aria-label passed straight through to SectionSidebar, e.g. "About EIT sections". */
  label: string;
  children: ReactNode;
}

/**
 * Two-column body shared by every page in a route group with many sub-pages (About, Admissions,
 * Placements, Research, Campus Life): a persistent SectionSidebar on the left, the page's own
 * content on the right. Meant to sit inside a PageSection (which already provides the surrounding
 * Container/background), not on its own — same convention as DepartmentPageShell.
 *
 * The sidebar links come from the CMS (Site Builder -> Sidebar Items, stored against the group's
 * first route, e.g. "/about") when any are configured, otherwise from the static route registry as
 * before. A page can switch its sidebar off or give it a title in Page Settings.
 */
export async function SectionPageShell({ group, label, children }: SectionPageShellProps) {
  const root = getRoutesInGroup(group)[0]?.path ?? "/";
  const [items, settings, empty] = await Promise.all([getSidebarItems(root), getAllPageSettings(), getEmptyPages()]);

  const hiddenPaths: string[] = [];
  const titles: Record<string, string> = {};
  for (const [path, s] of settings) {
    if (!s.sidebarEnabled) hiddenPaths.push(path);
    if (s.sidebarTitle) titles[path] = s.sidebarTitle;
  }

  return (
    <SectionShellFrame group={group} label={label} items={items ?? undefined} titles={titles} hiddenPaths={hiddenPaths} exclude={[...empty]}>
      {children}
    </SectionShellFrame>
  );
}
