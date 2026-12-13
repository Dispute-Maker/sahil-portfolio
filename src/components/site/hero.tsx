import { ArrowDown, ArrowRight } from "lucide-react";
import { Action, Container, LabelTag, Text } from "@/components/primitives";
import { site } from "@/data/site";
import { HeroCharacter } from "./hero-character";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex flex-col justify-center overflow-x-clip pt-20 pb-10 sm:pt-22 sm:pb-14 md:min-h-[min(100svh,56rem)] md:pt-28 md:pb-24"
    >
      <Container className="relative z-10">
        <div className="grid items-center gap-6 sm:gap-8 md:grid-cols-12 md:gap-8 lg:gap-10">
          <div className="contents md:col-span-6 md:block lg:col-span-6">
            <div className="order-1">
              <div className="reveal" style={{ animationDelay: "60ms" }}>
                <LabelTag marker>Portfolio</LabelTag>
              </div>

              <h1 className="type-display mt-4 sm:mt-5 md:mt-8">
                <span className="reveal block" style={{ animationDelay: "140ms" }}>
                  SAHIL
                </span>
                <span className="reveal block" style={{ animationDelay: "240ms" }}>
                  BARVE<span className="accent-pulse inline-block text-accent">.</span>
                </span>
              </h1>

              <div
                className="reveal mt-4 flex items-center gap-3 sm:mt-5 sm:gap-4 md:mt-8"
                style={{ animationDelay: "360ms" }}
              >
                <span aria-hidden className="h-px w-8 bg-foreground sm:w-10 md:w-16" />
                <p className="type-label text-foreground md:text-xs">{site.role}</p>
              </div>

              <Text
                variant="body"
                className="reveal mt-5 max-w-lg text-muted-foreground sm:mt-6 md:mt-10"
                style={{ animationDelay: "460ms" }}
              >
                Turning curiosity into code.
              </Text>
            </div>

            <div
              className="reveal order-3 flex flex-row flex-wrap items-center gap-2.5 sm:gap-3 md:order-none md:mt-14"
              style={{ animationDelay: "560ms" }}
            >
              <Action
                asChild
                size="lg"
                className="group h-11 flex-1 px-4 text-[0.6875rem] sm:h-13 sm:flex-initial sm:px-6 md:px-8 md:text-sm"
              >
                <a href="#work">
                  View my work
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Action>
              <Action
                asChild
                size="lg"
                variant="outline"
                className="h-11 flex-1 px-4 text-[0.6875rem] sm:h-13 sm:flex-initial sm:px-6 md:px-8 md:text-sm"
              >
                <a href="#contact">Let&apos;s talk</a>
              </Action>
            </div>
          </div>

          <div className="order-2 flex items-center justify-center md:order-none md:col-span-6 md:justify-end lg:col-span-6">
            <HeroCharacter />
          </div>
        </div>
      </Container>

      <Container className="pointer-events-none hidden md:absolute md:inset-x-0 md:bottom-8 md:z-10 md:block">
        <div className="reveal-soft flex items-center gap-3" style={{ animationDelay: "900ms" }}>
          <ArrowDown className="scroll-hint size-4 text-muted-foreground" aria-hidden />
          <span className="type-label text-muted-foreground">Scroll</span>
        </div>
      </Container>
    </section>
  );
}
