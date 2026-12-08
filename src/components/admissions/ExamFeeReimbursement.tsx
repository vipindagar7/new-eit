import Link from "next/link";
import { ArrowRight, Phone, Ticket } from "lucide-react";
import { examFeeReimbursement } from "@/data/admissions/exam-fee-reimbursement";

/** 100% entrance-exam fee reimbursement: a big ticket-style banner and the exam list per programme. */
export function ExamFeeReimbursement() {
  const d = examFeeReimbursement;
  return (
    <div>
      <div className="relative overflow-hidden rounded-[2rem] bg-primary p-7 text-white sm:p-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo/echelon-ball.png" alt="" aria-hidden className="pointer-events-none absolute -right-10 -bottom-14 w-60 opacity-10" />
        <p className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-eit-accent uppercase">
          <Ticket aria-hidden className="size-4" /> {d.eyebrow}
        </p>
        <h2 className="mt-2 text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.05] font-extrabold tracking-tight">{d.title}</h2>
        <div className="mt-6 flex flex-wrap items-end gap-x-6 gap-y-2">
          <span className="text-[clamp(4rem,12vw,8rem)] leading-[0.85] font-extrabold tracking-[-0.06em] text-eit-accent">{d.percent}</span>
          <span className="pb-2 text-2xl leading-tight font-extrabold uppercase sm:text-3xl">{d.label}</span>
        </div>
        <p className="mt-5 max-w-xl text-white/80">{d.tagline}</p>
      </div>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {d.programmes.map((p) => (
          <li key={p.programme} className="overflow-hidden rounded-2xl bg-card ring-1 ring-primary/10">
            <p className="bg-eit-surface px-5 py-3 text-lg font-extrabold tracking-tight text-primary">{p.programme}</p>
            <ul className="flex flex-wrap gap-2 px-5 py-4">
              {p.exams.map((e) => (
                <li key={e} className="rounded-full bg-eit-accent/20 px-3 py-1 text-sm font-bold text-primary">
                  {e}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm font-semibold text-muted-foreground">{d.note}</p>
        <div className="flex flex-wrap gap-3">
          <a href={d.contact.href} className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-bold text-primary ring-1 ring-primary/20 hover:bg-primary/5">
            <Phone aria-hidden className="size-4" /> {d.contact.label}
          </a>
          <Link href={d.action.href} className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-white hover:bg-primary/90">
            {d.action.label} <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
