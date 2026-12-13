import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Action, Container } from "@/components/primitives";
import { navLinks } from "@/data/navigation";
import { useScrolled } from "@/hooks/use-scrolled";
import { cn } from "@/lib/utils";

export function Navigation() {
  const scrolled = useScrolled(24);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    if (open) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-500",
        scrolled || open
          ? "border-border/80 bg-background/75 backdrop-blur-md md:bg-background/72"
          : "border-transparent bg-transparent",
      )}
    >
      <Container
        className={cn(
          "flex items-center justify-between transition-all duration-500",
          scrolled ? "h-14 md:h-16" : "h-16 md:h-24",
        )}
      >
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="group flex h-11 w-20 origin-left items-center text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground md:h-10 md:w-24"
          aria-label="Sahil Barve — home"
        >
          <span
            className={cn(
              "relative inline-flex origin-left items-baseline font-display text-[1.625rem] leading-none font-semibold motion-safe:transition-[transform,font-size] motion-safe:duration-500 motion-safe:ease-out md:text-[2rem]",
              scrolled && "text-xl md:text-[1.375rem]",
            )}
          >
            SB<span className="text-accent">.</span>
            <span
              aria-hidden
              className={cn(
                "absolute -bottom-1 left-0 h-px w-full origin-left bg-foreground motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out",
                scrolled ? "scale-x-0" : "scale-x-100 group-hover:scale-x-75",
              )}
            />
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="type-label relative py-1 text-muted-foreground motion-safe:transition-colors motion-safe:duration-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-right after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100 motion-reduce:after:transition-none"
            >
              {link.label}
            </a>
          ))}
          <Action asChild size="sm" variant="outline">
            <a href="#contact">Let&apos;s talk</a>
          </Action>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-2 inline-flex size-11 items-center justify-center text-foreground transition-colors hover:text-muted-foreground md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </Container>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={cn(
          "overflow-hidden border-t border-border/80 bg-transparent transition-[max-height,opacity,visibility] duration-300 ease-out md:hidden",
          open
            ? "visible max-h-[75vh] opacity-100"
            : "pointer-events-none invisible max-h-0 border-t-0 opacity-0",
        )}
      >
        <Container className="py-3">
          <div className="grid grid-cols-2 border-t border-l border-border">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${40 + i * 35}ms` : "0ms" }}
                className={cn(
                  "group flex min-h-12 items-center justify-between gap-2 border-r border-b border-border px-3.5 py-2.5 text-foreground transition-all duration-300 hover:bg-surface active:bg-surface",
                  open ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0",
                )}
              >
                <span className="text-sm font-medium tracking-tight">{link.label}</span>
                <ArrowUpRight
                  className="size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
                  aria-hidden
                />
              </a>
            ))}
            <div
              style={{ transitionDelay: open ? `${40 + navLinks.length * 35}ms` : "0ms" }}
              className={cn(
                "flex min-h-12 items-center border-r border-b border-border p-1.5 transition-all duration-300",
                open ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0",
              )}
            >
              <Action
                asChild
                size="sm"
                className="h-full min-h-9 w-full justify-center px-3 text-[0.6875rem]"
                onClick={() => setOpen(false)}
              >
                <a href="#contact" tabIndex={open ? 0 : -1}>
                  Let&apos;s talk
                </a>
              </Action>
            </div>
          </div>
        </Container>
      </div>
    </header>
  );
}
