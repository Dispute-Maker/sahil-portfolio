import { type CSSProperties, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface InteractiveGridBackgroundProps {
  /** Square grid cell size in pixels. */
  cellSize?: number;
  className?: string;
}

const IDLE_DELAY_MS = 220;
const EPSILON = 0.003;

/**
 * Global cursor-following grid reveal effect.
 *
 * - Covers the full viewport seamlessly behind all page sections
 * - Completely invisible when idle or when the cursor leaves the viewport
 * - Reveals thin, muted square grid lines inside a soft radial mask following the pointer
 * - Syncs grid pattern offset with window scroll so the grid stays aligned with document content
 * - Zero React re-renders during movement; automatically pauses rAF when idle
 * - Disabled on touch devices and when prefers-reduced-motion is enabled
 */
export function InteractiveGridBackground({
  cellSize = 44,
  className,
}: InteractiveGridBackgroundProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let rafId = 0;
    let scrollRafId = 0;
    let idleTimer = 0;
    let running = false;
    let lastTime = 0;
    let enabled = false;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let hasPosition = false;

    let targetVisibility = 0;
    let visibility = 0;

    const updateScrollOffset = () => {
      scrollRafId = 0;
      const offsetY = -(window.scrollY % cellSize);
      overlay.style.setProperty("--grid-offset-y", `${offsetY.toFixed(1)}px`);
    };

    const onScroll = () => {
      if (!enabled || scrollRafId !== 0) return;
      scrollRafId = window.requestAnimationFrame(updateScrollOffset);
    };

    const resetOverlay = () => {
      window.cancelAnimationFrame(rafId);
      window.cancelAnimationFrame(scrollRafId);
      window.clearTimeout(idleTimer);
      running = false;
      scrollRafId = 0;
      hasPosition = false;
      targetVisibility = 0;
      visibility = 0;
      overlay.style.opacity = "0";
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      // Smoothly glide spotlight center toward pointer coordinates.
      const follow = 1 - Math.exp(-dt * 16);
      currentX += (targetX - currentX) * follow;
      currentY += (targetY - currentY) * follow;

      // Smooth fade-in while moving, graceful fade-out when idle or outside.
      const fadeSpeed = targetVisibility > visibility ? 12 : 4.2;
      visibility += (targetVisibility - visibility) * (1 - Math.exp(-dt * fadeSpeed));

      if (visibility < EPSILON && targetVisibility === 0) {
        visibility = 0;
      }

      overlay.style.setProperty("--gx", `${currentX.toFixed(1)}px`);
      overlay.style.setProperty("--gy", `${currentY.toFixed(1)}px`);
      overlay.style.opacity = visibility === 0 ? "0" : visibility.toFixed(3);

      const posSettled = Math.abs(targetX - currentX) < 0.25 && Math.abs(targetY - currentY) < 0.25;
      const visSettled = Math.abs(targetVisibility - visibility) < EPSILON;

      if (!posSettled || !visSettled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const startLoop = () => {
      if (running || !enabled) return;
      running = true;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!enabled || e.pointerType !== "mouse") return;

      const x = e.clientX;
      const y = e.clientY;

      targetX = x;
      targetY = y;

      if (!hasPosition) {
        currentX = x;
        currentY = y;
        hasPosition = true;
      }

      targetVisibility = 1;
      startLoop();

      // Fade back to a completely clean background once cursor becomes stationary.
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        targetVisibility = 0;
        startLoop();
      }, IDLE_DELAY_MS);
    };

    const onLeave = () => {
      window.clearTimeout(idleTimer);
      targetVisibility = 0;
      startLoop();
    };

    const syncCapabilities = () => {
      const canRun = pointerQuery.matches && !motionQuery.matches;
      if (canRun === enabled) return;
      enabled = canRun;
      if (!enabled) {
        resetOverlay();
      } else {
        updateScrollOffset();
      }
    };

    syncCapabilities();

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseleave", onLeave, { passive: true });
    window.addEventListener("blur", onLeave, { passive: true });
    pointerQuery.addEventListener("change", syncCapabilities);
    motionQuery.addEventListener("change", syncCapabilities);

    return () => {
      resetOverlay();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
      pointerQuery.removeEventListener("change", syncCapabilities);
      motionQuery.removeEventListener("change", syncCapabilities);
    };
  }, [cellSize]);

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className={cn(
        "cursor-grid-reveal pointer-events-none fixed inset-0 z-0 overflow-hidden",
        className,
      )}
      style={
        {
          "--grid-size": `${cellSize}px`,
          "--grid-offset-y": "0px",
          "--gx": "-999px",
          "--gy": "-999px",
          opacity: 0,
        } as CSSProperties
      }
    >
      <div className="cursor-grid-layer cursor-grid-base" />
      <div className="cursor-grid-layer cursor-grid-accent" />
    </div>
  );
}
