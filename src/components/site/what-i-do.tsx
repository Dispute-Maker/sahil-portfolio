import { ArrowUpRight } from "lucide-react";
import { Reveal, Section, SectionHeading } from "@/components/primitives";
import { focusAreas } from "@/data/content";
import { useSwipeRail } from "@/hooks/use-swipe-rail";
import { SwipeHint } from "./swipe-hint";

export function WhatIDo() {
  const { railRef, canScrollRight, scrollNext } = useSwipeRail<HTMLUListElement>();

  return (
    <Section id="what-i-do" divided className="scroll-mt-16">
      <div className="flex items-center justify-between gap-4">
        <SectionHeading animated index="02" title="What I do" />
        <SwipeHint visible={canScrollRight} onAdvance={scrollNext} className="md:hidden" />
      </div>

      <ul
        ref={railRef}
        className="mobile-rail mobile-rail-md -mx-(--gutter) mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-pl-(--gutter) px-(--gutter) pb-1 md:mx-0 md:mt-14 md:block md:overflow-visible md:border-t md:border-border md:px-0 md:pb-0"
      >
        {focusAreas.map((area, i) => (
          <Reveal
            as="li"
            key={area.index}
            delay={i * 60}
            className="w-[80vw] max-w-[18.5rem] shrink-0 snap-start md:w-auto md:max-w-none"
          >
            <div className="group grid h-full cursor-default grid-cols-[1fr_auto] grid-rows-[auto_1fr] items-start gap-3 border border-border bg-surface/65 p-5 transition-colors duration-300 hover:border-foreground md:grid-cols-[6rem_1fr_1fr_auto] md:grid-rows-1 md:items-center md:gap-4 md:border-0 md:border-b md:bg-transparent md:px-0 md:py-9">
              <span className="type-meta hidden text-muted-foreground transition-colors group-hover:text-foreground md:col-start-1 md:row-start-1 md:inline">
                {area.index}
              </span>
              <h3 className="type-h2 col-start-1 row-start-1 self-center uppercase transition-transform duration-500 ease-out group-hover:translate-x-2 md:col-span-1 md:col-start-2 md:row-start-1 md:self-auto">
                {area.title}
              </h3>
              <p className="type-small col-span-2 max-w-md text-muted-foreground md:col-span-1 md:col-start-3 md:row-start-1">
                {area.description}
              </p>
              <span
                aria-hidden
                className="col-start-2 row-start-1 flex size-8 items-center justify-center border border-border transition-all duration-300 group-hover:border-foreground group-hover:bg-accent md:col-start-4 md:size-9"
              >
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
              </span>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
