# Emily Farmer Design: Portfolio Site

Portfolio website for Emily Farmer, Graphic Designer. Built with the grok.com app builder (TanStack Start, React 19, Vite, Tailwind CSS 4) and exported on December 8, 2026.

Live preview: https://breeze-valley-xenon-sapphire.grok.me

## Pages

- `/` Work grid with category filters: All, Branding, Social Media, Pitch Decks, Print and Signage, Real Estate Marketing
- `/work/<slug>` One page per portfolio piece (13 pieces), with previous and next links
- `/information` Bio (marked "For Emily to approve"), contact, services and tools

Portfolio content and piece data live in `src/lib/work.ts`. Portfolio images live in `public/work/`.

## Requirements

- Node.js 22 or newer
- npm

## Install

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Then open http://localhost:8080.

## Build

```bash
npm run build
```

The build writes the production output to `.vercel/output/` (Nitro, Vercel preset).

To preview the production build locally:

```bash
npm run preview
```

## Deploy

The project is set up for Vercel through `vercel.json` and the Nitro Vercel preset.

1. Import this repository into Vercel.
2. Use the default install command from `vercel.json`: `npm install --omit=dev --no-audit --no-fund`.
3. Build command: `npm run build`.
4. Deploy.

The site does not need a database or environment variables.

## Other scripts

- `npm run typecheck` runs the TypeScript checker
- `npm run lint` runs ESLint
- `npm test` runs the script and library tests
