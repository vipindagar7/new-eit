"use client";

import type { ComponentType } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp, Link2, Mail, MessageCircle, Phone } from "lucide-react";
import { pageMatches } from "@/lib/promo-match";
import { cn } from "@/lib/utils";
import type { FloatingButton } from "@/lib/content";

/** lucide-react ships no brand glyphs, and this is the one CMS-managed action type that needs
 *  one — kept self-contained here rather than extending SocialLinks' platform-keyed icon set,
 *  which is a different, unrelated data model (src/components/layout/social-paths.ts). */
function WhatsappIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false" className={cn("size-5 fill-current", className)}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.85.5 3.57 1.33 5.03L2 22l5.25-1.38c1.41.76 3 1.2 4.7 1.2h.01c5.46 0 9.9-4.45 9.9-9.91A9.82 9.82 0 0 0 12.04 2zm5.86 14.06c-.26.72-1.5 1.38-2.07 1.47-.56.09-1.17.13-1.88-.12-.43-.15-.98-.33-1.69-.64-2.98-1.29-4.92-4.32-5.06-4.52-.15-.2-1.22-1.63-1.22-3.1 0-1.48.78-2.2 1.06-2.5.27-.3.6-.37.8-.37h.58c.19 0 .44-.07.68.52.26.63.87 2.17.95 2.33.08.16.13.35.03.56-.1.21-.16.34-.31.52-.15.18-.32.4-.45.54-.15.16-.3.33-.13.64.17.31.78 1.28 1.68 2.07 1.16 1.03 2.14 1.35 2.45 1.5.31.15.49.13.67-.08.19-.2.8-.93 1.02-1.25.21-.32.42-.27.7-.16.28.1 1.8.85 2.11 1.01.31.15.51.23.59.36.08.13.08.74-.18 1.46z" />
    </svg>
  );
}

const ICONS: Record<FloatingButton["icon"], ComponentType<{ className?: string }>> = {
  whatsapp: WhatsappIcon,
  phone: Phone,
  chat: MessageCircle,
  mail: Mail,
  arrowUp: ArrowUp,
  link: Link2,
};

function resolveAction(btn: FloatingButton): { href?: string; onClick?: () => void; external: boolean } {
  const value = (btn.value ?? "").trim();
  switch (btn.actionType) {
    case "whatsapp": {
      const [number, message] = value.split("|");
      const digits = (number ?? "").replace(/\D/g, "");
      if (!digits) return { external: true };
      const qs = message?.trim() ? `?text=${encodeURIComponent(message.trim())}` : "";
      return { href: `https://wa.me/${digits}${qs}`, external: true };
    }
    case "call": {
      const digits = value.replace(/[^\d+]/g, "");
      return digits ? { href: `tel:${digits}`, external: false } : { external: false };
    }
    case "anchor":
      return value ? { href: `#${value}`, external: false } : { external: false };
    case "scrollTop":
      return { onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }), external: false };
    case "link":
    default:
      return { href: value || undefined, external: /^https?:\/\//i.test(value) };
  }
}

/** Fixed, always-on-screen buttons — the CMS-managed replacement for the old hardcoded social
 *  rail (see the comment this displaced in app/layout.tsx). Deliberately bottom-corner only
 *  (never the vertical middle of the screen, never near the scrollbar edge at top/mid height),
 *  so it can't reintroduce the scrollbar-interference / hero-CTA-competition issues that got the
 *  old rail removed — each button's own `position` field (set in the CMS) is one of exactly two
 *  bottom-corner choices, nothing else. */
export default function FloatingButtonsRail({ buttons: all }: { buttons: FloatingButton[] }) {
  const pathname = usePathname();
  // A button with pages listed shows only there; with none listed it shows everywhere.
  const buttons = all.filter((b) => pageMatches(b.pages, pathname, true));
  const groups: Record<FloatingButton["position"], FloatingButton[]> = {
    "bottom-right": buttons.filter((b) => b.position === "bottom-right"),
    "bottom-left": buttons.filter((b) => b.position === "bottom-left"),
  };

  return (
    <>
      {(Object.keys(groups) as FloatingButton["position"][]).map((position) => {
        const items = groups[position];
        if (items.length === 0) return null;
        const isRight = position === "bottom-right";
        return (
          <div
            key={position}
            className={cn("fixed bottom-4 z-40 flex flex-col items-center gap-2 print:hidden", isRight ? "right-4" : "left-4")}
          >
            {items.map((btn) => {
              const Icon = ICONS[btn.icon] ?? ICONS.link;
              const { href, onClick, external } = resolveAction(btn);
              const pill = btn.style === "pill";
              const buttonClass = cn(
                "group/fab relative rounded-full shadow-[0_18px_40px_-20px_rgba(23,50,77,0.55)] transition-transform hover:scale-105 focus-visible:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                pill ? "inline-flex h-12 items-center gap-2 bg-eit-accent px-5 text-sm font-semibold text-primary ring-2 ring-white" : "grid size-12 place-items-center bg-primary text-white",
              );
              const tooltipClass = cn(
                pill && "hidden",
                "pointer-events-none absolute rounded-md bg-primary px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-white opacity-0 transition-all group-hover/fab:opacity-100 group-focus-visible/fab:opacity-100",
                isRight
                  ? "right-full mr-3 translate-x-1 group-hover/fab:translate-x-0 group-focus-visible/fab:translate-x-0"
                  : "left-full ml-3 -translate-x-1 group-hover/fab:translate-x-0 group-focus-visible/fab:translate-x-0",
              );

              if (onClick) {
                return (
                  <button key={btn.id} type="button" onClick={onClick} aria-label={btn.label} className={buttonClass}>
                    <Icon className="size-5" />
                    {pill && <span>{btn.label}</span>}
                    <span className={tooltipClass}>{btn.label}</span>
                  </button>
                );
              }
              if (!href) return null;
              return (
                <a
                  key={btn.id}
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-label={btn.label}
                  data-cursor=""
                  className={buttonClass}
                >
                  <Icon className="size-5" />
                  {pill && <span>{btn.label}</span>}
                  <span className={tooltipClass}>{btn.label}</span>
                </a>
              );
            })}
          </div>
        );
      })}
    </>
  );
}
