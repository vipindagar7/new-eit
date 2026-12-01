import { BlockRenderer } from "@/components/blocks/BlockRenderer";
import { Container } from "@/components/layout/Container";
import type { CmsBlock } from "@/lib/content";

/**
 * Renders a "custom" homepage-sections row (src/lib/content.ts's HomepageSectionConfig, kind
 * "custom") — a section added straight from the CMS with no matching hand-built component here,
 * built instead from the same block vocabulary as a Site Builder page (see
 * src/app/[...slug]/page.tsx for that renderer; this is the homepage-specific counterpart,
 * slotted into page.tsx's `sections` list at its own sortOrder alongside the 13 built-in ones).
 * A row with no blocks yet (just created, nothing added) renders nothing rather than an empty card.
 */
export function CustomSection({ slug, blocks }: { slug: string; blocks: CmsBlock[] }) {
  if (blocks.length === 0) return null;
  return (
    <section data-scroll-section={slug} className="overflow-x-clip bg-card py-16 lg:py-24">
      <Container className="space-y-14">
        {blocks.map((block) => (
          <BlockRenderer key={block.id} block={block} />
        ))}
      </Container>
    </section>
  );
}
