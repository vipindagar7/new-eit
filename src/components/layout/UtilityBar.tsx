import { Phone } from "lucide-react";
import Link from "next/link";
import { getBadges, getContactInfo, getSiteSettings } from "@/lib/site-data";
import { Container } from "./Container";

/** The thin strip above the header: helpline, accreditation badges and an Apply link. All of it is edited in the CMS. */
export async function UtilityBar() {
  const [s, badges, contact] = await Promise.all([getSiteSettings(), getBadges(), getContactInfo()]);
  const headerBadges = badges.filter((b) => b.placement === "header");
  const helpline = s.utilityHelpline ?? contact.phone;
  if (!helpline && headerBadges.length === 0 && !s.utilityApplyHref) return null;

  return (
    <div className="bg-primary text-xs text-white sm:text-[0.8125rem]">
      <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-1.5">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          {helpline && (
            <a href={`tel:${helpline.replace(/[^+\d]/g, "")}`} className="inline-flex items-center gap-1.5 font-semibold hover:underline">
              <Phone aria-hidden className="size-3.5" />
              <span className="sr-only">Helpline: </span>
              {helpline}
            </a>
          )}
          {headerBadges.map((b) => {
            const inner = b.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={b.image.src} alt={b.image.alt} className="h-5 w-auto" />
            ) : (
              <span className="rounded border border-white/40 px-1.5 py-0.5 font-semibold">{b.label}</span>
            );
            return b.href ? <a key={b.id} href={b.href} target="_blank" rel="noopener noreferrer" aria-label={b.label}>{inner}</a> : <span key={b.id}>{inner}</span>;
          })}
        </div>
        {s.utilityApplyHref && (
          <Link href={s.utilityApplyHref} className="font-semibold underline-offset-4 hover:underline">
            {s.utilityApplyLabel ?? "Apply for admission"}
          </Link>
        )}
      </Container>
    </div>
  );
}
