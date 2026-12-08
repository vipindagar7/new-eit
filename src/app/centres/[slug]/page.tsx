import type { Metadata } from "next";
import { getSeoMetadata } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { SmartImage } from "@/components/home/SmartImage";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { RichHtml } from "@/components/ui/RichHtml";
import { LabContent } from "@/components/centres/LabContent";
import { TrainingCard } from "@/components/training/TrainingCard";
import { LabLiveStrip } from "@/components/training/LabLiveStrip";
import { getCentreBySlug, getCentres } from "@/lib/content";
import { getDomain, getTrainingsForCentre } from "@/lib/training";
import { getPageBlocks } from "@/lib/page-content";

// Centres are added in the CMS, so any slug may exist: render on first visit, then cache.
export const dynamicParams = true;

export async function generateMetadata(props: PageProps<"/centres/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const centre = await getCentreBySlug(slug);
  if (!centre) return {};
  const description = (centre.tagline ?? centre.summary ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 160);
  return getSeoMetadata(`/centres/${slug}`, { title: centre.name, description: description || undefined, alternates: { canonical: `/centres/${slug}` } });
}

export default async function Page(props: PageProps<"/centres/[slug]">) {
  const { slug } = await props.params;
  const centre = await getCentreBySlug(slug);
  if (!centre || centre.comingSoon) notFound();
  const path = `/centres/${slug}`;
  const blocks = await getPageBlocks(path);

  const items = getTrainingsForCentre(slug);
  const domain = getDomain(items[0]?.domain ?? "");
  const all = (await getCentres()).filter((c) => c.slug !== slug);
  const others = [...all.filter((c) => c.domain === centre.domain), ...all.filter((c) => c.domain !== centre.domain)].slice(0, 6);

  if (centre.sections?.length) {
    return (
      <>
        <PageHero
          path={path}
          eyebrow={centre.partner ? `${centre.partner} · Industry lab` : (centre.badge ?? "Centres")}
          title={[centre.name]}
          description={centre.tagline ?? undefined}
          primaryAction={{ label: "See trainings", href: "#trainings" }}
          secondaryAction={{ label: "All labs", href: "/centres" }}
          tone="sage"
        />
        <LabLiveStrip slug={slug} accent={centre.accent} />
        <LabContent centre={centre} trainings={[...items].sort((a, b) => (a.kind === "program" ? -1 : b.kind === "program" ? 1 : (a.order ?? 0) - (b.order ?? 0)))} others={others} />
        <ScrollAnimator />
      </>
    );
  }

  return (
    <>
      <PageHero path={path} eyebrow={centre.badge ?? "Centres"} title={[centre.name]} description={centre.tagline ?? undefined} primaryAction={{ label: "See trainings", href: "#trainings" }} secondaryAction={{ label: "All centres", href: "/centres" }} tone="sage" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "about",
            node: (
              <PageSection name="default" className="!py-12 lg:!py-16">
                <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] [container-type:inline-size]">
                    <SmartImage image={centre.image} accent={centre.accent} label={centre.name.slice(0, 2).toUpperCase()} sizes="(min-width: 1024px) 40vw, 90vw" />
                  </div>
                  <div>
                    <RichHtml html={centre.description ?? centre.summary} className="text-lg leading-relaxed text-muted-foreground" />
                    {domain && (
                      <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-eit-surface px-4 py-2 text-sm font-semibold text-primary">
                        <span aria-hidden className="size-2.5 rounded-full" style={{ backgroundColor: domain.accent }} />
                        Domain: {domain.name}
                      </p>
                    )}
                  </div>
                </div>
                <PageContentBlocks path={path} blocks={blocks} className="mt-14" />
              </PageSection>
            ),
          },
          ...(items.length > 0
            ? [
                {
                  slug: "trainings",
                  node: (
                    <div id="trainings" className="scroll-mt-24">
                      <PageSection name="default" bg="surface" eyebrow="Trainings" title={["Trainings at", centre.name]}>
                        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                          {items.map((training) => (
                            <TrainingCard key={training.id} training={training} accent={centre.accent} />
                          ))}
                        </ul>
                      </PageSection>
                    </div>
                  ),
                },
              ]
            : []),
          {
            slug: "live-trainings",
            node: <LabLiveStrip slug={slug} accent={centre.accent} />,
          },
          {
            slug: "other-labs",
            node: (
              <PageSection name="default" bg="white" eyebrow="More labs" title={["Explore", "more labs"]} className="!py-12 lg:!py-16">
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {others.map((other) => (
                    <li key={other.id} data-anim="card">
                      <Link
                        href={other.href || "/centres"}
                        className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-primary/10 p-4 transition-colors hover:bg-eit-surface"
                        style={{ borderLeft: `6px solid ${other.accent}` }}
                      >
                        <span className="text-base font-bold text-primary">{other.name}</span>
                        <ArrowRight aria-hidden className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href="/centres" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary underline decoration-eit-accent decoration-2 underline-offset-4">
                  Explore all labs
                  <ArrowRight aria-hidden className="size-4" />
                </Link>
              </PageSection>
            ),
          },
        ]}
      />

      <ScrollAnimator />
    </>
  );
}
