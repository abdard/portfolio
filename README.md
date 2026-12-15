# Personal Portfolio Website (`abdard`)

A clean, fast personal portfolio website for Abid Ardaffa (`abdard`), built with Next.js 15 (App Router), TypeScript, and Tailwind CSS.

## What it includes

- Direct links to live demos and source repositories, including RUANGRAPAT (`https://ruangrapat-seven.vercel.app`) and the TaskFlow REST API.
- Structured project data in `src/data/projects.ts` so adding future projects (such as `04-specialization`) only requires appending one object.
- Static-first App Router output for fast page loads on Vercel or GitHub Pages.

## Local setup

```bash
pnpm install
pnpm dev
```

## Verification

```bash
pnpm lint
pnpm build
```

## Deploying to Vercel

1. Push `01-portfolio-web/` to a GitHub repository under `abdard` (for example `abdard/portfolio`).
2. Import the repository in Vercel and click Deploy (no environment variables required).
