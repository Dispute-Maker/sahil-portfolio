import { ArrowDown, ArrowRight } from "lucide-react";
import { Action, Container, LabelTag, Text } from "@/components/primitives";
import { site } from "@/data/site";
import { HeroCharacter } from "./hero-character";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[min(100svh,56rem)] flex-col justify-center overflow-x-clip pt-24 pb-20 md:pt-28 md:pb-24"
    >
      <Container className="relative z-10">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-10">
          <div className="md:col-span-6 lg:col-span-6">
            <div className="reveal" style={{ animationDelay: "60ms" }}>
              <LabelTag marker>Portfolio</LabelTag>
            </div>

            <h1 className="type-display mt-6 md:mt-8">
              <span className="reveal block" style={{ animationDelay: "140ms" }}>
                SAHIL
              </span>
              <span className="reveal block" style={{ animationDelay: "240ms" }}>
                BARVE<span className="accent-pulse inline-block text-accent">.</span>
              </span>
            </h1>

            <div
              className="reveal mt-6 flex items-center gap-4 md:mt-8"
              style={{ animationDelay: "360ms" }}
            >
              <span aria-hidden className="h-px w-10 bg-foreground md:w-16" />
              <p className="type-label text-foreground md:text-xs">{site.role}</p>
            </div>

            <Text
              variant="body"
              className="reveal mt-8 max-w-lg text-muted-foreground md:mt-10"
              style={{ animationDelay: "460ms" }}
            >
              Turning curiosity into code.
            </Text>

            <div
              className="reveal mt-10 flex flex-col gap-3 sm:flex-row sm:items-center md:mt-14"
              style={{ animationDelay: "560ms" }}
            >
              <Action asChild size="lg" className="group">
                <a href="#work">
                  View my work
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Action>
              <Action asChild size="lg" variant="outline">
                <a href="#contact">Let&apos;s talk</a>
              </Action>
            </div>
          </div>

          <div className="flex items-center justify-center md:col-span-6 md:justify-end lg:col-span-6">
            <HeroCharacter />
          </div>
        </div>
      </Container>

      <Container className="pointer-events-none absolute inset-x-0 bottom-6 z-10 md:bottom-8">
        <div className="reveal-soft flex items-center gap-3" style={{ animationDelay: "900ms" }}>
          <ArrowDown className="scroll-hint size-4 text-muted-foreground" aria-hidden />
          <span className="type-label text-muted-foreground">Scroll</span>
        </div>
      </Container>
    </section>
  );
}
