/**
 * Server-only: the departments the site knows about = the built-in ones (data/departments) plus
 * any department added in the CMS (Departments), with the extra sidebar pages the CMS adds to
 * each (Department Sections). A department added only in the CMS gets just its CMS sections.
 */
import { departments as builtIn } from "@/lib/data/departments/departments";
import type { Department, DepartmentSection } from "@/lib/data/departments/departments";
import { cmsFetch } from "./cms";
import { departmentSectionHasData } from "@/lib/data/departments/content";
import { reportMissing } from "@/lib/missing-data";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type CmsRow = Record<string, any>;

const SLUG = /^[a-z0-9][a-z0-9-]*$/;

export async function getAllDepartments(): Promise<Department[]> {
  const [refs, extra] = await Promise.all([cmsFetch<CmsRow>("departments-ref"), cmsFetch<CmsRow>("dept-sections")]);

  // Built-in sub-pages with no data are left out (and logged) — see departmentSectionHasData.
  const all: Department[] = builtIn.map((d) => ({
    ...d,
    sections: d.sections.filter((s) => {
      const ok = departmentSectionHasData(d.slug, s.slug);
      if (!ok) reportMissing(d.shortName, s.title);
      return ok;
    }),
  }));
  const known = new Set(all.map((d) => d.slug));
  for (const r of refs) {
    const slug = String(r.slug ?? "");
    if (!SLUG.test(slug) || known.has(slug)) continue;
    known.add(slug);
    all.push({ slug, name: r.fullName || r.shortName || slug, shortName: r.shortName || slug.toUpperCase(), legacyPath: "", sections: [] });
  }

  const byDept = new Map(all.map((d) => [d.slug, d]));
  const sorted = [...extra].filter((r) => r.visible !== false && SLUG.test(String(r.slug ?? ""))).sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
  for (const r of sorted) {
    const dept = byDept.get(r.departmentSlug);
    if (!dept || dept.sections.some((s) => s.slug === r.slug)) continue;
    const section: DepartmentSection = {
      slug: r.slug,
      title: r.title,
      legacyPath: "",
      description: `${r.title} for the ${dept.shortName} department.`,
      icon: "check",
    };
    dept.sections.push(section);
  }
  return all;
}

export async function getDepartmentBySlug(slug: string): Promise<Department | undefined> {
  return (await getAllDepartments()).find((d) => d.slug === slug);
}
