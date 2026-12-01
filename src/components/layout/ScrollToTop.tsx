"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { loadGsap } from "@/lib/animations";

/**
 * Every new page opens at the top.
 *
 * Two things used to leave the visitor halfway down a new page:
 *  1. `scroll-behavior: smooth` makes the router's own jump to the top animate, and the new page's layout cuts it short.
 *  2. GSAP ScrollTrigger remembers the scroll position when it refreshes and puts it back afterwards — so the first
 *     refresh on the new page restored the old page's position (e.g. leaving the homepage at 1490px).
 *
 * After each route change this jumps to the top instantly, clears ScrollTrigger's scroll memory, and repeats the jump
 * after any ScrollTrigger refresh in the next few seconds — unless the visitor has started scrolling themselves.
 * Browser back / forward (the browser restores the old position) and #hash links are left alone.
 */
export function ScrollToTop() {
  const pathname = usePathname();
  const popped = useRef(false);
  const first = useRef(true);

  useEffect(() => {
    const onPop = () => {
      popped.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (popped.current) {
      popped.current = false;
      return;
    }
    if (window.location.hash) return;

    const html = document.documentElement;
    let userMoved = false;
    const stop = () => {
      userMoved = true;
    };
    const jump = () => {
      if (userMoved) return;
      const previous = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";
      window.scrollTo(0, 0);
      html.style.scrollBehavior = previous;
    };

    window.addEventListener("wheel", stop, { passive: true, once: true });
    window.addEventListener("touchmove", stop, { passive: true, once: true });
    window.addEventListener("keydown", stop, { once: true });

    jump();
    const frame = requestAnimationFrame(() => requestAnimationFrame(jump));

    let removeRefresh: (() => void) | undefined;
    let cancelled = false;
    loadGsap().then(({ ScrollTrigger }) => {
      if (cancelled) return;
      ScrollTrigger.clearScrollMemory("manual");
      const onRefresh = () => jump();
      ScrollTrigger.addEventListener("refresh", onRefresh);
      removeRefresh = () => ScrollTrigger.removeEventListener("refresh", onRefresh);
      jump();
    });
    const timer = window.setTimeout(() => removeRefresh?.(), 3000);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      removeRefresh?.();
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchmove", stop);
      window.removeEventListener("keydown", stop);
    };
  }, [pathname]);

  return null;
}
