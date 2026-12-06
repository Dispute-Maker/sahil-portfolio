import { Reveal, Section, SectionHeading } from "@/components/primitives";
import { skillGroups } from "@/data/content";

export function Skills() {
  return (
    <Section id="skills" divided className="scroll-mt-16">
      <SectionHeading animated index="04" title="Skills" />

      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 md:mt-14 md:grid-cols-3 lg:grid-cols-5 xl:gap-x-8">
        {skillGroups.map((group, gi) => (
          <Reveal key={group.group} delay={gi * 70} className="min-w-0">
            <h3 className="type-label flex items-end gap-1.5 border-b border-foreground pb-3 text-foreground lg:min-h-[2.5rem]">
              <span className="type-meta shrink-0 text-muted-foreground">{group.index}</span>
              <span aria-hidden className="shrink-0 text-muted-foreground">
                —
              </span>
              <span>{group.group}</span>
            </h3>
            <ul className="mt-4">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="group flex items-center justify-between gap-2 border-b border-border py-3 transition-colors hover:border-foreground"
                >
                  <span className="text-base font-medium tracking-tight transition-transform duration-300 group-hover:translate-x-1 lg:text-[0.9375rem] xl:text-base">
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
