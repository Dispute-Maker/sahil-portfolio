import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { Container, Reveal, SectionHeading, TextLink } from "@/components/primitives";
import { projects, type Project } from "@/data/projects";
import { useSwipeRail } from "@/hooks/use-swipe-rail";
import { cn } from "@/lib/utils";
import { SwipeHint } from "./swipe-hint";

const total = String(projects.length).padStart(2, "0");
const pad = (n: number) => String(n + 1).padStart(2, "0");

export function Showcase() {
  const [active, setActive] = useState(0);
  const current = projects[active] ?? projects[0]!;
  const stepRefs = useRef<(HTMLElement | null)[]>([]);
  const { railRef, canScrollRight, scrollNext } = useSwipeRail<HTMLOListElement>();

  useEffect(() => {
    if (typeof window === "undefined") return;

    let frame = 0;

    const syncActive = () => {
      frame = 0;
      if (!window.matchMedia("(min-width: 1024px)").matches) return;

      const els = stepRefs.current;
      if (!els.length) return;

      const anchorY = window.innerHeight * 0.45;
      let next = 0;
      let bestDistance = Number.POSITIVE_INFINITY;

      for (let i = 0; i < els.length; i++) {
        const el = els[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const centerY = rect.top + rect.height / 2;
        const distance = Math.abs(centerY - anchorY);
        if (distance < bestDistance) {
          bestDistance = distance;
          next = i;
        }
      }

      setActive((prev) => (prev === next ? prev : next));
    };

    const scheduleSync = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(syncActive);
    };

    syncActive();
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync, { passive: true });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
    };
  }, []);

  return (
    <section id="work" className="rule-y scroll-mt-16 py-(--section-y)">
      <Container>
        <div className="flex items-center justify-between gap-4 md:flex-wrap md:items-end md:gap-6">
          <SectionHeading index="03" title="Selected work" />
          <SwipeHint visible={canScrollRight} onAdvance={scrollNext} className="md:hidden" />
          <Reveal className="type-meta hidden text-muted-foreground md:block" delay={100}>
            {total} projects — 2024 → 2026
          </Reveal>
        </div>

        <div className="mt-6 grid min-w-0 gap-10 md:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Sticky preview (desktop) */}
          <div className="hidden lg:col-span-7 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/3] overflow-hidden border border-foreground bg-surface">
                {projects.map((p, i) => (
                  <img
                    key={p.slug}
                    src={p.image}
                    alt={p.imageAlt}
                    width={1200}
                    height={900}
                    loading={i <= 1 ? "eager" : "lazy"}
                    decoding="async"
                    className={cn(
                      "absolute inset-0 size-full transition-[opacity,transform] duration-350 ease-out will-change-[opacity,transform]",
                      p.imageFit === "contain" ? "object-contain" : "object-cover",
                      p.imageBgClass,
                      i === active
                        ? "z-10 scale-100 opacity-100"
                        : "pointer-events-none z-0 scale-[1.02] opacity-0",
                    )}
                  />
                ))}
                <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-background/90 px-3 py-1.5 backdrop-blur-sm">
                  <span className="type-meta tabular-nums">{pad(active)}</span>
                  <span className="type-meta text-muted-foreground">/ {total}</span>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="type-label text-muted-foreground">{current.category}</span>
                <span className="type-meta text-muted-foreground">{current.year}</span>
              </div>
              {/* Progress rail */}
              <div className="mt-3 flex gap-1" aria-hidden>
                {projects.map((p, i) => (
                  <span
                    key={p.slug}
                    className={cn(
                      "h-px flex-1 transition-colors duration-500",
                      i <= active ? "bg-foreground" : "bg-border",
                    )}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Steps */}
          <ol
            ref={railRef}
            className="mobile-rail mobile-rail-md -mx-(--gutter) flex snap-x snap-mandatory gap-3.5 overflow-x-auto scroll-pl-(--gutter) px-(--gutter) pb-1 md:mx-0 md:block md:overflow-visible md:px-0 md:pb-0 lg:col-span-5"
          >
            {projects.map((project, i) => (
              <li
                key={project.slug}
                data-index={i}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                className="w-[84vw] max-w-[21rem] shrink-0 snap-start md:w-auto md:max-w-none md:border-b md:border-border md:py-10 md:first:pt-0 lg:flex lg:min-h-[min(70vh,35rem)] lg:flex-col lg:justify-center lg:py-8 lg:last:border-b-0"
              >
                <ProjectStep project={project} index={i} active={i === active} />
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

function ProjectStep({
  project,
  index,
  active,
}: {
  project: Project;
  index: number;
  active: boolean;
}) {
  return (
    <Reveal className="flex h-full flex-col border border-border bg-surface/65 p-4 md:block md:h-auto md:border-0 md:bg-transparent md:p-0">
      <div className="flex items-baseline justify-between gap-3 md:justify-start">
        <div className="flex items-baseline gap-2.5 md:gap-3">
          <span className="type-meta tabular-nums">{pad(index)}</span>
          <span className="type-meta text-muted-foreground">/ {total}</span>
        </div>
        <span className="type-meta text-muted-foreground md:hidden">{project.year}</span>
      </div>

      {/* Mobile / tablet image */}
      <div className="mt-3 overflow-hidden border border-foreground md:mt-5 lg:hidden">
        <img
          src={project.image}
          alt={project.imageAlt}
          width={1200}
          height={900}
          loading={index === 0 ? "eager" : "lazy"}
          className={cn(
            "aspect-[4/3] size-full",
            project.imageFit === "contain" ? "object-contain" : "object-cover",
            project.imageBgClass,
          )}
        />
      </div>

      <h3
        className={cn(
          "type-h2 mt-4 uppercase transition-colors duration-500 md:mt-6 lg:mt-8",
          active ? "text-foreground" : "lg:text-muted-foreground",
        )}
      >
        {project.title}
      </h3>
      <p className="type-label mt-1.5 text-muted-foreground md:mt-3">{project.category}</p>
      <p className="type-small mt-3 max-w-md text-muted-foreground md:mt-5 md:text-base md:leading-[1.6]">
        {project.description}
      </p>

      <ul
        className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5 md:mt-6 md:gap-x-4 md:gap-y-2"
        aria-label="Tech stack"
      >
        {project.stack.map((tech) => (
          <li key={tech} className="type-meta text-foreground">
            {tech}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap items-center gap-5 pt-5 md:mt-8 md:gap-6 md:pt-0">
        {project.github ? (
          <TextLink href={project.github} target="_blank" rel="noreferrer" className="type-label">
            <Github className="size-3.5" /> GitHub
          </TextLink>
        ) : null}
        {project.live ? (
          <TextLink href={project.live} target="_blank" rel="noreferrer" className="type-label">
            Live <ArrowUpRight className="size-3.5" />
          </TextLink>
        ) : null}
      </div>
    </Reveal>
  );
}
