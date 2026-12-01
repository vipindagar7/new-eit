import { FileText, Pin } from "lucide-react";
import Link from "next/link";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { FilterChips } from "@/components/pages/FilterChips";
import { PageContentSection } from "@/components/pages/PageContentBlocks";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { SectionNote } from "@/components/pages/SectionNote";
import { PdfViewer } from "@/components/ui/PdfViewer";
import { formatDay } from "@/lib/dates";
import { getUniversityNotices } from "@/lib/events";
import { getSeoMetadata } from "@/lib/seo";

const path = "/events/notices";

export const generateMetadata = () => getSeoMetadata(path);

type Search = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function Page({ searchParams }: { searchParams: Search }) {
  const q = await searchParams;
  const session = one(q.session);
  const all = await getUniversityNotices();
  const sessions = [...new Set(all.map((n) => n.sessionKey).filter((s): s is string => !!s))].sort().reverse();
  const shown = all.filter((n) => !session || n.sessionKey === session);

  return (
    <>
      <PageHero path={path} eyebrow="Events" title={["Notices and", "Circulars"]} description="University-wide notices. Department notices are on each department's page." secondaryAction={{ label: "Upcoming events", href: "/events/upcoming" }} tone="mist" />
      <PageSections
        path={path}
        sections={[
          {
            slug: "notices",
            node: (
              <PageSection name="default" shell={{ group: "campus", label: "Campus Life sections" }}>
                <div className="mb-8"><FilterChips label="Session" basePath={path} param="session" options={sessions} current={session} /></div>
                {shown.length === 0 ? (
                  <SectionNote title="No notices to show">Notices will be listed here as they are issued.</SectionNote>
                ) : (
                  <ol className="divide-y divide-primary/10 border-y border-primary/10">
                    {shown.map((n) => (
                      <li key={n.id} data-anim="row" className="flex flex-wrap items-center justify-between gap-4 py-4">
                        <div className="min-w-0">
                          <p className="text-base font-medium text-primary">
                            {n.pinned && <Pin aria-label="Pinned" className="mr-2 inline size-4 text-eit-slate" />}
                            {n.important && <span className="mr-2 rounded-full bg-eit-rose/30 px-2.5 py-0.5 text-xs font-bold">Important</span>}
                            {n.title}
                          </p>
                          <p className="text-sm text-muted-foreground">{[formatDay(n.date), n.sessionKey].filter(Boolean).join(" · ")}</p>
                        </div>
                        {n.file ? (
                          <div className="flex items-center gap-5">
                            <PdfViewer file={n.file} title={n.title} />
                            <a href={n.file} download className="inline-flex items-center gap-2 text-sm font-semibold text-primary"><FileText aria-hidden className="size-4" />Download</a>
                          </div>
                        ) : n.href ? (
                          <Link href={n.href} className="text-sm font-semibold text-primary underline underline-offset-4">Open</Link>
                        ) : null}
                      </li>
                    ))}
                  </ol>
                )}
              </PageSection>
            ),
          },
          { slug: "extra-content", node: <PageContentSection path={path} /> },
        ]}
      />
      <ScrollAnimator />
    </>
  );
}
