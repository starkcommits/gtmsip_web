import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "./motion";

let lenisInstance: Lenis | null = null;

/** Smooth inertial scrolling (Lenis) wired into the GSAP ticker. */
export function useSmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    // Mobile optimization: Skip Lenis on mobile/touch screens to preserve 100% native 120Hz scrolling
    if (typeof window !== "undefined") {
      if (window.innerWidth < 1024 || !window.matchMedia("(pointer: fine)").matches) {
        return;
      }
    }

    let lenis: Lenis | null = null;
    let raf: ((time: number) => void) | null = null;
    let idleId: number | null = null;

    const init = () => {
      lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        syncTouch: false,
      });
      lenisInstance = lenis;
      (window as any).__lenis = lenis;

      const onScroll = () => ScrollTrigger.update();
      lenis.on("scroll", onScroll);

      raf = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    };

    // Defer initialization to idle thread to eliminate TBT on initial page paint
    const hasIdleCallback = typeof window.requestIdleCallback === "function";
    if (hasIdleCallback) {
      idleId = window.requestIdleCallback(init, { timeout: 250 });
    } else {
      idleId = window.setTimeout(init, 150);
    }

    return () => {
      if (idleId !== null) {
        if (hasIdleCallback && typeof window.cancelIdleCallback === "function") {
          window.cancelIdleCallback(idleId);
        } else {
          window.clearTimeout(idleId);
        }
      }
      if (raf) gsap.ticker.remove(raf);
      if (lenis) lenis.destroy();
      lenisInstance = null;
    };
  }, []);
}

/** Programmatic scroll that respects Lenis when active. */
export function scrollToY(target: number, immediate = false) {
  if (lenisInstance) {
    lenisInstance.scrollTo(target, { immediate, duration: immediate ? 0 : 1.1 });
  } else {
    window.scrollTo({ top: target, behavior: immediate ? "auto" : "smooth" });
  }
}
