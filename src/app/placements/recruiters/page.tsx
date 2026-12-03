import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { SectionNote } from "@/components/pages/SectionNote";
import { getRecruiters } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/placements/recruiters";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const recruiters = await getRecruiters();

  return (
    <>
      <PageHero path={path} eyebrow="Placements" title={["Our", "Recruiters"]} description="Companies that have hired from EIT." tone="mist" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
                <SectionPageShell group="placements" label="Placements sections">
                  {recruiters.length > 0 ? (
                    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                      {recruiters.map((recruiter) => (
                        <li key={recruiter.id} data-anim="card" className="grid h-24 place-items-center rounded-2xl border border-primary/10 bg-white px-4 text-center">
                          {recruiter.logo?.ready ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={recruiter.logo.src} alt={recruiter.logo.alt} className="max-h-12 max-w-full object-contain" loading="lazy" />
                          ) : (
                            <span className="text-sm font-semibold text-primary">{recruiter.name}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <SectionNote title="The recruiter list is being finalised">
                      Logos and names of recruiting companies will appear here once supplied by the placement cell.
                    </SectionNote>
                  )}
                  <PageContentBlocks path={path} className="mt-14" />
              </SectionPageShell>
              </PageSection>
            ),
          },
        ]}
      />

      <ScrollAnimator />
    </>
  );
}
