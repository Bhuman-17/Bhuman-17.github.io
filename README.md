# bhuman-17.github.io

Portfolio of **Bhuman Wadekar**, AI Engineer · Agentic AI, Generative AI & Enterprise Automation.

Live: https://bhuman-17.github.io

## Editing
- All text lives in `src/data/site.js`. Edit it on GitHub (pencil icon) and the site rebuilds itself in about a minute.
- Pages: `src/pages/` · photos: `public/img` · screenshots: `public/shots` · videos: `public/video` · résumé: `public/docs`.

## How it deploys
- `.github/workflows/deploy.yml` builds with Astro and deploys to GitHub Pages on every push and once a day.
- The daily run refreshes the Learning Lab from the GitHub API (`scripts/sync-github.mjs`).

## Run locally
```bash
npm install
npm run dev
```
