import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { SiteAnnouncement } from "@/components/layout/SiteAnnouncement";
import { SitePopupLoader } from "@/components/layout/SitePopupLoader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SkipToContent } from "@/components/layout/SkipToContent";
import { AccessibilityBar } from "@/components/layout/AccessibilityBar";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { PageCurlTransition } from "@/components/layout/PageCurlTransition";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { siteConfig } from "@/lib/data/site/site";
import { ALLOW_INDEXING, BRAND_COLOR, DEFAULT_TITLE, SITE_URL, TITLE_TEMPLATE } from "@/lib/constants";
import { getSiteTheme } from "@/lib/content";
import { getSiteSettings } from "@/lib/site-data";
import { fontSans, fontScript } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: TITLE_TEMPLATE,
  },
  description: siteConfig.description,
  applicationName: siteConfig.shortName,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_IN",
    title: DEFAULT_TITLE,
    description: siteConfig.description,
  },
  // Placeholder pages must not be indexed. Flip NEXT_PUBLIC_ALLOW_INDEXING at launch.
  robots: ALLOW_INDEXING ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = {
  // Light theme only, always (no dark mode).
  themeColor: BRAND_COLOR,
  width: "device-width",
  initialScale: 1,
};

/*
 * suppressHydrationWarning on <html> and <body>: browser extensions and remote-preview frames add attributes
 * (for example __gcrremoteframetoken) before React loads. That is not an app bug, so React should not warn about it.
 */
export default async function RootLayout({ children }: LayoutProps<"/">) {
  // CMS-managed site-wide theme (Admin -> Theme, "site-theme" module) — a handful of CSS custom
  // property overrides applied inline here. Every semantic color/radius/font token in globals.css
  // already derives from --eit-navy/--eit-accent/--radius/--font-sans, so overriding just these
  // re-themes the whole site with no other CSS change; an unset field leaves its variable out of
  // `style` entirely so globals.css's own default keeps applying, and getSiteTheme() fails open
  // (CMS down/unconfigured/no row => {}) so a missing CMS never breaks the page.
  const [theme, settings] = await Promise.all([getSiteTheme(), getSiteSettings()]);
  const themeStyle = {
    ...(theme.primaryColor ? { "--eit-navy": theme.primaryColor } : {}),
    ...(theme.accentColor ? { "--eit-accent": theme.accentColor } : {}),
    ...(theme.radius ? { "--radius": theme.radius } : {}),
    ...(theme.fontStack ? { "--font-sans": theme.fontStack } : {}),
  } as CSSProperties;

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${fontSans.variable} ${fontScript.variable}`}
      style={themeStyle}
      suppressHydrationWarning
    >
      <body className="flex min-h-dvh flex-col" suppressHydrationWarning>
        {/*
         * A fixed, top-1/2-right-2 social "rail" used to live here on every page. It's removed per
         * usability audit #26/#27: as a page-wide fixed element it sat near the scrollbar (risking
         * accidental interaction while scrolling) and, on the homepage specifically, its light glass
         * pill competed with the hero's "Apply Now" CTA for attention right where a first-time visitor's
         * eye lands. The same links are already reachable from the footer and the mobile menu
         * (SocialLinks variant="row"), so nothing is lost — just one redundant, more intrusive copy.
         *
         * <FloatingButtons /> below is its CMS-managed successor for a different job (WhatsApp/
         * call/back-to-top rather than social links) — deliberately bottom-corner only, never the
         * vertical middle of the screen, so it doesn't reintroduce either problem. It renders
         * nothing until an admin adds and approves a button from /admin/floating-buttons.
         */}
        <SkipToContent />
        {settings.cursorEnabled && <CustomCursor />}
        <ScrollToTop />
        {settings.pageCurlEnabled && <PageCurlTransition />}
        <SiteAnnouncement />
        <SiteHeader />
        <main id="main-content" className="flex flex-1 flex-col">
          {children}
        </main>
        <SiteFooter />
        <FloatingButtons />
        <SitePopupLoader />
        {settings.accessibilityBarEnabled && <AccessibilityBar />}
        {settings.cookieBannerEnabled && <CookieBanner text={settings.cookieBannerText ?? "We use cookies to make this site work and to understand how it is used."} href={settings.cookieBannerLink} />}
      </body>
    </html>
  );
}
