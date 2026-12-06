import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ScrollAnimator } from "@/components/animations/ScrollAnimator";
import { BlockRenderer } from "@/components/blocks/BlockRenderer";
import { PageHero } from "@/components/pages/PageHero";
import { PageSection } from "@/components/pages/PageSection";
import { siteConfig } from "@/lib/data/site/site";
import { getCmsPage, getCmsSeoSettings } from "@/lib/content";

/**
 * Renders pages created from scratch in the CMS's Site Builder (eit-cms-portal's "pages" module)
 * — brand-new URLs that don't exist as one of this site's ~70 hand-built routes. This is a
 * non-optional catch-all ([...slug], not [[...slug]]) specifically so it can never match "/": the
 * existing hand-built homepage (src/app/page.tsx) stays exactly as it is, untouched by this
 * feature. Next's router only ever reaches this file for a path with no more specific match, so
 * every existing static route takes priority over it automatically — there is nothing here that
 * can shadow or affect them. A path with no matching CMS page 404s exactly like any other unknown
 * path (see eit-cms-portal's reserved-slug check, src/lib/reserved-slugs.ts there, for how a new
 * CMS page is kept from colliding with an existing route in the first place).
 */

type Params = { params: Promise<{ slug: string[] }> };

function titleizeSegment(segment: string): string {
  return segment
    .split("-")
    .filter(Boolean)
    .map((word) => word[0]?.toUpperCase() + word.slice(1))
    .join(" ");
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const path = slug.join("/");
  const page = await getCmsPage(path);
  if (!page) return {};

  const seo = await getCmsSeoSettings(`/${path}`);
  const title = seo?.metaTitle || page.title;
  const description = seo?.metaDescription || `${page.title} at ${siteConfig.name}, ${siteConfig.city}.`;

  return {
    title,
    description,
    alternates: { canonical: `/${path}` },
    ...(seo?.noIndex ? { robots: { index: false, follow: false } } : {}),
    ...(seo?.ogImageUrl ? { openGraph: { title, description, images: [{ url: seo.ogImageUrl }] } } : {}),
  };
}

export default async function CmsPage({ params }: Params) {
  const { slug } = await params;
  const path = slug.join("/");
  const page = await getCmsPage(path);
  if (!page) notFound();

  // A leading "hero" block drives the page's PageHero banner (same component every hand-built
  // page uses, so a Site Builder page matches the rest of the site visually) — any other block,
  // hero or not, just renders in its own section below, in the order the admin set.
  const [first, ...remaining] = page.blocks;
  const heroBlock = first?.blockType === "hero" ? first : undefined;
  const bodyBlocks = heroBlock ? remaining : page.blocks;

  return (
    <>
      <PageHero
        path={`/${path}`}
        eyebrow={titleizeSegment(slug[0]) || "Page"}
        title={[heroBlock?.heading ?? page.title]}
        description={heroBlock?.subheading ?? undefined}
        primaryAction={heroBlock?.ctaLabel && heroBlock?.ctaHref ? { label: heroBlock.ctaLabel, href: heroBlock.ctaHref } : undefined}
      />

      {bodyBlocks.map((block, index) => (
        <PageSection key={block.id} name={`block-${block.id}`} bg={index % 2 === 0 ? "white" : "surface"}>
          <BlockRenderer block={block} />
        </PageSection>
      ))}

      <ScrollAnimator />
    </>
  );
}
