import { cleanPromoHtml, scopePromoCss } from "@/lib/promo-css";
import type { PromoItem } from "@/lib/promos";

/**
 * A promo banner or badge written by Root as HTML + CSS (CMS: Site Builder -> Promo Banners). The
 * HTML is sanitized (no scripts, forms, iframes or event handlers) and every CSS rule is confined
 * to this banner's own wrapper, which also clips anything that tries to spill out of it, so a
 * banner can never run code or restyle the rest of the page.
 */
export function PromoBanner({ promo }: { promo: PromoItem }) {
  const scope = `promo-${promo.id}`;
  const css = promo.css ? scopePromoCss(promo.css, `.${scope}`) : "";
  const html = cleanPromoHtml(promo.html);
  if (!html.trim()) return null;
  return (
    <div data-promo={promo.id} className={scope} style={{ position: "relative", overflow: "hidden", isolation: "isolate" }}>
      {css && <style>{css}</style>}
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
