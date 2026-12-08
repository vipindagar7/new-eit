import Link from "next/link";
import { ArrowUpRight, Award, Radio } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { coeCertifications } from "@/data/training/coe-certifications";
import { liveTrainings } from "@/data/training/live-trainings";
import { offlineProgrammes } from "@/data/training/offline-programmes";

/** On a lab's page: its certification track, the live trainings and offline programmes run with it, and a link to all of them on /training. */
export function LabLiveStrip({ slug, accent }: { slug: string; accent: string }) {
  const cert = coeCertifications.find((c) => c.centre === slug);
  const live = liveTrainings.filter((t) => t.centre === slug);
  const offline = offlineProgrammes.filter((o) => o.centre === slug);
  if (!cert && live.length === 0 && offline.length === 0) return null;
  return (
    <section aria-label="Certifications and live trainings" className="py-10 lg:py-14">
      <Container>
        <div className="overflow-hidden rounded-[1.75rem] border border-primary/10 bg-card">
          {cert && (
            <div className="flex flex-wrap items-center gap-3 p-5 sm:p-6" style={{ backgroundColor: accent }}>
              <Award aria-hidden className="size-6 text-primary" />
              <p className="text-base font-bold text-primary sm:text-lg">
                Certifications: <span className="font-semibold">{cert.certifications}</span>
              </p>
            </div>
          )}
          {(live.length > 0 || offline.length > 0) && (
            <ul className="grid gap-3 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
              {live.map((t) => (
                <li key={t.id} className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
                  <p className="inline-flex items-center gap-1.5 text-[0.7rem] font-bold tracking-wide text-emerald-700 uppercase"><Radio aria-hidden className="size-3.5" /> {t.status === "Upcoming" ? "Upcoming" : `Live · ${t.status ?? "Open"}`}</p>
                  <p className="mt-1.5 font-bold text-primary">{t.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{[t.eligibility, t.duration, t.mode].filter(Boolean).join(" · ")}</p>
                </li>
              ))}
              {offline.map((o) => (
                <li key={o.area} className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4">
                  <p className="text-[0.7rem] font-bold tracking-wide text-amber-700 uppercase">Offline programme</p>
                  <p className="mt-1.5 font-bold text-primary">{o.area}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{o.programme} · Trainer: {o.trainer}</p>
                </li>
              ))}
            </ul>
          )}
          <div className="border-t border-primary/10 px-5 py-4 sm:px-6">
            <Link href={`/training?tab=coe&lab=${slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">
              All trainings for this lab <ArrowUpRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
