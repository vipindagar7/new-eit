import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { AdvantageBanner } from "@/components/advantage/AdvantageBanner";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { SectionHeading } from "@/components/home/SectionHeading";
import { SmartImage, initials } from "@/components/home/SmartImage";
import { HistoryLine } from "@/components/pages/HistoryLine";
import { HistoryTimeline } from "@/components/pages/HistoryTimeline";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { QuickLinksGrid } from "@/components/pages/QuickLinksGrid";
import { SectionNote } from "@/components/pages/SectionNote";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { VisionMission } from "@/components/pages/VisionMission";
import { WhyEitCards } from "@/components/pages/WhyEitCards";
import { allWhyEitPoints } from "@/lib/data/about/why-eit";
import { visionMission } from "@/lib/data/about/vision-mission";
import { getApprovals, getBoardOfGovernors, getHistory, getLeadershipMessages } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

const path = "/about";

export const generateMetadata = () => getSeoMetadata(path);

/** Committees, cells and statutory pages, shown as quick links at the end of the overview. */
const committeeLinks = [
  { href: "/about/iqac", label: "IQAC", description: "Internal Quality Assurance Cell" },
  { href: "/about/nba-naac-policy", label: "NBA and NAAC Policy", description: "Accreditation policy and letters" },
  { href: "/about/mandatory-disclosure", label: "Mandatory Disclosure", description: "AICTE mandatory disclosure" },
  { href: "/about/grievance-redressal", label: "Grievance Redressal Committee", description: "How to raise a grievance" },
  { href: "/about/internal-committee-women-cell", label: "Internal Committee and Women Cell", description: "Members and contact" },
  { href: "/about/sc-st-cell", label: "SC/ST Cell", description: "Members and contact" },
];

/** One block of the overview: a heading, an optional "see more" link and the content. */
function Block({ id, eyebrow, title, more, children }: { id: string; eyebrow: string; title: string[]; more?: { href: string; label: string }; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28">
      <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div id={`${id}-title`}>
          <SectionHeading eyebrow={eyebrow} title={title} className="max-w-4xl" />
        </div>
        {more && (
          <Link href={more.href} className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline">
            {more.label}
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

/**
 * About EIT: the About sidebar on the left (same as every About page) and the full overview on the right:
 * the pinned-card timeline, Vision & Mission, the Chairman's and Director's messages, Why EIT, the Board of Governors,
 * approvals and the committees. Each block links to its own full page in the About menu.
 */
export default async function Page() {
  const [history, messages, members, approvals] = await Promise.all([getHistory(), getLeadershipMessages(), getBoardOfGovernors(), getApprovals()]);
  const messageHref = (designation: string) => (designation.toLowerCase().includes("chairman") ? "/about/chairman-message" : "/about/director-message");

  return (
    <>
      <PageHero path={path} eyebrow="About EIT" title={["Our story,", "since 2007"]} />

      <PageSections
        path={path}
        sections={[
          {
            slug: "overview",
            // "Layout" of the timeline: empty = pinned cards, "line" = plain vertical line.
            node: (variant?: string) => (
              <PageSection name="about-overview" bg="parchment">
                <SectionPageShell group="about" label="About EIT sections">
                  <div className="space-y-24 lg:space-y-32">
                    <Block id="history" eyebrow="Our journey" title={["2007 to", "the present"]}>
                      {history.length > 0 ? (
                        variant === "line" ? <HistoryLine milestones={history} /> : <HistoryTimeline milestones={history} />
                      ) : (
                        <SectionNote title="The institute's history timeline is being compiled">
                          Key milestones from 2007 to the present will appear here once supplied by the institute.
                        </SectionNote>
                      )}
                    </Block>

                    <Block id="vision-mission" eyebrow={visionMission.eyebrow} title={visionMission.title}>
                      <VisionMission bare />
                    </Block>

                    <Block id="leadership" eyebrow="Leadership" title={["Messages from", "our leadership"]}>
                      {messages.length > 0 ? (
                        <ul className="grid gap-6 xl:grid-cols-2">
                          {messages.map((person) => (
                            <li key={person.id} data-anim="card" className="flex flex-col rounded-[1.75rem] bg-card p-7 shadow-[0_20px_50px_-32px_rgba(23,50,77,0.45)] sm:p-8">
                              <div className="flex items-center gap-4">
                                <div className="relative aspect-square w-16 shrink-0 overflow-hidden rounded-full [container-type:inline-size]">
                                  <SmartImage image={person.photo} accent="#CFE7EC" label={initials(person.name)} sizes="64px" />
                                </div>
                                <div>
                                  <p className="text-lg font-bold text-primary">{person.name}</p>
                                  <p className="text-sm text-muted-foreground">{person.designation}</p>
                                </div>
                              </div>
                              {person.message[0] && <p className="mt-5 line-clamp-5 text-base leading-relaxed text-primary/80">{person.message[0]}</p>}
                              <Link href={messageHref(person.designation)} className="group mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold text-primary underline-offset-4 hover:underline">
                                Read the full message
                                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <SectionNote title="Leadership messages are being finalised">The Chairman&rsquo;s and Director&rsquo;s messages will appear here once supplied.</SectionNote>
                      )}
                    </Block>

                    <Block id="why-eit" eyebrow="Why EIT" title={["Why", "Echelon?"]} more={{ href: "/about/why-eit", label: `All ${allWhyEitPoints.length} reasons` }}>
                      <WhyEitCards points={allWhyEitPoints} initialVisible={6} columns={2} />
                      <AdvantageBanner className="mt-10" />
                    </Block>

                    <Block id="board-of-governors" eyebrow="Governance" title={["Board of", "Governors"]} more={{ href: "/about/board-of-governors", label: "Board of Governors page" }}>
                      {members.length > 0 ? (
                        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                          {members.map((member) => (
                            <li key={member.id} data-anim="card" className="flex items-center gap-4 rounded-2xl border border-primary/10 bg-card p-5">
                              <div className="relative aspect-square w-12 shrink-0 overflow-hidden rounded-full [container-type:inline-size]">
                                <SmartImage image={member.photo} accent="#C8A5C9" label={initials(member.name)} sizes="48px" />
                              </div>
                              <div className="min-w-0">
                                <p className="font-semibold text-primary">{member.name}</p>
                                <p className="text-sm text-muted-foreground">{member.role}</p>
                              </div>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <SectionNote title="The Board of Governors list is being finalised">Names and roles will appear here once supplied.</SectionNote>
                      )}
                    </Block>

                    <Block id="approvals" eyebrow="Recognition" title={["Approvals and", "affiliations"]} more={{ href: "/about/approvals", label: "Letters and documents" }}>
                      {approvals.length > 0 ? (
                        <ul className="grid gap-4 sm:grid-cols-2">
                          {approvals.map((approval) => (
                            <li key={approval.id} data-anim="card" className="rounded-2xl border border-primary/10 bg-card p-6">
                              <p className="text-base font-semibold text-primary">{approval.title}</p>
                              <p className="mt-1 text-sm text-muted-foreground">{approval.authority}</p>
                              {approval.academicYear && <p className="mt-1 text-xs text-muted-foreground">{approval.academicYear}</p>}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <SectionNote title="Approvals are being listed">The institute&rsquo;s approvals and affiliations will appear here.</SectionNote>
                      )}
                    </Block>

                    <Block id="committees" eyebrow="Committees and cells" title={["Quality and", "student welfare"]}>
                      <QuickLinksGrid links={committeeLinks} columns={3} />
                    </Block>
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
