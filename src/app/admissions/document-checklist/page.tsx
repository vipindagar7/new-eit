import { CheckCircle2, Circle } from "lucide-react";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { currentSessionKey } from "@/lib/promos";
import { PageSection } from "@/components/pages/PageSection";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { SectionNote } from "@/components/pages/SectionNote";
import { getDocumentChecklist } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/admissions/document-checklist";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const sessionKey = await currentSessionKey();
  const checklist = await getDocumentChecklist(sessionKey);

  return (
    <>
      <PageHero path={path} eyebrow="Admissions" title={["Document", "Checklist"]} description="What to keep ready before you start the admission process." tone="sage" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
                <SectionPageShell group="admissions" label="Admissions sections">
                  {checklist.length > 0 ? (
                    <ul className="divide-y divide-primary/10 border-y border-primary/10">
                      {checklist.map((item) => (
                        <li key={item.id} data-anim="row" className="flex items-start gap-4 py-5">
                          <span aria-hidden className="mt-0.5 shrink-0 text-primary">
                            {item.required ? <CheckCircle2 aria-hidden className="size-5" /> : <Circle aria-hidden className="size-5" />}
                          </span>
                          <div>
                            <p className="text-base font-semibold text-primary">{item.label}</p>
                            <p className="mt-0.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">{item.required ? "Required" : "If applicable"}</p>
                            {item.note && <p className="mt-1 text-sm text-muted-foreground">{item.note}</p>}
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <SectionNote title="The document checklist is being finalised">
                      The full list of documents needed for admission will appear here once published.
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
