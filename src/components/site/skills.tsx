import { Reveal, Section, SectionHeading } from "@/components/primitives";
import { skillGroups } from "@/data/content";
import { useSwipeRail } from "@/hooks/use-swipe-rail";
import { SwipeHint } from "./swipe-hint";

export function Skills() {
  const { railRef, canScrollRight, scrollNext } = useSwipeRail<HTMLDivElement>();

  return (
    <Section id="skills" divided className="scroll-mt-16">
      <div className="flex items-center justify-between gap-4">
        <SectionHeading animated index="04" title="Skills" />
        <SwipeHint visible={canScrollRight} onAdvance={scrollNext} className="lg:hidden" />
      </div>

      <div
        ref={railRef}
        className="mobile-rail mobile-rail-lg -mx-(--gutter) mt-6 flex snap-x snap-mandatory gap-3.5 overflow-x-auto scroll-pl-(--gutter) px-(--gutter) pb-1 md:mt-10 md:gap-4 lg:mx-0 lg:mt-14 lg:grid lg:grid-cols-5 lg:gap-x-6 lg:gap-y-12 lg:overflow-visible lg:px-0 lg:pb-0 xl:gap-x-8"
      >
        {skillGroups.map((group, gi) => (
          <Reveal
            key={group.group}
            delay={gi * 70}
            className="w-[76vw] max-w-[17rem] min-w-0 shrink-0 snap-start border border-border bg-surface/65 p-4 sm:w-[17.5rem] md:w-[18.5rem] lg:w-auto lg:max-w-none lg:border-0 lg:bg-transparent lg:p-0"
          >
            <h3 className="type-label flex items-end gap-1.5 border-b border-foreground pb-2.5 text-foreground lg:min-h-[2.5rem] lg:pb-3">
              <span className="type-meta shrink-0 text-muted-foreground">{group.index}</span>
              <span aria-hidden className="shrink-0 text-muted-foreground">
                —
              </span>
              <span>{group.group}</span>
            </h3>
            <ul className="mt-2.5 lg:mt-4">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="group flex items-center justify-between gap-2 border-b border-border py-2 transition-colors last:border-b-0 hover:border-foreground lg:py-3 lg:last:border-b"
                >
                  <span className="text-[0.9375rem] font-medium tracking-tight transition-transform duration-300 group-hover:translate-x-1 lg:text-[0.9375rem] xl:text-base">
                    {item}
                  </span>
                  <span
                    aria-hidden
                    className="size-1.5 shrink-0 scale-0 bg-accent transition-transform duration-300 group-hover:scale-100"
                  />
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
