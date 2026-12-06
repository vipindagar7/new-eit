"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/layout/Container";
import { aboutContent } from "@/lib/data/home/about";
import { heroSettings, heroTimeThemes } from "@/lib/data/home/hero";
import type { ResolvedHeroSlide } from "@/lib/data/home/hero";
import { useMediaQuery } from "@/hooks/use-media-query";
import { AboutCard, AboutContent } from "./AboutContent";
import { HeroBackground } from "./HeroBackground";
import { HeroContent } from "./HeroContent";
import { HeroControls } from "./HeroControls";
import { HomeSnapItem } from "./HomeSnapItem";
import { SplitImage } from "./SplitImage";

interface HomeIntroProps {
  slides: ResolvedHeroSlide[];
}

/**
 * Hero + About: two plain one-screen sections (no pinned morph).
 * The hero photograph carries on in the About section as a picture cut into slanted panels, and both
 * follow the same carousel. On big screens each one is a snap item (see HomeSnapItem).
 */
export function HomeIntro({ slides }: HomeIntroProps) {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const total = slides.length;

  const [active, setActive] = useState(0);
  const [visited, setVisited] = useState<number[]>([0]);
  const [userPaused, setUserPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [inView, setInView] = useState(true);

  const outerRef = useRef<HTMLDivElement>(null);

  const goTo = (index: number) => {
    const target = ((index % total) + total) % total;
    setActive(target);
    setVisited((list) => (list.includes(target) ? list : [...list, target]));
  };

  const mounted = new Set([...visited, active, (active + 1) % total]);
  const timed = total > 1 && !reduceMotion; // animated progress line + CSS clock
  const pauseable = total > 1;
  const running = !userPaused && !interacting && inView;

  // Stop the carousel clock while the whole block is off screen.
  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(outer);
    return () => observer.disconnect();
  }, []);

  // With reduced motion the CSS clock is off, so a plain timer advances the slides (they change without movement).
  useEffect(() => {
    if (!reduceMotion || total < 2 || userPaused || interacting || !inView) return;
    const id = window.setTimeout(() => {
      setActive((value) => (value + 1) % total);
      setVisited((list) => (list.includes((active + 1) % total) ? list : [...list, (active + 1) % total]));
    }, heroSettings.intervalMs);
    return () => window.clearTimeout(id);
  }, [reduceMotion, total, userPaused, interacting, inView, active]);

  if (total === 0) return null;

  const slide = slides[active];
  const theme = heroTimeThemes[slide.timeTheme];

  const splitProps = { slides, active, mounted, panels: aboutContent.panelCount, reduceMotion };

  return (
    <div ref={outerRef} className="-mt-(--nav-h)">
      <HomeSnapItem first>
        <section
          aria-roledescription="carousel"
          aria-label="Highlights from EIT"
          className="on-dark relative isolate h-svh min-h-[620px] overflow-hidden bg-primary text-white lg:h-auto lg:min-h-0 lg:flex-1"
          onFocusCapture={(event) => {
            if (event.target instanceof HTMLElement && event.target.matches(":focus-visible")) setInteracting(true);
          }}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false);
          }}
        >
          <HeroBackground slides={slides} active={active} mounted={mounted} reduceMotion={reduceMotion} />

          <div className="relative z-10 h-full">
            <Container className="flex h-full flex-col justify-center pt-(--nav-h) pb-40 sm:pb-36 lg:pl-44">
              <div aria-live={pauseable && running ? "off" : "polite"}>
                <HeroContent slide={slide} index={active} total={total} theme={theme} reduceMotion={reduceMotion} />
              </div>
            </Container>

            {heroSettings.keywords.length > 0 && (
              <Container className="pointer-events-none absolute inset-x-0 top-[28%] hidden xl:block">
                <ul className="absolute top-0 right-10 space-y-2 border-l border-white/30 pl-6 text-sm text-white/80">
                  {heroSettings.keywords.map((word) => (
                    <li key={word}>{word}</li>
                  ))}
                </ul>
              </Container>
            )}
          </div>

          <div className="pointer-events-none absolute inset-0 z-20">
            <HeroControls
              slides={slides}
              active={active}
              accent={theme.accent}
              intervalMs={heroSettings.intervalMs}
              timed={timed}
              pauseable={pauseable}
              running={running}
              userPaused={userPaused}
              onSelect={goTo}
              onPrev={() => goTo(active - 1)}
              onNext={() => goTo(active + 1)}
              onTogglePause={() => setUserPaused((value) => !value)}
            />
          </div>
        </section>
      </HomeSnapItem>

      {/* About: a plain one-screen section. The picture is already cut into slanted panels and follows the carousel. */}
      <HomeSnapItem>
        <section className="flex flex-1 items-center overflow-x-clip bg-eit-surface py-12 lg:py-6">
          <Container className="grid items-center gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
            <AboutContent content={aboutContent} />
            <div className="relative mx-auto w-full max-w-2xl px-3">
              <div className="relative aspect-[5/4] w-full lg:max-h-[68dvh]">
                <SplitImage {...splitProps} variant="static" />
                <AboutCard words={aboutContent.card} className="absolute -right-1 bottom-6 w-32 p-4 sm:w-40" />
              </div>
              {aboutContent.caption && <p className="mt-4 text-right text-sm text-muted-foreground">{aboutContent.caption}</p>}
            </div>
          </Container>
        </section>
      </HomeSnapItem>
    </div>
  );
}
