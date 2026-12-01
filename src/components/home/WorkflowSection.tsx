import { Container } from "@/components/layout/Container";
import { WorkflowStrip } from "@/components/pages/WorkflowStrip";
import { getWorkflowSteps } from "@/lib/design-content";

/**
 * The "Breaking news" student-journey band: a bold headline over the workflow strip (icon step
 * cards joined by arrows, ending in an emphasised final step). The steps are CMS-managed (Site
 * Builder -> Workflow Steps); with none entered the whole band hides. The wording is the
 * institute's own line from the brochure.
 */
export async function WorkflowSection() {
  const steps = await getWorkflowSteps();
  if (steps.length === 0) return null;

  return (
    <section data-scroll-section="workflow" aria-label="The EIT journey" className="bg-eit-wash-cream py-16 lg:py-20">
      <Container>
        <div className="text-center">
          <p className="text-[clamp(1.75rem,3.4vw,2.75rem)] font-extrabold tracking-tight text-eit-brick">Breaking News</p>
          <h2 className="mt-1 text-[clamp(1.25rem,2.6vw,2rem)] font-extrabold tracking-tight text-primary uppercase">Global industry has a new face: that is you</h2>
        </div>
        <div className="mx-auto mt-8 max-w-6xl rounded-[2rem] border border-primary/10 bg-card px-5 py-10 shadow-[0_24px_48px_-36px_rgba(23,50,77,0.5)] sm:px-8 lg:py-14">
          <WorkflowStrip />
        </div>
        <p className="mx-auto mt-6 max-w-3xl text-center text-sm font-bold tracking-wide text-eit-brick uppercase">
          Next-gen cutting edge industry integrated labs &amp; centres of excellence
        </p>
      </Container>
    </section>
  );
}
