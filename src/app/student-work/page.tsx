import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { SmartImage } from "@/components/home/SmartImage";
import { PageHero } from "@/components/pages/PageHero";
import { PageSections } from "@/components/pages/PageSections";
import { PageContentSection } from "@/components/pages/PageContentBlocks";
import { PageSection } from "@/components/pages/PageSection";
import { SectionNote } from "@/components/pages/SectionNote";
import { studentWorkSection } from "@/lib/data/home/studentWork";
import { getProjects } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";

import { innovationIntro } from "@/lib/data/students/projects";
import { videoTestimonials } from "@/lib/data/students/testimonials";
import { VideoTestimonials } from "@/components/pages/VideoTestimonials";
const path = "/student-work";

export const generateMetadata = () => getSeoMetadata(path);

export default async function Page() {
  const projects = await getProjects();

  return (
    <>
      <PageHero path={path} eyebrow={studentWorkSection.eyebrow} title={studentWorkSection.title} description={innovationIntro ?? studentWorkSection.description} tone="butter" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "main",
            node: (
              <PageSection name="default" shell={{ group: "campus", label: "Campus Life sections" }}>
                {projects.length > 0 ? (
                  <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project) => (
                      <li key={project.id} data-anim="card" className="group overflow-hidden rounded-2xl border border-primary/10 bg-card">
                        {project.image?.ready ? (
                          <div className="relative aspect-[4/3] overflow-hidden [container-type:inline-size]">
                            <SmartImage image={project.image} accent={project.accent} sizes="(min-width: 1024px) 30vw, 90vw" />
                          </div>
                        ) : (
                          <span aria-hidden className="block h-1.5 w-full" style={{ backgroundColor: project.accent }} />
                        )}
                        <div className="p-6">
                          <p className="text-lg font-semibold text-primary">{project.title}</p>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {[project.team.join(", "), project.year].filter(Boolean).join(" · ")}
                          </p>
                          {project.summary && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>}
                          {project.url && (
                            <Link href={project.url} target="_blank" rel="noopener noreferrer" className="group/link mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                              View project
                              <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                            </Link>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <SectionNote title="Student projects are being added">
                    Work from classrooms, labs and clubs will appear here once submitted.
                  </SectionNote>
                )}
              </PageSection>
            ),
          },
          {
            slug: "video-testimonials",
            node: videoTestimonials && videoTestimonials.videos.length > 0 && (
              <PageSection name="default" bg="surface" eyebrow="Voices" title={[videoTestimonials.title]} description={videoTestimonials.intro}>
                <VideoTestimonials videos={videoTestimonials.videos} />
              </PageSection>
            ),
          },
          {
            slug: "extra-content",
            node: (
              <PageContentSection path={path} />
            ),
          },
        ]}
      />

      <ScrollAnimator />
    </>
  );
}
