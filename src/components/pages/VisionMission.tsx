import { Eye, Flag } from "lucide-react";
import { visionMission } from "@/lib/data/about/vision-mission";
import { PageSection } from "@/components/pages/PageSection";

/** Vision, mission and core values: two large cards side by side and a row of values. All wording comes from src/data. */
/** `bare` drops the surrounding section and heading so the cards can sit inside another layout (the About overview). */
export function VisionMission({ bare = false }: { bare?: boolean } = {}) {
  const { eyebrow, title, vision, mission, values } = visionMission;
  const body = (
    <>
      <div className="grid gap-6 lg:grid-cols-2">
        <article data-anim="card" className="relative overflow-hidden rounded-[2rem] bg-primary p-8 text-white sm:p-10">
          <span aria-hidden className="absolute -top-16 -right-16 size-56 rounded-full bg-eit-accent/20" />
          <Eye aria-hidden className="relative size-9 text-eit-accent" />
          <h3 className="relative mt-5 text-3xl font-extrabold tracking-tight">{vision.heading}</h3>
          <p className="relative mt-4 text-lg leading-relaxed text-white/85">{vision.text}</p>
        </article>
        <article data-anim="card" className="rounded-[2rem] bg-eit-mist p-8 text-primary sm:p-10">
          <Flag aria-hidden className="size-9 text-primary" />
          <h3 className="mt-5 text-3xl font-extrabold tracking-tight">{mission.heading}</h3>
          <ol className="mt-4 space-y-3">
            {mission.points.map((point, index) => (
              <li key={point} className="flex gap-3 text-base leading-relaxed">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-white tabular-nums">{index + 1}</span>
                {point}
              </li>
            ))}
          </ol>
        </article>
      </div>
      {values.length > 0 && (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <li key={value.id} data-anim="card" className="rounded-2xl border border-primary/10 bg-card p-5">
              <p className="text-lg font-extrabold text-primary">{value.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{value.text}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
  if (bare) return body;
  return (
    <PageSection name="default" bg="surface" eyebrow={eyebrow} title={title}>
      {body}
    </PageSection>
  );
}
