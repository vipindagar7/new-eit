import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { RichHtml } from "@/components/ui/RichHtml";
import { formatDay } from "@/lib/dates";
import { getSeoMetadata } from "@/lib/seo";
import { getLegalPages } from "@/lib/site-data";

export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getLegalPages()).filter((p) => p.bodyHtml).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await props.params;
  const page = (await getLegalPages()).find((p) => p.slug === slug && p.bodyHtml);
  if (!page) return {};
  return getSeoMetadata(`/legal/${slug}`, { title: page.title, description: `${page.title} of Echelon Institute of Technology, Faridabad.`, alternates: { canonical: `/legal/${slug}` } });
}

/** Privacy policy, terms, disclaimer and the like. A page with no text yet is not shown (404). */
export default async function Page(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const page = (await getLegalPages()).find((p) => p.slug === slug && p.bodyHtml);
  if (!page) notFound();
  return (
    <>
      <PageHero path={`/legal/${slug}`} eyebrow="Legal" title={[page.title]} description={page.updatedOn ? `Last updated ${formatDay(page.updatedOn)}` : undefined} tone="mist" />
      <PageSection name="default">
        <RichHtml html={page.bodyHtml} className="mx-auto max-w-3xl text-base leading-relaxed text-primary/85" />
      </PageSection>
      <ScrollAnimator />
    </>
  );
}
