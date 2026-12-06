import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { DataTable } from "@/components/pages/DataTable";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { currentSessionKey } from "@/lib/promos";
import { PageSection } from "@/components/pages/PageSection";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { SectionNote } from "@/components/pages/SectionNote";
import { programs } from "@/lib/data/programs/programs";
import { getFeeStructures, getFeeTables } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/admissions/fees-structure";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const sessionKey = await currentSessionKey();
  const [feeStructures, feeTables] = await Promise.all([getFeeStructures(sessionKey), getFeeTables(sessionKey)]);

  return (
    <>
      <PageHero path={path} eyebrow="Admissions" title={["Fee", "Structure"]} description="Program-wise fee break-up for the current academic year." tone="peach" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
                <SectionPageShell group="admissions" label="Admissions sections">
                  {feeTables.length > 0 ? (
                    <div className="space-y-10">
                      {feeTables.map((table) => {
                        const program = programs.find((item) => item.slug === table.programSlug);
                        return (
                          <div key={table.id} data-anim="card">
                            <DataTable title={table.title || program?.fullName} captionHtml={table.captionHtml} columns={table.columns} rows={table.rows} />
                          </div>
                        );
                      })}
                    </div>
                  ) : feeStructures.length > 0 ? (
                    <div className="grid gap-6 sm:grid-cols-2">
                      {feeStructures.map((structure) => {
                        const program = programs.find((item) => item.slug === structure.programSlug);
                        return (
                          <div key={structure.id} data-anim="card" className="rounded-2xl border border-primary/10 bg-card p-6">
                            <p className="text-lg font-semibold text-primary">{program?.fullName ?? program?.name ?? structure.programSlug}</p>
                            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{structure.academicYear}</p>
                            <ul className="mt-4 divide-y divide-primary/10">
                              {structure.lines.map((line, index) => (
                                <li key={index} className="flex items-center justify-between gap-4 py-2.5 text-sm">
                                  <span className="text-muted-foreground">{line.label}</span>
                                  {line.amount && <span className="font-semibold text-primary">{line.amount}</span>}
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <SectionNote title="The fee structure is being finalised">
                      Program-wise fee details for the current academic year will appear here once published.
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
