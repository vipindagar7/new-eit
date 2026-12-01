import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { DataTable } from "@/components/pages/DataTable";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageSections } from "@/components/pages/PageSections";
import { getFeeTables } from "@/lib/content";
import { getPageBlocks } from "@/lib/page-content";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { RichHtml } from "@/components/ui/RichHtml";
const ADMISSIONS_PAGES = ["/admissions", "/admissions/fees-structure", "/admissions/procedure", "/admissions/document-checklist", "/admissions/scholarship", "/admissions/ipu-cet", "/admissions/fee-reimbursement", "/admissions/refund-policy", "/admissions/brochure"];
import { formatDate, getAdmissionsStatus } from "@/lib/promos";

/** The record of a past admission session (CMS: Admission Sessions -> "Archive page text"). Only sessions that have ended get a page. */
export const dynamicParams = true;

async function find(key: string) {
  const { past } = await getAdmissionsStatus();
  return past.find((s) => s.key === key);
}

export async function generateMetadata({ params }: { params: Promise<{ key: string }> }): Promise<Metadata> {
  const session = await find((await params).key);
  return session ? { title: `${session.name} admissions archive` } : { title: "Admissions archive", robots: { index: false } };
}

export default async function Page({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const session = await find(key);
  if (!session) notFound();
  const path = `/admissions/archive/${session.key}`;
  const feeTables = await getFeeTables(session.key);
  // Blocks written only for this session on any admissions page: what applicants were shown at the time.
  const archivedBlocks = (await Promise.all(ADMISSIONS_PAGES.map((p) => getPageBlocks(p, session.key)))).flat().filter((b) => b.sessionKey === session.key);

  return (
    <>
      <PageHero path={path} eyebrow="Admissions archive" title={[session.name]} description={`This admission session ran from ${formatDate(session.startDate)} to ${formatDate(session.endDate)}.`} tone="mist" />
      <PageSections
        path={path}
        sections={[
          {
            slug: "record",
            node: (
      <PageSection name="default">
        <div className="mx-auto max-w-3xl space-y-8">
          {session.archiveHtml ? (
            <RichHtml html={session.archiveHtml} className="text-base leading-relaxed text-muted-foreground" />
          ) : (
            <p className="text-base text-muted-foreground">The record of this session has not been published yet.</p>
          )}
          {feeTables.length > 0 && (
            <div className="space-y-8">
              <h2 className="text-xl font-bold text-primary">Fee structure in {session.name}</h2>
              {feeTables.map((table) => (
                <DataTable key={table.id} title={table.title} captionHtml={table.captionHtml} columns={table.columns} rows={table.rows} />
              ))}
            </div>
          )}
          <PageContentBlocks path="/admissions/fees-structure" sessionKey={session.key} blocks={archivedBlocks} />
          <Link href="/admissions" className="inline-block font-semibold text-primary underline decoration-eit-accent decoration-2 underline-offset-4">
            Back to current admissions
          </Link>
        </div>
      </PageSection>
            ),
          },
        ]}
      />
      <ScrollAnimator />
    </>
  );
}
