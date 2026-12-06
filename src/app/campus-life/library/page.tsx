import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageContentSection } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { QuickLinksGrid, type QuickLink } from "@/components/pages/QuickLinksGrid";
import { SectionNote } from "@/components/pages/SectionNote";
import { RichHtml } from "@/components/ui/RichHtml";
import { getRoutesInGroup } from "@/lib/data/site/routes";
import { getLibraryResources } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/campus-life/library";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const resources = await getLibraryResources();
  const links: QuickLink[] = getRoutesInGroup("campus", [path]).map((route) => ({ href: route.path, label: route.title }));

  return (
    <>
      <PageHero path={path} eyebrow="Campus Life" title={["Library"]} description="Reading spaces, collections and resources available to every EIT student." tone="sage" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "resources",
            node: (
              <PageSection name="default" shell={{ group: "campus", label: "Campus Life sections" }}>
                {resources.length > 0 ? (
                  <ul className="grid gap-5 sm:grid-cols-2">
                    {resources.map((resource) => (
                      <li key={resource.id} data-anim="card" className="rounded-2xl border border-primary/10 bg-card p-6">
                        <p className="text-base font-semibold text-primary">{resource.title}</p>
                        <RichHtml html={resource.description} className="mt-1.5 text-sm leading-relaxed text-muted-foreground" />
                        {resource.href && (
                          <a href={resource.href} className="mt-3 inline-block text-sm font-semibold text-primary underline decoration-eit-accent decoration-2 underline-offset-4">
                            Learn more
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <SectionNote title="Library information is being compiled">
                    Collections, reading spaces and borrowing schemes will appear here once compiled.
                  </SectionNote>
                )}
              </PageSection>
            ),
          },
          { slug: "extra-content", node: <PageContentSection path={path} /> },
          {
            slug: "explore",
            node: (
              <PageSection name="default" bg="surface" eyebrow="More" title={["Explore", "campus life"]}>
                <QuickLinksGrid links={links} columns={3} />
              </PageSection>
            ),
          },
        ]}
      />

      <ScrollAnimator />
    </>
  );
}
