"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { SectionSidebar } from "./SectionSidebar";
import type { RouteGroup } from "@/types";

interface SectionShellFrameProps {
  group: RouteGroup;
  label: string;
  /** Sidebar links edited in the CMS (Sidebar Items); undefined = built from the site's menu. */
  items?: { path: string; title: string }[];
  /** Optional heading above the sidebar links, per page. */
  titles: Record<string, string>;
  /** Normalized paths whose page setting turns the sidebar off. */
  hiddenPaths: string[];
  /** Pages with no data yet: left out of the sidebar. */
  exclude?: string[];
  children: ReactNode;
}

/**
 * The two-column grid of SectionPageShell, as a client component so it can look at the current
 * path: a page whose "Show sidebar" setting is off drops the sidebar column and its content takes
 * the full width, and a page can carry its own sidebar title. The page content itself is passed in
 * as children from the server, so it is still rendered on the server.
 */
export function SectionShellFrame({ group, label, items, titles, hiddenPaths, exclude, children }: SectionShellFrameProps) {
  const pathname = usePathname().replace(/\/+$/, "") || "/";
  if (hiddenPaths.includes(pathname)) return <div className="min-w-0">{children}</div>;

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[15rem_1fr] lg:gap-14">
      <SectionSidebar group={group} label={label} items={items} title={titles[pathname]} exclude={exclude} />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
