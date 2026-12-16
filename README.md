# Alendor — Full-Stack Software Engineer Portfolio

A responsive portfolio built with React, TypeScript, and Vite. The site includes selected projects, technical skills, experience, and contact links.

## Local development

Use Node.js 20.19+ or 22.12+ and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Verification

```sh
npm run typecheck
npm test
npm run build
npm run preview
```

The production build is written to `dist/`. Deploy on Vercel with the Vite preset, `npm run build` as the build command, and `dist` as the output directory. The canonical URL is https://alendor.dev/.

## Structure

- `src/components/` contains the page sections and reusable UI.
- `src/data/portfolio.ts` contains project links, skills, and experience.
- `src/styles/portfolio.css` contains responsive styles.
- `tests/` covers section rendering and navigation behavior.
