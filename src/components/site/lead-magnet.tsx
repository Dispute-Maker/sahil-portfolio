import { FileText, MessagesSquare } from "lucide-react";
import { Action, Reveal, Section, SectionHeading, Text } from "@/components/primitives";

export function LeadMagnet() {
  return (
    <Section id="roadmap" divided className="scroll-mt-16">
      <SectionHeading animated index="06" title="Developer toolkit" />

      <div className="mt-6 border border-foreground bg-surface md:mt-14">
        <div className="grid gap-6 p-5 sm:p-6 md:grid-cols-12 md:gap-8 md:p-12 lg:p-16">
          <div className="md:col-span-8">
            <Reveal delay={80}>
              <h2 className="type-h1 uppercase">
                Want to know
                <br />
                how I build<span className="text-accent">?</span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <Text className="mt-4 max-w-lg text-muted-foreground md:mt-6">
                Whether it&apos;s about a project, an idea, or something completely unrelated to
                code, I&apos;m happy to have a conversation. Feel free to reach out.
              </Text>
            </Reveal>
          </div>

          <Reveal
            delay={240}
            className="flex flex-row gap-2.5 md:col-span-4 md:flex-col md:items-end md:justify-end md:gap-3"
          >
            <Action
              asChild
              size="lg"
              variant="accent"
              className="h-11 min-w-0 flex-1 max-sm:px-2.5 max-sm:text-[0.6875rem] max-sm:tracking-[0.1em] sm:h-13 md:w-auto md:flex-initial"
            >
              <a href="#contact">
                <MessagesSquare className="size-4 shrink-0" />
                Contact
              </a>
            </Action>
            <Action
              asChild
              size="lg"
              variant="outline"
              className="h-11 min-w-0 flex-1 max-sm:px-2.5 max-sm:text-[0.6875rem] max-sm:tracking-[0.1em] sm:h-13 md:w-auto md:flex-initial"
            >
              <a href="/resume.pdf" target="_blank" rel="noreferrer">
                <FileText className="size-4 shrink-0" />
                Resume
              </a>
            </Action>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
