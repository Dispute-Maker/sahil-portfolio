import {
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import heroCharacter from "@/assets/hero-character.webp";
import heroCharacterWink from "@/assets/hero-character-wink.png";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

interface ParticleConfig {
  id: string;
  /** Position relative to the character container (%). */
  left: string;
  top: string;
  /** Visual variant matching cream / black / electric-lime editorial palette. */
  kind: "square" | "outline" | "bar" | "cluster" | "spark" | "arc";
  size: number;
  /** Subtle parallax multiplier. */
  depth: number;
  /** Idle CSS float timing. */
  duration: number;
  delay: number;
  /** Optional slow rotation for select geometric accents. */
  spin?: boolean;
  /** Whether particle renders subtly in front of or behind character. */
  front?: boolean;
}

const PARTICLES: readonly ParticleConfig[] = [
  {
    id: "p1",
    left: "10%",
    top: "14%",
    kind: "square",
    size: 9,
    depth: 0.9,
    duration: 5.8,
    delay: -0.6,
    front: true,
  },
  {
    id: "p2",
    left: "6%",
    top: "40%",
    kind: "cluster",
    size: 12,
    depth: 1.1,
    duration: 6.8,
    delay: -2.1,
    front: true,
  },
  {
    id: "p3",
    left: "14%",
    top: "72%",
    kind: "outline",
    size: 11,
    depth: 0.75,
    duration: 7.4,
    delay: -3.5,
    spin: true,
    front: true,
  },
  {
    id: "p4",
    left: "26%",
    top: "6%",
    kind: "square",
    size: 6,
    depth: 0.6,
    duration: 5.2,
    delay: -1.4,
  },
  {
    id: "p5",
    left: "78%",
    top: "8%",
    kind: "spark",
    size: 14,
    depth: 1.0,
    duration: 6.4,
    delay: -2.8,
    front: true,
  },
  {
    id: "p6",
    left: "90%",
    top: "24%",
    kind: "outline",
    size: 10,
    depth: 0.85,
    duration: 7.1,
    delay: -0.9,
    spin: true,
  },
  {
    id: "p7",
    left: "94%",
    top: "50%",
    kind: "bar",
    size: 14,
    depth: 1.05,
    duration: 6.0,
    delay: -4.2,
    front: true,
  },
  {
    id: "p8",
    left: "88%",
    top: "76%",
    kind: "square",
    size: 8,
    depth: 0.95,
    duration: 5.6,
    delay: -1.9,
    front: true,
  },
  {
    id: "p9",
    left: "70%",
    top: "4%",
    kind: "square",
    size: 5,
    depth: 0.5,
    duration: 7.8,
    delay: -3.1,
  },
  {
    id: "p10",
    left: "82%",
    top: "16%",
    kind: "arc",
    size: 42,
    depth: 0.65,
    duration: 8.6,
    delay: -2.0,
  },
];

const REPEL_RADIUS = 155;
const MAX_REPEL_PUSH = 30;
const EPSILON = 0.08;
const WINK_FADE_IN_MS = 140;
const WINK_HOLD_MS = 100;

/**
 * Standalone editorial character illustration with localized, cursor-reactive
 * electric-lime geometric particles. Sized and aligned inside the shared Hero grid
 * so it stays proportional across viewport heights and browser zoom levels.
 */
export function HeroCharacter({ className }: { className?: string }) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const characterParallaxRef = useRef<HTMLDivElement | null>(null);
  const particleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [isWinking, setIsWinking] = useState(false);
  const isPointerInsideRef = useRef(false);
  const hasWinkedOnHoverRef = useRef(false);
  const winkTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const preload = new Image();
    preload.src = heroCharacterWink;

    return () => {
      if (winkTimerRef.current !== null) {
        window.clearTimeout(winkTimerRef.current);
        winkTimerRef.current = null;
      }
    };
  }, []);

  const handleCharacterPointerEnter = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (isPointerInsideRef.current || hasWinkedOnHoverRef.current) return;

    isPointerInsideRef.current = true;
    hasWinkedOnHoverRef.current = true;

    if (winkTimerRef.current !== null) {
      window.clearTimeout(winkTimerRef.current);
    }

    setIsWinking(true);
    winkTimerRef.current = window.setTimeout(() => {
      setIsWinking(false);
      winkTimerRef.current = null;
    }, WINK_FADE_IN_MS + WINK_HOLD_MS);
  };

  const handleCharacterPointerLeave = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    isPointerInsideRef.current = false;
    hasWinkedOnHoverRef.current = false;
  };

  useEffect(() => {
    const stage = stageRef.current;
    const charEl = characterParallaxRef.current;
    const particleEls = particleRefs.current;
    if (!stage || !charEl) return;

    const pointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 768px)",
    );
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const count = PARTICLES.length;
    const currentX = new Float32Array(count);
    const currentY = new Float32Array(count);
    const targetX = new Float32Array(count);
    const targetY = new Float32Array(count);

    let charCurrX = 0;
    let charCurrY = 0;
    let charTargetX = 0;
    let charTargetY = 0;

    let rafId = 0;
    let running = false;
    let lastTime = 0;
    let enabled = false;

    const resetTransforms = () => {
      window.cancelAnimationFrame(rafId);
      running = false;
      charCurrX = 0;
      charCurrY = 0;
      charTargetX = 0;
      charTargetY = 0;
      charEl.style.transform = "";
      for (let i = 0; i < count; i++) {
        currentX[i] = 0;
        currentY[i] = 0;
        targetX[i] = 0;
        targetY[i] = 0;
        const pEl = particleEls[i];
        if (pEl) pEl.style.transform = "";
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const charFollow = 1 - Math.exp(-dt * 7);
      const particleFollow = 1 - Math.exp(-dt * 9.5);

      charCurrX += (charTargetX - charCurrX) * charFollow;
      charCurrY += (charTargetY - charCurrY) * charFollow;
      charEl.style.transform = `translate3d(${charCurrX.toFixed(2)}px, ${charCurrY.toFixed(2)}px, 0)`;

      let stillMoving =
        Math.abs(charTargetX - charCurrX) > EPSILON || Math.abs(charTargetY - charCurrY) > EPSILON;

      for (let i = 0; i < count; i++) {
        const cx = currentX[i] ?? 0;
        const cy = currentY[i] ?? 0;
        const tx = targetX[i] ?? 0;
        const ty = targetY[i] ?? 0;

        const nx = cx + (tx - cx) * particleFollow;
        const ny = cy + (ty - cy) * particleFollow;
        currentX[i] = nx;
        currentY[i] = ny;

        const pEl = particleEls[i];
        if (pEl) {
          pEl.style.transform = `translate3d(${nx.toFixed(2)}px, ${ny.toFixed(2)}px, 0)`;
        }

        if (Math.abs(tx - nx) > EPSILON || Math.abs(ty - ny) > EPSILON) {
          stillMoving = true;
        }
      }

      if (stillMoving) {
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

      const mx = e.clientX;
      const my = e.clientY;
      const stageRect = stage.getBoundingClientRect();

      // Normalized cursor offset relative to viewport for gentle character + particle parallax.
      const normX = mx / window.innerWidth - 0.5;
      const normY = my / window.innerHeight - 0.5;
      charTargetX = normX * -10;
      charTargetY = normY * -6;

      for (let i = 0; i < count; i++) {
        const cfg = PARTICLES[i];
        if (!cfg) continue;

        // Resting screen position of each particle inside the character stage.
        const restX = stageRect.left + (parseFloat(cfg.left) / 100) * stageRect.width;
        const restY = stageRect.top + (parseFloat(cfg.top) / 100) * stageRect.height;

        let px = normX * -12 * cfg.depth;
        let py = normY * -9 * cfg.depth;

        // Gentle repulsion when the cursor approaches a particle.
        const dx = restX - mx;
        const dy = restY - my;
        const dist = Math.hypot(dx, dy);

        if (dist > 0.5 && dist < REPEL_RADIUS) {
          const strength = (1 - dist / REPEL_RADIUS) ** 2;
          const push = strength * MAX_REPEL_PUSH * (0.75 + cfg.depth * 0.35);
          px += (dx / dist) * push;
          py += (dy / dist) * push;
        }

        targetX[i] = px;
        targetY[i] = py;
      }

      startLoop();
    };

    const onPointerLeave = () => {
      if (!enabled) return;
      charTargetX = 0;
      charTargetY = 0;
      for (let i = 0; i < count; i++) {
        targetX[i] = 0;
        targetY[i] = 0;
      }
      startLoop();
    };

    const syncCapabilities = () => {
      const canRun = pointerQuery.matches && !motionQuery.matches;
      if (canRun === enabled) return;
      enabled = canRun;
      if (!enabled) {
        resetTransforms();
      }
    };

    syncCapabilities();

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave, { passive: true });
    window.addEventListener("blur", onPointerLeave, { passive: true });
    pointerQuery.addEventListener("change", syncCapabilities);
    motionQuery.addEventListener("change", syncCapabilities);

    return () => {
      resetTransforms();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("blur", onPointerLeave);
      pointerQuery.removeEventListener("change", syncCapabilities);
      motionQuery.removeEventListener("change", syncCapabilities);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className={cn(
        "reveal-soft relative mx-auto flex w-full max-w-[16.5rem] items-center justify-center select-none sm:max-w-[20rem] md:mx-0 md:max-w-[29rem] lg:max-w-[33rem] xl:max-w-[36rem]",
        className,
      )}
      style={{ animationDelay: "360ms" }}
    >
      {/* Back-layer subtle lime geometric particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        {PARTICLES.map((p, idx) =>
          !p.front ? (
            <ParticleNode
              key={p.id}
              config={p}
              setRef={(el) => {
                particleRefs.current[idx] = el;
              }}
            />
          ) : null,
        )}
      </div>

      {/* Standalone character artwork */}
      <div
        ref={characterParallaxRef}
        className="relative z-10 w-full motion-reduce:transform-none"
        onPointerEnter={handleCharacterPointerEnter}
        onPointerLeave={handleCharacterPointerLeave}
      >
        <div className="hero-float relative w-full">
          <img
            src={heroCharacter}
            alt={`Editorial illustration of ${site.name} wearing glasses and a black t-shirt with crossed arms against electric-lime geometric accents`}
            width={770}
            height={857}
            decoding="async"
            fetchPriority="high"
            className="hero-character-mask pointer-events-none mx-auto block h-auto max-h-[38svh] w-full object-contain sm:max-h-[44svh] md:max-h-[clamp(24rem,68svh,39rem)]"
          />
          <img
            src={heroCharacterWink}
            alt=""
            aria-hidden="true"
            width={770}
            height={857}
            decoding="async"
            loading="eager"
            data-winking={isWinking ? "true" : "false"}
            className="hero-character-mask hero-character-wink pointer-events-none absolute inset-0 mx-auto block h-full w-full object-contain"
          />
        </div>
      </div>

      {/* Front-layer subtle lime geometric particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
        {PARTICLES.map((p, idx) =>
          p.front ? (
            <ParticleNode
              key={p.id}
              config={p}
              setRef={(el) => {
                particleRefs.current[idx] = el;
              }}
            />
          ) : null,
        )}
      </div>
    </div>
  );
}

function ParticleNode({
  config,
  setRef,
}: {
  config: ParticleConfig;
  setRef: (el: HTMLDivElement | null) => void;
}) {
  const floatStyle = {
    "--float-duration": `${config.duration}s`,
    "--float-delay": `${config.delay}s`,
  } as CSSProperties;

  return (
    <div
      ref={setRef}
      className="absolute -translate-x-1/2 -translate-y-1/2 motion-reduce:transform-none"
      style={{ left: config.left, top: config.top }}
    >
      <div
        className={cn("hero-particle-float", config.spin && "hero-particle-spin")}
        style={floatStyle}
      >
        {renderParticleShape(config)}
      </div>
    </div>
  );
}

function renderParticleShape(config: ParticleConfig) {
  switch (config.kind) {
    case "square":
      return (
        <span className="block bg-accent/90" style={{ width: config.size, height: config.size }} />
      );
    case "outline":
      return (
        <span
          className="block border border-accent bg-transparent"
          style={{ width: config.size, height: config.size }}
        />
      );
    case "bar":
      return <span className="block bg-accent/85" style={{ width: config.size, height: 3 }} />;
    case "cluster":
      return (
        <span className="grid grid-cols-2" style={{ width: config.size, height: config.size }}>
          <span className="bg-accent/90" />
          <span className="bg-transparent" />
          <span className="bg-transparent" />
          <span className="border border-foreground/30 bg-accent/50" />
        </span>
      );
    case "spark":
      return (
        <svg
          width={config.size}
          height={config.size}
          viewBox="0 0 16 16"
          fill="none"
          className="block text-foreground/85"
        >
          <path
            d="M8 0.5L9.3 6.7L15.5 8L9.3 9.3L8 15.5L6.7 9.3L0.5 8L6.7 6.7L8 0.5Z"
            fill="currentColor"
          />
        </svg>
      );
    case "arc":
      return (
        <svg
          width={config.size}
          height={config.size}
          viewBox="0 0 44 44"
          fill="none"
          className="block text-accent/70"
        >
          <path
            d="M6 12C17 3 33 6 39 20"
            stroke="currentColor"
            strokeWidth={1.25}
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
