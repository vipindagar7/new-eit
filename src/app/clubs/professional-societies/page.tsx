import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { SmartImage, initials } from "@/components/home/SmartImage";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { PageContentSection } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { QuickLinksGrid, type QuickLink } from "@/components/pages/QuickLinksGrid";
import { SectionNote } from "@/components/pages/SectionNote";
import { getRoutesInGroup } from "@/lib/data/site/routes";
import { getProfessionalSocieties } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/clubs/professional-societies";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const societies = await getProfessionalSocieties();
  const links: QuickLink[] = getRoutesInGroup("campus", [path]).map((route) => ({ href: route.path, label: route.title }));

  return (
    <>
      <PageHero path={path} eyebrow="Student Clubs" title={["Professional", "Societies"]} description="Student chapters of professional bodies and technical associations at EIT." tone="lilac" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default" shell={{ group: "campus", label: "Campus Life sections" }}>
                {societies.length > 0 ? (
                  <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {societies.map((society) => (
                      <li key={society.id} data-anim="card" className="flex items-center gap-4 rounded-2xl border border-primary/10 bg-card p-6">
                        <div className="relative size-12 shrink-0 overflow-hidden rounded-full [container-type:inline-size]">
                          <SmartImage image={society.logo} accent={society.accent} label={initials(society.name)} sizes="48px" />
                        </div>
                        <div>
                          <p className="text-base font-semibold text-primary">{society.name}</p>
                          {society.summary && <p className="mt-1 text-sm text-muted-foreground">{society.summary}</p>}
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <SectionNote title="Professional societies are being added">Student chapters and associations will appear here once supplied.</SectionNote>
                )}
              </PageSection>
            ),
          },
          {
            slug: "extra-content",
            node: (
              <PageContentSection path={path} />
            ),
          },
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
