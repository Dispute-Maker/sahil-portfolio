import { ArrowDown, ArrowRight } from "lucide-react";
import { Reveal, Section, SectionHeading, Text } from "@/components/primitives";
import { journey } from "@/data/content";

export function About() {
  return (
    <Section id="about" divided className="scroll-mt-16">
      <SectionHeading animated index="01" title="About" />

      <div className="mt-6 grid gap-8 md:mt-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <Reveal>
            <h2 className="type-h1">
              TURNING CURIOSITY INTO CODE<span className="text-accent">.</span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <Text className="mt-5 max-w-xl text-muted-foreground md:mt-8">
              I&apos;m an MCA student who learns best by getting things to work — and figuring out
              why they don&apos;t.
            </Text>
          </Reveal>
          <Reveal delay={180}>
            <Text className="mt-3.5 max-w-xl text-muted-foreground md:mt-5">
              I spend most of my time building projects, exploring backend development with Node.js,
              working with databases, and experimenting with AI-powered tools and automation.
            </Text>
          </Reveal>
          <Reveal delay={260}>
            <Text className="mt-3.5 max-w-xl text-muted-foreground md:mt-5">
              I don&apos;t have everything figured out yet. I&apos;m here to keep learning, build
              things I&apos;m proud of, and turn what I learn into something real.
            </Text>
          </Reveal>
        </div>

        <div className="min-w-0 md:col-span-4 md:col-start-9">
          <div className="mb-3 flex items-center justify-between md:hidden">
            <span className="type-label text-muted-foreground">Journey</span>
            <span className="type-meta inline-flex items-center gap-1.5 text-muted-foreground">
              Swipe
              <ArrowRight className="size-3.5" aria-hidden />
            </span>
          </div>

          <ol
            className="mobile-rail mobile-rail-md -mx-(--gutter) flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-pl-(--gutter) px-(--gutter) pb-1 md:mx-0 md:block md:overflow-visible md:px-0 md:pb-0"
            aria-label="Journey"
          >
            {journey.map((item, i) => (
              <Reveal
                as="li"
                key={item.step}
                delay={i * 80}
                className="group w-[76vw] max-w-[16.5rem] shrink-0 snap-start md:w-auto md:max-w-none"
              >
                <div className="flex h-full flex-col justify-between gap-3 border border-border bg-surface/65 p-4 transition-colors group-hover:border-foreground md:h-auto md:flex-row md:items-baseline md:gap-4 md:border-0 md:border-b md:bg-transparent md:px-0 md:py-5">
                  <div className="order-2 md:order-1">
                    <p className="text-base font-medium tracking-tight uppercase md:text-xl">
                      {item.step}
                    </p>
                    <p className="type-small mt-1 text-muted-foreground">{item.note}</p>
                  </div>
                  <div className="order-1 flex items-center justify-between md:order-2 md:block">
                    <span className="type-meta text-muted-foreground">0{i + 1}</span>
                    {i === journey.length - 1 ? (
                      <span aria-hidden className="size-2 bg-accent md:hidden" />
                    ) : null}
                  </div>
                </div>
                {i < journey.length - 1 ? (
                  <div className="hidden justify-center py-1.5 md:flex" aria-hidden>
                    <ArrowDown className="size-3.5 text-muted-foreground" />
                  </div>
                ) : (
                  <div className="hidden justify-center py-2.5 md:flex" aria-hidden>
                    <span className="size-2 bg-accent" />
                  </div>
                )}
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
