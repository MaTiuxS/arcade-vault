# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Arcade Vault — a platform for playing online and competing for points (per README, in Spanish). The codebase is currently a fresh `create-next-app` scaffold (App Router, TS, Tailwind v4) with no app-specific code yet beyond the default `app/page.tsx` / `app/layout.tsx`.

## Critical: this is not the Next.js you know

`package.json` pins `next@16.2.9` / `react@19.2.4`, well past this model's training cutoff. APIs, conventions, and file structure may differ from training data.

- Before writing any App Router code, read the relevant page under `node_modules/next/dist/docs/01-app/` first.
- Docs embed AI-agent hints inline (HTML comments) calling out non-obvious breaking behavior — e.g. `node_modules/next/dist/docs/index.md` warns that fixing slow client-side navigations requires exporting `unstable_instant` from the route, not just `Suspense`. Watch for and follow these hints rather than relying on prior Next.js knowledge.
- Doc tree layout: `01-app/` (App Router), `02-pages/` (Pages Router), `03-architecture/`, `04-community/`.

## Commands

```bash
npm run dev      # start dev server (Next dev)
npm run build    # production build
npm run start    # run production build
npm run lint     # eslint (flat config, eslint.config.mjs)
```

No test runner is configured yet.

## Architecture notes

- App Router only (`app/` directory), TypeScript, Tailwind v4 via `@tailwindcss/postcss` (no `tailwind.config` file — v4 uses CSS-based config in `app/globals.css`).
- Path alias `@/*` → repo root (`tsconfig.json`).
- ESLint uses the flat-config format (`eslint.config.mjs`) composed from `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`.

## Workflow

README states the project follows Spec Driven Design (`/spec` and `/spec-impl`) using skills from `Klerith/fernando-skills` (installed via `npx skills@latest add Klerith/fernando-skills`). These skills are not yet installed in this repo — install them before assuming `/spec` or `/spec-impl` commands exist.
