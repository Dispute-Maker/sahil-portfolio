import { useCallback, useEffect, useRef, useState } from "react";

const END_THRESHOLD_PX = 12;

export function useSwipeRail<T extends HTMLElement = HTMLDivElement>() {
  const railRef = useRef<T | null>(null);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const syncScrollState = useCallback(() => {
    const el = railRef.current;
    if (!el) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= END_THRESHOLD_PX) {
      setCanScrollRight(false);
      return;
    }

    const remaining = maxScroll - el.scrollLeft;
    setCanScrollRight(remaining > END_THRESHOLD_PX);
  }, []);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;

    let rafId = 0;
    const scheduleSync = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        syncScrollState();
      });
    };

    syncScrollState();
    el.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync, { passive: true });

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(scheduleSync);
      resizeObserver.observe(el);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      el.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      resizeObserver?.disconnect();
    };
  }, [syncScrollState]);

  const scrollNext = useCallback(() => {
    const el = railRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = Math.max(Math.round(el.clientWidth * 0.72), 200);
    el.scrollBy({
      left: step,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }, []);

  return { railRef, canScrollRight, scrollNext };
}
