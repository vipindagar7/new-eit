import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CmsBlock } from "@/lib/content";

/**
 * Renders one CMS-authored content block (src/lib/content.ts's CmsBlock) — the building blocks
 * of a Site Builder page (src/app/[...slug]/page.tsx). Every block type here matches one of
 * eit-cms-portal's "blockType" options exactly (see its registry.ts's `pages` module), so adding
 * a new block type needs a matching `case` on both sides.
 *
 * Images come from the separate CMS's own origin (see cmsAssetUrl in lib/cms.ts), so they're
 * plain <img> tags rather than next/image — this site's image domains aren't configured for an
 * arbitrary CMS host, and this keeps that configuration untouched.
 */
export function BlockRenderer({ block }: { block: CmsBlock }) {
  switch (block.blockType) {
    case "richText":
      return (
        <div className="mx-auto max-w-2xl">
          {block.heading && <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">{block.heading}</h2>}
          <div className="mt-4 space-y-4 text-base leading-relaxed text-primary/80">
            {block.body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      );

    case "hero":
    case "imageText":
      return (
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className={block.blockType === "hero" ? "order-2 lg:order-1" : ""}>
            {block.subheading && <p className="text-sm font-semibold text-muted-foreground">{block.subheading}</p>}
            {block.heading && <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.02em] text-primary sm:text-4xl">{block.heading}</h2>}
            {block.body.length > 0 && (
              <div className="mt-5 space-y-4 text-base leading-relaxed text-primary/80">
                {block.body.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            )}
            {block.ctaLabel && block.ctaHref && (
              <Link
                href={block.ctaHref}
                className="mt-7 inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-[0.9375rem] font-semibold text-primary-foreground hover:bg-primary/90"
              >
                {block.ctaLabel}
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            )}
          </div>
          {block.imageUrl && (
            <div className={block.blockType === "hero" ? "order-1 lg:order-2" : ""}>
              {/* eslint-disable-next-line @next/next/no-img-element -- CMS-hosted image, not a local /public asset; see module comment. */}
              <img src={block.imageUrl} alt={block.imageAlt ?? ""} className="aspect-4/3 w-full rounded-2xl object-cover" />
            </div>
          )}
        </div>
      );

    case "cardGrid":
      return (
        <div>
          {block.heading && <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">{block.heading}</h2>}
          <ul className={block.heading ? "mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" : "grid gap-5 sm:grid-cols-2 lg:grid-cols-3"}>
            {block.items.map((item, index) => {
              const card = (
                <>
                  {item.image && (
                    // eslint-disable-next-line @next/next/no-img-element -- CMS-hosted image, see module comment.
                    <img src={item.image} alt="" className="aspect-16/10 w-full rounded-t-2xl object-cover" />
                  )}
                  <p className="p-5 text-base font-semibold text-primary">{item.title}</p>
                </>
              );
              return (
                <li key={index} data-anim="card" className="overflow-hidden rounded-2xl border border-primary/10 bg-card">
                  {item.href ? (
                    <Link href={item.href} className="block hover:bg-eit-mist/30">
                      {card}
                    </Link>
                  ) : (
                    card
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      );

    case "gallery":
      return (
        <div>
          {block.heading && <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">{block.heading}</h2>}
          <ul className={block.heading ? "mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-4" : "grid gap-4 sm:grid-cols-3 lg:grid-cols-4"}>
            {block.items.map(
              (item, index) =>
                item.image && (
                  <li key={index} className="group relative aspect-square overflow-hidden rounded-xl">
                    {/* eslint-disable-next-line @next/next/no-img-element -- CMS-hosted image, see module comment. */}
                    <img src={item.image} alt={item.title} className="size-full object-cover" />
                    {item.title && (
                      <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-sm font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                        {item.title}
                      </p>
                    )}
                  </li>
                ),
            )}
          </ul>
        </div>
      );

    case "cta":
      return (
        <div className="flex flex-col items-start gap-6 rounded-2xl bg-primary p-8 text-white sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div>
            {block.heading && <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{block.heading}</h2>}
            {block.subheading && <p className="mt-2 max-w-xl text-white/80">{block.subheading}</p>}
          </div>
          {block.ctaLabel && block.ctaHref && (
            <Link
              href={block.ctaHref}
              className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-card px-6 text-[0.9375rem] font-semibold text-primary hover:bg-card/90"
            >
              {block.ctaLabel}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          )}
        </div>
      );

    case "embed":
      return block.embedUrl ? (
        <div className="overflow-hidden rounded-2xl border border-primary/10">
          <iframe
            src={block.embedUrl}
            title={block.heading ?? "Embedded content"}
            loading="lazy"
            className="aspect-video w-full"
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
          />
        </div>
      ) : null;

    default:
      return null;
  }
}
