/**
 * Server-only: the menus, built from the hand-made navigation plus what the CMS adds and edits.
 *  - New departments, programs and centres added in the CMS get a menu entry by themselves.
 *  - CMS-created navigation entries (Navigation module) come after the built-in ones.
 *  - "Menu Edits" can rename, hide or re-order any top-level item or any dropdown link (key = its address).
 * With nothing in the CMS the result is exactly the built-in navigation.
 */
import { getEmptyPages } from "@/lib/empty-pages";
import { departments as builtInDepartments } from "@/lib/data/departments/departments";
import { headerCta as defaultCta, mainNav, menuNav, utilityNav } from "@/lib/data/site/navigation";
import type { NavItem, NavLink, NavSection } from "@/types";
import { cmsFetch } from "./cms";
import { centreSlug, getCmsOnlyPrograms, getPrimaryNavExtra } from "./content";
import { getAllDepartments } from "./departments";
import { applyOverrides, getMenuOverrides, getSiteSettings, type MenuOverride } from "./site-data";

export interface NavModel {
  mainNav: NavItem[];
  menuNav: NavItem[];
  headerCta: NavLink | null;
  utility: NavLink[];
}

const hasLink = (items: NavItem[], href: string) => items.some((i) => i.href === href || i.sections?.some((s) => s.links.some((l) => l.href === href)));

/** Adds `links` to the dropdown section called `sectionTitle` (skips links the menu already has). */
function appendTo(items: NavItem[], sectionTitle: string, links: NavLink[]): NavItem[] {
  if (links.length === 0) return items;
  return items.map((item) => ({
    ...item,
    sections: item.sections?.map((section) => {
      if (section.title !== sectionTitle) return section;
      const fresh = links.filter((l) => !hasLink(items, l.href));
      return fresh.length ? { ...section, links: [...section.links, ...fresh] } : section;
    }),
  }));
}

function editItems(items: NavItem[], overrides: Map<string, MenuOverride>): NavItem[] {
  const edited = applyOverrides(items, "primary", overrides, (i) => i.href, (i, label) => ({ ...i, label }));
  return edited.map((item) =>
    item.sections
      ? {
          ...item,
          sections: item.sections
            .map((s): NavSection => ({ ...s, links: applyOverrides(s.links, "primary", overrides, (l) => l.href, (l, label) => ({ ...l, label })) }))
            .filter((s) => s.links.length > 0),
        }
      : item,
  );
}

export async function getNavModel(): Promise<NavModel> {
  const [empty, settings, overrides, extra, departments, programs, centreRows] = await Promise.all([
    getEmptyPages(),
    getSiteSettings(),
    getMenuOverrides(),
    getPrimaryNavExtra(),
    getAllDepartments(),
    getCmsOnlyPrograms(),
    cmsFetch<Record<string, unknown>>("centres"),
  ]);

  const newDepartments: NavLink[] = departments.filter((d) => !builtInDepartments.some((b) => b.slug === d.slug)).map((d) => ({ href: `/departments/${d.slug}`, label: d.name }));
  const newPrograms: NavLink[] = programs.map((p) => ({ href: `/programs/${p.slug}`, label: p.name }));
  const centres: NavLink[] = centreRows
    .filter((r) => r.visible !== false)
    .map((r) => ({ href: `/centres/${centreSlug(r)}`, label: String(r.name) }))
    .filter((l) => l.href !== "/centres/");

  const build = (base: NavItem[]): NavItem[] => {
    let items: NavItem[] = base.map((i) => ({ ...i }));
    items = appendTo(items, "Departments", newDepartments);
    items = appendTo(items, "Programs", newPrograms);
    items = items.map((item) =>
      item.href === "/centres" && !item.sections && centres.length > 0
        ? { ...item, sections: [{ title: "Centres", links: [{ href: "/centres", label: "All centres" }, ...centres] }] }
        : item,
    );
    if (extra.length > 0) items = [...items, ...extra];
    // Pages with no data yet are left out of the menus.
    items = items.map((i) => (i.sections ? { ...i, sections: i.sections.map((sec) => ({ ...sec, links: sec.links.filter((l) => !empty.has(l.href)) })).filter((sec) => sec.links.length > 0) } : i));
    return editItems(items, overrides);
  };

  const ctaVisible = settings.headerCtaVisible;
  return {
    mainNav: build(mainNav),
    menuNav: build(menuNav),
    headerCta: ctaVisible ? { href: settings.headerCtaHref ?? defaultCta.href, label: settings.headerCtaLabel ?? defaultCta.label } : null,
    utility: utilityNav,
  };
}
