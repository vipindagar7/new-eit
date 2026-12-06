import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { CommitteeTable } from "@/components/pages/CommitteeTable";
import { DataTable } from "@/components/pages/DataTable";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { SectionNote } from "@/components/pages/SectionNote";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { disclosureFeeTable, disclosureProgrammeRows, mandatoryDisclosureDetails } from "@/lib/data/about/disclosure";
import type { DisclosureFact, DisclosureSection } from "@/lib/data/about/disclosure";
import { getCommittee, getBoardOfGovernors, getMandatoryDisclosure } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";
import type { CommitteeMember } from "@/types";

const path = "/about/mandatory-disclosure";

export const generateMetadata = () => getSeoMetadata(path);

/** Label / value table, same frame as CommitteeTable and DataTable. */
function FactsTable({ facts }: { facts: DisclosureFact[] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-primary/15 bg-card shadow-sm">
      <dl className="divide-y divide-primary/10">
        {facts.map((fact) => (
          <div key={fact.label} className="grid gap-1 px-4 py-3 odd:bg-card even:bg-eit-surface/40 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] sm:gap-6">
            <dt className="text-sm font-semibold text-primary/70">{fact.label}</dt>
            <dd className="text-sm break-words text-primary sm:text-[0.9375rem]">
              {fact.href ? (
                <a
                  href={fact.href}
                  {...(fact.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex items-center gap-1.5 font-semibold underline decoration-eit-accent decoration-2 underline-offset-4"
                >
                  {fact.value}
                  {fact.href.startsWith("http") && <ExternalLink aria-hidden className="size-3.5 shrink-0" />}
                </a>
              ) : (
                fact.value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Block({ section, index, children }: { section: DisclosureSection; index: number; children: React.ReactNode }) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-28" data-anim="card">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <h2 id={`${section.id}-title`} className="flex items-baseline gap-3 text-xl font-extrabold text-primary sm:text-2xl">
          <span className="text-sm font-bold tabular-nums text-eit-accent">{String(index + 1).padStart(2, "0")}</span>
          {section.title}
        </h2>
        {section.href && (
          <Link href={section.href} className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline">
            Committee page
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>
      {section.note && <p className="mb-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">{section.note}</p>}
      {children}
    </section>
  );
}

export default async function Page() {
  const { tagline, sections } = mandatoryDisclosureDetails;
  const slugs = [...new Set(sections.flatMap((s) => (s.kind === "committee" && s.committee ? [s.committee] : [])))];
  const [committeeList, board, documents] = await Promise.all([Promise.all(slugs.map((slug) => getCommittee(slug))), getBoardOfGovernors(), getMandatoryDisclosure()]);
  const committeeMembers = new Map(slugs.map((slug, i) => [slug, committeeList[i]?.members ?? []]));
  const programmeRows = disclosureProgrammeRows();
  const fees = disclosureFeeTable();
  const boardMembers: CommitteeMember[] = board.map((m) => ({ name: m.name, role: m.role, designation: m.organisation }));

  const body = (section: DisclosureSection) => {
    switch (section.kind) {
      case "facts":
        return <FactsTable facts={section.facts ?? []} />;
      case "committee": {
        const members = section.committee ? (committeeMembers.get(section.committee) ?? []) : [];
        return members.length > 0 ? <CommitteeTable members={members} /> : <SectionNote title="Member list being updated">The committee list will appear here once supplied.</SectionNote>;
      }
      case "members":
        return <CommitteeTable members={section.members ?? []} />;
      case "programmes":
        return programmeRows.length > 0 ? (
          <DataTable columns={["Programme", "Course / specialisation", "Duration", "Intake"]} rows={programmeRows} />
        ) : (
          <SectionNote title="Programme list being updated">Programmes and sanctioned intake will appear here.</SectionNote>
        );
      case "fees":
        return fees.rows.length > 0 ? (
          <DataTable title={`Fee structure ${fees.academicYear}`} columns={fees.columns} rows={fees.rows} captionHtml={`<p>See <a href="/admissions/fees-structure">Fee Structure</a> for the full break-up and refund rules.</p>`} />
        ) : (
          <SectionNote title="Fee structure being updated">The current fee structure will appear here.</SectionNote>
        );
      case "board":
        return boardMembers.length > 0 ? <CommitteeTable members={boardMembers} roleLabel="Role" /> : <SectionNote title="Board list being updated">Names will appear here once supplied.</SectionNote>;
    }
  };

  return (
    <>
      <PageHero
        path={path}
        eyebrow="Governance"
        title={["Mandatory", "Disclosure"]}
        description="Statutory information Echelon Institute of Technology is required to disclose publicly."
        tone="blush"
      />

      <PageSections
        path={path}
        sections={[
          {
            slug: "documents",
            node: (
              <PageSection name="default">
                <SectionPageShell group="about" label="About EIT sections">
                  {sections.length > 0 ? (
                    <div className="space-y-14">
                      {tagline && <p className="max-w-3xl text-lg leading-relaxed font-medium text-primary/85 italic">&ldquo;{tagline}&rdquo;</p>}

                      <nav aria-label="On this page" className="rounded-xl border border-primary/15 bg-card p-4 sm:p-5">
                        <p className="mb-3 text-xs font-bold tracking-wider text-muted-foreground uppercase">On this page</p>
                        <ol className="flex flex-wrap gap-2">
                          {sections.map((s, i) => (
                            <li key={s.id}>
                              <a href={`#${s.id}`} className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:border-eit-accent hover:bg-eit-accent/10 sm:text-sm">
                                <span className="tabular-nums text-eit-accent">{i + 1}</span>
                                {s.title}
                              </a>
                            </li>
                          ))}
                        </ol>
                      </nav>

                      {sections.map((section, i) => (
                        <Block key={section.id} section={section} index={i}>
                          {body(section)}
                        </Block>
                      ))}

                      {documents.length > 0 && (
                        <section id="disclosure-documents" className="scroll-mt-28">
                          <h2 className="mb-4 text-xl font-extrabold text-primary sm:text-2xl">Disclosure documents</h2>
                          <DataTable columns={["Document"]} rows={documents.map((d) => [d.title])} />
                        </section>
                      )}
                    </div>
                  ) : (
                    <SectionNote title="Mandatory disclosure items are being compiled">The AICTE-required disclosure will appear here once compiled by the institute.</SectionNote>
                  )}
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
