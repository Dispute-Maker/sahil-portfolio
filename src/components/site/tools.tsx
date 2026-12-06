import { ArrowRight } from "lucide-react";
import { Reveal, Section, SectionHeading } from "@/components/primitives";
import { tools } from "@/data/content";

export function Tools() {
  return (
    <Section id="tools" divided className="scroll-mt-16">
      <div className="flex items-center justify-between gap-4">
        <SectionHeading animated index="05" title="Tools & technologies" />
        <span className="type-meta inline-flex items-center gap-1.5 text-muted-foreground md:hidden">
          Swipe
          <ArrowRight className="size-3.5" aria-hidden />
        </span>
      </div>

      <div className="mobile-rail mobile-rail-md -mx-(--gutter) mt-6 overflow-x-auto px-(--gutter) pb-1 md:mx-0 md:mt-14 md:overflow-visible md:px-0 md:pb-0">
        <ul className="grid w-max auto-cols-[8.5rem] grid-flow-col grid-rows-2 border-t border-l border-border sm:auto-cols-[9.5rem] md:w-auto md:grid-flow-row md:grid-cols-5 md:grid-rows-none">
          {tools.map((tool, i) => (
            <Reveal
              as="li"
              key={tool.name}
              delay={i * 40}
              className="border-r border-b border-border"
            >
              <div className="group flex h-28 flex-col justify-between p-3.5 transition-colors duration-300 hover:bg-surface sm:h-32 sm:p-4 md:h-40 md:p-5 lg:h-44">
                <span className="type-meta text-muted-foreground">0{i + 1}</span>
                <tool.icon
                  className="size-8 self-center text-foreground transition-transform duration-500 ease-out group-hover:-translate-y-1 sm:size-9 md:size-11 lg:size-12"
                  aria-hidden
                />
                <span className="type-label text-foreground">{tool.name}</span>
              </div>
            </Reveal>
          ))}

          <li className="border-r border-b border-border">
            <div className="flex h-28 flex-col justify-end p-3.5 sm:h-32 sm:p-4 md:h-40 md:p-5 lg:h-44">
              <span aria-hidden className="mb-2 size-2 bg-accent md:mb-2.5" />
              <span className="text-xs leading-snug text-muted-foreground md:text-sm">
                Always learning. The list keeps growing.
              </span>
            </div>
          </li>
        </ul>
      </div>
    </Section>
  );
}
