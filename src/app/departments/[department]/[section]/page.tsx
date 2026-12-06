import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { DepartmentPageShell } from "@/components/pages/DepartmentPageShell";
import { DepartmentMessageCard } from "@/components/pages/DepartmentMessageCard";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { departments } from "@/lib/data/departments/departments";
import { hasRoute } from "@/lib/data/site/routes";
import { getDepartmentMessage } from "@/lib/content";
import { getDepartmentBySlug } from "@/lib/departments";
import { getRouteMetadata } from "@/lib/metadata";
import { getSeoMetadata } from "@/lib/seo";
import { DepartmentSectionContent, NotAvailable } from "@/components/pages/DepartmentSectionContent";
import { departmentContent } from "@/lib/data/departments/content";
import { getPageBlocks } from "@/lib/page-content";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageSections } from "@/components/pages/PageSections";

// Departments and department sections added in the CMS are rendered on first visit.
export const dynamicParams = true;

export function generateStaticParams() {
  return departments.flatMap((department) =>
    department.sections.map((section) => ({ department: department.slug, section: section.slug })),
  );
}

export async function generateMetadata(props: PageProps<"/departments/[department]/[section]">): Promise<Metadata> {
  const { department, section } = await props.params;
  const path = `/departments/${department}/${section}`;
  if (hasRoute(path)) return getSeoMetadata(path);
  const dept = await getDepartmentBySlug(department);
  const entry = dept?.sections.find((s) => s.slug === section);
  return dept && entry ? getSeoMetadata(path, { title: `${dept.shortName}: ${entry.title}`, alternates: { canonical: path } }) : {};
}


export default async function Page(props: PageProps<"/departments/[department]/[section]">) {
  const { department: departmentSlug, section: sectionSlug } = await props.params;
  const path = `/departments/${departmentSlug}/${sectionSlug}`;
  const department = await getDepartmentBySlug(departmentSlug);
  const section = department?.sections.find((entry) => entry.slug === sectionSlug);
  if (!department || !section) notFound();

  const message = sectionSlug === "hod-message" ? await getDepartmentMessage(department.slug) : null;
  const blocks = await getPageBlocks(path);

  return (
    <>
      <PageHero
        path={path}
        eyebrow={department.name}
        title={[section.title]}
        secondaryAction={{ label: `Back to ${department.shortName}`, href: `/departments/${department.slug}` }}
      />

      {/* Same sidebar as the department's overview page, just highlighting this section — the
          "more from this department" card-grid it used to show below is now the sidebar itself. */}
      <PageSections
        path={path}
        sections={[
          {
            slug: "content",
            node: (
              <PageSection name="default" bg="surface" className="!py-10 lg:!py-14">
                <DepartmentPageShell department={department} activeSectionSlug={sectionSlug}>
                  {message && (
                    <DepartmentMessageCard name={message.name} designation={message.designation} message={message.message} photo={message.photo} variant="full" />
                  )}
                  {message && message.message.length === 0 && (
                    <div className="mt-6">
                      <NotAvailable what="HoD's message" />
                    </div>
                  )}
                  {!message && <DepartmentSectionContent slug={sectionSlug} content={departmentContent[department.slug]} />}
                  <PageContentBlocks path={path} blocks={blocks} className={message || departmentContent[department.slug] ? "mt-10" : undefined} />
                  {sectionSlug === "hod-message" && !message && <NotAvailable what="HoD's message" />}
                </DepartmentPageShell>
              </PageSection>
            ),
          },
        ]}
      />

      <ScrollAnimator />
    </>
  );
}
