import { useCallback, useEffect, useRef, useState } from "react";

export type ContactToastVariant = "success" | "error";

export interface ContactToastState {
  id: number;
  variant: ContactToastVariant;
  message: string;
  durationMs: number | null;
  onRetry?: (() => void) | undefined;
  closing: boolean;
}

export interface NotifyErrorOptions {
  message?: string;
  onRetry?: () => void;
  durationMs?: number | null;
}

export const CONTACT_SUCCESS_MESSAGE = "Your message has been submitted successfully.";
export const CONTACT_DEFAULT_ERROR_MESSAGE =
  "Unable to send your message right now. Please try again.";
export const CONTACT_SUCCESS_DURATION_MS = 4000;

const TOAST_EXIT_MS = 220;

/**
 * Manages a single active contact notification with duplicate prevention,
 * automatic dismissal for success toasts, and cleanup-safe timers.
 */
export function useContactToast() {
  const [toast, setToast] = useState<ContactToastState | null>(null);
  const autoDismissTimerRef = useRef<number | null>(null);
  const exitTimerRef = useRef<number | null>(null);
  const activeToastRef = useRef<ContactToastState | null>(null);
  const nextIdRef = useRef(1);

  const clearTimers = useCallback(() => {
    if (autoDismissTimerRef.current !== null) {
      window.clearTimeout(autoDismissTimerRef.current);
      autoDismissTimerRef.current = null;
    }
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
  }, []);

  const dismiss = useCallback(() => {
    clearTimers();
    const current = activeToastRef.current;
    if (!current || current.closing) return;

    const closingState: ContactToastState = { ...current, closing: true };
    activeToastRef.current = closingState;
    setToast(closingState);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      activeToastRef.current = null;
      setToast(null);
      return;
    }

    exitTimerRef.current = window.setTimeout(() => {
      activeToastRef.current = null;
      setToast(null);
      exitTimerRef.current = null;
    }, TOAST_EXIT_MS);
  }, [clearTimers]);

  const showToast = useCallback(
    (
      variant: ContactToastVariant,
      message: string,
      durationMs: number | null,
      onRetry?: () => void,
    ) => {
      clearTimers();

      const existing = activeToastRef.current;
      // Prevent duplicate notifications when the same non-closing toast is already visible.
      const reuseId =
        existing &&
        !existing.closing &&
        existing.variant === variant &&
        existing.message === message
          ? existing.id
          : nextIdRef.current++;

      const nextToast: ContactToastState = {
        id: reuseId,
        variant,
        message,
        durationMs,
        onRetry,
        closing: false,
      };

      activeToastRef.current = nextToast;
      setToast(nextToast);

      if (durationMs !== null && durationMs > 0) {
        autoDismissTimerRef.current = window.setTimeout(() => {
          autoDismissTimerRef.current = null;
          dismiss();
        }, durationMs);
      }
    },
    [clearTimers, dismiss],
  );

  const notifySuccess = useCallback(
    (message = CONTACT_SUCCESS_MESSAGE, durationMs = CONTACT_SUCCESS_DURATION_MS) => {
      showToast("success", message, durationMs);
    },
    [showToast],
  );

  const notifyError = useCallback(
    ({
      message = CONTACT_DEFAULT_ERROR_MESSAGE,
      onRetry,
      durationMs = null,
    }: NotifyErrorOptions = {}) => {
      showToast("error", message, durationMs, onRetry);
    },
    [showToast],
  );

  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, [clearTimers]);

  return {
    toast,
    notifySuccess,
    notifyError,
    dismiss,
  };
}
