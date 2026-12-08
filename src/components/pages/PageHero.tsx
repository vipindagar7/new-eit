import type { ReactNode } from "react";
import { getEmptyPages } from "@/lib/empty-pages";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BrandMark } from "@/components/layout/BrandMark";
import { Container } from "@/components/layout/Container";
import { FadeIn } from "@/components/animations/FadeIn";
import { TextReveal } from "@/components/animations/TextReveal";
import { BlueprintTexture } from "@/components/decor/BlueprintTexture";
import { RichHtml } from "@/components/ui/RichHtml";
import { PageSchema } from "@/components/seo/PageSchema";
import { getPageSettings } from "@/lib/page-config";
import { WorkflowStrip } from "./WorkflowStrip";
import type { CallToAction } from "@/types";
import { cn } from "@/lib/utils";

const tones = {
  mist: "from-eit-mist/50",
  sage: "from-eit-sage/50",
  peach: "from-eit-peach/40",
  lilac: "from-eit-lilac/35",
  blush: "from-eit-blush/40",
  sand: "from-eit-sand/45",
  butter: "from-eit-butter/40",
  rose: "from-eit-rose/35",
} as const;

/** Hero heading sizes the CMS can pick (Page Settings). "large" is the long-standing default. */
const headingSizes = {
  small: "text-[clamp(1.5rem,3vw,2.25rem)]",
  medium: "text-[clamp(1.75rem,3.6vw,2.75rem)]",
  large: "text-[clamp(2rem,4.4vw,3.25rem)]",
  xlarge: "text-[clamp(2.5rem,6vw,4.5rem)]",
} as const;

/** Hero heights the CMS can pick. "standard" is the long-standing default. */
const heroHeights = {
  compact: "pt-5 pb-8 sm:pt-6 sm:pb-10 lg:pb-12",
  standard: "pt-5 pb-10 sm:pt-6 sm:pb-12 lg:pb-14",
  tall: "min-h-[16rem] pt-8 pb-16 sm:pt-10 sm:pb-20 lg:min-h-[20rem] lg:pb-24",
} as const;

interface PageHeroProps {
  /** Registered route path, e.g. "/about". Drives the breadcrumb trail. */
  path: string;
  eyebrow: string;
  /** One entry per line. */
  title: string[];
  description?: string;
  primaryAction?: CallToAction;
  secondaryAction?: CallToAction;
  tone?: keyof typeof tones;
  children?: ReactNode;
}

/**
 * The banner every inner page opens with: breadcrumbs, eyebrow, a large reveal headline and optional CTAs.
 * It animates in on mount (it is visible immediately, so there is nothing to scroll-trigger) and deliberately
 * carries no `data-scroll-section`, so the first real section's rounded card visibly slides up over it.
 */
export async function PageHero({ path, eyebrow, title, description, primaryAction: primaryIn, secondaryAction: secondaryIn, tone = "mist", children }: PageHeroProps) {
  // A button to a page that has no data yet is left out.
  const empty = await getEmptyPages();
  const primaryAction = primaryIn && !empty.has(primaryIn.href) ? primaryIn : undefined;
  const secondaryAction = secondaryIn && !empty.has(secondaryIn.href) ? secondaryIn : undefined;
  const settings = await getPageSettings(path);
  const heading = headingSizes[settings.heroHeadingSize ?? "large"];
  const height = heroHeights[settings.heroHeight ?? "standard"];
  const bgImage = settings.heroBgImage;
  const bgColor = settings.heroBgColor;
  const darkened = !!bgImage && (settings.heroOverlay ?? 0) >= 50;

  return (
    <>
    <PageSchema path={path} title={title.join(" ")} />
    <section
      className={cn("relative overflow-hidden", !bgColor && !bgImage && "bg-gradient-to-b from-eit-parchment via-eit-parchment to-eit-surface", height)}
      style={bgColor ? { backgroundColor: bgColor } : undefined}
    >
      {bgImage && (
        <>
          {/* A plain <img> is deliberate: the CMS serves uploads from its own host, and the blur needs room to bleed past the edges. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={bgImage.src}
            alt={bgImage.alt}
            className="absolute inset-0 size-full scale-110 object-cover"
            style={{ filter: `blur(${settings.heroBlur ?? 0}px)` }}
          />
          <div aria-hidden className="absolute inset-0 bg-[#0a1428]" style={{ opacity: (settings.heroOverlay ?? 0) / 100 }} />
        </>
      )}
      {!bgColor && !bgImage && <BlueprintTexture variant="hero" />}
      {!bgColor && !bgImage && <div aria-hidden className={cn("pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b to-transparent", tones[tone])} />}
      <Container className={cn("relative", darkened && "[&_h1]:text-white [&_p]:text-white/90 [&_nav]:text-white/80")}>
        <FadeIn standalone y={10}>
          <Breadcrumbs path={path} />
        </FadeIn>

        <div className="mt-4 max-w-3xl sm:mt-5">
          <FadeIn standalone delay={0.05}>
            <p className="mb-3 flex items-center gap-3 text-sm font-semibold text-muted-foreground">
              <BrandMark className="size-6" />
              {eyebrow}
              <span aria-hidden className="h-px w-14 bg-primary/25" />
            </p>
          </FadeIn>

          <h1 className={cn(heading, "font-extrabold leading-[1.02] tracking-[-0.04em] text-primary")}>
            <TextReveal lines={[title.join(" ")]} standalone delay={0.12} />
          </h1>

          {description && (
            <FadeIn standalone delay={0.32}>
              <RichHtml html={description} className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground" />
            </FadeIn>
          )}

          {(primaryAction || secondaryAction) && (
            <FadeIn standalone delay={0.42} className="mt-5 flex flex-wrap items-center gap-6">
              {primaryAction && (
                <Link
                  href={primaryAction.href}
                  className="inline-flex h-12 items-center gap-2 rounded-md bg-primary px-6 text-[0.9375rem] font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  {primaryAction.label}
                  <ArrowRight aria-hidden className="size-4" />
                </Link>
              )}
              {secondaryAction && (
                <Link href={secondaryAction.href} className="text-[0.9375rem] font-semibold text-primary underline decoration-eit-accent decoration-2 underline-offset-4">
                  {secondaryAction.label}
                </Link>
              )}
            </FadeIn>
          )}

          {children && (
            <FadeIn standalone delay={0.5} className="mt-6">
              {children}
            </FadeIn>
          )}
        </div>

        {settings.workflowEnabled && (
          <FadeIn standalone delay={0.55} className="mt-8">
            <WorkflowStrip />
          </FadeIn>
        )}
      </Container>
    </section>
    </>
  );
}
