import { ChevronDown } from "lucide-react";
import { PageSection } from "@/components/pages/PageSection";
import { DataTable } from "@/components/pages/DataTable";
import { DocumentList } from "@/components/pages/DocumentList";
import { RichHtml } from "@/components/ui/RichHtml";
import { cn } from "@/lib/utils";
import { getDocumentsForPage, getPageBlocks, type PageBlock } from "@/lib/page-content";

interface PageContentBlocksProps {
  /** The page's path, e.g. "/centres/ai-lab". Matches the "Page" of Page Content rows in the CMS. */
  path: string;
  /** Admissions pages: the session being shown, so other sessions' blocks stay out. */
  sessionKey?: string;
  /** Pass the blocks in when the page already fetched them. */
  blocks?: PageBlock[];
  /** Classes for the outer box, e.g. "mt-14" (applied only when there are blocks to show). */
  className?: string;
}

const safeHref = (href: string): string | null => {
  const h = href.trim();
  if (/^(https?:\/\/|mailto:|tel:|\/)/i.test(h)) return h;
  return null;
};

const stripTags = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

/**
 * Renders the extra content an editor adds to a page in the CMS (Site Builder -> Page Content):
 * text, tables, FAQs, people, links, documents and photo galleries, in the order set there.
 * Renders nothing when the page has no blocks. FAQ blocks also publish FAQPage structured data
 * for search engines.
 */
export async function PageContentBlocks({ path, sessionKey, blocks: given, className }: PageContentBlocksProps) {
  const blocks = given ?? (await getPageBlocks(path, sessionKey));
  if (blocks.length === 0) return null;
  const hasDocs = blocks.some((b) => b.kind === "documents");
  const documents = hasDocs ? await getDocumentsForPage(path) : [];

  const faqs = blocks
    .filter((b) => b.kind === "faq")
    .flatMap((b) => (b.table?.rows ?? []).filter((r) => r[0] && r[1]).map((r) => ({ q: r[0], a: r[1] })));
  const faqJsonLd =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: stripTags(f.a) } })),
        }
      : null;

  return (
    <div className={cn("space-y-14", className)}>
      {blocks.map((block) => (
        <div key={block.id} data-anim="row">
          {block.heading && block.kind !== "table" && <h3 className="mb-5 text-xl font-bold text-primary">{block.heading}</h3>}
          <Block block={block} documents={documents} />
        </div>
      ))}
      {faqJsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />}
    </div>
  );
}

function Block({ block, documents }: { block: PageBlock; documents: Awaited<ReturnType<typeof getDocumentsForPage>> }) {
  switch (block.kind) {
    case "text":
      return <RichHtml html={block.bodyHtml} className="text-base leading-relaxed text-muted-foreground" />;

    case "table":
      return block.table ? <DataTable title={block.heading} captionHtml={block.bodyHtml} columns={block.table.columns} rows={block.table.rows} /> : null;

    case "faq": {
      const rows = (block.table?.rows ?? []).filter((r) => r[0]);
      if (rows.length === 0) return <RichHtml html={block.bodyHtml} className="text-base leading-relaxed text-muted-foreground" />;
      return (
        <div className="divide-y divide-primary/10 rounded-2xl border border-primary/10 bg-card">
          {rows.map((r, i) => (
            <details key={i} className="group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-primary">
                {r[0]}
                <ChevronDown aria-hidden className="size-5 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <RichHtml html={r[1]} className="mt-3 text-sm leading-relaxed text-muted-foreground" />
            </details>
          ))}
        </div>
      );
    }

    case "people": {
      const rows = (block.table?.rows ?? []).filter((r) => r[0]);
      return (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((r, i) => (
            <li key={i} className="rounded-2xl border border-primary/10 bg-card p-5">
              <p className="text-base font-semibold text-primary">{r[0]}</p>
              {r[1] && <p className="mt-0.5 text-sm font-medium text-primary/80">{r[1]}</p>}
              {r[2] && <p className="mt-1 text-sm text-muted-foreground">{r[2]}</p>}
            </li>
          ))}
        </ul>
      );
    }

    case "links": {
      const rows = (block.table?.rows ?? []).map((r) => ({ label: r[0], href: safeHref(r[1] ?? "") })).filter((r) => r.label && r.href);
      return (
        <ul className="divide-y divide-primary/10 border-y border-primary/10">
          {rows.map((r, i) => (
            <li key={i} className="py-3">
              <a href={r.href!} className="font-semibold text-primary underline-offset-4 hover:underline" {...(/^https?:/i.test(r.href!) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {r.label}
              </a>
            </li>
          ))}
        </ul>
      );
    }

    case "documents":
      return documents.length > 0 ? <DocumentList documents={documents} /> : null;

    case "gallery":
      return (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {block.images.map((img, i) => (
            <li key={i}>
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element -- CMS-hosted photos come from an origin not known at build time */}
                <img src={img.src} alt={img.alt} loading="lazy" className="aspect-[4/3] w-full rounded-xl object-cover" />
                {img.caption && <figcaption className="mt-2 text-xs text-muted-foreground">{img.caption}</figcaption>}
              </figure>
            </li>
          ))}
        </ul>
      );
  }
}

/**
 * A whole page section for page content: renders nothing at all when the page has no blocks, so a
 * page without extra content shows no empty band. For hub pages that have no sidebar of their own.
 */
export async function PageContentSection({ path, sessionKey, name = "content" }: { path: string; sessionKey?: string; name?: string }) {
  const blocks = await getPageBlocks(path, sessionKey);
  if (blocks.length === 0) return null;
  return (
    <PageSection name={name} bg="surface">
      <PageContentBlocks path={path} blocks={blocks} />
    </PageSection>
  );
}
