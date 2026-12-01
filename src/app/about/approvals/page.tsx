import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { DocumentList } from "@/components/pages/DocumentList";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { SectionNote } from "@/components/pages/SectionNote";
import { getApprovals, getDocumentsByCategory } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/about/approvals";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const approvals = await getApprovals();
  const approvalDocuments = await getDocumentsByCategory("approvals");

  return (
    <>
      <PageHero
        path={path}
        eyebrow="Governance"
        title={["Approvals and", "Affiliations"]}
        description="The statutory approvals and affiliations held by Echelon Institute of Technology."
        tone="peach"
      />

      <PageSections
        path={path}
        sections={[
          {
            slug: "documents",
            node: (
              <PageSection name="default" eyebrow="Approvals" title={["Approving", "authorities"]}>
                <SectionPageShell group="about" label="About EIT sections">
                  <div className="space-y-16">
                    {approvals.length > 0 && (
                      <ul className="grid gap-5 sm:grid-cols-2">
                        {approvals.map((approval) => (
                          <li key={approval.id} data-anim="card" className="rounded-2xl border border-primary/10 bg-card p-6">
                            <p className="text-base font-semibold text-primary">{approval.title}</p>
                            <p className="mt-1 text-sm text-muted-foreground">{approval.authority}</p>
                            {approval.academicYear && <p className="mt-1 text-xs text-muted-foreground">{approval.academicYear}</p>}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div>
                      <h3 className="text-lg font-bold text-primary">Approval and affiliation letters</h3>
                      <div className="mt-6">
                        {approvalDocuments.length > 0 ? (
                          <DocumentList documents={approvalDocuments} />
                        ) : (
                          <SectionNote title="Approval letters are being uploaded">
                            Scanned copies of AICTE, IPU and NBA approval and affiliation letters will appear here once uploaded.
                          </SectionNote>
                        )}
                      </div>
                    </div>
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
