import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { currentSessionKey } from "@/lib/promos";
import { PageSection } from "@/components/pages/PageSection";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { ScholarshipStructure } from "@/components/admissions/ScholarshipStructure";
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
      <PageHero path={path} eyebrow="Admissions" title={["Scholarships"]} description="Up to 100% scholarship on tuition fee — for merit, entrance-exam scores, sports and skills, defence families, alumni, women, siblings and Haryana domicile." tone="butter" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
                <SectionPageShell group="admissions" label="Admissions sections">
                  <ScholarshipStructure />
                  {scholarships.length > 0 && <h3 className="mt-14 text-xl font-bold tracking-tight text-primary">Government scholarships</h3>}
                  {scholarships.length > 0 ? (
                    <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {scholarships.map((scholarship) => (
                        <li key={scholarship.id} data-anim="card" className="rounded-2xl border border-primary/10 bg-card p-6">
                          <p className="text-base font-semibold text-primary">{scholarship.name}</p>
                          {scholarship.provider && <p className="mt-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">{scholarship.provider}</p>}
                          {scholarship.eligibility && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{scholarship.eligibility}</p>}
                          <RichHtml html={scholarship.description} className="mt-2 text-sm leading-relaxed text-muted-foreground" />
                        </li>
                      ))}
                    </ul>
                  ) : null}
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
