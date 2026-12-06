import { createFileRoute } from "@tanstack/react-router";
import { contactSchema } from "@/lib/contact-schema";

const ALLOWED_APPS_SCRIPT_HOSTS = new Set(["script.google.com", "script.googleusercontent.com"]);
const MAX_PAYLOAD_BYTES = 16_384;
const UPSTREAM_TIMEOUT_MS = 15_000;

function jsonResponse(body: Record<string, unknown>, status: number) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

function parseAppsScriptUrl(rawUrl: string | undefined): URL | null {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:") return null;
    if (!ALLOWED_APPS_SCRIPT_HOSTS.has(parsed.hostname)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function isConfirmedAppsScriptSuccess(response: Response, rawText: string): boolean {
  if (!response.ok) return false;

  // Reject redirects to Google sign-in / account pages (e.g. misconfigured Web App access).
  if (response.url) {
    try {
      const finalUrl = new URL(response.url);
      if (finalUrl.hostname === "accounts.google.com") return false;
    } catch {
      return false;
    }
  }

  const contentType = (response.headers.get("content-type") ?? "").toLowerCase();
  const trimmed = rawText.trim();

  // Google Apps Script returns HTML pages for uncaught script exceptions or auth errors.
  if (
    contentType.includes("text/html") ||
    /^<!doctype\s+html/i.test(trimmed) ||
    /^<html[\s>]/i.test(trimmed)
  ) {
    return false;
  }

  if (!trimmed) return false;

  try {
    const parsed: unknown = JSON.parse(trimmed);
    if (typeof parsed === "boolean") return parsed;
    if (typeof parsed === "string") {
      return !/\b(error|exception|failed|unauthorized|forbidden)\b/i.test(parsed);
    }
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      const record = parsed as Record<string, unknown>;
      const status = typeof record["status"] === "string" ? record["status"].toLowerCase() : "";
      const result = typeof record["result"] === "string" ? record["result"].toLowerCase() : "";
      const errorField = record["error"];

      if (
        record["success"] === false ||
        record["ok"] === false ||
        status === "error" ||
        status === "fail" ||
        status === "failed" ||
        result === "error" ||
        result === "fail" ||
        result === "failed" ||
        errorField === true ||
        (typeof errorField === "string" && errorField.trim().length > 0)
      ) {
        return false;
      }

      if (
        record["success"] === true ||
        record["ok"] === true ||
        status === "success" ||
        status === "ok" ||
        status === "sent" ||
        result === "success" ||
        result === "ok" ||
        result === "sent"
      ) {
        return true;
      }

      return true;
    }
    return false;
  } catch {
    // Non-JSON plain text response from ContentService.createTextOutput(...)
    return !/\b(error|exception|failed|unauthorized|forbidden)\b/i.test(trimmed);
  }
}

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const appsScriptUrl = parseAppsScriptUrl(process.env["APPS_SCRIPT_WEB_APP_URL"]);
        if (!appsScriptUrl) {
          console.error(
            "[api/contact] Missing or invalid APPS_SCRIPT_WEB_APP_URL environment variable.",
          );
          return jsonResponse(
            {
              ok: false,
              error: "Contact service is currently unavailable. Please try again later.",
            },
            500,
          );
        }

        const contentLengthHeader = request.headers.get("content-length");
        if (contentLengthHeader) {
          const contentLength = Number(contentLengthHeader);
          if (Number.isFinite(contentLength) && contentLength > MAX_PAYLOAD_BYTES) {
            return jsonResponse(
              {
                ok: false,
                error: "Your message is too large to submit. Please shorten it and try again.",
              },
              413,
            );
          }
        }

        let rawBody: unknown;
        try {
          const rawBodyText = await request.text();
          if (new TextEncoder().encode(rawBodyText).byteLength > MAX_PAYLOAD_BYTES) {
            return jsonResponse(
              {
                ok: false,
                error: "Your message is too large to submit. Please shorten it and try again.",
              },
              413,
            );
          }
          rawBody = JSON.parse(rawBodyText);
        } catch {
          return jsonResponse(
            {
              ok: false,
              error: "Invalid request payload. Please check your entries and try again.",
            },
            400,
          );
        }

        const parsed = contactSchema.safeParse(rawBody);
        if (!parsed.success) {
          const flattened = parsed.error.flatten();
          const firstFieldError =
            flattened.fieldErrors.name?.[0] ??
            flattened.fieldErrors.email?.[0] ??
            flattened.fieldErrors.message?.[0] ??
            "Please check your form details and try again.";

          return jsonResponse(
            {
              ok: false,
              error: firstFieldError,
              fieldErrors: flattened.fieldErrors,
            },
            400,
          );
        }

        try {
          const upstreamResponse = await fetch(appsScriptUrl.toString(), {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify(parsed.data),
            redirect: "follow",
            signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
          });

          const responseText = await upstreamResponse.text();
          if (!isConfirmedAppsScriptSuccess(upstreamResponse, responseText)) {
            console.error(
              `[api/contact] Apps Script rejected or failed delivery (status=${upstreamResponse.status}, contentType=${upstreamResponse.headers.get("content-type") ?? "unknown"}).`,
            );
            return jsonResponse(
              {
                ok: false,
                error: "Unable to deliver your message right now. Please try again.",
              },
              502,
            );
          }

          return jsonResponse(
            {
              ok: true,
              message: "Message sent successfully.",
            },
            200,
          );
        } catch (error) {
          const isTimeout =
            error instanceof Error &&
            (error.name === "TimeoutError" || error.name === "AbortError");
          console.error(
            `[api/contact] Failed to reach Apps Script (${isTimeout ? "timeout" : "network error"}).`,
          );

          return jsonResponse(
            {
              ok: false,
              error: isTimeout
                ? "The request timed out while sending your message. Please try again."
                : "Unable to reach the contact service right now. Please try again.",
            },
            isTimeout ? 504 : 502,
          );
        }
      },
    },
  },
});
