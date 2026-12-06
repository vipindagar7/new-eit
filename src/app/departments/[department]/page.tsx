import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { DepartmentNotices } from "@/components/pages/DepartmentNotices";
import { DepartmentPageShell } from "@/components/pages/DepartmentPageShell";
import { DepartmentSectionGrid } from "@/components/pages/DepartmentSectionGrid";
import { DepartmentMessageCard } from "@/components/pages/DepartmentMessageCard";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { departments } from "@/lib/data/departments/departments";
import { hasRoute } from "@/lib/data/site/routes";
import { getDepartmentNotices, getDepartmentMessage } from "@/lib/content";
import { getDepartmentBySlug } from "@/lib/departments";
import { getRouteMetadata } from "@/lib/metadata";
import { getSeoMetadata } from "@/lib/seo";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageSections } from "@/components/pages/PageSections";
import { DepartmentOverview } from "@/components/pages/DepartmentOverview";
import { departmentContent } from "@/lib/data/departments/content";

// Departments added in the CMS are rendered on first visit.
export const dynamicParams = true;

export function generateStaticParams() {
  return departments.map((department) => ({ department: department.slug }));
}

export async function generateMetadata(props: PageProps<"/departments/[department]">): Promise<Metadata> {
  const { department } = await props.params;
  const path = `/departments/${department}`;
  if (hasRoute(path)) return getSeoMetadata(path);
  const found = await getDepartmentBySlug(department);
  return found ? getSeoMetadata(path, { title: found.name, alternates: { canonical: path } }) : {};
}

export default async function Page(props: PageProps<"/departments/[department]">) {
  const { department: slug } = await props.params;
  const path = `/departments/${slug}`;
  const department = await getDepartmentBySlug(slug);
  if (!department) notFound();

  const notices = await getDepartmentNotices(department.slug);
  const hasMessageSection = department.sections.some((sectionItem) => sectionItem.slug === "hod-message");
  const message = hasMessageSection ? await getDepartmentMessage(department.slug) : null;

  return (
    <>
      <PageHero
        path={path}
        eyebrow="Departments"
        title={[department.name]}
        description={`Faculty, laboratories and academic resources for the ${department.shortName} department.`}
      />

      {/* One section, one sidebar: the sidebar used to be duplicated as a card-grid of the same
          links further down the page (QuickLinksGrid) — now DepartmentSidebar is the single place
          for in-page navigation, while DepartmentSectionGrid below gives first-time visitors a
          richer way to discover what's in each section. Both stay in sync since they're built
          from the same department.sections data. */}
      <PageSections
        path={path}
        sections={[
          {
            slug: "overview",
            node: (
      <PageSection
        name="default"
        bg="surface"
        eyebrow={department.shortName}
        title={["About the", "department"]}
        description="Overview, programmes, highlights, notices and resources."
      >
        <DepartmentPageShell department={department}>
          <div className="space-y-16">
            {departmentContent[department.slug] && <DepartmentOverview content={departmentContent[department.slug]} />}

            {message && (
              <div>
                <h3 className="text-lg font-bold text-primary">A message from the HoD</h3>
                <DepartmentMessageCard
                  name={message.name}
                  designation={message.designation}
                  message={message.message}
                  photo={message.photo}
                  variant="compact"
                  href={`/departments/${department.slug}/hod-message`}
                  className="mt-4"
                />
              </div>
            )}

            <div>
              <h3 className="text-lg font-bold text-primary">Notices</h3>
              <p className="mt-1 max-w-md text-sm text-muted-foreground">
                Circulars issued for this department, along with any institute-wide notice.
              </p>
              <DepartmentNotices notices={notices} departmentShortName={department.shortName} className="mt-6" />
            </div>

            <div>
              <h3 className="text-lg font-bold text-primary">Explore this department</h3>
              <p className="mt-1 max-w-md text-sm text-muted-foreground">
                Everything about {department.shortName}, one click from here.
              </p>
              <DepartmentSectionGrid department={department} className="mt-6" />
            </div>

            <PageContentBlocks path={path} />
          </div>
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
