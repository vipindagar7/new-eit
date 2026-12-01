import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { RichHtml } from "@/components/ui/RichHtml";
import { formatDate, type AdmissionsStatus } from "@/lib/promos";

/**
 * The live admissions banner of the Admissions page: the open session with its closing date and an
 * Apply button, or "Admissions closed, opens on <date>", plus links to the archive of past
 * sessions. Renders nothing when no sessions are set up in the CMS, so the page is unchanged until
 * Admission Sessions has content.
 */
export function AdmissionStatus({ status }: { status: AdmissionsStatus }) {
  const { live, next, past } = status;
  if (!live && !next && past.length === 0) return null;

  return (
    <div className="space-y-6">
      <div data-anim="row" className={`rounded-2xl border p-6 sm:p-8 ${live ? "border-emerald-300 bg-emerald-50" : "border-primary/15 bg-eit-surface"}`} role="status">
        {live ? (
          <>
            <p className="text-sm font-semibold tracking-[0.1em] text-emerald-800 uppercase">Admissions open</p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-primary">{live.name}</h2>
            <p className="mt-1 text-base text-primary/80">Applications close on {formatDate(live.endDate)}.</p>
            <RichHtml html={live.openMessage} className="mt-3 text-base leading-relaxed text-primary/80" />
            <Link href={live.applyMode === "form" ? "#enquire" : (live.applyHref ?? "/admissions/procedure")} className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-base font-semibold text-white">
              Apply now
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </>
        ) : (
          <>
            <p className="text-sm font-semibold tracking-[0.1em] text-primary/60 uppercase">Admissions closed</p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-primary">
              {next ? `Admissions ${next.name} open on ${formatDate(next.startDate)}` : "Admissions are closed at the moment"}
            </h2>
            <RichHtml html={next?.closedMessage} className="mt-3 text-base leading-relaxed text-primary/80" />
          </>
        )}
        {(live ?? next) && ((live ?? next)!.helplinePhone || (live ?? next)!.helplineEmail) && (
          <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-primary/10 pt-4 text-base font-semibold text-primary">
            <span className="text-sm font-semibold tracking-[0.1em] text-primary/60 uppercase">Admissions helpline</span>
            {(live ?? next)!.helplinePhone && (
              <a href={`tel:${(live ?? next)!.helplinePhone!.replace(/[^+\d]/g, "")}`} className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
                <Phone aria-hidden className="size-4" />
                {(live ?? next)!.helplinePhone}
              </a>
            )}
            {(live ?? next)!.helplineEmail && (
              <a href={`mailto:${(live ?? next)!.helplineEmail}`} className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
                <Mail aria-hidden className="size-4" />
                {(live ?? next)!.helplineEmail}
              </a>
            )}
          </p>
        )}
      </div>

      {past.length > 0 && (
        <div data-anim="row">
          <h3 className="text-sm font-semibold tracking-[0.1em] text-primary/60 uppercase">Past admission sessions</h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            {past.map((s) => (
              <li key={s.id}>
                <Link href={`/admissions/archive/${s.key}`} className="inline-block rounded-full border border-primary/20 px-4 py-1.5 text-sm font-semibold text-primary hover:bg-primary/5">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
