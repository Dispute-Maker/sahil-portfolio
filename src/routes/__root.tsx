import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";
import type { ReactNode } from "react";
import type { ErrorComponentProps } from "@tanstack/react-router";
import { socials } from "@/data/content";
import { site } from "@/data/site";

import appCss from "../styles.css?url";

function normalizeOrigin(rawUrl: string | undefined): string | null {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return null;

  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withProtocol);
    if (
      parsed.hostname === "localhost" ||
      parsed.hostname === "127.0.0.1" ||
      parsed.hostname === "0.0.0.0" ||
      parsed.hostname === "::1"
    ) {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

const getSiteOrigin = createServerFn({ method: "GET" }).handler(() => {
  const configured =
    normalizeOrigin(process.env["SITE_URL"]) || normalizeOrigin(process.env["RENDER_EXTERNAL_URL"]);
  if (configured) return configured;

  try {
    const requestOrigin = normalizeOrigin(
      getRequestUrl({ xForwardedHost: true, xForwardedProto: true }).origin,
    );
    if (requestOrigin) return requestOrigin;
  } catch {
    // Fall through to platform URL fallback if request headers are unavailable.
  }

  const vercelHost =
    process.env["VERCEL_ENV"] === "production"
      ? process.env["VERCEL_PROJECT_PRODUCTION_URL"] || process.env["VERCEL_URL"]
      : process.env["VERCEL_URL"];

  return normalizeOrigin(vercelHost) ?? "";
});

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  loader: async () => ({
    siteOrigin: await getSiteOrigin(),
  }),
  head: ({ loaderData }) => {
    const origin = loaderData?.siteOrigin || "";
    const canonicalUrl = origin ? `${origin}/` : undefined;
    const ogImageUrl = origin ? `${origin}${site.ogImagePath}` : site.ogImagePath;
    const sameAs = socials.filter((s) => s.href.startsWith("http")).map((s) => s.href);

    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: site.name,
      jobTitle: site.role,
      description: site.description,
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
      image: ogImageUrl,
      sameAs,
    };

    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title: site.title },
        { name: "description", content: site.description },
        { name: "keywords", content: site.keywords },
        { name: "author", content: site.name },
        { name: "application-name", content: site.siteName },
        { name: "apple-mobile-web-app-title", content: site.name },
        { name: "robots", content: "index, follow" },
        { name: "theme-color", content: site.themeColor },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: site.siteName },
        { property: "og:title", content: site.title },
        { property: "og:description", content: site.description },
        ...(canonicalUrl ? [{ property: "og:url", content: canonicalUrl }] : []),
        { property: "og:image", content: ogImageUrl },
        { property: "og:image:type", content: "image/png" },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: `${site.siteName} preview` },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: site.title },
        { name: "twitter:description", content: site.description },
        { name: "twitter:image", content: ogImageUrl },
        { name: "twitter:image:alt", content: `${site.siteName} preview` },
      ],
      links: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap",
        },
        {
          rel: "stylesheet",
          href: appCss,
        },
        { rel: "icon", href: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
        { rel: "icon", href: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
        { rel: "shortcut icon", href: "/favicon.ico", type: "image/x-icon" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
        { rel: "manifest", href: "/site.webmanifest" },
        ...(canonicalUrl ? [{ rel: "canonical", href: canonicalUrl }] : []),
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(structuredData),
        },
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
