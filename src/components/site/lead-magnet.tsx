import { ArrowRight, FileText } from "lucide-react";
import { Action, Reveal, Section, SectionHeading, Text } from "@/components/primitives";

export function LeadMagnet() {
  return (
    <Section id="roadmap" divided className="scroll-mt-16">
      <SectionHeading animated index="06" title="Developer toolkit" />

      <div className="mt-10 border border-foreground bg-surface md:mt-14">
        <div className="grid gap-10 p-6 md:grid-cols-12 md:gap-8 md:p-12 lg:p-16">
          <div className="md:col-span-8">
            <Reveal delay={80}>
              <h2 className="type-h1 uppercase">
                Want to know
                <br />
                how I build<span className="text-accent">?</span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <Text className="mt-6 max-w-lg text-muted-foreground">
                Curiosity drives me, but building is what moves me forward. I keep learning, take on
                new challenges, and turn ideas into real projects — always looking for what&apos;s
                next.
              </Text>
            </Reveal>
          </div>

          <Reveal
            delay={240}
            className="flex flex-col gap-3 md:col-span-4 md:items-end md:justify-end"
          >
            <Action asChild size="lg" variant="accent" className="group w-full md:w-auto">
              <a href="#contact">
                Contact me
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Action>
            <Action asChild size="lg" variant="outline" className="w-full md:w-auto">
              <a href="/resume.pdf" target="_blank" rel="noreferrer">
                <FileText className="size-4" />
                View resume
              </a>
            </Action>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
