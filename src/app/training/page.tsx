import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { TrainingExplorer, type ExplorerConducted, type ExplorerLab, type ExplorerPlanRow } from "@/components/training/TrainingExplorer";
import { coeCertifications } from "@/data/training/coe-certifications";
import { liveTrainings } from "@/data/training/live-trainings";
import { offlineProgrammes } from "@/data/training/offline-programmes";
import { semesterPlan } from "@/data/training/semester-plan";
import { getCentres } from "@/lib/content";
import { trainingPathways, trainings } from "@/lib/data/training/training";
import { getAllEvents } from "@/lib/events";
import { getSeoMetadata } from "@/lib/seo";
import { getConductedTrainings } from "@/lib/training";

const path = "/training";

export const generateMetadata = () =>
  getSeoMetadata(path, {
    title: "Trainings, Certifications, Workshops and Seminars",
    description: "Live trainings, Centre of Excellence certifications, semester-wise skill development, offline programmes, workshops and seminars at Echelon Institute of Technology.",
  });

/** Semester plan from the Student Advantage booklet, merged with the earlier semester-wise pathways (no duplicates). */
function mergedPlan(): ExplorerPlanRow[] {
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "").replace(/semester|sem$/, "").replace(/(st|nd|rd|th)$/, "");
  const rows: ExplorerPlanRow[] = semesterPlan.map((r) => ({ ...r, skills: [...r.skills] }));
  for (const old of trainingPathways?.rows ?? []) {
    const sem = /^\d/.test(old.semester) ? `${old.semester} Semester` : old.semester;
    const hit = rows.find((r) => norm(r.programme).replace("core", "") === norm(old.programme).replace("core", "") && norm(r.semester) === norm(sem));
    if (hit) {
      for (const m of old.modules) if (!hit.skills.some((s) => s.toLowerCase() === m.toLowerCase())) hit.skills.push(m);
    } else rows.push({ programme: old.programme, semester: sem, skills: [...old.modules] });
  }
  const order = (s: string) => (/all/i.test(s) ? 99 : parseInt(s, 10) * (/year/i.test(s) ? 1 : 0.5) || 50);
  return rows.sort((a, b) => a.programme.localeCompare(b.programme) || order(a.semester) - order(b.semester));
}

export default async function Page() {
  const centres = await getCentres();
  const labs: ExplorerLab[] = centres
    .filter((c) => c.slug)
    .map((c) => ({ slug: c.slug!, name: c.name, partner: c.partner, logo: c.logo, accent: c.accent, hasPage: !c.comingSoon }));
  // Workshops, seminars and trainings already conducted. FDPs are listed on /events/fdp, not here.
  const conducted = getConductedTrainings(await getAllEvents())
    .filter((c) => c.type !== "FDP")
    .map((c) => ({ id: c.id, title: c.title, type: c.type, date: c.date, endDate: c.endDate, summary: c.summary, provider: c.provider, audience: c.audience, href: c.href })) as ExplorerConducted[];
  const courses = trainings.filter((t) => t.centre).map((t) => ({ slug: t.slug, title: t.title, centre: t.centre!, kind: t.kind, summary: t.summary }));

  return (
    <>
      <PageHero
        path={path}
        eyebrow="Professional Development Division"
        title={["Training of the Future,", "for the Future"]}
        description="Live trainings you can join today, Centre of Excellence certifications, a semester-wise skill plan for every programme, offline programmes with expert trainers, and every workshop and seminar we have run."
        tone="sage"
      />

      <PageSections
        path={path}
        sections={[
          {
            slug: "explorer",
            node: (
              <PageSection name="default">
                <TrainingExplorer labs={labs} live={liveTrainings} courses={courses} certs={coeCertifications} plan={mergedPlan()} offline={offlineProgrammes} conducted={conducted} />
              </PageSection>
            ),
          },
        ]}
      />

      <ScrollAnimator />
    </>
  );
}
