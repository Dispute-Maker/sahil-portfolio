import { ArrowDown } from "lucide-react";
import { Reveal, Section, SectionHeading, Text } from "@/components/primitives";
import { journey } from "@/data/content";

export function About() {
  return (
    <Section id="about" divided className="scroll-mt-16">
      <SectionHeading animated index="01" title="About" />

      <div className="mt-10 grid gap-12 md:mt-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <Reveal>
            <h2 className="type-h1">
              TURNING CURIOSITY INTO CODE<span className="text-accent">.</span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <Text className="mt-8 max-w-xl text-muted-foreground">
              I&apos;m an MCA student who learns best by getting things to work — and figuring out
              why they don&apos;t.
            </Text>
          </Reveal>
          <Reveal delay={180}>
            <Text className="mt-5 max-w-xl text-muted-foreground">
              I spend most of my time building projects, exploring backend development with Node.js,
              working with databases, and experimenting with AI-powered tools and automation.
            </Text>
          </Reveal>
          <Reveal delay={260}>
            <Text className="mt-5 max-w-xl text-muted-foreground">
              I don&apos;t have everything figured out yet. I&apos;m here to keep learning, build
              things I&apos;m proud of, and turn what I learn into something real.
            </Text>
          </Reveal>
        </div>

        <ol className="md:col-span-4 md:col-start-9" aria-label="Journey">
          {journey.map((item, i) => (
            <Reveal as="li" key={item.step} delay={i * 80} className="group">
              <div className="flex items-baseline justify-between gap-4 border-b border-border py-5 transition-colors group-hover:border-foreground">
                <div>
                  <p className="text-lg font-medium tracking-tight uppercase md:text-xl">
                    {item.step}
                  </p>
                  <p className="type-small mt-1 text-muted-foreground">{item.note}</p>
                </div>
                <span className="type-meta text-muted-foreground">0{i + 1}</span>
              </div>
              {i < journey.length - 1 ? (
                <div className="flex justify-center py-1.5" aria-hidden>
                  <ArrowDown className="size-3.5 text-muted-foreground" />
                </div>
              ) : (
                <div className="flex justify-center py-2.5" aria-hidden>
                  <span className="size-2 bg-accent" />
                </div>
              )}
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
