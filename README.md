# sensoAI Product Landing

Modern, Apple-style, dark-first product website for the iOS app **sensoAI**.

## Stack

- Next.js (App Router)
- React
- Tailwind CSS
- TypeScript

## Features

- Mobile-first responsive layout
- Sticky header with minimal navigation
- Hero with dual CTA and iPhone mockup placeholder
- Product creation grid
- AI editing section
- Prompt Gallery powered by a JS/TS data array
- Clipboard copy button for prompt cards
- Embedded YouTube demo section
- Download section with App Store badge placeholder
- Social icon links
- Minimal footer
- Subtle reveal and hover animations

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
npm run start
```

## Deploy

- Vercel: import this repo and deploy (Next.js auto-detected).
- Netlify: use Next.js runtime or run `next build` via your existing Next adapter setup.

## Customization

- Update prompts in `/Users/matveysavin/Documents/New project/data/prompts.ts`
- Replace logo at `/Users/matveysavin/Documents/New project/public/sensoai-logo.svg`
- Replace App Store badge placeholder at `/Users/matveysavin/Documents/New project/public/app-store-badge-placeholder.svg`
- Update social/video links in the respective section components.

