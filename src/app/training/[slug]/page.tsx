import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Building2, Check, ExternalLink, Layers, Signal, Users } from "lucide-react";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { TrainingCard } from "@/components/training/TrainingCard";
import { trainings } from "@/lib/data/training/training";
import { getCentreBySlug } from "@/lib/content";
import { getSeoMetadata } from "@/lib/seo";
import { getDomain, getTrainingBySlug } from "@/lib/training";

export const dynamicParams = false;
export const generateStaticParams = () => trainings.map((t) => ({ slug: t.slug }));

export async function generateMetadata(props: PageProps<"/training/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const training = getTrainingBySlug(slug);
  if (!training) return {};
  return getSeoMetadata(`/training/${slug}`, { title: training.title, description: training.summary, alternates: { canonical: `/training/${slug}` } });
}

/** One training: duration, level, who it is for, what you will be able to do, topics, and the other trainings of the same lab. */
export default async function Page(props: PageProps<"/training/[slug]">) {
  const { slug } = await props.params;
  const training = getTrainingBySlug(slug);
  if (!training) notFound();
  const path = `/training/${slug}`;
  const domain = getDomain(training.domain);
  const centre = training.centre ? await getCentreBySlug(training.centre) : null;
  const related = trainings.filter((t) => t.id !== training.id && (training.centre ? t.centre === training.centre : t.domain === training.domain)).slice(0, 6);

  const kindLabel = { program: "Flagship programme", certification: "Certification", course: "Course" }[training.kind];
  const facts = [
    { icon: Signal, label: "Type", value: training.group ? `${kindLabel} · ${training.group}` : kindLabel },
    { icon: Building2, label: training.provider ? "Provider" : "Lab", value: training.provider ?? centre?.name ?? "" },
    { icon: Users, label: "Who it's for", value: training.audience ?? "" },
    { icon: Layers, label: "Domain", value: domain?.name ?? "" },
  ].filter((f) => f.value);
  const outcomes = training.outcomes ?? [];
  const topics = training.topics ?? [];
  const hasDetail = outcomes.length > 0 || topics.length > 0;

  return (
    <>
      <PageHero
        path={path}
        eyebrow={centre?.partner ? `${centre.partner} · ${domain?.name ?? "Training"}` : (domain?.name ?? "Training")}
        title={[training.title]}
        description={training.summary}
        primaryAction={training.link ? { label: "Open the course", href: training.link } : { label: "Enquire about this training", href: "/contact" }}
        secondaryAction={{ label: "All trainings", href: "/training" }}
        tone="sage"
      />

      <PageSection name="default" bg="white">
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(({ icon: Icon, label, value }, index) => (
            <div key={label} data-anim="card" className={`rounded-2xl p-5 text-primary ${["bg-eit-mist", "bg-eit-sage", "bg-eit-peach", "bg-eit-butter"][index % 4]}`}>
              <dt className="flex items-center gap-2 text-xs font-bold tracking-wide uppercase opacity-70">
                <Icon aria-hidden className="size-4" />
                {label}
              </dt>
              <dd className="mt-2 text-lg leading-snug font-bold">{value}</dd>
            </div>
          ))}
        </dl>

        {hasDetail ? (
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {outcomes.length > 0 && (
              <section data-anim="card" className="rounded-3xl border border-primary/10 p-7 sm:p-9">
                <h2 className="text-2xl font-extrabold tracking-tight text-primary">Skills you will gain</h2>
                <ul className="mt-5 space-y-3">
                  {outcomes.map((outcome) => (
                    <li key={outcome} className="flex gap-3 text-base leading-relaxed text-primary/85">
                      <Check aria-hidden className="light-ctx mt-1 size-5 shrink-0 rounded-full bg-eit-accent/25 p-0.5 text-primary" />
                      {outcome}
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {topics.length > 0 && (
              <section data-anim="card" className="rounded-3xl bg-primary p-7 text-white sm:p-9">
                <h2 className="text-2xl font-extrabold tracking-tight">What the programme includes</h2>
                <ol className="mt-5 space-y-3">
                  {topics.map((topic, index) => (
                    <li key={topic} className="flex items-center gap-4 border-b border-white/15 pb-3 text-base last:border-0">
                      <span className="text-sm font-bold tabular-nums text-eit-accent">{String(index + 1).padStart(2, "0")}</span>
                      {topic}
                    </li>
                  ))}
                </ol>
              </section>
            )}
          </div>
        ) : (
          <section data-anim="card" className="mt-10 rounded-3xl border border-primary/10 p-7 sm:p-9">
            <h2 className="text-2xl font-extrabold tracking-tight text-primary">About this {kindLabel.toLowerCase()}</h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">{training.summary}</p>
            {training.link && (
              <a href={training.link} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white">
                Open the course
                <ExternalLink aria-hidden className="size-4" />
              </a>
            )}
          </section>
        )}

        {centre && (
          <p className="mt-8 text-base text-muted-foreground">
            Run by{" "}
            <Link href={centre.href || `/centres/${centre.slug}`} className="font-semibold text-primary underline decoration-eit-accent decoration-2 underline-offset-4">
              {centre.name}
            </Link>
            .
          </p>
        )}
      </PageSection>

      {related.length > 0 && (
        <PageSection name="default" bg="surface" eyebrow="Same lab" title={["More from", centre?.name ?? "this lab"]}>
          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {related.map((item) => (
              <TrainingCard key={item.id} training={item} accent={domain?.accent} compact />
            ))}
          </ul>
          <Link href="/training" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary underline decoration-eit-accent decoration-2 underline-offset-4">
            See every training
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </PageSection>
      )}

      <ScrollAnimator />
    </>
  );
}
