import { ArrowUp } from "lucide-react";
import { Container, TextLink } from "@/components/primitives";
import { socials } from "@/data/content";
import { navLinks } from "@/data/navigation";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-foreground">
      <Container className="grid grid-cols-2 gap-x-6 gap-y-8 py-6 md:grid-cols-12 md:gap-8 md:py-16">
        <div className="col-span-2 flex items-center justify-between gap-4 md:col-span-5 md:block">
          <div className="min-w-0">
            <a
              href="#top"
              className="hidden text-2xl font-semibold tracking-tight md:inline-block"
              aria-label="Back to top"
            >
              SB<span className="text-accent">.</span>
            </a>
            <p className="type-small max-w-xs text-muted-foreground md:mt-4">
              Thanks for visiting. It was nice having you here.
              <span className="mt-1 block">— {site.name}</span>
            </p>
          </div>
          <a
            href="#top"
            aria-label="Back to top"
            className="flex size-10 shrink-0 items-center justify-center border border-border transition-colors hover:border-foreground hover:bg-accent md:hidden"
          >
            <ArrowUp className="size-4" />
          </a>
        </div>

        <nav aria-label="Footer" className="hidden md:col-span-3 md:block">
          <p className="type-label text-muted-foreground">Sitemap</p>
          <ul className="mt-3 space-y-1.5 md:mt-4 md:space-y-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <TextLink
                  plain
                  href={l.href}
                  className="inline-flex min-h-8 items-center text-sm md:min-h-0"
                >
                  {l.label}
                </TextLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden md:col-span-3 md:block">
          <p className="type-label text-muted-foreground">Elsewhere</p>
          <ul className="mt-3 space-y-1.5 md:mt-4 md:space-y-2">
            {socials.map((s) => (
              <li key={s.label}>
                <TextLink
                  plain
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="inline-flex min-h-8 items-center text-sm md:min-h-0"
                >
                  {s.label}
                </TextLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden items-start justify-start md:col-span-1 md:flex md:justify-end">
          <a
            href="#top"
            aria-label="Back to top"
            className="flex size-10 items-center justify-center border border-border transition-colors hover:border-foreground hover:bg-accent"
          >
            <ArrowUp className="size-4" />
          </a>
        </div>
      </Container>

      <div className="border-t border-border">
        <Container className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-center sm:justify-between md:gap-2 md:py-5">
          <span className="type-meta text-muted-foreground">
            © 2026 {site.name}. All rights reserved.
          </span>
          <span className="type-meta inline-flex items-center gap-2 text-muted-foreground">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            Available for new work
          </span>
        </Container>
      </div>
    </footer>
  );
}
