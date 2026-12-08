import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { PageContentSection } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { QuickLinksGrid, type QuickLink } from "@/components/pages/QuickLinksGrid";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { departments } from "@/lib/data/departments/departments";
import { departmentSectionHasData } from "@/lib/data/departments/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/departments";

export const generateMetadata = () => getSeoMetadata(path);

const departmentLinks: QuickLink[] = departments.map((department) => {
  const shown = department.sections.filter((s) => departmentSectionHasData(department.slug, s.slug));
  const sectionTitles = shown.slice(0, 3).map((section) => section.title);
  const more = shown.length - sectionTitles.length;
  return {
    href: `/departments/${department.slug}`,
    label: department.name,
    description: sectionTitles.length > 0 ? `${sectionTitles.join(" · ")}${more > 0 ? ` +${more} more` : ""}` : department.shortName,
  };
});

export default function Page() {
  return (
    <>
      <PageHero
        path={path}
        eyebrow="Academics"
        title={["Seven departments,", "one campus"]}
        description="Engineering, computer applications, management and applied sciences — each department keeps its own faculty, laboratories and academic resources."
      />

      <PageSections
        path={path}
        sections={[
          {
            slug: "extra-content",
            node: (
              <PageContentSection path={path} />
            ),
          },
          {
            slug: "explore",
            node: (
              <PageSection name="default">
                <QuickLinksGrid links={departmentLinks} columns={3} />
              </PageSection>
            ),
          },
        ]}
      />

      <ScrollAnimator />
    </>
  );
}
