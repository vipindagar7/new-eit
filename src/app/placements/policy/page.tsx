import { Download } from "lucide-react";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { RichHtml } from "@/components/ui/RichHtml";
import { policyDocument as policyDocumentData } from "@/data/placements/policy-document";
import { getSeoMetadata } from "@/lib/seo";

const path = "/placements/policy";

export const generateMetadata = () => getSeoMetadata(path);

/** The full Internship, Placement & Career Development Policy (CDOD): contents list, then every section and annexure. */
export default function Page() {
  const doc = policyDocumentData;
  const front = doc.sections.filter((s) => s.kind === "front");
  const numbered = doc.sections.filter((s) => s.kind === "numbered");
  const annexures = doc.sections.filter((s) => s.kind === "annexure");
  const label = (s: (typeof doc.sections)[number]) => (s.number ? `${s.number}. ${s.heading}` : s.heading);

  return (
    <>
      <PageHero path={path} eyebrow="Placements · CDOD" title={["Internship, Placement &", "Career Development Policy"]} description={`${doc.institute} · ${doc.division}`} tone="sage" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default">
                <SectionPageShell group="placements" label="Placements sections">
                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-eit-surface p-5">
                    <p className="text-sm font-semibold text-primary">{doc.policyNo}</p>
                    <a href={doc.file.src} download className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
                      <Download aria-hidden className="size-4" />
                      {doc.file.label}
                    </a>
                  </div>

                  <nav aria-label="Policy contents" className="mt-8 rounded-2xl border border-primary/10 p-5 sm:p-6">
                    <h2 className="text-lg font-bold text-primary">Contents</h2>
                    <ol className="mt-3 grid gap-x-8 gap-y-1.5 text-sm sm:grid-cols-2">
                      {[...front.slice(0, 2), ...numbered, ...annexures, ...front.slice(2)].map((s) => (
                        <li key={s.id}>
                          <a href={`#${s.id}`} className="text-primary/85 underline-offset-4 hover:text-primary hover:underline">
                            {label(s)}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>

                  <div className="mt-10 space-y-3">
                    {[...front.slice(0, 2), ...numbered, ...annexures, ...front.slice(2)].map((s, index) => (
                      <details key={s.id} id={s.id} open={index < 2} className="group scroll-mt-28 rounded-2xl border border-primary/10 bg-card open:shadow-sm">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-base font-bold text-primary sm:text-lg [&::-webkit-details-marker]:hidden">
                          {label(s)}
                          <span aria-hidden className="text-xl leading-none transition-transform group-open:rotate-45">+</span>
                        </summary>
                        <RichHtml html={s.html} className="policy-doc border-t border-primary/10 px-5 pt-4 pb-6 text-sm leading-relaxed text-foreground/85" />
                      </details>
                    ))}
                  </div>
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
