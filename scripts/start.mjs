import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const entryPath = resolve(process.cwd(), ".output/server/index.mjs");

if (!existsSync(entryPath)) {
  console.error(
    "Production server bundle not found at .output/server/index.mjs. Run the build first.",
  );
  process.exit(1);
}

// Render routes traffic to 0.0.0.0 on the PORT environment variable.
process.env.NODE_ENV = process.env.NODE_ENV || "production";
process.env.HOST = process.env.HOST || "0.0.0.0";
process.env.NITRO_HOST = process.env.NITRO_HOST || process.env.HOST;

await import(pathToFileURL(entryPath).href);
