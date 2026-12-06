import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { Action, Reveal, Section, SectionHeading, Text, TextLink } from "@/components/primitives";
import { socials } from "@/data/content";
import { contactSchema, type ContactFormValues } from "@/lib/contact-schema";
import { cn } from "@/lib/utils";
import { ContactToast } from "./contact-toast";
import {
  CONTACT_DEFAULT_ERROR_MESSAGE,
  CONTACT_SUCCESS_MESSAGE,
  useContactToast,
} from "./use-contact-toast";

export type { ContactFormValues };

const FALLBACK_EMAIL = "officialdispute@gmail.com";

interface ContactApiResponse {
  ok?: boolean;
  error?: string;
}

async function postContactMessage(values: ContactFormValues): Promise<void> {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(values),
  });

  let payload: ContactApiResponse | null = null;
  try {
    payload = (await response.json()) as ContactApiResponse;
  } catch {
    payload = null;
  }

  if (!response.ok || payload?.ok !== true) {
    throw new Error(payload?.error?.trim() || CONTACT_DEFAULT_ERROR_MESSAGE);
  }
}

export interface ContactProps {
  /**
   * Optional custom async delivery handler (defaults to POST /api/contact).
   * The success popup and toast are triggered only after delivery is confirmed.
   */
  onSubmitMessage?: (values: ContactFormValues) => Promise<void>;
}

const fieldClass =
  "type-body w-full border-0 border-b border-border bg-transparent px-0 py-3 text-foreground placeholder:text-muted-foreground/70 transition-[border-color,padding,color] duration-300 ease-out hover:border-muted-foreground focus:border-foreground focus:pl-2 motion-reduce:focus:pl-0 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 aria-[invalid=true]:border-destructive";

export function Contact({ onSubmitMessage }: ContactProps = {}) {
  const [sent, setSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { toast, notifySuccess, notifyError, dismiss } = useContactToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema), mode: "onBlur" });

  const isBusy = isSubmitting || isSending;

  const submitMessage = async (values: ContactFormValues) => {
    if (isSending) return;

    setSubmitError(null);
    setIsSending(true);

    try {
      const deliver = onSubmitMessage ?? postContactMessage;
      await deliver(values);
      reset();
      setSent(true);
      notifySuccess(CONTACT_SUCCESS_MESSAGE);
    } catch (error) {
      const message =
        error instanceof Error && error.message.trim()
          ? error.message
          : CONTACT_DEFAULT_ERROR_MESSAGE;
      setSubmitError(message);
      notifyError({
        message,
        onRetry: () => {
          void submitMessage(values);
        },
      });
    } finally {
      setIsSending(false);
    }
  };

  const onSubmit = (values: ContactFormValues) => {
    dismiss();
    return submitMessage(values);
  };

  return (
    <Section id="contact" divided className="scroll-mt-16">
      <SectionHeading animated index="07" title="Contact" />

      <Reveal delay={80}>
        <h2 className="type-display mt-6 uppercase md:mt-10">
          Let&apos;s build
          <br />
          something<span className="text-accent">.</span>
        </h2>
      </Reveal>

      <div className="mt-8 grid gap-10 md:mt-16 md:grid-cols-12 md:gap-8">
        <Reveal delay={120} className="md:col-span-7">
          {sent ? (
            <div
              className="comic-panel-pop relative max-w-xl pr-2 pb-2"
              role="status"
              aria-live="polite"
            >
              {/* Hard offset comic ink shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-2 right-0 bottom-0 left-2 border-2 border-foreground bg-foreground"
              />

              {/* Layered comic panel body */}
              <div className="relative overflow-hidden border-[2.5px] border-foreground bg-surface">
                {/* Electric-lime comic header strip with Ben-Day halftone texture */}
                <div className="comic-halftone relative flex items-center justify-between gap-3 border-b-[2.5px] border-foreground bg-accent px-5 py-3 sm:px-6">
                  <span className="inline-flex items-center gap-2 border-2 border-foreground bg-surface px-2.5 py-1 text-[11px] font-bold tracking-[0.14em] text-foreground uppercase shadow-[2px_2px_0_var(--color-foreground)]">
                    <Check className="size-3.5" aria-hidden="true" />
                    Message Sent
                  </span>

                  {/* Subtle comic ink burst accent */}
                  <svg
                    aria-hidden="true"
                    width="44"
                    height="20"
                    viewBox="0 0 44 20"
                    fill="none"
                    className="shrink-0 text-foreground"
                  >
                    <path
                      d="M4 15L10 6M13 17L16 4M22 15L28 7"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="square"
                    />
                    <path
                      d="M36 2L37.8 7.5L43 9.5L37.8 11.5L36 17L34.2 11.5L29 9.5L34.2 7.5L36 2Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>

                {/* Main comic content area */}
                <div className="relative px-5 py-6 sm:px-7 sm:py-7">
                  {/* Subtle halftone dot corner wash */}
                  <div
                    aria-hidden="true"
                    className="comic-halftone-subtle pointer-events-none absolute right-0 bottom-0 h-28 w-44"
                  />

                  <h3 className="relative text-2xl leading-[1.08] font-bold tracking-[-0.03em] text-foreground sm:text-[1.85rem]">
                    Message sent successfully
                    <span className="ml-0.5 inline-block bg-accent px-1">!</span>
                  </h3>

                  {/* Comic speech-bubble callout */}
                  <div className="relative mt-5 border-2 border-foreground bg-background px-4 py-3.5 shadow-[4px_4px_0_var(--color-foreground)] sm:px-5 sm:py-4">
                    {/* Speech-bubble pointer tail */}
                    <svg
                      aria-hidden="true"
                      width="18"
                      height="11"
                      viewBox="0 0 18 11"
                      fill="none"
                      className="pointer-events-none absolute -top-[10px] left-6"
                    >
                      <path d="M2 11L9 2L16 11H2Z" fill="var(--color-background)" />
                      <path
                        d="M2 10L9 2L16 10"
                        stroke="var(--color-foreground)"
                        strokeWidth="2"
                        strokeLinecap="square"
                        strokeLinejoin="miter"
                      />
                    </svg>

                    <p className="type-body relative font-medium text-foreground">
                      Thanks for reaching out! I&apos;ve received your message and will get back to
                      you soon.
                    </p>
                  </div>

                  {/* Direct email fallback */}
                  <p className="type-small relative mt-5 border-t-2 border-dashed border-foreground/25 pt-4 text-muted-foreground">
                    Something went wrong? Email me directly at{" "}
                    <a
                      href={`mailto:${FALLBACK_EMAIL}`}
                      className="break-words font-semibold text-foreground underline decoration-accent decoration-[3px] underline-offset-4 transition-colors duration-200 hover:bg-accent"
                    >
                      {FALLBACK_EMAIL}
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-6 md:gap-8">
              <div className="grid gap-6 sm:grid-cols-2 md:gap-8">
                <Field label="Name" error={errors.name?.message} id="name">
                  <input
                    id="name"
                    autoComplete="name"
                    placeholder="Your name"
                    disabled={isBusy}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={fieldClass}
                    {...register("name")}
                  />
                </Field>
                <Field label="Email" error={errors.email?.message} id="email">
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    disabled={isBusy}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={fieldClass}
                    {...register("email")}
                  />
                </Field>
              </div>
              <Field label="Message" error={errors.message?.message} id="message">
                <textarea
                  id="message"
                  rows={4}
                  placeholder="What are we building?"
                  disabled={isBusy}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={cn(fieldClass, "resize-none")}
                  {...register("message")}
                />
              </Field>
              <div className="space-y-3">
                <Action
                  type="submit"
                  size="lg"
                  disabled={isBusy}
                  aria-busy={isBusy}
                  className="w-full sm:w-auto"
                >
                  {isBusy ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    "Send message"
                  )}
                </Action>
                {submitError ? (
                  <p role="alert" className="type-small text-destructive">
                    {submitError} You can also email me directly at{" "}
                    <a
                      href={`mailto:${FALLBACK_EMAIL}`}
                      className="break-words font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 transition-colors duration-200 hover:bg-accent"
                    >
                      {FALLBACK_EMAIL}
                    </a>
                    .
                  </p>
                ) : null}
              </div>
            </form>
          )}
        </Reveal>

        <Reveal delay={200} className="md:col-span-4 md:col-start-9">
          <p className="type-label text-muted-foreground">Direct</p>
          <ul className="mt-3 md:mt-4">
            {socials.map((s) => (
              <li key={s.label} className="border-b border-border">
                <TextLink
                  plain
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="flex w-full items-center justify-between gap-4 py-3 md:py-4"
                >
                  <span className="flex min-w-0 flex-col">
                    <span className="text-base font-medium tracking-tight md:text-lg">
                      {s.label}
                    </span>
                    <span className="type-meta break-all text-muted-foreground">{s.handle}</span>
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </TextLink>
              </li>
            ))}
          </ul>
          <Text variant="small" className="mt-5 md:mt-6">
            Usually replies within a day. Open to freelance, full-time and interesting
            collaborations.
          </Text>
        </Reveal>
      </div>

      <ContactToast toast={toast} onDismiss={dismiss} />
    </Section>
  );
}

function Field({
  label,
  id,
  error,
  children,
}: {
  label: string;
  id: string;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="type-label text-muted-foreground">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="type-small mt-2 text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
