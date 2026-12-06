import { type CSSProperties, useEffect } from "react";
import { AlertCircle, Check, RotateCcw, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ContactToastState } from "./use-contact-toast";

export interface ContactToastProps {
  toast: ContactToastState | null;
  onDismiss: () => void;
}

/**
 * Reusable editorial toast notification for the contact form.
 * Positioned bottom-center on mobile and bottom-right on desktop without
 * blocking page interaction or introducing a modal overlay.
 */
export function ContactToast({ toast, onDismiss }: ContactToastProps) {
  useEffect(() => {
    if (!toast || toast.closing) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onDismiss();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [toast, onDismiss]);

  if (!toast) return null;

  const isSuccess = toast.variant === "success";
  const progressStyle =
    toast.durationMs !== null
      ? ({ "--toast-duration": `${toast.durationMs}ms` } as CSSProperties)
      : undefined;

  const handleRetry = () => {
    const retryAction = toast.onRetry;
    onDismiss();
    retryAction?.();
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:justify-end sm:px-0">
      <div
        key={toast.id}
        role={isSuccess ? "status" : "alert"}
        aria-live={isSuccess ? "polite" : "assertive"}
        aria-atomic="true"
        data-state={toast.closing ? "closing" : "open"}
        className={cn(
          "contact-toast pointer-events-auto relative w-full max-w-[23rem] overflow-hidden border bg-foreground text-background shadow-[0_14px_36px_-14px_rgba(17,17,17,0.45)] sm:w-[23rem]",
          isSuccess ? "border-foreground" : "border-destructive/80",
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-y-0 left-0 w-1",
            isSuccess ? "bg-accent" : "bg-destructive",
          )}
        />

        <div className="flex items-start gap-3.5 py-4 pr-3 pl-5">
          <span
            aria-hidden="true"
            className={cn(
              "mt-0.5 flex size-7 shrink-0 items-center justify-center",
              isSuccess
                ? "bg-accent text-accent-foreground"
                : "bg-destructive text-destructive-foreground",
            )}
          >
            {isSuccess ? <Check className="size-4" /> : <AlertCircle className="size-4" />}
          </span>

          <div className="min-w-0 flex-1">
            <p className="type-label text-background/65">
              {isSuccess ? "Sent" : "Delivery failed"}
            </p>
            <p className="type-small mt-1 text-background">{toast.message}</p>

            {!isSuccess && toast.onRetry ? (
              <div className="mt-3">
                <button
                  type="button"
                  onClick={handleRetry}
                  className="type-label inline-flex items-center gap-1.5 border border-background/25 px-2.5 py-1.5 text-background transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <RotateCcw className="size-3.5" aria-hidden="true" />
                  Retry
                </button>
              </div>
            ) : null}
          </div>

          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="flex size-7 shrink-0 items-center justify-center text-background/60 transition-colors duration-200 hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        {toast.durationMs !== null && !toast.closing ? (
          <span
            aria-hidden="true"
            style={progressStyle}
            className={cn(
              "contact-toast-progress block h-0.5 w-full origin-left",
              isSuccess ? "bg-accent" : "bg-destructive",
            )}
          />
        ) : null}
      </div>
    </div>
  );
}
