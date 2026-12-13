// Build configuration wrapper bundles TanStack Start, React, Tailwind CSS, tsconfig paths,
// and Nitro so they should not be registered manually as duplicate Vite plugins.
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
