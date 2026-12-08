import { AdvantageBanner } from "@/components/advantage/AdvantageBanner";
import Link from "next/link";
import { footerColumns, getCopyright, legalLinks } from "@/lib/data/site/footer";
import { siteConfig } from "@/lib/data/site/site";
import { getLogoAssets } from "@/lib/assets";
import { getFooterNavExtra, getSocialLinks } from "@/lib/content";
import { applyOverrides, getBadges, getContactInfo, getLegalPages, getMenuOverrides, getSiteSettings } from "@/lib/site-data";
import { BrandMark } from "./BrandMark";
import { CookieSettingsButton } from "./CookieBanner";
import { getEmptyPages } from "@/lib/empty-pages";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

const linkClass = "text-primary/75 underline-offset-4 hover:text-primary hover:underline";

export async function SiteFooter() {
  const { affiliations } = siteConfig;
  const [social, extraFooterLinks, settings, contact, badges, legal, overrides] = await Promise.all([
    getSocialLinks(),
    getFooterNavExtra(),
    getSiteSettings(),
    getContactInfo(),
    getBadges(),
    getLegalPages(),
    getMenuOverrides(),
  ]);
  const hasContact = Boolean(contact.address || contact.phones.length || contact.emails.length);
  const empty = await getEmptyPages();
  const footerBadges = badges.filter((b) => b.placement === "footer");

  // Columns and links as the editors left them (renamed, hidden, re-ordered), built-ins first.
  const columns = applyOverrides(footerColumns, "footer-column", overrides, (c) => c.title, (c, title) => ({ ...c, title })).map((c) => ({
    ...c,
    links: applyOverrides(c.links, "footer-link", overrides, (l) => l.href, (l, label) => ({ ...l, label })).filter((l) => !empty.has(l.href)),
  }));
  const legalAll = [...legalLinks, ...legal.filter((p) => p.showInFooter && p.bodyHtml).map((p) => ({ href: `/legal/${p.slug}`, label: p.title }))];
  const legalShown = applyOverrides(legalAll, "legal-link", overrides, (l) => l.href, (l, label) => ({ ...l, label }));
  const year = new Date().getFullYear();
  const copyright = settings.footerCopyright ? settings.footerCopyright.replaceAll("{year}", String(year)) : getCopyright(year);

  return (
    <footer data-scroll-section="footer" className="border-t border-primary/10 bg-eit-surface text-primary">
      <Container className="grid gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-16">
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <Logo variant="color" assets={getLogoAssets()} brand={{ siteName: settings.siteName, logo: settings.logo }} />
            <BrandMark className="size-9" />
          </div>

          {settings.tagline && <p className="text-sm font-semibold text-primary/80">{settings.tagline}</p>}
          {settings.footerAbout && <p className="max-w-sm text-sm leading-relaxed text-primary/70">{settings.footerAbout}</p>}
          <ul className="space-y-1 text-sm text-primary/70">
            {affiliations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {footerBadges.length > 0 && (
            <ul className="flex flex-wrap items-center gap-3">
              {footerBadges.map((b) => {
                const inner = b.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={b.image.src} alt={b.image.alt} className="h-10 w-auto" />
                ) : (
                  <span className="rounded border border-primary/30 px-2 py-1 text-xs font-semibold">{b.label}</span>
                );
                return <li key={b.id}>{b.href ? <a href={b.href} target="_blank" rel="noopener noreferrer" aria-label={b.label}>{inner}</a> : inner}</li>;
              })}
            </ul>
          )}

          {hasContact && (
            <address className="space-y-1 text-sm not-italic text-primary/70">
              {contact.address && <p className="whitespace-pre-line">{contact.address}</p>}
              {contact.phones.map((phone) => (
                <p key={phone}>
                  <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className={linkClass}>
                    {phone}
                  </a>
                </p>
              ))}
              {contact.emails.map((email) => (
                <p key={email}>
                  <a href={`mailto:${email}`} className={linkClass}>
                    {email}
                  </a>
                </p>
              ))}
            </address>
          )}

          <SocialLinks links={social} variant="row" className="-ml-2" />
          <AdvantageBanner variant="compact" />
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 xl:grid-cols-5">
          {columns.map((column) => (
            <div key={column.title} data-anim="row">
              <h2 className="text-sm font-bold text-primary">{column.title}</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {column.links.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {/* CMS-created pages/links (src/lib/content.ts's getFooterNavExtra), appended as one
              more column after the hand-built ones above — empty, and so invisible, on a site
              with no "footer"-location rows in the CMS's navigation module. */}
          {extraFooterLinks.length > 0 && (
            <div data-anim="row">
              <h2 className="text-sm font-bold text-primary">More</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {extraFooterLinks.map((item) => (
                  <li key={item.href}>
                    {item.external ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {item.label}
                      </a>
                    ) : (
                      <Link href={item.href} className={linkClass}>
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </nav>
      </Container>

      <div className="border-t border-primary/10">
        <Container className="flex flex-col gap-4 py-6 text-[0.8125rem] text-primary/65 md:flex-row md:items-center md:justify-between">
          <p>{copyright}</p>
          <nav aria-label="Legal and compliance">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {legalShown.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="underline-offset-4 hover:text-primary hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <CookieSettingsButton className="underline-offset-4 hover:text-primary hover:underline" />
              </li>
            </ul>
          </nav>
        </Container>
      </div>
    </footer>
  );
}
