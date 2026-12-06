import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { programIcons } from "@/components/home/program-icons";
import { SmartImage } from "@/components/home/SmartImage";
import { PageContentBlocks } from "@/components/pages/PageContentBlocks";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { QuickLinksGrid, type QuickLink } from "@/components/pages/QuickLinksGrid";
import { SectionNote } from "@/components/pages/SectionNote";
import { SectionPageShell } from "@/components/pages/SectionPageShell";
import { programLevelLabel, programs } from "@/lib/data/programs/programs";
import { getRoutesInGroup, hasRoute } from "@/lib/data/site/routes";
import { getPrograms } from "@/lib/assets";
import { getCmsOnlyPrograms, getProgramView } from "@/lib/content";
import { getRouteMetadata } from "@/lib/metadata";
import { getSeoMetadata } from "@/lib/seo";

// Programs added in the CMS are rendered on first visit.
export const dynamicParams = true;

export function generateStaticParams() {
  return programs.map((program) => ({ slug: program.slug }));
}

const tones = ["peach", "mist", "sage", "butter", "lilac"] as const;

export async function generateMetadata(props: PageProps<"/programs/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const path = `/programs/${slug}`;
  if (hasRoute(path)) return getSeoMetadata(path);
  const program = await getProgramView(slug);
  return program ? getSeoMetadata(path, { title: program.name, description: `${program.fullName} at Echelon Institute of Technology, Faridabad.`, alternates: { canonical: path } }) : {};
}

export default async function Page(props: PageProps<"/programs/[slug]">) {
  const { slug } = await props.params;
  const base = await getProgramView(slug);
  if (!base) notFound();
  const path = `/programs/${slug}`;
  const detail = base;
  const resolved = getPrograms().find((program) => program.slug === slug);
  const staticLinks: QuickLink[] = getRoutesInGroup("programs", [path, "/programs"]).map((route) => ({ href: route.path, label: route.title }));
  const cmsLinks: QuickLink[] = (await getCmsOnlyPrograms()).filter((p) => p.slug !== slug).map((p) => ({ href: `/programs/${p.slug}`, label: p.name }));
  const links = [...staticLinks.filter((l) => l.href !== path), ...cmsLinks];
  const Icon = programIcons[base.icon];
  const tone = tones[Math.abs([...slug].reduce((n, c) => n + c.charCodeAt(0), 0)) % tones.length];

  const hasDetail = Boolean(detail.duration || detail.eligibility?.length || detail.specialisations?.length || detail.careerPaths?.length || detail.seats || detail.intakeNote);

  return (
    <>
      <PageHero
        path={path}
        eyebrow={base.category}
        title={base.fullName.split(" of ")}
        description={base.tagline}
        primaryAction={{ label: "Admissions", href: "/admissions" }}
        secondaryAction={{ label: "Explore Departments", href: "/departments" }}
        tone={tone}
      />

      <PageSections
        path={path}
        sections={[
          {
            slug: "overview",
            node: (
              <PageSection name="default">
                <SectionPageShell group="programs" label="Programs sections">
                  <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl [container-type:inline-size]">
                      <SmartImage
                        image={resolved?.image ? { src: resolved.image.src, alt: resolved.image.alt, ready: resolved.imageReady } : undefined}
                        accent={base.accent}
                        sizes="(min-width: 1024px) 40vw, 90vw"
                      />
                    </div>
                    <div>
                      <span aria-hidden className="grid size-12 place-items-center rounded-full bg-eit-mist text-primary">
                        <Icon aria-hidden className="size-5" />
                      </span>
                      <p className="mt-5 text-xs font-bold tracking-[0.12em] text-eit-slate uppercase">{programLevelLabel[base.level]}</p>
                      <p className="mt-1.5 text-2xl font-semibold text-primary">{base.fullName}</p>
                      {detail.summary && <p className="mt-3 text-base leading-relaxed text-muted-foreground">{detail.summary}</p>}
                    </div>
                  </div>

                  {hasDetail ? (
                    <div className="mt-14 grid gap-10 sm:grid-cols-2">
                      {detail.duration && <Fact label="Duration">{detail.duration}</Fact>}
                      {(detail.seats || detail.intakeNote) && (
                        <Fact label="Seats">
                          {[detail.seats ? `${detail.seats} seats` : "", detail.intakeNote].filter(Boolean).join(" · ")}
                        </Fact>
                      )}
                      {detail.eligibility && detail.eligibility.length > 0 && <List label="Eligibility" items={detail.eligibility} />}
                      {detail.specialisations && detail.specialisations.length > 0 && <List label="Specialisations" items={detail.specialisations} />}
                      {detail.careerPaths && detail.careerPaths.length > 0 && <List label="Career outcomes" items={detail.careerPaths} />}
                    </div>
                  ) : (
                    <SectionNote title="Full program details are being finalised" className="mt-14">
                      Duration, eligibility, specialisations and career paths will appear here once supplied by the institute.
                      Meanwhile, see the relevant department below or get in touch with Admissions.
                    </SectionNote>
                  )}

                  {/* FAQ, syllabus PDFs and any other content added for this program in the CMS. */}
                  <PageContentBlocks path={path} className="mt-14" />
                </SectionPageShell>
              </PageSection>
            ),
          },
          {
            slug: "explore",
            node: (
              <PageSection name="default" bg="surface" eyebrow="More" title={["Explore", "programs"]}>
                <QuickLinksGrid links={links} columns={3} />
              </PageSection>
            ),
          },
          {
            slug: "apply",
            node: (
              <PageSection name="cta" bg="navy">
                <div data-anim="cta-buttons" className="flex flex-wrap items-center justify-between gap-6">
                  <p className="max-w-md text-2xl font-extrabold tracking-[-0.03em]">Ready to apply to {base.name}?</p>
                  <Link href="/admissions" className="group inline-flex items-center gap-3 rounded-md bg-card px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-eit-mist">
                    Go to Admissions
                    <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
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

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-sm font-semibold text-muted-foreground">{label}</p>
      <p className="mt-1 text-base text-primary">{children}</p>
    </div>
  );
}

function List({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <p className="text-sm font-semibold text-muted-foreground">{label}</p>
      <ul className="mt-1 space-y-1 text-base text-primary">
        {items.map((line, index) => (
          <li key={index}>{line}</li>
        ))}
      </ul>
    </div>
  );
}
