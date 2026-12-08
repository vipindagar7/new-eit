import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { AdvantageCounter } from "@/components/advantage/AdvantageCounter";
import { UnlockCards } from "@/components/advantage/UnlockCards";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { PageSections } from "@/components/pages/PageSections";
import { advantageOverview } from "@/data/advantage/overview";
import { advantageUnlocks } from "@/data/advantage/unlocks";
import { advantageCertifications } from "@/data/advantage/certifications";
import { advantagePerks } from "@/data/advantage/perks";
import { advantageAtAGlance } from "@/data/advantage/at-a-glance";
import { getSeoMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

const path = "/eit-advantage";

export const generateMetadata = () =>
  getSeoMetadata(path, {
    title: "The EIT Advantage — ₹1,50,000+ of tools, AI and certifications with every admission",
    description:
      "What every student gets on joining Echelon Institute of Technology, Faridabad: Microsoft 365 + Copilot, GitHub Student Pack, Cursor Pro, Adobe, Salesforce, 13 industry certification partners, live trainings, 20+ clubs and placements up to ₹52 LPA.",
    alternates: { canonical: path },
  });

const perkTones: Record<string, string> = {
  sage: "bg-eit-wash-sage",
  lilac: "bg-eit-wash-lilac",
  peach: "bg-eit-peach-soft",
  butter: "bg-eit-wash-cream",
  mist: "bg-eit-wash-mint",
  blush: "bg-eit-blush-soft",
};

const btn = "inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-bold transition-colors";

export default function Page() {
  const o = advantageOverview;
  return (
    <>
      <PageHero path={path} eyebrow={o.eyebrow} title={o.title} description={o.description} primaryAction={o.primaryAction} secondaryAction={o.secondaryAction} tone="butter" />

      <PageSections
        path={path}
        sections={[
          {
            slug: "worth",
            node: (
              <PageSection name="default" bg="navy">
                <div className="relative grid items-end gap-10 overflow-hidden lg:grid-cols-[1.3fr_1fr]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/logo/echelon-ball.png" alt="" aria-hidden className="pointer-events-none absolute -top-20 right-0 hidden w-72 opacity-10 lg:block" />
                  <div>
                    <p className="mb-4 text-xs font-bold tracking-[0.18em] text-eit-accent uppercase">Plot twist</p>
                    <AdvantageCounter {...o.counter} />
                    <p className="mt-6 max-w-lg text-lg text-white/85 italic">“{o.teaser}”</p>
                  </div>
                  <ul className="relative grid grid-cols-2 gap-3">
                    {o.stats.map((s) => (
                      <li key={s.label} className="rounded-2xl bg-white/8 p-4 ring-1 ring-white/15">
                        <span className="block text-2xl font-extrabold tracking-tight text-white">{s.value}</span>
                        <span className="mt-1 block text-xs leading-snug text-white/75">{s.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </PageSection>
            ),
          },
          {
            slug: "unlock",
            node: (
              <PageSection name="default" eyebrow="Guess what's inside" title={["One email.", "Eight surprises."]} description="Each card hides something students usually pay for. Tap a card to see what your EIT email unlocks.">
                <UnlockCards items={advantageUnlocks} />
              </PageSection>
            ),
          },
          {
            slug: "certifications",
            node: (
              <PageSection name="default" bg="surface" eyebrow="Certification wall" title={["13 global companies.", "One campus."]} description="Each Centre of Excellence partner certifies you inside the semester — the badges recruiters search for on LinkedIn.">
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {advantageCertifications.map((c) => (
                    <li key={c.partner} className="group flex items-center gap-4 rounded-2xl bg-card p-4 ring-1 ring-primary/10 transition-transform hover:-translate-y-1">
                      <span className="grid size-16 shrink-0 place-items-center rounded-xl bg-white p-2 ring-1 ring-primary/10">
                        {c.logo ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={c.logo} alt={`${c.partner} logo`} className="max-h-full max-w-full object-contain" />
                        ) : (
                          <span className="text-lg font-extrabold text-primary">{c.partner.slice(0, 2)}</span>
                        )}
                      </span>
                      <span>
                        <span className="block font-bold text-primary">{c.partner}</span>
                        <span className="block text-sm leading-snug text-muted-foreground">{c.certifications}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <Link href="/training?tab=coe" className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary underline decoration-eit-accent decoration-2 underline-offset-4">
                  See every Centre of Excellence training
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </PageSection>
            ),
          },
          {
            slug: "beyond",
            node: (
              <PageSection name="default" eyebrow="And it keeps going" title={["More than", "software"]}>
                <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {advantagePerks.map((p) => (
                    <li key={p.id} className={cn("flex flex-col rounded-[1.75rem] p-7 text-primary", perkTones[p.tone] ?? "bg-eit-surface")}>
                      <h3 className="text-xl font-bold tracking-tight">{p.title}</h3>
                      <p className="mt-2 text-lg leading-snug font-extrabold">{p.highlight}</p>
                      <ul className="mt-5 space-y-2.5">
                        {p.points.map((pt) => (
                          <li key={pt} className="flex gap-2.5 text-sm leading-relaxed">
                            <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-primary/70" />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
              </PageSection>
            ),
          },
          {
            slug: "at-a-glance",
            node: (
              <PageSection name="default" bg="surface" eyebrow="At a glance" title={["The complete", "EIT Advantage"]}>
                <dl className="divide-y divide-primary/10 overflow-hidden rounded-[1.75rem] bg-card ring-1 ring-primary/10">
                  {advantageAtAGlance.map((row) => (
                    <div key={row.area} className="grid gap-1 px-6 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
                      <dt className="font-bold text-primary">{row.area}</dt>
                      <dd className="text-sm leading-relaxed text-muted-foreground sm:text-base">{row.detail}</dd>
                    </div>
                  ))}
                </dl>
              </PageSection>
            ),
          },
          {
            slug: "join",
            node: (
              <PageSection name="default" bg="navy">
                <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <h2 className="text-[clamp(2rem,4.4vw,3.25rem)] leading-[1.05] font-extrabold tracking-tight">
                      {o.closing.title[0]}
                      <span className="block text-eit-accent">{o.closing.title[1]}</span>
                    </h2>
                    <p className="mt-4 max-w-xl text-white/80">{o.closing.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Link href={o.closing.primaryAction.href} className={cn(btn, "bg-eit-accent text-primary hover:bg-white")}>
                      {o.closing.primaryAction.label}
                      <ArrowRight aria-hidden className="size-4" />
                    </Link>
                    <Link href={o.closing.secondaryAction.href} className={cn(btn, "text-white ring-1 ring-white/40 hover:bg-white/10")}>
                      {o.closing.secondaryAction.label}
                    </Link>
                  </div>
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
