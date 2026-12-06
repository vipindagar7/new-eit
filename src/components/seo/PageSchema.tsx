import { JsonLd } from "@/components/seo/JsonLd";
import { getRoute } from "@/lib/data/site/routes";
import { SITE_URL } from "@/lib/constants";
import { getCmsSeoSettings } from "@/lib/content";

/**
 * Structured data for a page, written automatically: a breadcrumb trail on every inner page and
 * the institute itself on the home page. An editor can replace it for one page by pasting their
 * own JSON-LD in SEO settings for that page ("Custom structured data"); invalid text is ignored
 * and the automatic version is used, so a typo can never break the page.
 */
export async function PageSchema({ path, title }: { path: string; title?: string }) {
  const seo = await getCmsSeoSettings(path);
  let custom: Record<string, unknown> | Record<string, unknown>[] | null = null;
  if (seo?.schemaJson) {
    try {
      custom = JSON.parse(seo.schemaJson) as Record<string, unknown> | Record<string, unknown>[];
    } catch {
      /* invalid text: use the automatic version */
    }
  }
  if (custom) return <JsonLd data={custom} />;
  if (path === "/") {
    return (
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          name: "Echelon Institute of Technology",
          alternateName: "EIT Faridabad",
          url: SITE_URL,
          address: { "@type": "PostalAddress", addressLocality: "Faridabad", addressRegion: "Haryana", addressCountry: "IN" },
        }}
      />
    );
  }
  const segments = path.split("/").filter(Boolean);
  const items = [{ name: "Home", url: SITE_URL }].concat(
    segments.map((segment, i) => {
      const href = `/${segments.slice(0, i + 1).join("/")}`;
      const name = i === segments.length - 1 && title ? title : (getRoute(href)?.title ?? segment.replace(/-/g, " "));
      return { name, url: new URL(href, SITE_URL).toString() };
    }),
  );
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })),
      }}
    />
  );
}
