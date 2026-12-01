import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { currentSessionKey } from "@/lib/promos";
import { PageSection } from "@/components/pages/PageSection";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { SectionNote } from "@/components/pages/SectionNote";
import { RichHtml } from "@/components/ui/RichHtml";
import { getScholarships } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/admissions/scholarship";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const sessionKey = await currentSessionKey();
  const scholarships = await getScholarships(sessionKey);

  return (
    <>
      <PageHero path={path} eyebrow="Admissions" title={["Scholarships"]} description="Merit, sports and government scholarships available to EIT students." tone="butter" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
                <SectionPageShell group="admissions" label="Admissions sections">
                  {scholarships.length > 0 ? (
                    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {scholarships.map((scholarship) => (
                        <li key={scholarship.id} data-anim="card" className="rounded-2xl border border-primary/10 bg-card p-6">
                          <p className="text-base font-semibold text-primary">{scholarship.name}</p>
                          {scholarship.provider && <p className="mt-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">{scholarship.provider}</p>}
                          {scholarship.eligibility && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{scholarship.eligibility}</p>}
                          <RichHtml html={scholarship.description} className="mt-2 text-sm leading-relaxed text-muted-foreground" />
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <SectionNote title="Scholarship information is being compiled">
                      Merit, sports and government scholarship schemes will appear here once published.
                    </SectionNote>
                  )}
                  <PageContentBlocks path={path} sessionKey={sessionKey} className="mt-14" />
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
