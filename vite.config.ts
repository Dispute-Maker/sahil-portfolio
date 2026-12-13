// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const nitroPreset =
  process.env["NITRO_PRESET"]?.trim() ||
  process.env["SERVER_PRESET"]?.trim() ||
  (process.env["VERCEL"] ? "vercel" : "node-server");

export default defineConfig({
  nitro: {
    // Automatically emits Vercel Build Output API v3 (.vercel/output) on Vercel (VERCEL=1),
    // respects explicit NITRO_PRESET/SERVER_PRESET overrides, and defaults to "node-server"
    // (.output/) for Render and local Node.js production runs.
    preset: nitroPreset,
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
