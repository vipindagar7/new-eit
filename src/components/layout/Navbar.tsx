"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { ArrowRight, ChevronRight, Menu, Search, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import type { SocialLink } from "@/lib/data/site/social";
import type { NavItem, NavLink } from "@/types";
import { easing } from "@/lib/animations";
import type { LogoAssets } from "@/lib/assets";
import { cn } from "@/lib/utils";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { SearchDialog } from "./SearchDialog";

/** Hover / open backgrounds that adapt to the transparent and solid states. */
const itemSurface =
  "hover:bg-white/10 data-[state=open]:bg-white/10 group-data-[solid=true]/nav:hover:bg-primary/5 group-data-[solid=true]/nav:data-[state=open]:bg-primary/5";

/** Accent underline for the current page. */
const activeMark =
  "relative px-2 text-sm min-[1360px]:px-3 min-[1360px]:text-[0.9375rem] after:absolute after:inset-x-2 min-[1360px]:after:inset-x-3 after:bottom-0.5 after:h-0.5 after:rounded-full after:bg-eit-accent after:opacity-0 aria-[current=page]:after:opacity-100";

const iconButton =
  "text-current hover:bg-white/10 hover:text-current group-data-[solid=true]/nav:hover:bg-primary/5";

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

/**
 * Site navbar.
 *  - Home: transparent over the hero, turning light + blurred once the page scrolls.
 *  - Every other page: light from the start.
 * Colour, background and shadow are animated with Framer Motion; children inherit the text colour.
 */
export function Navbar({
  logoAssets,
  social,
  mainNav: effectiveMainNav,
  menuNav: effectiveMenuNav,
  headerCta,
  utility: utilityNav,
  brand,
}: {
  logoAssets: LogoAssets;
  social: SocialLink[];
  /** The final menus (built-in + CMS additions + menu edits), worked out on the server by lib/nav.ts. */
  mainNav: NavItem[];
  menuNav: NavItem[];
  /** The header's Apply button. Null when an editor switched it off. */
  headerCta: NavLink | null;
  utility: NavLink[];
  brand?: { siteName?: string; logo?: { src: string; alt: string } };
}) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);

  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  // Overlays remember the path they were opened on, so they close by themselves on navigation.
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [searchPath, setSearchPath] = useState<string | null>(null);
  const menuOpen = menuPath === pathname;
  const searchOpen = searchPath === pathname;

  const solid = pathname !== "/" || scrolled;

  return (
    <>
      <motion.header
        data-solid={solid}
        initial={false}
        animate={solid ? "solid" : "clear"}
        variants={{
          // Colours come from classes (below) so they follow the light / dark theme; only the shadow is animated here.
          clear: { boxShadow: "0 10px 30px -18px rgba(23, 50, 77, 0)" },
          solid: { boxShadow: "0 10px 30px -18px rgba(23, 50, 77, 0.5)" },
        }}
        transition={{ duration: reduce ? 0 : 0.35, ease: easing.out }}
        className={cn(
          "group/nav sticky top-0 z-50 h-(--nav-h) border-b border-white/20 bg-white/[0.07] text-white backdrop-blur-xl backdrop-saturate-150 transition-colors duration-300 motion-reduce:transition-none",
          "data-[solid=true]:border-primary/10 data-[solid=true]:bg-card/60 data-[solid=true]:text-primary",
          !solid && "on-dark",
        )}
      >
        <motion.span aria-hidden style={{ scaleX: scrollYProgress }} className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-0.5 origin-left bg-eit-accent" />
        <Container className="grid h-full grid-cols-[auto_1fr_auto] items-center gap-4 min-[1360px]:gap-6">
          <Logo variant="adaptive" assets={logoAssets} brand={brand} nameClassName="hidden sm:flex lg:hidden min-[1360px]:flex" />

          {/* Desktop: centre navigation */}
          <NavigationMenu aria-label="Primary" className="col-start-2 hidden justify-self-center lg:flex">
            <NavigationMenuList>
              {effectiveMainNav.map((item) => (
                <NavigationMenuItem key={item.label}>
                  {item.sections ? (
                    <>
                      <NavigationMenuTrigger
                        aria-current={isActive(pathname, item.href) ? "page" : undefined}
                        className={cn(itemSurface, activeMark, "bg-transparent")}
                      >
                        {item.label}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <div className="flex w-max max-w-[calc(100vw-3rem)] flex-wrap gap-x-6 gap-y-6 p-6 text-primary">
                          <div className="w-32 shrink-0">
                            <NavigationMenuLink asChild>
                              <Link
                                href={item.href}
                                className="inline-flex items-center gap-1 text-xl font-bold tracking-tight hover:underline hover:decoration-eit-accent hover:decoration-2 hover:underline-offset-8"
                              >
                                {item.label}
                                <ChevronRight aria-hidden className="size-5" />
                              </Link>
                            </NavigationMenuLink>
                          </div>
                          {item.sections.map((section, index) => (
                            <div key={section.title ?? index} className="w-52 border-l border-primary/10 pl-5">
                              {section.title && (
                                <h3 className="mb-2 text-sm font-bold text-muted-foreground">{section.title}</h3>
                              )}
                              <ul>
                                {section.links.map((entry) => (
                                  <li key={entry.href}>
                                    <NavigationMenuLink asChild>
                                      {entry.external ? (
                                        <a
                                          href={entry.href}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="block rounded-md px-2 py-1.5 text-[0.9375rem] hover:bg-eit-mist/50"
                                        >
                                          {entry.label}
                                        </a>
                                      ) : (
                                        <Link
                                          href={entry.href}
                                          aria-current={pathname === entry.href ? "page" : undefined}
                                          className="block rounded-md px-2 py-1.5 text-[0.9375rem] hover:bg-eit-mist/50 aria-[current=page]:font-bold"
                                        >
                                          {entry.label}
                                        </Link>
                                      )}
                                    </NavigationMenuLink>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </NavigationMenuContent>
                    </>
                  ) : (
                    <NavigationMenuLink asChild>
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(navigationMenuTriggerStyle(), itemSurface, activeMark)}
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          aria-current={isActive(pathname, item.href) ? "page" : undefined}
                          className={
                            item.highlight
                              ? "relative hidden h-9 items-center gap-1.5 whitespace-nowrap min-[1280px]:inline-flex rounded-full bg-eit-accent px-3 text-sm font-bold text-primary shadow-[0_0_0_3px_rgba(82,188,189,0.25)] transition-transform hover:scale-105"
                              : cn(navigationMenuTriggerStyle(), itemSurface, activeMark)
                          }
                        >
                          {item.highlight && <Sparkles aria-hidden className="size-4" />}
                          {item.label}
                        </Link>
                      )}
                    </NavigationMenuLink>
                  )}
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          {/* Right cluster */}
          <div className="col-start-3 flex items-center gap-1.5 justify-self-end">
            <Button
              ref={searchButtonRef}
              variant="ghost"
              size="icon"
              aria-label="Search the site"
              onClick={() => setSearchPath(pathname)}
              className={cn(iconButton, "hidden min-[1360px]:inline-flex")}
            >
              <Search aria-hidden className="size-5" />
            </Button>

            {headerCta && (
              <Button
                asChild
                className={cn(
                  "hidden h-9 rounded-full px-4 text-sm lg:inline-flex min-[1360px]:px-5 min-[1360px]:text-[0.9375rem]",
                  "bg-card text-primary hover:bg-card/90",
                  "group-data-[solid=true]/nav:bg-primary group-data-[solid=true]/nav:text-white group-data-[solid=true]/nav:hover:bg-primary/90",
                )}
              >
                <Link href={headerCta.href}>
                  {headerCta.label}
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
            )}

            <Button
              ref={menuButtonRef}
              variant="ghost"
              size="icon"
              aria-label="Open site menu"
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              onClick={() => setMenuPath(pathname)}
              className={iconButton}
            >
              <Menu aria-hidden className="size-6" />
            </Button>
          </div>
        </Container>
      </motion.header>

      <MobileNav
        open={menuOpen}
        onOpenChange={(open) => setMenuPath(open ? pathname : null)}
        items={effectiveMenuNav}
        cta={headerCta}
        utility={utilityNav}
        logoAssets={logoAssets}
        social={social}
        brand={brand}
        onSearch={() => setSearchPath(pathname)}
        returnFocusRef={menuButtonRef}
      />
      <SearchDialog
        open={searchOpen}
        onOpenChange={(open) => setSearchPath(open ? pathname : null)}
        onCloseFocus={() => {
          // The search button is hidden on small screens; fall back to the menu button.
          const target = searchButtonRef.current?.offsetParent ? searchButtonRef.current : menuButtonRef.current;
          target?.focus();
        }}
      />
    </>
  );
}
