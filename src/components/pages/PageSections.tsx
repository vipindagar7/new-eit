import { Fragment, type CSSProperties, type ReactNode } from "react";
import { getPageSectionConfigs, type SectionConfig } from "@/lib/page-config";
import { getLibrarySection } from "@/lib/section-library";

interface PageSectionsProps {
  /** The page's registered path, e.g. "/about/why-eit". Matches the "Page path" in Page Sections. */
  path: string;
  /** The page's sections in their default, code order. `slug` is the key editors see in the CMS. */
  sections: { slug: string; node: ReactNode | ((variant?: string) => ReactNode) }[];
}

/**
 * Renders a page's sections in the order and visibility the CMS sets (Site Builder -> Page
 * Sections), and applies each section's background. With no CMS rows, or an unreachable CMS, the
 * sections render in code order with their own default look, exactly as before.
 *
 * Backgrounds are applied through a `display: contents` wrapper, so the wrapper adds no box to the
 * layout and the sections' overlapping "card" effect is untouched; the actual painting is done by
 * the `.sec-bg` rules in globals.css, driven by the CSS variables set here.
 */
export async function PageSections({ path, sections }: PageSectionsProps) {
  const configs = await getPageSectionConfigs(path);

  // Library sections Root placed on this page from the CMS (Page Sections row with the key
  // "lib:<key>"). They have no place in the page's own code, so they are added to its list here.
  const known = new Set(sections.map((s) => s.slug));
  const placed: { slug: string; node: ReactNode | ((variant?: string) => ReactNode) }[] = [];
  for (const [slug, config] of configs) {
    if (!slug.startsWith("lib:") || known.has(slug) || !config.enabled) continue;
    // "lib:data-table:btech-fees" -> library key "data-table", argument "btech-fees".
    const [key, ...rest] = slug.slice(4).split(":");
    const entry = getLibrarySection(key);
    if (!entry) continue;
    const node = await entry.render({ preview: false, arg: rest.join(":") || undefined, variant: configs.get(slug)?.variant });
    if (node) placed.push({ slug, node });
  }

  const visible = [...sections, ...placed]
    .map((section, index) => ({ ...section, index, config: configs.get(section.slug) }))
    .filter((s) => s.config?.enabled ?? true)
    .sort((a, b) => (a.config?.sortOrder ?? a.index) - (b.config?.sortOrder ?? b.index) || a.index - b.index);

  return (
    <>
      {visible.map(({ slug, node: rawNode, config }) => {
        const node = typeof rawNode === "function" ? rawNode(config?.variant) : rawNode;
        const bg = backgroundProps(config);
        return bg ? (
          <div key={slug} className="sec-bg contents" data-bg={bg.mode} data-dark={bg.dark ? "true" : undefined} style={bg.style}>
            {node}
          </div>
        ) : (
          <Fragment key={slug}>{node}</Fragment>
        );
      })}
    </>
  );
}

/**
 * Applies a section's CMS background (Page Sections row) around any node. Used by pages whose
 * order and visibility are decided elsewhere, such as the home page (Homepage Sections), so the
 * same background controls work everywhere.
 */
export function SectionBackground({ config, children }: { config?: SectionConfig; children: ReactNode }) {
  const bg = backgroundProps(config);
  return bg ? (
    <div className="sec-bg contents" data-bg={bg.mode} data-dark={bg.dark ? "true" : undefined} style={bg.style}>
      {children}
    </div>
  ) : (
    <>{children}</>
  );
}

function backgroundProps(config?: SectionConfig): { mode: string; dark: boolean; style: CSSProperties } | null {
  if (!config || config.bgMode === "none") return null;
  const style: Record<string, string> = {};
  if (config.bgMode === "color" && config.bgColor) {
    style["--sec-color"] = config.bgColor;
  } else if (config.bgMode === "gradient" && config.bgGradientFrom && config.bgGradientTo) {
    style["--sec-from"] = config.bgGradientFrom;
    style["--sec-to"] = config.bgGradientTo;
  } else if (config.bgMode === "image" && config.bgImage) {
    // The URL is JSON-quoted so a quote or parenthesis in an uploaded file name cannot break out of url().
    style["--sec-image"] = `url(${JSON.stringify(config.bgImage.src)})`;
    style["--sec-overlay"] = String((config.overlay ?? 0) / 100);
    style["--sec-blur"] = `${config.blur ?? 0}px`;
  } else {
    return null;
  }
  return { mode: config.bgMode, dark: config.bgMode === "image" && (config.overlay ?? 0) >= 50, style: style as CSSProperties };
}
