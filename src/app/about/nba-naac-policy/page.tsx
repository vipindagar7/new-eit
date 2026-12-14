import { CommitteeTable } from "@/components/pages/CommitteeTable";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { SectionNote } from "@/components/pages/SectionNote";
import { RichHtml } from "@/components/ui/RichHtml";
import { getCommittee, getDocumentsByCategory } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";
import { nbaNaacPolicy } from "@/data/about/nba-naac-policy";
import { visionMission } from "@/lib/data/about/vision-mission";
import { DocumentList } from "@/components/pages/DocumentList";

const path = "/about/nba-naac-policy";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const committee = await getCommittee("nba-naac");
  const approvalDocuments = (await getDocumentsByCategory("approvals")).filter((document) => document.id.includes("nba"));

  return (
    <>
      <PageHero
        path={path}
        eyebrow="Quality assurance"
        title={["NBA and NAAC", "Policy"]}
        description="The institute's accreditation policy and committee for NBA and NAAC processes."
        tone="sage"
      />

      <PageSections
        path={path}
        sections={[
          {
            slug: "committee",
            node: (
              <PageSection name="default" eyebrow="Accreditation" title={["Policy", "overview"]}>
                <SectionPageShell group="about" label="About EIT sections">
                  <div className="space-y-16">
                    <div>
                      <h3 className="text-2xl font-extrabold tracking-tight text-primary">{nbaNaacPolicy.title}</h3>
                      <p className="mt-2 text-base text-muted-foreground">{nbaNaacPolicy.intro}</p>
                      <div className="mt-8 grid gap-6 lg:grid-cols-2">
                        <div data-anim="card" className="rounded-[1.5rem] border border-primary/10 bg-card p-6">
                          <p className="text-sm font-bold tracking-wide text-muted-foreground uppercase">{visionMission.vision.heading}</p>
                          <p className="mt-3 text-base leading-relaxed text-primary">{visionMission.vision.text}</p>
                        </div>
                        <div data-anim="card" className="rounded-[1.5rem] border border-primary/10 bg-card p-6">
                          <p className="text-sm font-bold tracking-wide text-muted-foreground uppercase">{visionMission.mission.heading}</p>
                          <ul className="mt-3 space-y-3">
                            {visionMission.mission.points.map((point, i) => (
                              <li key={i} className="flex gap-3 text-base leading-relaxed text-primary">
                                <span className="shrink-0 font-bold">M-{i + 1}</span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {nbaNaacPolicy.groups.map((group) => (
                      <div key={group.id}>
                        <h3 className="text-xl font-bold text-primary">{group.heading}</h3>
                        <ol className="mt-6 grid gap-5 md:grid-cols-2">
                          {group.items.map((item, i) => (
                            <li key={item.title} data-anim="card" className="rounded-[1.5rem] border border-primary/10 bg-card p-5">
                              <p className="text-base font-bold text-primary">
                                <span className="mr-2 text-muted-foreground tabular-nums">{i + 1}.</span>
                                {item.title}
                              </p>
                              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                            </li>
                          ))}
                        </ol>
                      </div>
                    ))}

                    <div>
                      <RichHtml html={committee?.description} className="max-w-2xl text-base leading-relaxed text-muted-foreground" />
                      {committee && committee.members.length > 0 ? (
                        <CommitteeTable members={committee.members} className="mt-8" />
                      ) : (
                        <SectionNote title="The NBA/NAAC policy is being finalised" className="mt-8">
                          The committee&apos;s charter and members will appear here once supplied by the institute.
                        </SectionNote>
                      )}
                    </div>

                    {approvalDocuments.length > 0 && (
                      <div>
                        <h3 className="text-lg font-bold text-primary">Accreditation letters</h3>
                        <div className="mt-6">
                          <DocumentList documents={approvalDocuments} />
                        </div>
                      </div>
                    )}
                  </div>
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
