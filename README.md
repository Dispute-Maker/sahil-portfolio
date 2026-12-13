# Sahil Barve — Portfolio

Personal portfolio website for Sahil Barve, a full-stack developer building web applications, backend systems, and AI-powered automation workflows.

## Stack

- React 19 + TypeScript
- TanStack Start + Nitro (auto-detects `vercel` on Vercel; defaults to `node-server` for Render / Node.js)
- Vite + Tailwind CSS 4

## Local Development

```sh
bun install
bun run dev
```

## Production Build

```sh
# Auto-targets Vercel Build Output API v3 when VERCEL=1 is set;
# defaults to Node.js server (.output/) locally and on Render.
bun run build
bun run start
```

Target-specific builds are also available:

```sh
bun run build:vercel
bun run build:render
```

Configure `APPS_SCRIPT_WEB_APP_URL` (and optionally `SITE_URL` if using a custom domain) in your server environment — see `.env.example`.
