import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { advantageOverview } from "@/data/advantage/overview";
import { cn } from "@/lib/utils";

/**
 * Promo for the EIT Advantage page.
 *  - "wide": a full-width navy band (About page, Home page)
 *  - "compact": a small card (footer)
 */
export function AdvantageBanner({ variant = "wide", className }: { variant?: "wide" | "compact"; className?: string }) {
  const { counter } = advantageOverview;
  const amount = `${counter.prefix}${counter.value.toLocaleString("en-IN")}${counter.suffix}`;

  if (variant === "compact") {
    return (
      <Link
        href="/eit-advantage"
        className={cn("group flex max-w-sm items-center gap-3 rounded-2xl bg-primary p-4 text-white transition-transform hover:-translate-y-0.5", className)}
      >
        <Sparkles aria-hidden className="size-5 shrink-0 text-eit-accent" />
        <span className="text-sm leading-snug">
          <span className="block font-bold">The EIT Advantage</span>
          <span className="text-white/75">{amount} of tools unlocked on day one</span>
        </span>
        <ArrowRight aria-hidden className="ml-auto size-4 shrink-0 transition-transform group-hover:translate-x-1" />
      </Link>
    );
  }

  return (
    <Link
      href="/eit-advantage"
      className={cn(
        "group relative flex flex-col gap-6 overflow-hidden rounded-[2rem] bg-primary p-7 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between",
        className,
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/logo/echelon-ball.png" alt="" aria-hidden className="pointer-events-none absolute -right-12 -bottom-16 w-64 opacity-10 transition-transform duration-700 group-hover:rotate-45" />
      <div className="relative">
        <p className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-eit-accent uppercase">
          <Sparkles aria-hidden className="size-4" /> The EIT Advantage
        </p>
        <p className="mt-3 text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.05] font-extrabold tracking-tight">
          Your admission is worth <span className="text-eit-accent">{amount}</span>
        </p>
        <p className="mt-3 max-w-xl text-white/80">Microsoft 365 + Copilot, Cursor Pro, GitHub Student Pack, Adobe, 13 certification partners — all unlocked by one EIT email.</p>
      </div>
      <span className="relative inline-flex h-12 shrink-0 items-center gap-2 self-start rounded-full bg-eit-accent px-6 text-sm font-bold text-primary transition-colors group-hover:bg-white lg:self-center">
        See what you get
        <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
