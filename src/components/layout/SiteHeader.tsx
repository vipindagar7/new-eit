import { getLogoAssets } from "@/lib/assets";
import { getSocialLinks } from "@/lib/content";
import { getNavModel } from "@/lib/nav";
import { getSiteSettings } from "@/lib/site-data";
import { Navbar } from "./Navbar";
import { UtilityBar } from "./UtilityBar";

/** Server wrapper: works out the menus and brand from the CMS, then renders the interactive navbar. */
export async function SiteHeader() {
  const [social, nav, settings] = await Promise.all([getSocialLinks(), getNavModel(), getSiteSettings()]);
  const brand = { siteName: settings.siteName, logo: settings.logo };
  return (
    <>
      {settings.utilityBarEnabled && <UtilityBar />}
      <Navbar logoAssets={getLogoAssets()} social={social} brand={brand} mainNav={nav.mainNav} menuNav={nav.menuNav} headerCta={nav.headerCta} utility={nav.utility} />
    </>
  );
}
