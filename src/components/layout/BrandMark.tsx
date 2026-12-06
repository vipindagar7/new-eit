import { cn } from "@/lib/utils";

/**
 * The Echelon mark: the blue-and-green wave ball from the Echelon logo (public/images/logo/echelon-ball.png).
 * It is used as the section marker, in the footer and on the page-transition screen; app/icon.png and
 * app/apple-icon.png use the same ball. `data-brand-bar` lets the scroll animator roll it in as its section arrives.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img data-brand-bar src="/images/logo/echelon-ball.png" alt="" aria-hidden width={48} height={48} className={cn("shrink-0 object-contain", className)} />
  );
}
